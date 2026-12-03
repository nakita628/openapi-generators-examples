import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AbschlussbelegdatenSchema = z.object({
  'Abschluss-Beginn-Datum-Uhrzeit': z.string(),
  'Abschluss-Ende-Datum-Uhrzeit': z.string(),
})

export type Abschlussbelegdaten = z.infer<typeof AbschlussbelegdatenSchema>

export const AuthResultSchema = z.object({
  accessToken: z.string().exactOptional(),
  registrierkasseUuid: z.uuid().exactOptional(),
})

export type AuthResult = z.infer<typeof AuthResultSchema>

export const PostenSchema = z.object({
  Bezeichnung: z.string(),
  BruttoBetrag: z.int().meta({ description: 'The amount in cents' }),
  'Externer-Beleg-Belegkreis': z.string().exactOptional(),
  'Externer-Beleg-Bezeichnung': z.string().exactOptional(),
  'Externer-Beleg-Referenz': z.string().exactOptional(),
  Menge: z.int(),
  NettoBetrag: z.int().meta({ description: 'The amount in cents' }),
  Satz: z.enum(['NORMAL', 'ERMAESSIGT1', 'ERMAESSIGT2', 'BESONDERS', 'NULL']),
})

export type Posten = z.infer<typeof PostenSchema>

export const RabattSchema = z.object({
  'Betrag-Brutto': z.int().meta({ description: 'The amount in cents' }),
  'Betrag-Netto': z.int().meta({ description: 'The amount in cents' }),
  Bezeichnung: z.string(),
  Satz: z.enum(['NORMAL', 'ERMAESSIGT1', 'ERMAESSIGT2', 'BESONDERS', 'NULL']).exactOptional(),
})

export type Rabatt = z.infer<typeof RabattSchema>

export const ZahlungSchema = z.object({
  Betrag: z.int().meta({ description: 'The amount in cents' }),
  Bezeichnung: z.string(),
  Referenz: z.string().exactOptional(),
})

export type Zahlung = z.infer<typeof ZahlungSchema>

export const SignierteBelegdatenSchema = z
  .object({
    'Beleg-Datum-Uhrzeit': z.string().exactOptional(),
    Belegnummer: z.string().exactOptional(),
    'Betrag-Brutto': z.int().exactOptional(),
    'Betrag-Netto': z.int().exactOptional(),
    'Betrag-Satz-Besonders-Brutto': z
      .int()
      .meta({ description: 'The total amount in cents' })
      .exactOptional(),
    'Betrag-Satz-Besonders-Netto': z
      .int()
      .meta({ description: 'The total amount in cents' })
      .exactOptional(),
    'Betrag-Satz-Ermaessigt-1-Brutto': z
      .int()
      .meta({ description: 'The total amount in cents' })
      .exactOptional(),
    'Betrag-Satz-Ermaessigt-1-Netto': z
      .int()
      .meta({ description: 'The total amount in cents' })
      .exactOptional(),
    'Betrag-Satz-Ermaessigt-2-Brutto': z
      .int()
      .meta({ description: 'The total amount in cents' })
      .exactOptional(),
    'Betrag-Satz-Ermaessigt-2-Netto': z
      .int()
      .meta({ description: 'The total amount in cents' })
      .exactOptional(),
    'Betrag-Satz-Normal-Brutto': z
      .int()
      .meta({ description: 'The total amount in cents' })
      .exactOptional(),
    'Betrag-Satz-Normal-Netto': z
      .int()
      .meta({ description: 'The total amount in cents' })
      .exactOptional(),
    'Betrag-Satz-Null-Brutto': z
      .int()
      .meta({ description: 'The total amount in cents' })
      .exactOptional(),
    'Betrag-Satz-Null-Netto': z
      .int()
      .meta({ description: 'The total amount in cents' })
      .exactOptional(),
    'Externer-Beleg-Belegkreis': z.string().exactOptional(),
    'Externer-Beleg-Bezeichnung': z.string().exactOptional(),
    'Externer-Beleg-Referenz': z.string().exactOptional(),
    'Kassen-ID': z.string().exactOptional(),
    Kunde: z.string().exactOptional(),
    Notizen: z.array(z.string()).exactOptional(),
    Posten: z.array(PostenSchema).exactOptional(),
    Rabatte: z.array(RabattSchema).exactOptional(),
    Storno: z.boolean().meta({ description: 'Storno?' }).exactOptional(),
    'Storno-Beleg-UUID': z
      .uuid()
      .meta({ description: 'The `Beleg-UUID` property of the `Beleg` to be cancelled' })
      .exactOptional(),
    'Storno-Text': z.string().exactOptional(),
    Training: z.boolean().meta({ description: 'Training?' }).exactOptional(),
    'Unternehmen-Adresse1': z.string().exactOptional(),
    'Unternehmen-Adresse2': z.string().exactOptional(),
    'Unternehmen-Fusszeile': z.string().exactOptional(),
    'Unternehmen-ID': z.string().exactOptional(),
    'Unternehmen-ID-Typ': z.enum(['steuernummer', 'uid', 'gln']).exactOptional(),
    'Unternehmen-Kopfzeile': z.string().exactOptional(),
    'Unternehmen-Name': z.string().exactOptional(),
    'Unternehmen-Ort': z.string().exactOptional(),
    'Unternehmen-PLZ': z.string().exactOptional(),
    Zahlungen: z.array(ZahlungSchema).exactOptional(),
    'Zertifikat-Seriennummer': z.string().exactOptional(),
  })
  .meta({
    description:
      'The complete `Beleg` that has been signed by the "Signaturerstellungseinheit" and stored in the "Datenerfassungsprotokoll".',
  })

