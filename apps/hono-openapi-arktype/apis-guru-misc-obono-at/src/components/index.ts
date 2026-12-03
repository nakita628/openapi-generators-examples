import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AbschlussbelegdatenSchema = type({
  'Abschluss-Beginn-Datum-Uhrzeit': 'string',
  'Abschluss-Ende-Datum-Uhrzeit': 'string',
}).configure({ ref: 'Abschlussbelegdaten' })

export type Abschlussbelegdaten = typeof AbschlussbelegdatenSchema.infer

export const AuthResultSchema = type({
  'accessToken?': 'string',
  'registrierkasseUuid?': 'string.uuid',
}).configure({ ref: 'AuthResult' })

export type AuthResult = typeof AuthResultSchema.infer

export const PostenSchema = type({
  Bezeichnung: 'string',
  BruttoBetrag: type('number.integer').describe('The amount in cents'),
  'Externer-Beleg-Belegkreis?': 'string',
  'Externer-Beleg-Bezeichnung?': 'string',
  'Externer-Beleg-Referenz?': 'string',
  Menge: 'number.integer',
  NettoBetrag: type('number.integer').describe('The amount in cents'),
  Satz: "'NORMAL' | 'ERMAESSIGT1' | 'ERMAESSIGT2' | 'BESONDERS' | 'NULL'",
}).configure({ ref: 'Posten' })

export type Posten = typeof PostenSchema.infer

export const RabattSchema = type({
  'Betrag-Brutto': type('number.integer').describe('The amount in cents'),
  'Betrag-Netto': type('number.integer').describe('The amount in cents'),
  Bezeichnung: 'string',
  'Satz?': "'NORMAL' | 'ERMAESSIGT1' | 'ERMAESSIGT2' | 'BESONDERS' | 'NULL'",
}).configure({ ref: 'Rabatt' })

export type Rabatt = typeof RabattSchema.infer

export const ZahlungSchema = type({
  Betrag: type('number.integer').describe('The amount in cents'),
  Bezeichnung: 'string',
  'Referenz?': 'string',
}).configure({ ref: 'Zahlung' })

export type Zahlung = typeof ZahlungSchema.infer

export const SignierteBelegdatenSchema = type({
  'Beleg-Datum-Uhrzeit?': 'string',
  'Belegnummer?': 'string',
  'Betrag-Brutto?': 'number.integer',
  'Betrag-Netto?': 'number.integer',
  'Betrag-Satz-Besonders-Brutto?': type('number.integer').describe('The total amount in cents'),
  'Betrag-Satz-Besonders-Netto?': type('number.integer').describe('The total amount in cents'),
  'Betrag-Satz-Ermaessigt-1-Brutto?': type('number.integer').describe('The total amount in cents'),
  'Betrag-Satz-Ermaessigt-1-Netto?': type('number.integer').describe('The total amount in cents'),
  'Betrag-Satz-Ermaessigt-2-Brutto?': type('number.integer').describe('The total amount in cents'),
  'Betrag-Satz-Ermaessigt-2-Netto?': type('number.integer').describe('The total amount in cents'),
  'Betrag-Satz-Normal-Brutto?': type('number.integer').describe('The total amount in cents'),
  'Betrag-Satz-Normal-Netto?': type('number.integer').describe('The total amount in cents'),
  'Betrag-Satz-Null-Brutto?': type('number.integer').describe('The total amount in cents'),
  'Betrag-Satz-Null-Netto?': type('number.integer').describe('The total amount in cents'),
  'Externer-Beleg-Belegkreis?': 'string',
  'Externer-Beleg-Bezeichnung?': 'string',
  'Externer-Beleg-Referenz?': 'string',
  'Kassen-ID?': 'string',
  'Kunde?': 'string',
  'Notizen?': 'string[]',
  'Posten?': type(PostenSchema).array(),
  'Rabatte?': type(RabattSchema).array(),
  'Storno?': type('boolean').describe('Storno?'),
  'Storno-Beleg-UUID?': type('string.uuid').describe(
    'The `Beleg-UUID` property of the `Beleg` to be cancelled',
  ),
  'Storno-Text?': 'string',
  'Training?': type('boolean').describe('Training?'),
  'Unternehmen-Adresse1?': 'string',
  'Unternehmen-Adresse2?': 'string',
  'Unternehmen-Fusszeile?': 'string',
  'Unternehmen-ID?': 'string',
  'Unternehmen-ID-Typ?': "'steuernummer' | 'uid' | 'gln'",
  'Unternehmen-Kopfzeile?': 'string',
  'Unternehmen-Name?': 'string',
  'Unternehmen-Ort?': 'string',
  'Unternehmen-PLZ?': 'string',
  'Zahlungen?': type(ZahlungSchema).array(),
  'Zertifikat-Seriennummer?': 'string',
})
  .describe(
    'The complete `Beleg` that has been signed by the "Signaturerstellungseinheit" and stored in the "Datenerfassungsprotokoll".',
  )
  .configure({ ref: 'SignierteBelegdaten' })

