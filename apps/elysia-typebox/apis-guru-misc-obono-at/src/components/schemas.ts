import { t } from 'elysia'

export const AbschlussbelegdatenSchema = t.Object({
  'Abschluss-Beginn-Datum-Uhrzeit': t.String(),
  'Abschluss-Ende-Datum-Uhrzeit': t.String(),
})

export const AuthResultSchema = t.Object({
  accessToken: t.Optional(t.String()),
  registrierkasseUuid: t.Optional(t.String({ format: 'uuid' })),
})

export const PostenSchema = t.Object({
  Bezeichnung: t.String(),
  BruttoBetrag: t.Integer({ maximum: 9007199254740991, description: 'The amount in cents' }),
  'Externer-Beleg-Belegkreis': t.Optional(t.String()),
  'Externer-Beleg-Bezeichnung': t.Optional(t.String()),
  'Externer-Beleg-Referenz': t.Optional(t.String()),
  Menge: t.Integer({ maximum: 9007199254740991 }),
  NettoBetrag: t.Integer({ maximum: 9007199254740991, description: 'The amount in cents' }),
  Satz: t.UnionEnum(['NORMAL', 'ERMAESSIGT1', 'ERMAESSIGT2', 'BESONDERS', 'NULL'], {
    default: undefined,
  }),
})

export const RabattSchema = t.Object({
  'Betrag-Brutto': t.Integer({ maximum: 9007199254740991, description: 'The amount in cents' }),
  'Betrag-Netto': t.Integer({ maximum: 9007199254740991, description: 'The amount in cents' }),
  Bezeichnung: t.String(),
  Satz: t.Optional(
    t.UnionEnum(['NORMAL', 'ERMAESSIGT1', 'ERMAESSIGT2', 'BESONDERS', 'NULL'], {
      default: undefined,
    }),
  ),
})

export const ZahlungSchema = t.Object({
  Betrag: t.Integer({ maximum: 9007199254740991, description: 'The amount in cents' }),
  Bezeichnung: t.String(),
  Referenz: t.Optional(t.String()),
})

export const SignierteBelegdatenSchema = t.Object(
  {
    'Beleg-Datum-Uhrzeit': t.Optional(t.String()),
    Belegnummer: t.Optional(t.String()),
    'Betrag-Brutto': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'Betrag-Netto': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'Betrag-Satz-Besonders-Brutto': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Besonders-Netto': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Ermaessigt-1-Brutto': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Ermaessigt-1-Netto': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Ermaessigt-2-Brutto': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Ermaessigt-2-Netto': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Normal-Brutto': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Normal-Netto': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Null-Brutto': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total amount in cents' }),
    ),
    'Betrag-Satz-Null-Netto': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total amount in cents' }),
    ),
    'Externer-Beleg-Belegkreis': t.Optional(t.String()),
    'Externer-Beleg-Bezeichnung': t.Optional(t.String()),
    'Externer-Beleg-Referenz': t.Optional(t.String()),
    'Kassen-ID': t.Optional(t.String()),
    Kunde: t.Optional(t.String()),
    Notizen: t.Optional(t.Array(t.String())),
    Posten: t.Optional(t.Array(PostenSchema)),
    Rabatte: t.Optional(t.Array(RabattSchema)),
    Storno: t.Optional(t.Boolean({ description: 'Storno?' })),
    'Storno-Beleg-UUID': t.Optional(
      t.String({
        format: 'uuid',
        description: 'The `Beleg-UUID` property of the `Beleg` to be cancelled',
      }),
    ),
    'Storno-Text': t.Optional(t.String()),
    Training: t.Optional(t.Boolean({ description: 'Training?' })),
    'Unternehmen-Adresse1': t.Optional(t.String()),
    'Unternehmen-Adresse2': t.Optional(t.String()),
    'Unternehmen-Fusszeile': t.Optional(t.String()),
    'Unternehmen-ID': t.Optional(t.String()),
    'Unternehmen-ID-Typ': t.Optional(
      t.UnionEnum(['steuernummer', 'uid', 'gln'], { default: undefined }),
    ),
    'Unternehmen-Kopfzeile': t.Optional(t.String()),
    'Unternehmen-Name': t.Optional(t.String()),
    'Unternehmen-Ort': t.Optional(t.String()),
    'Unternehmen-PLZ': t.Optional(t.String()),
    Zahlungen: t.Optional(t.Array(ZahlungSchema)),
    'Zertifikat-Seriennummer': t.Optional(t.String()),
  },
  {
    description:
      'The complete `Beleg` that has been signed by the "Signaturerstellungseinheit" and stored in the "Datenerfassungsprotokoll".',
  },
)

