import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AbschlussbelegdatenSchema = Schema.Struct({
  'Abschluss-Beginn-Datum-Uhrzeit': Schema.String,
  'Abschluss-Ende-Datum-Uhrzeit': Schema.String,
})

export type Abschlussbelegdaten = Schema.Schema.Type<typeof AbschlussbelegdatenSchema>

export const AuthResultSchema = Schema.Struct({
  accessToken: Schema.optionalKey(Schema.String),
  registrierkasseUuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type AuthResult = Schema.Schema.Type<typeof AuthResultSchema>

export const PostenSchema = Schema.Struct({
  Bezeichnung: Schema.String,
  BruttoBetrag: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount in cents',
  }),
  'Externer-Beleg-Belegkreis': Schema.optionalKey(Schema.String),
  'Externer-Beleg-Bezeichnung': Schema.optionalKey(Schema.String),
  'Externer-Beleg-Referenz': Schema.optionalKey(Schema.String),
  Menge: Schema.Number.check(Schema.isInt()),
  NettoBetrag: Schema.Number.check(Schema.isInt()).annotate({ description: 'The amount in cents' }),
  Satz: Schema.Literals(['NORMAL', 'ERMAESSIGT1', 'ERMAESSIGT2', 'BESONDERS', 'NULL']),
})

export type Posten = Schema.Schema.Type<typeof PostenSchema>

export const RabattSchema = Schema.Struct({
  'Betrag-Brutto': Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount in cents',
  }),
  'Betrag-Netto': Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount in cents',
  }),
  Bezeichnung: Schema.String,
  Satz: Schema.optionalKey(
    Schema.Literals(['NORMAL', 'ERMAESSIGT1', 'ERMAESSIGT2', 'BESONDERS', 'NULL']),
  ),
})

export type Rabatt = Schema.Schema.Type<typeof RabattSchema>

export const ZahlungSchema = Schema.Struct({
  Betrag: Schema.Number.check(Schema.isInt()).annotate({ description: 'The amount in cents' }),
  Bezeichnung: Schema.String,
  Referenz: Schema.optionalKey(Schema.String),
})

export type Zahlung = Schema.Schema.Type<typeof ZahlungSchema>

export const SignierteBelegdatenSchema = Schema.Struct({
  'Beleg-Datum-Uhrzeit': Schema.optionalKey(Schema.String),
  Belegnummer: Schema.optionalKey(Schema.String),
  'Betrag-Brutto': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  'Betrag-Netto': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  'Betrag-Satz-Besonders-Brutto': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The total amount in cents' }),
  ),
  'Betrag-Satz-Besonders-Netto': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The total amount in cents' }),
  ),
  'Betrag-Satz-Ermaessigt-1-Brutto': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The total amount in cents' }),
  ),
  'Betrag-Satz-Ermaessigt-1-Netto': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The total amount in cents' }),
  ),
  'Betrag-Satz-Ermaessigt-2-Brutto': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The total amount in cents' }),
  ),
  'Betrag-Satz-Ermaessigt-2-Netto': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The total amount in cents' }),
  ),
  'Betrag-Satz-Normal-Brutto': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The total amount in cents' }),
  ),
  'Betrag-Satz-Normal-Netto': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The total amount in cents' }),
  ),
  'Betrag-Satz-Null-Brutto': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The total amount in cents' }),
  ),
  'Betrag-Satz-Null-Netto': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The total amount in cents' }),
  ),
  'Externer-Beleg-Belegkreis': Schema.optionalKey(Schema.String),
  'Externer-Beleg-Bezeichnung': Schema.optionalKey(Schema.String),
  'Externer-Beleg-Referenz': Schema.optionalKey(Schema.String),
  'Kassen-ID': Schema.optionalKey(Schema.String),
  Kunde: Schema.optionalKey(Schema.String),
  Notizen: Schema.optionalKey(Schema.Array(Schema.String)),
  Posten: Schema.optionalKey(Schema.Array(PostenSchema)),
  Rabatte: Schema.optionalKey(Schema.Array(RabattSchema)),
  Storno: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Storno?' })),
  'Storno-Beleg-UUID': Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The `Beleg-UUID` property of the `Beleg` to be cancelled',
    }),
  ),
  'Storno-Text': Schema.optionalKey(Schema.String),
  Training: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Training?' })),
  'Unternehmen-Adresse1': Schema.optionalKey(Schema.String),
  'Unternehmen-Adresse2': Schema.optionalKey(Schema.String),
  'Unternehmen-Fusszeile': Schema.optionalKey(Schema.String),
  'Unternehmen-ID': Schema.optionalKey(Schema.String),
  'Unternehmen-ID-Typ': Schema.optionalKey(Schema.Literals(['steuernummer', 'uid', 'gln'])),
  'Unternehmen-Kopfzeile': Schema.optionalKey(Schema.String),
  'Unternehmen-Name': Schema.optionalKey(Schema.String),
  'Unternehmen-Ort': Schema.optionalKey(Schema.String),
  'Unternehmen-PLZ': Schema.optionalKey(Schema.String),
  Zahlungen: Schema.optionalKey(Schema.Array(ZahlungSchema)),
  'Zertifikat-Seriennummer': Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'The complete `Beleg` that has been signed by the "Signaturerstellungseinheit" and stored in the "Datenerfassungsprotokoll".',
})