export type SignierteBelegdaten = typeof SignierteBelegdatenSchema.infer

export const BelegSchema = type({
  'Beleg-Codes?': 'string[]',
  'Beleg-Typen?': type(
    "'Belegkreisinitialisierung' | 'Kassenbericht' | 'Monatsabschluss' | 'Startbeleg' | 'Storno' | 'Systembeleg' | 'Training'",
  ).array(),
  'Belegdaten?': SignierteBelegdatenSchema,
  'JWS?': type('string').describe('The signed `Beleg` as a JWS signature token.'),
  'QR?': type('string').describe(
    'The portion of the `JWS` token to be used for generating QR codes.',
  ),
  'QR-Link?': type('string.url').describe('A hyperlink that retrieves the `QR` data.'),
  'Registrierkasse-UUID?': type('string.uuid').describe(
    'The `_uuid` of the `Registrierkasse` that has issued this `Beleg`.',
  ),
  'Signaturerstellungseinheit-UUID?': type('string.uuid').describe(
    'The `_uuid` of the `Signaturerstellungseinheit` that has signed this `Beleg`.',
  ),
  '_href?': type('string.url').describe('URL of the particular `Beleg` instance.'),
  '_uuid?': type('string').describe('Unique ID of the particular `Beleg` instance.'),
}).configure({ ref: 'Beleg' })

export type Beleg = typeof BelegSchema.infer

export const BelegdatenSchema = type({
  'Externer-Beleg-Belegkreis?': 'string',
  'Externer-Beleg-Bezeichnung?': 'string',
  'Externer-Beleg-Referenz?': 'string',
  'Kunde?': 'string',
  'Notizen?': 'string[]',
  'Posten?': type(PostenSchema).array(),
  'Rabatte?': type(RabattSchema).array(),
  'Storno?': type('boolean').describe('Storno?'),
  'Storno-Beleg-UUID?': type('string.uuid').describe(
    'The `Beleg-UUID` property of the `Beleg` to be cancelled',
  ),
  'Storno-Text?': 'string',
  'Training?': type('boolean').describe('Training?'),
  'Unternehmen-Adresse1?': 'string',
  'Unternehmen-Adresse2?': 'string',
  'Unternehmen-Fusszeile?': 'string',
  'Unternehmen-ID?': 'string',
  'Unternehmen-ID-Typ?': "'steuernummer' | 'uid' | 'gln'",
  'Unternehmen-Kopfzeile?': 'string',
  'Unternehmen-Name?': 'string',
  'Unternehmen-Ort?': 'string',
  'Unternehmen-PLZ?': 'string',
  'Zahlungen?': type(ZahlungSchema).array(),
})
  .describe(
    'The `Beleg` to be signed by the "Signaturerstellungseinheit" and stored in the "Datenerfassungsprotokoll".',
  )
  .configure({ ref: 'Belegdaten' })

export type Belegdaten = typeof BelegdatenSchema.infer

export const BelegformatSchema = type({ 'Belege?': type(BelegSchema).array() }).configure({
  ref: 'Belegformat',
})

export type Belegformat = typeof BelegformatSchema.infer

export const ExportformatSchema = type({
  'Belege-Gruppe?': type(
    type(
      type({
        'Belege-kompakt': type('string.base64[]').and(type('unknown[] >= 1')),
        Signaturzertifikat: 'string.base64',
        Zertifizierungsstellen: type('string.base64[]').and(type('unknown[] >= 1')),
      }),
    ).array(),
  ).and(type('unknown[] >= 1')),
}).configure({ ref: 'Exportformat' })

export type Exportformat = typeof ExportformatSchema.infer

export const BelegeSchema = type(BelegformatSchema)
  .and(ExportformatSchema)
  .configure({ ref: 'Belege' })

export type Belege = typeof BelegeSchema.infer

export const MonatsbelegSchema = type({
  'Beleg-UUID?': 'string.uuid',
  'FON-Geprueft-Datum-Uhrzeit?': 'string',
  'FON-Geprueft-Erfolgreich?': 'boolean',
  'Jahr?': 'number.integer',
  'Monat?': 'number.integer',
}).configure({ ref: 'Monatsbeleg' })

export type Monatsbeleg = typeof MonatsbelegSchema.infer

export const RegistrierkasseSchema = type({
  'Benutzerschluessel?': type('string.base64').describe(
    'The base64 encoded AES 256 key used for encrypting the "Umsatzzaehler".',
  ),
  'Kassen-ID?': type('string').describe(
    'The (RKSV) "Kassenidentifikationsnummer" of this particular `Registrierkasse`.',
  ),
  'Signaturerstellungseinheit-UUID?': type('string.uuid').describe(
    'The `_uuid` of the paired "Signaturerstellungseinheit".',
  ),
  '_href?': type('string.url').describe('URL of the particular `Registrierkasse` instance.'),
  '_uuid?': type('string').describe('Unique ID of the particular `Registrierkasse` instance.'),
}).configure({ ref: 'Registrierkasse' })

export type Registrierkasse = typeof RegistrierkasseSchema.infer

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
