import * as v from 'valibot'

export const AbschlussbelegdatenSchema = v.pipe(
  v.object({
    'Abschluss-Beginn-Datum-Uhrzeit': v.string(),
    'Abschluss-Ende-Datum-Uhrzeit': v.string(),
  }),
  v.metadata({ ref: 'Abschlussbelegdaten' }),
)

export type Abschlussbelegdaten = v.InferOutput<typeof AbschlussbelegdatenSchema>

export const AuthResultSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.string(),
      registrierkasseUuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AuthResult' }),
)

export type AuthResult = v.InferOutput<typeof AuthResultSchema>

export const PostenSchema = v.pipe(
  v.object({
    Bezeichnung: v.string(),
    BruttoBetrag: v.pipe(v.pipe(v.number(), v.integer()), v.description('The amount in cents')),
    'Externer-Beleg-Belegkreis': v.optional(v.string()),
    'Externer-Beleg-Bezeichnung': v.optional(v.string()),
    'Externer-Beleg-Referenz': v.optional(v.string()),
    Menge: v.pipe(v.number(), v.integer()),
    NettoBetrag: v.pipe(v.pipe(v.number(), v.integer()), v.description('The amount in cents')),
    Satz: v.picklist(['NORMAL', 'ERMAESSIGT1', 'ERMAESSIGT2', 'BESONDERS', 'NULL']),
  }),
  v.metadata({ ref: 'Posten' }),
)

export type Posten = v.InferOutput<typeof PostenSchema>

export const RabattSchema = v.pipe(
  v.object({
    'Betrag-Brutto': v.pipe(v.pipe(v.number(), v.integer()), v.description('The amount in cents')),
    'Betrag-Netto': v.pipe(v.pipe(v.number(), v.integer()), v.description('The amount in cents')),
    Bezeichnung: v.string(),
    Satz: v.optional(v.picklist(['NORMAL', 'ERMAESSIGT1', 'ERMAESSIGT2', 'BESONDERS', 'NULL'])),
  }),
  v.metadata({ ref: 'Rabatt' }),
)

export type Rabatt = v.InferOutput<typeof RabattSchema>

export const ZahlungSchema = v.pipe(
  v.object({
    Betrag: v.pipe(v.pipe(v.number(), v.integer()), v.description('The amount in cents')),
    Bezeichnung: v.string(),
    Referenz: v.optional(v.string()),
  }),
  v.metadata({ ref: 'Zahlung' }),
)

export type Zahlung = v.InferOutput<typeof ZahlungSchema>

export const SignierteBelegdatenSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        'Beleg-Datum-Uhrzeit': v.string(),
        Belegnummer: v.string(),
        'Betrag-Brutto': v.pipe(v.number(), v.integer()),
        'Betrag-Netto': v.pipe(v.number(), v.integer()),
        'Betrag-Satz-Besonders-Brutto': v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total amount in cents'),
        ),
        'Betrag-Satz-Besonders-Netto': v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total amount in cents'),
        ),
        'Betrag-Satz-Ermaessigt-1-Brutto': v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total amount in cents'),
        ),
        'Betrag-Satz-Ermaessigt-1-Netto': v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total amount in cents'),
        ),
        'Betrag-Satz-Ermaessigt-2-Brutto': v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total amount in cents'),
        ),
        'Betrag-Satz-Ermaessigt-2-Netto': v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total amount in cents'),
        ),
        'Betrag-Satz-Normal-Brutto': v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total amount in cents'),
        ),
        'Betrag-Satz-Normal-Netto': v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total amount in cents'),
        ),
        'Betrag-Satz-Null-Brutto': v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total amount in cents'),
        ),
        'Betrag-Satz-Null-Netto': v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total amount in cents'),
        ),
        'Externer-Beleg-Belegkreis': v.string(),
        'Externer-Beleg-Bezeichnung': v.string(),
        'Externer-Beleg-Referenz': v.string(),
        'Kassen-ID': v.string(),
        Kunde: v.string(),
        Notizen: v.array(v.string()),
        Posten: v.array(PostenSchema),
        Rabatte: v.array(RabattSchema),
        Storno: v.pipe(v.boolean(), v.description('Storno?')),
        'Storno-Beleg-UUID': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The `Beleg-UUID` property of the `Beleg` to be cancelled'),
        ),
        'Storno-Text': v.string(),
        Training: v.pipe(v.boolean(), v.description('Training?')),
        'Unternehmen-Adresse1': v.string(),
        'Unternehmen-Adresse2': v.string(),
        'Unternehmen-Fusszeile': v.string(),
        'Unternehmen-ID': v.string(),
        'Unternehmen-ID-Typ': v.picklist(['steuernummer', 'uid', 'gln']),
        'Unternehmen-Kopfzeile': v.string(),
        'Unternehmen-Name': v.string(),
        'Unternehmen-Ort': v.string(),
        'Unternehmen-PLZ': v.string(),
        Zahlungen: v.array(ZahlungSchema),
        'Zertifikat-Seriennummer': v.string(),
      }),
    ),
    v.description(
      'The complete `Beleg` that has been signed by the "Signaturerstellungseinheit" and stored in the "Datenerfassungsprotokoll".',
    ),
  ),
  v.metadata({ ref: 'SignierteBelegdaten' }),
)

export type SignierteBelegdaten = v.InferOutput<typeof SignierteBelegdatenSchema>

