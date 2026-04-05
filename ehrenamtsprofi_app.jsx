import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FileText, Download, Mail, Crown, Calculator, Plus, Trash2, ShieldCheck } from "lucide-react";

function formatCurrency(value) {
  const num = Number(value || 0);
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(num);
}

function today() {
  return new Date().toISOString().split("T")[0];
}

function addDays(dateString, days) {
  const d = new Date(dateString);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function createInvoiceNumber() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const rand = String(Math.floor(Math.random() * 9000) + 1000);
  return `EP-${y}${m}-${rand}`;
}

const initialItem = { description: "", quantity: 1, unitPrice: 0 };

export default function EhrenamtsprofiApp() {
  const [plan, setPlan] = useState("free");
  const [showDisclaimer, setShowDisclaimer] = useState(true);
  const [form, setForm] = useState({
    organizationName: "",
    senderName: "",
    senderStreet: "",
    senderZipCity: "",
    senderEmail: "",
    senderPhone: "",
    iban: "",
    bic: "",
    taxNumber: "",
    recipientName: "",
    recipientStreet: "",
    recipientZipCity: "",
    invoiceNumber: createInvoiceNumber(),
    invoiceDate: today(),
    serviceDate: today(),
    dueDate: addDays(today(), 14),
    subject: "Rechnung / Aufwandsabrechnung",
    note: "",
    supportEmail: "support@ehrenamtsprofi.de",
    paymentProviderName: "",
    datevPlanned: true,
  });
  const [items, setItems] = useState([{ ...initialItem }]);

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => {
      const line = Number(item.quantity || 0) * Number(item.unitPrice || 0);
      return sum + line;
    }, 0);
    return { subtotal, total: subtotal };
  }, [items]);

  const updateForm = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const updateItem = (index, key, value) => {
    setItems((prev) => prev.map((item, i) => (i === index ? { ...item, [key]: value } : item)));
  };

  const addItem = () => setItems((prev) => [...prev, { ...initialItem }]);
  const removeItem = (index) => setItems((prev) => (prev.length === 1 ? prev : prev.filter((_, i) => i !== index)));

  const resetDemo = () => {
    setPlan("free");
    setForm({
      organizationName: "Musikverein Musterstadt e.V.",
      senderName: "Alex Beispiel",
      senderStreet: "Vereinsweg 12",
      senderZipCity: "84453 Musterstadt",
      senderEmail: "alex@ehrenamtsprofi.de",
      senderPhone: "0170 1234567",
      iban: "DE12 3456 7890 1234 5678 90",
      bic: "GENODEF1ABC",
      taxNumber: "optional / falls vorhanden",
      recipientName: "Förderverein Kultur am Inn e.V.",
      recipientStreet: "Hauptstraße 8",
      recipientZipCity: "84500 Beispielort",
      invoiceNumber: createInvoiceNumber(),
      invoiceDate: today(),
      serviceDate: today(),
      dueDate: addDays(today(), 14),
      subject: "Aufwandsabrechnung für Unterstützung bei Vereinsveranstaltung",
      note: "Bitte den Betrag unter Angabe der Rechnungsnummer überweisen.",
      supportEmail: "support@ehrenamtsprofi.de",
      paymentProviderName: "Stripe",
      datevPlanned: true,
    });
    setItems([
      { description: "Organisation und Betreuung der Veranstaltung", quantity: 1, unitPrice: 150 },
      { description: "Fahrtkostenpauschale", quantity: 1, unitPrice: 25 },
    ]);
  };

  const printInvoice = () => window.print();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl p-4 md:p-8 space-y-6">
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr] items-start">
          <Card className="rounded-3xl shadow-sm border-0">
            <CardHeader className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-3xl">Ehrenamtsprofi</CardTitle>
                  <CardDescription className="text-base">
                    Rechnungs- und Abrechnungs-Generator für Vereine und Ehrenamt.
                  </CardDescription>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Badge variant="secondary" className="rounded-full px-3 py-1 text-sm">MVP</Badge>
                <Badge variant="secondary" className="rounded-full px-3 py-1 text-sm">PDF per Browser-Druck</Badge>
                <Badge variant="secondary" className="rounded-full px-3 py-1 text-sm">Free + Standard vorbereitet</Badge>
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                <div className="rounded-2xl bg-slate-100 p-4">
                  <div className="text-sm text-slate-500">Free</div>
                  <div className="mt-1 font-semibold">Komplette Rechnungserstellung</div>
                  <div className="text-sm text-slate-600 mt-1">Support per E-Mail</div>
                </div>
                <div className="rounded-2xl bg-slate-100 p-4">
                  <div className="text-sm text-slate-500">Standard</div>
                  <div className="mt-1 font-semibold">Besserer Support</div>
                  <div className="text-sm text-slate-600 mt-1">Zahlungsanbieter nach Wahl</div>
                </div>
                <div className="rounded-2xl bg-slate-100 p-4">
                  <div className="text-sm text-slate-500">Später</div>
                  <div className="mt-1 font-semibold">DATEV-Anbindung</div>
                  <div className="text-sm text-slate-600 mt-1">Bereits im Konzept vorgesehen</div>
                </div>
              </div>
            </CardHeader>
          </Card>

          <Card className="rounded-3xl shadow-sm border-0">
            <CardHeader>
              <CardTitle className="text-xl">Tarif & Aktionen</CardTitle>
              <CardDescription>So ist die App aufgebaut, wie empfohlen.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Tabs value={plan} onValueChange={setPlan}>
                <TabsList className="grid grid-cols-2 rounded-2xl">
                  <TabsTrigger value="free" className="rounded-2xl">Free</TabsTrigger>
                  <TabsTrigger value="standard" className="rounded-2xl">Standard</TabsTrigger>
                </TabsList>
                <TabsContent value="free" className="mt-4 space-y-3">
                  <div className="rounded-2xl border p-4 bg-white">
                    <div className="flex items-center gap-2 font-semibold"><Mail className="h-4 w-4" /> Free-Modus</div>
                    <p className="text-sm text-slate-600 mt-2">Volle Rechnungserstellung, PDF-Export über Druckfunktion und Support per Mail.</p>
                  </div>
                </TabsContent>
                <TabsContent value="standard" className="mt-4 space-y-3">
                  <div className="rounded-2xl border p-4 bg-white">
                    <div className="flex items-center gap-2 font-semibold"><Crown className="h-4 w-4" /> Standard-Modus</div>
                    <p className="text-sm text-slate-600 mt-2">Besserer Support, Platzhalter für Zahlungsdienstleister-Anbindung und DATEV-Vorbereitung.</p>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex flex-wrap gap-3">
                <Button onClick={resetDemo} className="rounded-2xl">Demo laden</Button>
                <Button variant="outline" onClick={printInvoice} className="rounded-2xl">
                  <Download className="mr-2 h-4 w-4" /> PDF / Drucken
                </Button>
              </div>

              <div className="flex items-center justify-between rounded-2xl bg-slate-100 p-4">
                <div>
                  <div className="font-medium">Hinweistext anzeigen</div>
                  <div className="text-sm text-slate-600">Empfohlen für den Start.</div>
                </div>
                <Switch checked={showDisclaimer} onCheckedChange={setShowDisclaimer} />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
          <Card className="rounded-3xl shadow-sm border-0">
            <CardHeader>
              <CardTitle className="text-2xl">Rechnung erstellen</CardTitle>
              <CardDescription>Ultra simpel gehalten, damit der MVP schnell live gehen kann.</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="basis" className="space-y-4">
                <TabsList className="grid grid-cols-4 rounded-2xl">
                  <TabsTrigger value="basis" className="rounded-2xl">Basis</TabsTrigger>
                  <TabsTrigger value="absender" className="rounded-2xl">Absender</TabsTrigger>
                  <TabsTrigger value="empfaenger" className="rounded-2xl">Empfänger</TabsTrigger>
                  <TabsTrigger value="positionen" className="rounded-2xl">Positionen</TabsTrigger>
                </TabsList>

                <TabsContent value="basis" className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Verein / Organisation</Label>
                      <Input value={form.organizationName} onChange={(e) => updateForm("organizationName", e.target.value)} placeholder="z. B. Ehrenamtsverein Muster e.V." />
                    </div>
                    <div className="space-y-2">
                      <Label>Betreff</Label>
                      <Input value={form.subject} onChange={(e) => updateForm("subject", e.target.value)} placeholder="Rechnung / Aufwandsabrechnung" />
                    </div>
                    <div className="space-y-2">
                      <Label>Rechnungsnummer</Label>
                      <Input value={form.invoiceNumber} onChange={(e) => updateForm("invoiceNumber", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Rechnungsdatum</Label>
                      <Input type="date" value={form.invoiceDate} onChange={(e) => updateForm("invoiceDate", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Leistungsdatum</Label>
                      <Input type="date" value={form.serviceDate} onChange={(e) => updateForm("serviceDate", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Zahlungsziel</Label>
                      <Input type="date" value={form.dueDate} onChange={(e) => updateForm("dueDate", e.target.value)} />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label>Bemerkung</Label>
                      <Textarea value={form.note} onChange={(e) => updateForm("note", e.target.value)} placeholder="Optionaler Hinweis für den Empfänger" rows={4} />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="absender" className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2"><Label>Name</Label><Input value={form.senderName} onChange={(e) => updateForm("senderName", e.target.value)} /></div>
                    <div className="space-y-2"><Label>E-Mail</Label><Input value={form.senderEmail} onChange={(e) => updateForm("senderEmail", e.target.value)} /></div>
                    <div className="space-y-2"><Label>Straße</Label><Input value={form.senderStreet} onChange={(e) => updateForm("senderStreet", e.target.value)} /></div>
                    <div className="space-y-2"><Label>PLZ / Ort</Label><Input value={form.senderZipCity} onChange={(e) => updateForm("senderZipCity", e.target.value)} /></div>
                    <div className="space-y-2"><Label>Telefon</Label><Input value={form.senderPhone} onChange={(e) => updateForm("senderPhone", e.target.value)} /></div>
                    <div className="space-y-2"><Label>Steuernummer (optional)</Label><Input value={form.taxNumber} onChange={(e) => updateForm("taxNumber", e.target.value)} /></div>
                    <div className="space-y-2"><Label>IBAN</Label><Input value={form.iban} onChange={(e) => updateForm("iban", e.target.value)} /></div>
                    <div className="space-y-2"><Label>BIC (optional)</Label><Input value={form.bic} onChange={(e) => updateForm("bic", e.target.value)} /></div>
                  </div>
                </TabsContent>

                <TabsContent value="empfaenger" className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2"><Label>Name</Label><Input value={form.recipientName} onChange={(e) => updateForm("recipientName", e.target.value)} /></div>
                    <div className="space-y-2"><Label>Straße</Label><Input value={form.recipientStreet} onChange={(e) => updateForm("recipientStreet", e.target.value)} /></div>
                    <div className="space-y-2 md:col-span-2"><Label>PLZ / Ort</Label><Input value={form.recipientZipCity} onChange={(e) => updateForm("recipientZipCity", e.target.value)} /></div>
                  </div>
                </TabsContent>

                <TabsContent value="positionen" className="space-y-4">
                  {items.map((item, index) => (
                    <div key={index} className="rounded-2xl border p-4 space-y-3 bg-white">
                      <div className="flex items-center justify-between">
                        <div className="font-medium">Position {index + 1}</div>
                        <Button variant="ghost" size="sm" onClick={() => removeItem(index)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid gap-4 md:grid-cols-[1fr_120px_140px]">
                        <div className="space-y-2">
                          <Label>Beschreibung</Label>
                          <Input value={item.description} onChange={(e) => updateItem(index, "description", e.target.value)} placeholder="z. B. Unterstützung bei Vereinsfest" />
                        </div>
                        <div className="space-y-2">
                          <Label>Menge</Label>
                          <Input type="number" value={item.quantity} onChange={(e) => updateItem(index, "quantity", e.target.value)} />
                        </div>
                        <div className="space-y-2">
                          <Label>Einzelpreis</Label>
                          <Input type="number" value={item.unitPrice} onChange={(e) => updateItem(index, "unitPrice", e.target.value)} />
                        </div>
                      </div>
                      <div className="text-sm text-slate-600">Positionswert: {formatCurrency(Number(item.quantity || 0) * Number(item.unitPrice || 0))}</div>
                    </div>
                  ))}
                  <Button variant="outline" onClick={addItem} className="rounded-2xl">
                    <Plus className="mr-2 h-4 w-4" /> Position hinzufügen
                  </Button>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="rounded-3xl shadow-sm border-0">
              <CardHeader>
                <CardTitle className="text-2xl">Rechnungsvorschau</CardTitle>
                <CardDescription>So sieht der Output der ersten Version aus.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-3xl border bg-white p-6 md:p-8 space-y-6 print:shadow-none print:border-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-2xl font-bold">Ehrenamtsprofi</div>
                      <div className="text-sm text-slate-600">Rechnungs- und Abrechnungs-Generator</div>
                    </div>
                    <div className="text-right text-sm">
                      <div><span className="font-medium">Rechnungsnr.:</span> {form.invoiceNumber}</div>
                      <div><span className="font-medium">Datum:</span> {form.invoiceDate || "—"}</div>
                      <div><span className="font-medium">Leistung:</span> {form.serviceDate || "—"}</div>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <div className="text-sm uppercase tracking-wide text-slate-500">Absender</div>
                      <div className="mt-2 font-medium">{form.senderName || "—"}</div>
                      <div className="text-sm text-slate-700">{form.senderStreet || "—"}</div>
                      <div className="text-sm text-slate-700">{form.senderZipCity || "—"}</div>
                      <div className="text-sm text-slate-700">{form.senderEmail || "—"}</div>
                      <div className="text-sm text-slate-700">{form.senderPhone || "—"}</div>
                    </div>
                    <div>
                      <div className="text-sm uppercase tracking-wide text-slate-500">Empfänger</div>
                      <div className="mt-2 font-medium">{form.recipientName || "—"}</div>
                      <div className="text-sm text-slate-700">{form.recipientStreet || "—"}</div>
                      <div className="text-sm text-slate-700">{form.recipientZipCity || "—"}</div>
                    </div>
                  </div>

                  <div>
                    <div className="font-semibold text-lg">{form.subject || "Rechnung"}</div>
                    <div className="text-sm text-slate-600 mt-1">Organisation: {form.organizationName || "—"}</div>
                  </div>

                  <div className="overflow-hidden rounded-2xl border">
                    <div className="grid grid-cols-[1fr_90px_140px_140px] bg-slate-100 px-4 py-3 text-sm font-medium">
                      <div>Leistung / Beschreibung</div>
                      <div className="text-right">Menge</div>
                      <div className="text-right">Einzelpreis</div>
                      <div className="text-right">Gesamt</div>
                    </div>
                    {items.map((item, index) => {
                      const total = Number(item.quantity || 0) * Number(item.unitPrice || 0);
                      return (
                        <div key={index} className="grid grid-cols-[1fr_90px_140px_140px] border-t px-4 py-3 text-sm">
                          <div>{item.description || "—"}</div>
                          <div className="text-right">{item.quantity || 0}</div>
                          <div className="text-right">{formatCurrency(item.unitPrice)}</div>
                          <div className="text-right font-medium">{formatCurrency(total)}</div>
                        </div>
                      );
                    })}
                    <div className="border-t bg-slate-50 px-4 py-4 flex justify-end">
                      <div className="w-full max-w-xs space-y-2 text-sm">
                        <div className="flex items-center justify-between"><span>Zwischensumme</span><span>{formatCurrency(totals.subtotal)}</span></div>
                        <div className="flex items-center justify-between text-base font-semibold"><span>Gesamtbetrag</span><span>{formatCurrency(totals.total)}</span></div>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 text-sm">
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <div className="font-medium mb-2">Zahlungsinfos</div>
                      <div>IBAN: {form.iban || "—"}</div>
                      <div>BIC: {form.bic || "—"}</div>
                      <div>Zahlbar bis: {form.dueDate || "—"}</div>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <div className="font-medium mb-2">Tarifstatus</div>
                      <div className="flex items-center gap-2">
                        {plan === "free" ? <Mail className="h-4 w-4" /> : <Crown className="h-4 w-4" />}
                        {plan === "free" ? "Free: Support per E-Mail" : `Standard: Support Plus${form.paymentProviderName ? `, Zahlungsanbieter: ${form.paymentProviderName}` : ""}`}
                      </div>
                      {plan === "standard" && (
                        <div className="mt-2 text-slate-600">DATEV-Anbindung: {form.datevPlanned ? "vorbereitet" : "nicht aktiviert"}</div>
                      )}
                    </div>
                  </div>

                  {form.note && (
                    <div>
                      <div className="font-medium">Bemerkung</div>
                      <div className="mt-1 text-sm text-slate-700 whitespace-pre-wrap">{form.note}</div>
                    </div>
                  )}

                  {showDisclaimer && (
                    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                      <div className="flex items-center gap-2 font-medium"><ShieldCheck className="h-4 w-4" /> Hinweis</div>
                      <p className="mt-2">
                        Dieses Muster dient zur Unterstützung bei der Erstellung von Rechnungen und Abrechnungen im Vereins- und Ehrenamtsbereich. Angaben und steuerliche Behandlung sollten im Einzelfall geprüft werden.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-sm border-0">
              <CardHeader>
                <CardTitle className="text-xl">Was als Nächstes rein kann</CardTitle>
                <CardDescription>Schon passend zu deinem Free-/Standard-Modell vorbereitet.</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>Standard-Upgrade</AccordionTrigger>
                    <AccordionContent>
                      Monatliche Freischaltung mit priorisiertem Support und Tarifverwaltung.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>Zahlungsdienstleister</AccordionTrigger>
                    <AccordionContent>
                      Zuerst Stripe oder PayPal als MVP, später kundenspezifische Auswahl.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>DATEV-Anbindung</AccordionTrigger>
                    <AccordionContent>
                      Als zweite oder dritte Ausbauphase, nicht direkt im MVP.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-4">
                    <AccordionTrigger>PDF-Export richtig professionell</AccordionTrigger>
                    <AccordionContent>
                      Aktuell über die Druckfunktion. Später mit sauberem PDF-Service oder Server-Export.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card className="rounded-3xl shadow-sm border-0">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2"><Calculator className="h-5 w-5" /> Empfehlung für den echten Start</CardTitle>
            <CardDescription>Genau die Version, mit der du am wenigsten in Technik untergehst.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-slate-100 p-4">
              <div className="font-semibold">Phase 1</div>
              <p className="mt-2 text-sm text-slate-700">Rechnung erstellen, Vorschau prüfen, PDF exportieren, Free-/Standard-Darstellung sauber aufbauen.</p>
            </div>
            <div className="rounded-2xl bg-slate-100 p-4">
              <div className="font-semibold">Phase 2</div>
              <p className="mt-2 text-sm text-slate-700">Login, gespeicherte Stammdaten, vergangene Rechnungen und echtes Upgrade-Modell ergänzen.</p>
            </div>
            <div className="rounded-2xl bg-slate-100 p-4">
              <div className="font-semibold">Phase 3</div>
              <p className="mt-2 text-sm text-slate-700">Zahlungsdienstleister, DATEV und professionelle PDF-/Export-Workflows anbinden.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
