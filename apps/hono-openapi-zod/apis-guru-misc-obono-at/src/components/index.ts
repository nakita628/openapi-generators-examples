import * as z from 'zod'

export const AbschlussbelegdatenSchema = z
  .object({
    'Abschluss-Beginn-Datum-Uhrzeit': z.string(),
    'Abschluss-Ende-Datum-Uhrzeit': z.string(),
  })
  .meta({ ref: 'Abschlussbelegdaten' })

export type Abschlussbelegdaten = z.infer<typeof AbschlussbelegdatenSchema>

export const AuthResultSchema = z
  .object({
    accessToken: z.string().exactOptional(),
    registrierkasseUuid: z.uuid().exactOptional(),
  })
  .meta({ ref: 'AuthResult' })

export type AuthResult = z.infer<typeof AuthResultSchema>

export const PostenSchema = z
  .object({
    Bezeichnung: z.string(),
    BruttoBetrag: z.int().meta({ description: 'The amount in cents' }),
    'Externer-Beleg-Belegkreis': z.string().exactOptional(),
    'Externer-Beleg-Bezeichnung': z.string().exactOptional(),
    'Externer-Beleg-Referenz': z.string().exactOptional(),
    Menge: z.int(),
    NettoBetrag: z.int().meta({ description: 'The amount in cents' }),
    Satz: z.enum(['NORMAL', 'ERMAESSIGT1', 'ERMAESSIGT2', 'BESONDERS', 'NULL']),
  })
  .meta({ ref: 'Posten' })

export type Posten = z.infer<typeof PostenSchema>

export const RabattSchema = z
  .object({
    'Betrag-Brutto': z.int().meta({ description: 'The amount in cents' }),
    'Betrag-Netto': z.int().meta({ description: 'The amount in cents' }),
    Bezeichnung: z.string(),
    Satz: z.enum(['NORMAL', 'ERMAESSIGT1', 'ERMAESSIGT2', 'BESONDERS', 'NULL']).exactOptional(),
  })
  .meta({ ref: 'Rabatt' })

export type Rabatt = z.infer<typeof RabattSchema>

export const ZahlungSchema = z
  .object({
    Betrag: z.int().meta({ description: 'The amount in cents' }),
    Bezeichnung: z.string(),
    Referenz: z.string().exactOptional(),
  })
  .meta({ ref: 'Zahlung' })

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
  .meta({ ref: 'SignierteBelegdaten' })

export type SignierteBelegdaten = z.infer<typeof SignierteBelegdatenSchema>

export const BelegSchema = z
  .object({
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
        description:
          'The `_uuid` of the `Signaturerstellungseinheit` that has signed this `Beleg`.',
      })
      .exactOptional(),
    _href: z.url().meta({ description: 'URL of the particular `Beleg` instance.' }).exactOptional(),
    _uuid: z
      .string()
      .meta({ description: 'Unique ID of the particular `Beleg` instance.' })
      .exactOptional(),
  })
  .meta({ ref: 'Beleg' })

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
  .meta({ ref: 'Belegdaten' })

export type Belegdaten = z.infer<typeof BelegdatenSchema>

export const BelegformatSchema = z
  .object({ Belege: z.array(BelegSchema).exactOptional() })
  .meta({ ref: 'Belegformat' })

export type Belegformat = z.infer<typeof BelegformatSchema>

export const ExportformatSchema = z
  .object({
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
  .meta({ ref: 'Exportformat' })

export type Exportformat = z.infer<typeof ExportformatSchema>

export const BelegeSchema = z
  .intersection(BelegformatSchema, ExportformatSchema)
  .meta({ ref: 'Belege' })

export type Belege = z.infer<typeof BelegeSchema>

export const MonatsbelegSchema = z
  .object({
    'Beleg-UUID': z.uuid().exactOptional(),
    'FON-Geprueft-Datum-Uhrzeit': z.string().exactOptional(),
    'FON-Geprueft-Erfolgreich': z.boolean().exactOptional(),
    Jahr: z.int().exactOptional(),
    Monat: z.int().exactOptional(),
  })
  .meta({ ref: 'Monatsbeleg' })

export type Monatsbeleg = z.infer<typeof MonatsbelegSchema>

export const RegistrierkasseSchema = z
  .object({
    Benutzerschluessel: z
      .base64()
      .meta({
        description: 'The base64 encoded AES 256 key used for encrypting the "Umsatzzaehler".',
      })
      .exactOptional(),
    'Kassen-ID': z
      .string()
      .meta({
        description:
          'The (RKSV) "Kassenidentifikationsnummer" of this particular `Registrierkasse`.',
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
  .meta({ ref: 'Registrierkasse' })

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