export const BelegSchema = v.pipe(
  v.partial(
    v.object({
      'Beleg-Codes': v.array(v.string()),
      'Beleg-Typen': v.array(
        v.picklist([
          'Belegkreisinitialisierung',
          'Kassenbericht',
          'Monatsabschluss',
          'Startbeleg',
          'Storno',
          'Systembeleg',
          'Training',
        ]),
      ),
      Belegdaten: SignierteBelegdatenSchema,
      JWS: v.pipe(v.string(), v.description('The signed `Beleg` as a JWS signature token.')),
      QR: v.pipe(
        v.string(),
        v.description('The portion of the `JWS` token to be used for generating QR codes.'),
      ),
      'QR-Link': v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('A hyperlink that retrieves the `QR` data.'),
      ),
      'Registrierkasse-UUID': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The `_uuid` of the `Registrierkasse` that has issued this `Beleg`.'),
      ),
      'Signaturerstellungseinheit-UUID': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The `_uuid` of the `Signaturerstellungseinheit` that has signed this `Beleg`.',
        ),
      ),
      _href: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL of the particular `Beleg` instance.'),
      ),
      _uuid: v.pipe(v.string(), v.description('Unique ID of the particular `Beleg` instance.')),
    }),
  ),
  v.metadata({ ref: 'Beleg' }),
)

export type Beleg = v.InferOutput<typeof BelegSchema>

export const BelegdatenSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        'Externer-Beleg-Belegkreis': v.string(),
        'Externer-Beleg-Bezeichnung': v.string(),
        'Externer-Beleg-Referenz': v.string(),
        Kunde: v.string(),
        Notizen: v.array(v.string()),
        Posten: v.array(PostenSchema),
        Rabatte: v.array(RabattSchema),
        Storno: v.pipe(v.boolean(), v.description('Storno?')),
        'Storno-Beleg-UUID': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The `Beleg-UUID` property of the `Beleg` to be cancelled'),
        ),
        'Storno-Text': v.string(),
        Training: v.pipe(v.boolean(), v.description('Training?')),
        'Unternehmen-Adresse1': v.string(),
        'Unternehmen-Adresse2': v.string(),
        'Unternehmen-Fusszeile': v.string(),
        'Unternehmen-ID': v.string(),
        'Unternehmen-ID-Typ': v.picklist(['steuernummer', 'uid', 'gln']),
        'Unternehmen-Kopfzeile': v.string(),
        'Unternehmen-Name': v.string(),
        'Unternehmen-Ort': v.string(),
        'Unternehmen-PLZ': v.string(),
        Zahlungen: v.array(ZahlungSchema),
      }),
    ),
    v.description(
      'The `Beleg` to be signed by the "Signaturerstellungseinheit" and stored in the "Datenerfassungsprotokoll".',
    ),
  ),
  v.metadata({ ref: 'Belegdaten' }),
)

export type Belegdaten = v.InferOutput<typeof BelegdatenSchema>

export const BelegformatSchema = v.pipe(
  v.partial(v.object({ Belege: v.array(BelegSchema) })),
  v.metadata({ ref: 'Belegformat' }),
)

export type Belegformat = v.InferOutput<typeof BelegformatSchema>

export const ExportformatSchema = v.pipe(
  v.partial(
    v.object({
      'Belege-Gruppe': v.pipe(
        v.array(
          v.object({
            'Belege-kompakt': v.pipe(v.array(v.pipe(v.string(), v.base64())), v.minLength(1)),
            Signaturzertifikat: v.pipe(v.string(), v.base64()),
            Zertifizierungsstellen: v.pipe(v.array(v.pipe(v.string(), v.base64())), v.minLength(1)),
          }),
        ),
        v.minLength(1),
      ),
    }),
  ),
  v.metadata({ ref: 'Exportformat' }),
)

export type Exportformat = v.InferOutput<typeof ExportformatSchema>

export const BelegeSchema = v.pipe(
  v.intersect([BelegformatSchema, ExportformatSchema]),
  v.metadata({ ref: 'Belege' }),
)

export type Belege = v.InferOutput<typeof BelegeSchema>

export const MonatsbelegSchema = v.pipe(
  v.partial(
    v.object({
      'Beleg-UUID': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'FON-Geprueft-Datum-Uhrzeit': v.string(),
      'FON-Geprueft-Erfolgreich': v.boolean(),
      Jahr: v.pipe(v.number(), v.integer()),
      Monat: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Monatsbeleg' }),
)

export type Monatsbeleg = v.InferOutput<typeof MonatsbelegSchema>

export const RegistrierkasseSchema = v.pipe(
  v.partial(
    v.object({
      Benutzerschluessel: v.pipe(
        v.pipe(v.string(), v.base64()),
        v.description('The base64 encoded AES 256 key used for encrypting the "Umsatzzaehler".'),
      ),
      'Kassen-ID': v.pipe(
        v.string(),
        v.description(
          'The (RKSV) "Kassenidentifikationsnummer" of this particular `Registrierkasse`.',
        ),
      ),
      'Signaturerstellungseinheit-UUID': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The `_uuid` of the paired "Signaturerstellungseinheit".'),
      ),
      _href: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL of the particular `Registrierkasse` instance.'),
      ),
      _uuid: v.pipe(
        v.string(),
        v.description('Unique ID of the particular `Registrierkasse` instance.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Registrierkasse' }),
)

export type Registrierkasse = v.InferOutput<typeof RegistrierkasseSchema>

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