export type SignierteBelegdaten = Schema.Schema.Type<typeof SignierteBelegdatenSchema>

export const BelegSchema = Schema.Struct({
  'Beleg-Codes': Schema.optionalKey(Schema.Array(Schema.String)),
  'Beleg-Typen': Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'Belegkreisinitialisierung',
        'Kassenbericht',
        'Monatsabschluss',
        'Startbeleg',
        'Storno',
        'Systembeleg',
        'Training',
      ]),
    ),
  ),
  Belegdaten: Schema.optionalKey(SignierteBelegdatenSchema),
  JWS: Schema.optionalKey(
    Schema.String.annotate({ description: 'The signed `Beleg` as a JWS signature token.' }),
  ),
  QR: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The portion of the `JWS` token to be used for generating QR codes.',
    }),
  ),
  'QR-Link': Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'A hyperlink that retrieves the `QR` data.',
    }),
  ),
  'Registrierkasse-UUID': Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The `_uuid` of the `Registrierkasse` that has issued this `Beleg`.',
    }),
  ),
  'Signaturerstellungseinheit-UUID': Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The `_uuid` of the `Signaturerstellungseinheit` that has signed this `Beleg`.',
    }),
  ),
  _href: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL of the particular `Beleg` instance.',
    }),
  ),
  _uuid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique ID of the particular `Beleg` instance.' }),
  ),
})

export type Beleg = Schema.Schema.Type<typeof BelegSchema>

export const BelegdatenSchema = Schema.Struct({
  'Externer-Beleg-Belegkreis': Schema.optionalKey(Schema.String),
  'Externer-Beleg-Bezeichnung': Schema.optionalKey(Schema.String),
  'Externer-Beleg-Referenz': Schema.optionalKey(Schema.String),
  Kunde: Schema.optionalKey(Schema.String),
  Notizen: Schema.optionalKey(Schema.Array(Schema.String)),
  Posten: Schema.optionalKey(Schema.Array(PostenSchema)),
  Rabatte: Schema.optionalKey(Schema.Array(RabattSchema)),
  Storno: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Storno?' })),
  'Storno-Beleg-UUID': Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The `Beleg-UUID` property of the `Beleg` to be cancelled',
    }),
  ),
  'Storno-Text': Schema.optionalKey(Schema.String),
  Training: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Training?' })),
  'Unternehmen-Adresse1': Schema.optionalKey(Schema.String),
  'Unternehmen-Adresse2': Schema.optionalKey(Schema.String),
  'Unternehmen-Fusszeile': Schema.optionalKey(Schema.String),
  'Unternehmen-ID': Schema.optionalKey(Schema.String),
  'Unternehmen-ID-Typ': Schema.optionalKey(Schema.Literals(['steuernummer', 'uid', 'gln'])),
  'Unternehmen-Kopfzeile': Schema.optionalKey(Schema.String),
  'Unternehmen-Name': Schema.optionalKey(Schema.String),
  'Unternehmen-Ort': Schema.optionalKey(Schema.String),
  'Unternehmen-PLZ': Schema.optionalKey(Schema.String),
  Zahlungen: Schema.optionalKey(Schema.Array(ZahlungSchema)),
}).annotate({
  description:
    'The `Beleg` to be signed by the "Signaturerstellungseinheit" and stored in the "Datenerfassungsprotokoll".',
})

export type Belegdaten = Schema.Schema.Type<typeof BelegdatenSchema>

