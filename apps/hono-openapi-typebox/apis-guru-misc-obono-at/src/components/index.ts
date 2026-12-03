import { Type, type Static } from 'typebox'

export const AbschlussbelegdatenSchema = Type.Object(
  {
    'Abschluss-Beginn-Datum-Uhrzeit': Type.String(),
    'Abschluss-Ende-Datum-Uhrzeit': Type.String(),
  },
  { ref: 'Abschlussbelegdaten' },
)

export type Abschlussbelegdaten = Static<typeof AbschlussbelegdatenSchema>

export const AuthResultSchema = Type.Object(
  {
    accessToken: Type.Optional(Type.String()),
    registrierkasseUuid: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'AuthResult' },
)

export type AuthResult = Static<typeof AuthResultSchema>

export const PostenSchema = Type.Object(
  {
    Bezeichnung: Type.String(),
    BruttoBetrag: Type.Integer({ description: 'The amount in cents' }),
    'Externer-Beleg-Belegkreis': Type.Optional(Type.String()),
    'Externer-Beleg-Bezeichnung': Type.Optional(Type.String()),
    'Externer-Beleg-Referenz': Type.Optional(Type.String()),
    Menge: Type.Integer(),
    NettoBetrag: Type.Integer({ description: 'The amount in cents' }),
    Satz: Type.Union([
      Type.Literal('NORMAL'),
      Type.Literal('ERMAESSIGT1'),
      Type.Literal('ERMAESSIGT2'),
      Type.Literal('BESONDERS'),
      Type.Literal('NULL'),
    ]),
  },
  { ref: 'Posten' },
)

export type Posten = Static<typeof PostenSchema>

export const RabattSchema = Type.Object(
  {
    'Betrag-Brutto': Type.Integer({ description: 'The amount in cents' }),
    'Betrag-Netto': Type.Integer({ description: 'The amount in cents' }),
    Bezeichnung: Type.String(),
    Satz: Type.Optional(
      Type.Union([
        Type.Literal('NORMAL'),
        Type.Literal('ERMAESSIGT1'),
        Type.Literal('ERMAESSIGT2'),
        Type.Literal('BESONDERS'),
        Type.Literal('NULL'),
      ]),
    ),
  },
  { ref: 'Rabatt' },
)

export type Rabatt = Static<typeof RabattSchema>

export const ZahlungSchema = Type.Object(
  {
    Betrag: Type.Integer({ description: 'The amount in cents' }),
    Bezeichnung: Type.String(),
    Referenz: Type.Optional(Type.String()),
  },
  { ref: 'Zahlung' },
)

export type Zahlung = Static<typeof ZahlungSchema>