export type SignierteBelegdaten = z.infer<typeof SignierteBelegdatenSchema>

export const BelegSchema = z.object({
  'Beleg-Codes': z.array(z.string()).exactOptional(),
  'Beleg-Typen': z
    .array(
      z.enum([
        'Belegkreisinitialisierung',
        'Kassenbericht',
        'Monatsabschluss',
        'Startbeleg',
        'Storno',
        'Systembeleg',
        'Training',
      ]),
    )
    .exactOptional(),
  Belegdaten: SignierteBelegdatenSchema.exactOptional(),
  JWS: z
    .string()
    .meta({ description: 'The signed `Beleg` as a JWS signature token.' })
    .exactOptional(),
  QR: z
    .string()
    .meta({ description: 'The portion of the `JWS` token to be used for generating QR codes.' })
    .exactOptional(),
  'QR-Link': z
    .url()
    .meta({ description: 'A hyperlink that retrieves the `QR` data.' })
    .exactOptional(),
  'Registrierkasse-UUID': z
    .uuid()
    .meta({ description: 'The `_uuid` of the `Registrierkasse` that has issued this `Beleg`.' })
    .exactOptional(),
  'Signaturerstellungseinheit-UUID': z
    .uuid()
    .meta({
      description: 'The `_uuid` of the `Signaturerstellungseinheit` that has signed this `Beleg`.',
    })
    .exactOptional(),
  _href: z.url().meta({ description: 'URL of the particular `Beleg` instance.' }).exactOptional(),
  _uuid: z
    .string()
    .meta({ description: 'Unique ID of the particular `Beleg` instance.' })
    .exactOptional(),
})

export type Beleg = z.infer<typeof BelegSchema>