export const BelegformatSchema = Schema.Struct({
  Belege: Schema.optionalKey(Schema.Array(BelegSchema)),
})

export type Belegformat = Schema.Schema.Type<typeof BelegformatSchema>

export const ExportformatSchema = Schema.Struct({
  'Belege-Gruppe': Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        'Belege-kompakt': Schema.Array(Schema.String.check(Schema.isBase64())).check(
          Schema.isMinLength(1),
        ),
        Signaturzertifikat: Schema.String.check(Schema.isBase64()),
        Zertifizierungsstellen: Schema.Array(Schema.String.check(Schema.isBase64())).check(
          Schema.isMinLength(1),
        ),
      }),
    ).check(Schema.isMinLength(1)),
  ),
})

export type Exportformat = Schema.Schema.Type<typeof ExportformatSchema>

export const BelegeSchema = (() => {
  const M0 = BelegformatSchema
  const M1 = ExportformatSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Belege = Schema.Schema.Type<typeof BelegeSchema>

export const MonatsbelegSchema = Schema.Struct({
  'Beleg-UUID': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  'FON-Geprueft-Datum-Uhrzeit': Schema.optionalKey(Schema.String),
  'FON-Geprueft-Erfolgreich': Schema.optionalKey(Schema.Boolean),
  Jahr: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Monat: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Monatsbeleg = Schema.Schema.Type<typeof MonatsbelegSchema>

export const RegistrierkasseSchema = Schema.Struct({
  Benutzerschluessel: Schema.optionalKey(
    Schema.String.check(Schema.isBase64()).annotate({
      description: 'The base64 encoded AES 256 key used for encrypting the "Umsatzzaehler".',
    }),
  ),
  'Kassen-ID': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The (RKSV) "Kassenidentifikationsnummer" of this particular `Registrierkasse`.',
    }),
  ),
  'Signaturerstellungseinheit-UUID': Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The `_uuid` of the paired "Signaturerstellungseinheit".',
    }),
  ),
  _href: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL of the particular `Registrierkasse` instance.',
    }),
  ),
  _uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique ID of the particular `Registrierkasse` instance.',
    }),
  ),
})

export type Registrierkasse = Schema.Schema.Type<typeof RegistrierkasseSchema>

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
  response: Schema.toStandardSchemaV1(AuthResultSchema),
})

export const getBelegeBelegUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ belegUuid: Schema.String })),
  response: Schema.toStandardSchemaV1(BelegSchema),
})

export const getExportCsvRegistrierkassenRegistrierkasseUuidBelegeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      before: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      posten: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getExportDep131RegistrierkassenRegistrierkasseUuidBelegeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      before: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getExportDep7RegistrierkassenRegistrierkasseUuidBelegeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      before: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getExportGobdRegistrierkassenRegistrierkasseUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      before: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getExportHtmlBelegeBelegUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ belegUuid: Schema.String })),
})

export const getExportPdfBelegeBelegUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ belegUuid: Schema.String })),
})

export const getExportQrBelegeBelegUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ belegUuid: Schema.String })),
})

export const getExportThermalPrintBelegeBelegUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ belegUuid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      qr: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(42))),
      dialect: Schema.Literals(['escpos', 'escposlite', 'star', 'text']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('escpos')),
      ),
      encoding: Schema.Literals(['raw', 'base64']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('raw')),
      ),
    }),
  ),
})

export const getExportXlsRegistrierkassenRegistrierkasseUuidBelegeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      before: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getRegistrierkassenRegistrierkasseUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
  response: Schema.toStandardSchemaV1(RegistrierkasseSchema),
})

export const postRegistrierkassenRegistrierkasseUuidAbschlussHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
  json: Schema.toStandardSchemaV1(AbschlussbelegdatenSchema),
})

export const getRegistrierkassenRegistrierkasseUuidBelegeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['export', 'beleg', 'uuidlist']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('export')),
      ),
      order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('asc')),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      before: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      gte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BelegeSchema),
})

export const getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ registrierkasseUuid: Schema.String, belegUuid: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(BelegSchema),
})

export const putRegistrierkassenRegistrierkasseUuidBelegeBelegUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ registrierkasseUuid: Schema.String, belegUuid: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(BelegdatenSchema),
})

export const getRegistrierkassenRegistrierkasseUuidDepHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
})

export const getRegistrierkassenRegistrierkasseUuidMonatsbelegeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      month: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MonatsbelegSchema)),
})