export const SignierteBelegdatenSchema = Type.Object(
  {
    'Beleg-Datum-Uhrzeit': Type.Optional(Type.String()),
    Belegnummer: Type.Optional(Type.String()),
    'Betrag-Brutto': Type.Optional(Type.Integer()),
    'Betrag-Netto': Type.Optional(Type.Integer()),
    'Betrag-Satz-Besonders-Brutto': Type.Optional(
      Type.Integer({ description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Besonders-Netto': Type.Optional(
      Type.Integer({ description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Ermaessigt-1-Brutto': Type.Optional(
      Type.Integer({ description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Ermaessigt-1-Netto': Type.Optional(
      Type.Integer({ description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Ermaessigt-2-Brutto': Type.Optional(
      Type.Integer({ description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Ermaessigt-2-Netto': Type.Optional(
      Type.Integer({ description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Normal-Brutto': Type.Optional(
      Type.Integer({ description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Normal-Netto': Type.Optional(
      Type.Integer({ description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Null-Brutto': Type.Optional(
      Type.Integer({ description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Null-Netto': Type.Optional(
      Type.Integer({ description: 'The total amount in cents' }),
    ),
    'Externer-Beleg-Belegkreis': Type.Optional(Type.String()),
    'Externer-Beleg-Bezeichnung': Type.Optional(Type.String()),
    'Externer-Beleg-Referenz': Type.Optional(Type.String()),
    'Kassen-ID': Type.Optional(Type.String()),
    Kunde: Type.Optional(Type.String()),
    Notizen: Type.Optional(Type.Array(Type.String())),
    Posten: Type.Optional(Type.Array(PostenSchema)),
    Rabatte: Type.Optional(Type.Array(RabattSchema)),
    Storno: Type.Optional(Type.Boolean({ description: 'Storno?' })),
    'Storno-Beleg-UUID': Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The `Beleg-UUID` property of the `Beleg` to be cancelled',
      }),
    ),
    'Storno-Text': Type.Optional(Type.String()),
    Training: Type.Optional(Type.Boolean({ description: 'Training?' })),
    'Unternehmen-Adresse1': Type.Optional(Type.String()),
    'Unternehmen-Adresse2': Type.Optional(Type.String()),
    'Unternehmen-Fusszeile': Type.Optional(Type.String()),
    'Unternehmen-ID': Type.Optional(Type.String()),
    'Unternehmen-ID-Typ': Type.Optional(
      Type.Union([Type.Literal('steuernummer'), Type.Literal('uid'), Type.Literal('gln')]),
    ),
    'Unternehmen-Kopfzeile': Type.Optional(Type.String()),
    'Unternehmen-Name': Type.Optional(Type.String()),
    'Unternehmen-Ort': Type.Optional(Type.String()),
    'Unternehmen-PLZ': Type.Optional(Type.String()),
    Zahlungen: Type.Optional(Type.Array(ZahlungSchema)),
    'Zertifikat-Seriennummer': Type.Optional(Type.String()),
  },
  {
    ref: 'SignierteBelegdaten',
    description:
      'The complete `Beleg` that has been signed by the "Signaturerstellungseinheit" and stored in the "Datenerfassungsprotokoll".',
  },
)

export type SignierteBelegdaten = Static<typeof SignierteBelegdatenSchema>

export const BelegSchema = Type.Object(
  {
    'Beleg-Codes': Type.Optional(Type.Array(Type.String())),
    'Beleg-Typen': Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('Belegkreisinitialisierung'),
          Type.Literal('Kassenbericht'),
          Type.Literal('Monatsabschluss'),
          Type.Literal('Startbeleg'),
          Type.Literal('Storno'),
          Type.Literal('Systembeleg'),
          Type.Literal('Training'),
        ]),
      ),
    ),
    Belegdaten: Type.Optional(SignierteBelegdatenSchema),
    JWS: Type.Optional(
      Type.String({ description: 'The signed `Beleg` as a JWS signature token.' }),
    ),
    QR: Type.Optional(
      Type.String({
        description: 'The portion of the `JWS` token to be used for generating QR codes.',
      }),
    ),
    'QR-Link': Type.Optional(
      Type.String({ description: 'A hyperlink that retrieves the `QR` data.' }),
    ),
    'Registrierkasse-UUID': Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The `_uuid` of the `Registrierkasse` that has issued this `Beleg`.',
      }),
    ),
    'Signaturerstellungseinheit-UUID': Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The `_uuid` of the `Signaturerstellungseinheit` that has signed this `Beleg`.',
      }),
    ),
    _href: Type.Optional(Type.String({ description: 'URL of the particular `Beleg` instance.' })),
    _uuid: Type.Optional(
      Type.String({ description: 'Unique ID of the particular `Beleg` instance.' }),
    ),
  },
  { ref: 'Beleg' },
)

export type Beleg = Static<typeof BelegSchema>

export const BelegdatenSchema = Type.Object(
  {
    'Externer-Beleg-Belegkreis': Type.Optional(Type.String()),
    'Externer-Beleg-Bezeichnung': Type.Optional(Type.String()),
    'Externer-Beleg-Referenz': Type.Optional(Type.String()),
    Kunde: Type.Optional(Type.String()),
    Notizen: Type.Optional(Type.Array(Type.String())),
    Posten: Type.Optional(Type.Array(PostenSchema)),
    Rabatte: Type.Optional(Type.Array(RabattSchema)),
    Storno: Type.Optional(Type.Boolean({ description: 'Storno?' })),
    'Storno-Beleg-UUID': Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The `Beleg-UUID` property of the `Beleg` to be cancelled',
      }),
    ),
    'Storno-Text': Type.Optional(Type.String()),
    Training: Type.Optional(Type.Boolean({ description: 'Training?' })),
    'Unternehmen-Adresse1': Type.Optional(Type.String()),
    'Unternehmen-Adresse2': Type.Optional(Type.String()),
    'Unternehmen-Fusszeile': Type.Optional(Type.String()),
    'Unternehmen-ID': Type.Optional(Type.String()),
    'Unternehmen-ID-Typ': Type.Optional(
      Type.Union([Type.Literal('steuernummer'), Type.Literal('uid'), Type.Literal('gln')]),
    ),
    'Unternehmen-Kopfzeile': Type.Optional(Type.String()),
    'Unternehmen-Name': Type.Optional(Type.String()),
    'Unternehmen-Ort': Type.Optional(Type.String()),
    'Unternehmen-PLZ': Type.Optional(Type.String()),
    Zahlungen: Type.Optional(Type.Array(ZahlungSchema)),
  },
  {
    ref: 'Belegdaten',
    description:
      'The `Beleg` to be signed by the "Signaturerstellungseinheit" and stored in the "Datenerfassungsprotokoll".',
  },
)

export type Belegdaten = Static<typeof BelegdatenSchema>

export const BelegformatSchema = Type.Object(
  { Belege: Type.Optional(Type.Array(BelegSchema)) },
  { ref: 'Belegformat' },
)

export type Belegformat = Static<typeof BelegformatSchema>

export const ExportformatSchema = Type.Object(
  {
    'Belege-Gruppe': Type.Optional(
      Type.Array(
        Type.Object({
          'Belege-kompakt': Type.Array(Type.String(), { minItems: 1 }),
          Signaturzertifikat: Type.String(),
          Zertifizierungsstellen: Type.Array(Type.String(), { minItems: 1 }),
        }),
        { minItems: 1 },
      ),
    ),
  },
  { ref: 'Exportformat' },
)

export type Exportformat = Static<typeof ExportformatSchema>

export const BelegeSchema = Type.Intersect([BelegformatSchema, ExportformatSchema], {
  ref: 'Belege',
})

export type Belege = Static<typeof BelegeSchema>

export const MonatsbelegSchema = Type.Object(
  {
    'Beleg-UUID': Type.Optional(Type.String({ format: 'uuid' })),
    'FON-Geprueft-Datum-Uhrzeit': Type.Optional(Type.String()),
    'FON-Geprueft-Erfolgreich': Type.Optional(Type.Boolean()),
    Jahr: Type.Optional(Type.Integer()),
    Monat: Type.Optional(Type.Integer()),
  },
  { ref: 'Monatsbeleg' },
)

export type Monatsbeleg = Static<typeof MonatsbelegSchema>

export const RegistrierkasseSchema = Type.Object(
  {
    Benutzerschluessel: Type.Optional(
      Type.String({
        description: 'The base64 encoded AES 256 key used for encrypting the "Umsatzzaehler".',
      }),
    ),
    'Kassen-ID': Type.Optional(
      Type.String({
        description:
          'The (RKSV) "Kassenidentifikationsnummer" of this particular `Registrierkasse`.',
      }),
    ),
    'Signaturerstellungseinheit-UUID': Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The `_uuid` of the paired "Signaturerstellungseinheit".',
      }),
    ),
    _href: Type.Optional(
      Type.String({ description: 'URL of the particular `Registrierkasse` instance.' }),
    ),
    _uuid: Type.Optional(
      Type.String({ description: 'Unique ID of the particular `Registrierkasse` instance.' }),
    ),
  },
  { ref: 'Registrierkasse' },
)

export type Registrierkasse = Static<typeof RegistrierkasseSchema>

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