export const BelegdatenSchema = z
  .object({
    'Externer-Beleg-Belegkreis': z.string().exactOptional(),
    'Externer-Beleg-Bezeichnung': z.string().exactOptional(),
    'Externer-Beleg-Referenz': z.string().exactOptional(),
    Kunde: z.string().exactOptional(),
    Notizen: z.array(z.string()).exactOptional(),
    Posten: z.array(PostenSchema).exactOptional(),
    Rabatte: z.array(RabattSchema).exactOptional(),
    Storno: z.boolean().meta({ description: 'Storno?' }).exactOptional(),
    'Storno-Beleg-UUID': z
      .uuid()
      .meta({ description: 'The `Beleg-UUID` property of the `Beleg` to be cancelled' })
      .exactOptional(),
    'Storno-Text': z.string().exactOptional(),
    Training: z.boolean().meta({ description: 'Training?' }).exactOptional(),
    'Unternehmen-Adresse1': z.string().exactOptional(),
    'Unternehmen-Adresse2': z.string().exactOptional(),
    'Unternehmen-Fusszeile': z.string().exactOptional(),
    'Unternehmen-ID': z.string().exactOptional(),
    'Unternehmen-ID-Typ': z.enum(['steuernummer', 'uid', 'gln']).exactOptional(),
    'Unternehmen-Kopfzeile': z.string().exactOptional(),
    'Unternehmen-Name': z.string().exactOptional(),
    'Unternehmen-Ort': z.string().exactOptional(),
    'Unternehmen-PLZ': z.string().exactOptional(),
    Zahlungen: z.array(ZahlungSchema).exactOptional(),
  })
  .meta({
    description:
      'The `Beleg` to be signed by the "Signaturerstellungseinheit" and stored in the "Datenerfassungsprotokoll".',
  })

export type Belegdaten = z.infer<typeof BelegdatenSchema>

export const BelegformatSchema = z.object({ Belege: z.array(BelegSchema).exactOptional() })

export type Belegformat = z.infer<typeof BelegformatSchema>

export const ExportformatSchema = z.object({
  'Belege-Gruppe': z
    .array(
      z.object({
        'Belege-kompakt': z.array(z.base64()).min(1),
        Signaturzertifikat: z.base64(),
        Zertifizierungsstellen: z.array(z.base64()).min(1),
      }),
    )
    .min(1)
    .exactOptional(),
})

export type Exportformat = z.infer<typeof ExportformatSchema>

export const BelegeSchema = z.intersection(BelegformatSchema, ExportformatSchema)

export type Belege = z.infer<typeof BelegeSchema>

export const MonatsbelegSchema = z.object({
  'Beleg-UUID': z.uuid().exactOptional(),
  'FON-Geprueft-Datum-Uhrzeit': z.string().exactOptional(),
  'FON-Geprueft-Erfolgreich': z.boolean().exactOptional(),
  Jahr: z.int().exactOptional(),
  Monat: z.int().exactOptional(),
})

export type Monatsbeleg = z.infer<typeof MonatsbelegSchema>

export const RegistrierkasseSchema = z.object({
  Benutzerschluessel: z
    .base64()
    .meta({
      description: 'The base64 encoded AES 256 key used for encrypting the "Umsatzzaehler".',
    })
    .exactOptional(),
  'Kassen-ID': z
    .string()
    .meta({
      description: 'The (RKSV) "Kassenidentifikationsnummer" of this particular `Registrierkasse`.',
    })
    .exactOptional(),
  'Signaturerstellungseinheit-UUID': z
    .uuid()
    .meta({ description: 'The `_uuid` of the paired "Signaturerstellungseinheit".' })
    .exactOptional(),
  _href: z
    .url()
    .meta({ description: 'URL of the particular `Registrierkasse` instance.' })
    .exactOptional(),
  _uuid: z
    .string()
    .meta({ description: 'Unique ID of the particular `Registrierkasse` instance.' })
    .exactOptional(),
})

export type Registrierkasse = z.infer<typeof RegistrierkasseSchema>