export const BelegSchema = t.Object({
  'Beleg-Codes': t.Optional(t.Array(t.String())),
  'Beleg-Typen': t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'Belegkreisinitialisierung',
          'Kassenbericht',
          'Monatsabschluss',
          'Startbeleg',
          'Storno',
          'Systembeleg',
          'Training',
        ],
        { default: undefined },
      ),
    ),
  ),
  Belegdaten: t.Optional(SignierteBelegdatenSchema),
  JWS: t.Optional(t.String({ description: 'The signed `Beleg` as a JWS signature token.' })),
  QR: t.Optional(
    t.String({ description: 'The portion of the `JWS` token to be used for generating QR codes.' }),
  ),
  'QR-Link': t.Optional(
    t.String({ format: 'url', description: 'A hyperlink that retrieves the `QR` data.' }),
  ),
  'Registrierkasse-UUID': t.Optional(
    t.String({
      format: 'uuid',
      description: 'The `_uuid` of the `Registrierkasse` that has issued this `Beleg`.',
    }),
  ),
  'Signaturerstellungseinheit-UUID': t.Optional(
    t.String({
      format: 'uuid',
      description: 'The `_uuid` of the `Signaturerstellungseinheit` that has signed this `Beleg`.',
    }),
  ),
  _href: t.Optional(
    t.String({ format: 'url', description: 'URL of the particular `Beleg` instance.' }),
  ),
  _uuid: t.Optional(t.String({ description: 'Unique ID of the particular `Beleg` instance.' })),
})

export const BelegdatenSchema = t.Object(
  {
    'Externer-Beleg-Belegkreis': t.Optional(t.String()),
    'Externer-Beleg-Bezeichnung': t.Optional(t.String()),
    'Externer-Beleg-Referenz': t.Optional(t.String()),
    Kunde: t.Optional(t.String()),
    Notizen: t.Optional(t.Array(t.String())),
    Posten: t.Optional(t.Array(PostenSchema)),
    Rabatte: t.Optional(t.Array(RabattSchema)),
    Storno: t.Optional(t.Boolean({ description: 'Storno?' })),
    'Storno-Beleg-UUID': t.Optional(
      t.String({
        format: 'uuid',
        description: 'The `Beleg-UUID` property of the `Beleg` to be cancelled',
      }),
    ),
    'Storno-Text': t.Optional(t.String()),
    Training: t.Optional(t.Boolean({ description: 'Training?' })),
    'Unternehmen-Adresse1': t.Optional(t.String()),
    'Unternehmen-Adresse2': t.Optional(t.String()),
    'Unternehmen-Fusszeile': t.Optional(t.String()),
    'Unternehmen-ID': t.Optional(t.String()),
    'Unternehmen-ID-Typ': t.Optional(
      t.UnionEnum(['steuernummer', 'uid', 'gln'], { default: undefined }),
    ),
    'Unternehmen-Kopfzeile': t.Optional(t.String()),
    'Unternehmen-Name': t.Optional(t.String()),
    'Unternehmen-Ort': t.Optional(t.String()),
    'Unternehmen-PLZ': t.Optional(t.String()),
    Zahlungen: t.Optional(t.Array(ZahlungSchema)),
  },
  {
    description:
      'The `Beleg` to be signed by the "Signaturerstellungseinheit" and stored in the "Datenerfassungsprotokoll".',
  },
)

export const BelegformatSchema = t.Object({ Belege: t.Optional(t.Array(BelegSchema)) })

export const ExportformatSchema = t.Object({
  'Belege-Gruppe': t.Optional(
    t.Array(
      t.Object({
        'Belege-kompakt': t.Array(
          t.String({
            pattern: '^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$',
          }),
          { minItems: 1 },
        ),
        Signaturzertifikat: t.String({
          pattern: '^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$',
        }),
        Zertifizierungsstellen: t.Array(
          t.String({
            pattern: '^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$',
          }),
          { minItems: 1 },
        ),
      }),
      { minItems: 1 },
    ),
  ),
})

export const BelegeSchema = t.Intersect([BelegformatSchema, ExportformatSchema])

export const MonatsbelegSchema = t.Object({
  'Beleg-UUID': t.Optional(t.String({ format: 'uuid' })),
  'FON-Geprueft-Datum-Uhrzeit': t.Optional(t.String()),
  'FON-Geprueft-Erfolgreich': t.Optional(t.Boolean()),
  Jahr: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Monat: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const RegistrierkasseSchema = t.Object({
  Benutzerschluessel: t.Optional(
    t.String({
      pattern: '^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$',
      description: 'The base64 encoded AES 256 key used for encrypting the "Umsatzzaehler".',
    }),
  ),
  'Kassen-ID': t.Optional(
    t.String({
      description: 'The (RKSV) "Kassenidentifikationsnummer" of this particular `Registrierkasse`.',
    }),
  ),
  'Signaturerstellungseinheit-UUID': t.Optional(
    t.String({
      format: 'uuid',
      description: 'The `_uuid` of the paired "Signaturerstellungseinheit".',
    }),
  ),
  _href: t.Optional(
    t.String({ format: 'url', description: 'URL of the particular `Registrierkasse` instance.' }),
  ),
  _uuid: t.Optional(
    t.String({ description: 'Unique ID of the particular `Registrierkasse` instance.' }),
  ),
})
