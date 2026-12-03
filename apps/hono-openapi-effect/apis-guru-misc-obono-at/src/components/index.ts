import { Effect, Schema } from 'effect'

export const AbschlussbelegdatenSchema = Schema.Struct({
  'Abschluss-Beginn-Datum-Uhrzeit': Schema.String,
  'Abschluss-Ende-Datum-Uhrzeit': Schema.String,
}).annotate({ identifier: 'Abschlussbelegdaten' })

export type Abschlussbelegdaten = Schema.Schema.Type<typeof AbschlussbelegdatenSchema>

export const AuthResultSchema = Schema.Struct({
  accessToken: Schema.optionalKey(Schema.String),
  registrierkasseUuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'AuthResult' })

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
}).annotate({ identifier: 'Posten' })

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
}).annotate({ identifier: 'Rabatt' })

export type Rabatt = Schema.Schema.Type<typeof RabattSchema>

export const ZahlungSchema = Schema.Struct({
  Betrag: Schema.Number.check(Schema.isInt()).annotate({ description: 'The amount in cents' }),
  Bezeichnung: Schema.String,
  Referenz: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Zahlung' })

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
})
  .annotate({
    description:
      'The complete `Beleg` that has been signed by the "Signaturerstellungseinheit" and stored in the "Datenerfassungsprotokoll".',
  })
  .annotate({ identifier: 'SignierteBelegdaten' })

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
}).annotate({ identifier: 'Beleg' })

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
})
  .annotate({
    description:
      'The `Beleg` to be signed by the "Signaturerstellungseinheit" and stored in the "Datenerfassungsprotokoll".',
  })
  .annotate({ identifier: 'Belegdaten' })

export type Belegdaten = Schema.Schema.Type<typeof BelegdatenSchema>

export const BelegformatSchema = Schema.Struct({
  Belege: Schema.optionalKey(Schema.Array(BelegSchema)),
}).annotate({ identifier: 'Belegformat' })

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
}).annotate({ identifier: 'Exportformat' })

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
})().annotate({ identifier: 'Belege' })

export type Belege = Schema.Schema.Type<typeof BelegeSchema>

export const MonatsbelegSchema = Schema.Struct({
  'Beleg-UUID': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  'FON-Geprueft-Datum-Uhrzeit': Schema.optionalKey(Schema.String),
  'FON-Geprueft-Erfolgreich': Schema.optionalKey(Schema.Boolean),
  Jahr: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Monat: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Monatsbeleg' })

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
}).annotate({ identifier: 'Registrierkasse' })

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