export const BasicAuthSecurityScheme = {
  description: 'HTTP Basic Authentication.',
  scheme: 'basic',
  type: 'http',
}
export const JwtSecurityScheme = {
  description: 'A JSON Web Token (JWT) used for access control and authorization.',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const getAuthHandler = defineHandler({ response: AuthResultSchema })

export const getBelegeBelegUuidHandler = defineHandler({
  param: z.object({ belegUuid: z.string() }),
  response: BelegSchema,
})

export const getExportCsvRegistrierkassenRegistrierkasseUuidBelegeHandler = defineHandler({
  param: z.object({ registrierkasseUuid: z.string() }),
  query: z.object({
    before: z.string().exactOptional(),
    after: z.string().exactOptional(),
    posten: z.stringbool().exactOptional(),
  }),
})

export const getExportDep131RegistrierkassenRegistrierkasseUuidBelegeHandler = defineHandler({
  param: z.object({ registrierkasseUuid: z.string() }),
  query: z.object({ before: z.string().exactOptional(), after: z.string().exactOptional() }),
})

export const getExportDep7RegistrierkassenRegistrierkasseUuidBelegeHandler = defineHandler({
  param: z.object({ registrierkasseUuid: z.string() }),
  query: z.object({ before: z.string().exactOptional(), after: z.string().exactOptional() }),
})

export const getExportGobdRegistrierkassenRegistrierkasseUuidHandler = defineHandler({
  param: z.object({ registrierkasseUuid: z.string() }),
  query: z.object({ before: z.string().exactOptional(), after: z.string().exactOptional() }),
})

export const getExportHtmlBelegeBelegUuidHandler = defineHandler({
  param: z.object({ belegUuid: z.string() }),
})

export const getExportPdfBelegeBelegUuidHandler = defineHandler({
  param: z.object({ belegUuid: z.string() }),
})

export const getExportQrBelegeBelegUuidHandler = defineHandler({
  param: z.object({ belegUuid: z.string() }),
})

export const getExportThermalPrintBelegeBelegUuidHandler = defineHandler({
  param: z.object({ belegUuid: z.string() }),
  query: z.object({
    qr: z.stringbool().default(true).exactOptional(),
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(42)
      .exactOptional(),
    dialect: z.enum(['escpos', 'escposlite', 'star', 'text']).default('escpos').exactOptional(),
    encoding: z.enum(['raw', 'base64']).default('raw').exactOptional(),
  }),
})

export const getExportXlsRegistrierkassenRegistrierkasseUuidBelegeHandler = defineHandler({
  param: z.object({ registrierkasseUuid: z.string() }),
  query: z.object({ before: z.string().exactOptional(), after: z.string().exactOptional() }),
})

export const getRegistrierkassenRegistrierkasseUuidHandler = defineHandler({
  param: z.object({ registrierkasseUuid: z.string() }),
  response: RegistrierkasseSchema,
})

export const postRegistrierkassenRegistrierkasseUuidAbschlussHandler = defineHandler({
  param: z.object({ registrierkasseUuid: z.string() }),
  json: AbschlussbelegdatenSchema,
})

export const getRegistrierkassenRegistrierkasseUuidBelegeHandler = defineHandler({
  param: z.object({ registrierkasseUuid: z.string() }),
  query: z.object({
    format: z.enum(['export', 'beleg', 'uuidlist']).default('export'),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    before: z.string().exactOptional(),
    after: z.string().exactOptional(),
    gte: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lte: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: BelegeSchema,
})

export const getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidHandler = defineHandler({
  param: z.object({ registrierkasseUuid: z.string(), belegUuid: z.string() }),
  response: BelegSchema,
})

export const putRegistrierkassenRegistrierkasseUuidBelegeBelegUuidHandler = defineHandler({
  param: z.object({ registrierkasseUuid: z.string(), belegUuid: z.string() }),
  json: BelegdatenSchema,
})

export const getRegistrierkassenRegistrierkasseUuidDepHandler = defineHandler({
  param: z.object({ registrierkasseUuid: z.string() }),
})

export const getRegistrierkassenRegistrierkasseUuidMonatsbelegeHandler = defineHandler({
  param: z.object({ registrierkasseUuid: z.string() }),
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    month: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(MonatsbelegSchema),
})
