import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AbschlussbelegdatenSchema = type({
  'Abschluss-Beginn-Datum-Uhrzeit': 'string',
  'Abschluss-Ende-Datum-Uhrzeit': 'string',
})

export type Abschlussbelegdaten = typeof AbschlussbelegdatenSchema.infer

export const AuthResultSchema = type({
  'accessToken?': 'string',
  'registrierkasseUuid?': 'string.uuid',
})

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
})

export type Posten = typeof PostenSchema.infer

export const RabattSchema = type({
  'Betrag-Brutto': type('number.integer').describe('The amount in cents'),
  'Betrag-Netto': type('number.integer').describe('The amount in cents'),
  Bezeichnung: 'string',
  'Satz?': "'NORMAL' | 'ERMAESSIGT1' | 'ERMAESSIGT2' | 'BESONDERS' | 'NULL'",
})

export type Rabatt = typeof RabattSchema.infer

export const ZahlungSchema = type({
  Betrag: type('number.integer').describe('The amount in cents'),
  Bezeichnung: 'string',
  'Referenz?': 'string',
})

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
}).describe(
  'The complete `Beleg` that has been signed by the "Signaturerstellungseinheit" and stored in the "Datenerfassungsprotokoll".',
)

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
})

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
}).describe(
  'The `Beleg` to be signed by the "Signaturerstellungseinheit" and stored in the "Datenerfassungsprotokoll".',
)

export type Belegdaten = typeof BelegdatenSchema.infer

export const BelegformatSchema = type({ 'Belege?': type(BelegSchema).array() })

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
})

export type Exportformat = typeof ExportformatSchema.infer

export const BelegeSchema = type(BelegformatSchema).and(ExportformatSchema)

export type Belege = typeof BelegeSchema.infer

export const MonatsbelegSchema = type({
  'Beleg-UUID?': 'string.uuid',
  'FON-Geprueft-Datum-Uhrzeit?': 'string',
  'FON-Geprueft-Erfolgreich?': 'boolean',
  'Jahr?': 'number.integer',
  'Monat?': 'number.integer',
})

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
})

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

export const getAuthHandler = defineHandler({
  response: { '~standard': AuthResultSchema['~standard'] },
})

export const getBelegeBelegUuidHandler = defineHandler({
  param: { '~standard': type({ belegUuid: 'string' })['~standard'] },
  response: { '~standard': BelegSchema['~standard'] },
})

export const getExportCsvRegistrierkassenRegistrierkasseUuidBelegeHandler = defineHandler({
  param: { '~standard': type({ registrierkasseUuid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'before?': 'string',
      'after?': 'string',
      'posten?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getExportDep131RegistrierkassenRegistrierkasseUuidBelegeHandler = defineHandler({
  param: { '~standard': type({ registrierkasseUuid: 'string' })['~standard'] },
  query: { '~standard': type({ 'before?': 'string', 'after?': 'string' })['~standard'] },
})

export const getExportDep7RegistrierkassenRegistrierkasseUuidBelegeHandler = defineHandler({
  param: { '~standard': type({ registrierkasseUuid: 'string' })['~standard'] },
  query: { '~standard': type({ 'before?': 'string', 'after?': 'string' })['~standard'] },
})

export const getExportGobdRegistrierkassenRegistrierkasseUuidHandler = defineHandler({
  param: { '~standard': type({ registrierkasseUuid: 'string' })['~standard'] },
  query: { '~standard': type({ 'before?': 'string', 'after?': 'string' })['~standard'] },
})

export const getExportHtmlBelegeBelegUuidHandler = defineHandler({
  param: { '~standard': type({ belegUuid: 'string' })['~standard'] },
})

export const getExportPdfBelegeBelegUuidHandler = defineHandler({
  param: { '~standard': type({ belegUuid: 'string' })['~standard'] },
})

export const getExportQrBelegeBelegUuidHandler = defineHandler({
  param: { '~standard': type({ belegUuid: 'string' })['~standard'] },
})

export const getExportThermalPrintBelegeBelegUuidHandler = defineHandler({
  param: { '~standard': type({ belegUuid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'qr?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'dialect?': "'escpos' | 'escposlite' | 'star' | 'text'",
      'encoding?': "'raw' | 'base64'",
    })['~standard'],
  },
})

export const getExportXlsRegistrierkassenRegistrierkasseUuidBelegeHandler = defineHandler({
  param: { '~standard': type({ registrierkasseUuid: 'string' })['~standard'] },
  query: { '~standard': type({ 'before?': 'string', 'after?': 'string' })['~standard'] },
})

export const getRegistrierkassenRegistrierkasseUuidHandler = defineHandler({
  param: { '~standard': type({ registrierkasseUuid: 'string' })['~standard'] },
  response: { '~standard': RegistrierkasseSchema['~standard'] },
})

export const postRegistrierkassenRegistrierkasseUuidAbschlussHandler = defineHandler({
  param: { '~standard': type({ registrierkasseUuid: 'string' })['~standard'] },
  json: { '~standard': AbschlussbelegdatenSchema['~standard'] },
})

export const getRegistrierkassenRegistrierkasseUuidBelegeHandler = defineHandler({
  param: { '~standard': type({ registrierkasseUuid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      format: "'export' | 'beleg' | 'uuidlist'",
      'order?': "'asc' | 'desc'",
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': 'string',
      'after?': 'string',
      'gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BelegeSchema['~standard'] },
})

export const getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidHandler = defineHandler({
  param: { '~standard': type({ registrierkasseUuid: 'string', belegUuid: 'string' })['~standard'] },
  response: { '~standard': BelegSchema['~standard'] },
})

export const putRegistrierkassenRegistrierkasseUuidBelegeBelegUuidHandler = defineHandler({
  param: { '~standard': type({ registrierkasseUuid: 'string', belegUuid: 'string' })['~standard'] },
  json: { '~standard': BelegdatenSchema['~standard'] },
})

export const getRegistrierkassenRegistrierkasseUuidDepHandler = defineHandler({
  param: { '~standard': type({ registrierkasseUuid: 'string' })['~standard'] },
})

export const getRegistrierkassenRegistrierkasseUuidMonatsbelegeHandler = defineHandler({
  param: { '~standard': type({ registrierkasseUuid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(MonatsbelegSchema).array()['~standard'] },
})
