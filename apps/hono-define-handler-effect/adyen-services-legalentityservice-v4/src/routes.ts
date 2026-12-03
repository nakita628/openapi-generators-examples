import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AULocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 5, {
        expected: 'a string of at least 5 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 9, {
        expected: 'a string of at most 9 characters',
      }),
    ).annotate({ description: 'The bank account number, without separators or whitespace.' }),
    bsbCode: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 6, {
        expected: 'a string of 6 characters',
      }),
    ).annotate({
      description:
        'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
    }),
    type: Schema.Literal('auLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('auLocal')))
      .annotate({ description: '**auLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'bsbCode', 'type'].includes(key)),
  ),
)

export type AULocalAccountIdentification = Schema.Schema.Type<
  typeof AULocalAccountIdentificationSchema
>

export const AcceptTermsOfServiceRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    acceptedBy: Schema.String.annotate({
      description:
        'The legal entity ID of the user accepting the Terms of Service.\n\nFor organizations, this must be the individual legal entity ID of an authorized signatory for the organization.\n\nFor sole proprietorships, this must be the individual legal entity ID of the owner.\n\nFor individuals, this must be the individual legal entity id of either the individual, parent, or guardian.\n\n',
    }),
    ipAddress: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The IP address of the user accepting the Terms of Service.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['acceptedBy', 'ipAddress'].includes(key)),
  ),
)

export type AcceptTermsOfServiceRequest = Schema.Schema.Type<
  typeof AcceptTermsOfServiceRequestSchema
>

export const AcceptTermsOfServiceResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    acceptedBy: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the user that accepted the Terms of Service.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the Terms of Service acceptance.',
      }),
    ),
    ipAddress: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The IP address of the user that accepted the Terms of Service.',
      }),
    ),
    language: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The language used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible value: **en** for English or **fr** for French.\n\nNote that French is only available for some integration types in certain countries/regions. Reach out to your Adyen contact for more information.',
      }),
    ),
    termsOfServiceDocumentId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the Terms of Service document.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'adyenAccount',
        'adyenCapital',
        'adyenCapitalCashAdvance',
        'adyenCard',
        'adyenChargeCard',
        'adyenForPlatformsAdvanced',
        'adyenForPlatformsManage',
        'adyenFranchisee',
        'adyenIssuing',
        'adyenPccr',
        'directDebit',
        'kycOnInvite',
      ]).annotate({
        description:
          'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['acceptedBy', 'id', 'ipAddress', 'language', 'termsOfServiceDocumentId', 'type'].includes(
        key,
      ),
    ),
  ),
)

export type AcceptTermsOfServiceResponse = Schema.Schema.Type<
  typeof AcceptTermsOfServiceResponseSchema
>

export const AdditionalBankIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value of the additional bank identification.' }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['auBsbCode', 'caRoutingNumber', 'gbSortCode', 'usRoutingNumber']).annotate({
        description:
          'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['code', 'type'].includes(key))),
)

export type AdditionalBankIdentification = Schema.Schema.Type<
  typeof AdditionalBankIdentificationSchema
>

export const AddressSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the city. Required if `stateOrProvince` is provided.\n\nIf you specify the city, you must also send `postalCode` and `street`.\n\nThe city name must be at least 3 characters. If the city name contains only repeated characters, the minimum length is two characters. For example, Aa is accepted, but Aaaa is not.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
      }),
    ),
    country: Schema.String.annotate({
      description:
        'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.',
    }),
    postalCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The postal code. Required if `stateOrProvince` and/or `city` is provided.\n\nWhen using alphanumeric postal codes, all letters must be uppercase. For example, 1234 AB or SW1A 1AA.',
      }),
    ),
    stateOrProvince: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-letter ISO 3166-2 state or province code. For example, **CA** in the US. Required for Australia and New Zealand.\n\nIf you specify the state or province, you must also send `city`, `postalCode`, and `street`.',
      }),
    ),
    street: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the street, and the house or building number. Must be at least 3 characters. Required if `stateOrProvince` and/or `city` is provided. For more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
      }),
    ),
    street2: Schema.optionalKey(
      Schema.String.annotate({ description: 'The apartment, unit, or suite number.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['city', 'country', 'postalCode', 'stateOrProvince', 'street', 'street2'].includes(key),
    ),
  ),
)

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AmountSchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type of currency. Must be EUR (or EUR equivalent)',
      }),
    ),
    value: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Total value of amount. Must be >= 0' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['currency', 'value'].includes(key)),
  ),
)

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const AttachmentSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.String.annotate({
      description: 'The document in Base64-encoded string format.',
    }),
    contentType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The file format.\n\n Possible values: **application/pdf**, **image/jpg**, **image/jpeg**, **image/png**. ',
        jsonSchemaDeprecated: true,
      }),
    ),
    filename: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the file including the file extension.',
        jsonSchemaDeprecated: true,
      }),
    ),
    pageName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the file including the file extension.' }),
    ),
    pageType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies which side of the ID card is uploaded.\n\n* If the `type` is **driversLicense** or **identityCard**, you must set this to **front** or **back** and include both sides in the same API request.\n\n* For any other types, when this is omitted, we infer the page number based on the order of attachments.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['content', 'contentType', 'filename', 'pageName', 'pageType'].includes(key),
    ),
  ),
)

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const CALocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 5, {
        expected: 'a string of at least 5 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 12, {
        expected: 'a string of at most 12 characters',
      }),
    ).annotate({
      description: 'The 5- to 12-digit bank account number, without separators or whitespace.',
    }),
    accountType: Schema.Literals(['checking', 'savings'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('checking')))
      .annotate({
        description:
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
      }),
    institutionNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({
      description: 'The 3-digit institution number, without separators or whitespace.',
    }),
    transitNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 5, {
        expected: 'a string of 5 characters',
      }),
    ).annotate({ description: 'The 5-digit transit number, without separators or whitespace.' }),
    type: Schema.Literal('caLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('caLocal')))
      .annotate({ description: '**caLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['accountNumber', 'accountType', 'institutionNumber', 'transitNumber', 'type'].includes(key),
    ),
  ),
)

export type CALocalAccountIdentification = Schema.Schema.Type<
  typeof CALocalAccountIdentificationSchema
>

export const CZLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 17, {
        expected: 'a string of at most 17 characters',
      }),
    ).annotate({
      description:
        'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
    }),
    bankCode: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 4, {
        expected: 'a string of 4 characters',
      }),
    ).annotate({
      description: 'The 4-digit bank code (Kód banky), without separators or whitespace.',
    }),
    type: Schema.Literal('czLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('czLocal')))
      .annotate({ description: '**czLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'bankCode', 'type'].includes(key)),
  ),
)

export type CZLocalAccountIdentification = Schema.Schema.Type<
  typeof CZLocalAccountIdentificationSchema
>

export const DKLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 4, {
        expected: 'a string of at least 4 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
    }),
    bankCode: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 4, {
        expected: 'a string of 4 characters',
      }),
    ).annotate({
      description:
        'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
    }),
    type: Schema.Literal('dkLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('dkLocal')))
      .annotate({ description: '**dkLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'bankCode', 'type'].includes(key)),
  ),
)

export type DKLocalAccountIdentification = Schema.Schema.Type<
  typeof DKLocalAccountIdentificationSchema
>

export const HKLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 9, {
        expected: 'a string of at least 9 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 17, {
        expected: 'a string of at most 17 characters',
      }),
    ).annotate({
      description:
        'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
    }),
    clearingCode: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'The 3-digit clearing code, without separators or whitespace.' }),
    type: Schema.Literal('hkLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('hkLocal')))
      .annotate({ description: '**hkLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'clearingCode', 'type'].includes(key)),
  ),
)

export type HKLocalAccountIdentification = Schema.Schema.Type<
  typeof HKLocalAccountIdentificationSchema
>

export const HULocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 24, {
        expected: 'a string of 24 characters',
      }),
    ).annotate({
      description: 'The 24-digit bank account number, without separators or whitespace.',
    }),
    type: Schema.Literal('huLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('huLocal')))
      .annotate({ description: '**huLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'type'].includes(key)),
  ),
)

export type HULocalAccountIdentification = Schema.Schema.Type<
  typeof HULocalAccountIdentificationSchema
>

export const IbanAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    bic: Schema.optionalKey(
      Schema.String.annotate({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
    ),
    iban: Schema.String.annotate({
      description:
        'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
    }),
    type: Schema.Literal('iban')
      .pipe(Schema.withDecodingDefault(Effect.succeed('iban')))
      .annotate({ description: '**iban**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['bic', 'iban', 'type'].includes(key)),
  ),
)

export type IbanAccountIdentification = Schema.Schema.Type<typeof IbanAccountIdentificationSchema>

export const NOLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 11, {
        expected: 'a string of 11 characters',
      }),
    ).annotate({
      description: 'The 11-digit bank account number, without separators or whitespace.',
    }),
    type: Schema.Literal('noLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('noLocal')))
      .annotate({ description: '**noLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'type'].includes(key)),
  ),
)

export type NOLocalAccountIdentification = Schema.Schema.Type<
  typeof NOLocalAccountIdentificationSchema
>

export const NZLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 15, {
        expected: 'a string of at least 15 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 16, {
        expected: 'a string of at most 16 characters',
      }),
    ).annotate({
      description:
        'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
    }),
    type: Schema.Literal('nzLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('nzLocal')))
      .annotate({ description: '**nzLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'type'].includes(key)),
  ),
)

export type NZLocalAccountIdentification = Schema.Schema.Type<
  typeof NZLocalAccountIdentificationSchema
>

export const NumberAndBicAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ).annotate({
      description:
        'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
    }),
    additionalBankIdentification: Schema.optionalKey(
      AdditionalBankIdentificationSchema.annotate({
        description:
          'Additional identification codes of the bank. Some banks may require these identifiers for cross-border transfers.',
      }),
    ),
    bic: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 8, {
        expected: 'a string of at least 8 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 11, {
        expected: 'a string of at most 11 characters',
      }),
    ).annotate({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
    type: Schema.Literal('numberAndBic')
      .pipe(Schema.withDecodingDefault(Effect.succeed('numberAndBic')))
      .annotate({ description: '**numberAndBic**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['accountNumber', 'additionalBankIdentification', 'bic', 'type'].includes(key),
    ),
  ),
)

export type NumberAndBicAccountIdentification = Schema.Schema.Type<
  typeof NumberAndBicAccountIdentificationSchema
>

export const PLLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({
      description:
        'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
    }),
    type: Schema.Literal('plLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('plLocal')))
      .annotate({ description: '**plLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'type'].includes(key)),
  ),
)

export type PLLocalAccountIdentification = Schema.Schema.Type<
  typeof PLLocalAccountIdentificationSchema
>

export const SELocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 7, {
        expected: 'a string of at least 7 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
    }),
    clearingNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 4, {
        expected: 'a string of at least 4 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 5, {
        expected: 'a string of at most 5 characters',
      }),
    ).annotate({
      description:
        'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
    }),
    type: Schema.Literal('seLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('seLocal')))
      .annotate({ description: '**seLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'clearingNumber', 'type'].includes(key)),
  ),
)

export type SELocalAccountIdentification = Schema.Schema.Type<
  typeof SELocalAccountIdentificationSchema
>

export const SGLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 4, {
        expected: 'a string of at least 4 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 19, {
        expected: 'a string of at most 19 characters',
      }),
    ).annotate({
      description: 'The 4- to 19-digit bank account number, without separators or whitespace.',
    }),
    bic: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 8, {
        expected: 'a string of at least 8 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 11, {
        expected: 'a string of at most 11 characters',
      }),
    ).annotate({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
    type: Schema.Literal('sgLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('sgLocal')))
      .annotate({ description: '**sgLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'bic', 'type'].includes(key)),
  ),
)

export type SGLocalAccountIdentification = Schema.Schema.Type<
  typeof SGLocalAccountIdentificationSchema
>

export const UKLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 8, {
        expected: 'a string of 8 characters',
      }),
    ).annotate({
      description: 'The 8-digit bank account number, without separators or whitespace.',
    }),
    sortCode: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 6, {
        expected: 'a string of 6 characters',
      }),
    ).annotate({
      description:
        'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
    }),
    type: Schema.Literal('ukLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('ukLocal')))
      .annotate({ description: '**ukLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'sortCode', 'type'].includes(key)),
  ),
)

export type UKLocalAccountIdentification = Schema.Schema.Type<
  typeof UKLocalAccountIdentificationSchema
>

export const USLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 18, {
        expected: 'a string of at most 18 characters',
      }),
    ).annotate({ description: 'The bank account number, without separators or whitespace.' }),
    accountType: Schema.Literals(['checking', 'savings'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('checking')))
      .annotate({
        description:
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
      }),
    routingNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 9, {
        expected: 'a string of 9 characters',
      }),
    ).annotate({
      description:
        'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
    }),
    type: Schema.Literal('usLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('usLocal')))
      .annotate({ description: '**usLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['accountNumber', 'accountType', 'routingNumber', 'type'].includes(key),
    ),
  ),
)

export type USLocalAccountIdentification = Schema.Schema.Type<
  typeof USLocalAccountIdentificationSchema
>

export const BankAccountInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    accountIdentification: Schema.optionalKey(
      Schema.Union([
        (() => {
          const M0 = AULocalAccountIdentificationSchema
          const M1 = Schema.Struct({ type: Schema.Literal('auLocal') })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = CALocalAccountIdentificationSchema
          const M1 = Schema.Struct({ type: Schema.Literal('caLocal') })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = CZLocalAccountIdentificationSchema
          const M1 = Schema.Struct({ type: Schema.Literal('czLocal') })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = DKLocalAccountIdentificationSchema
          const M1 = Schema.Struct({ type: Schema.Literal('dkLocal') })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = HKLocalAccountIdentificationSchema
          const M1 = Schema.Struct({ type: Schema.Literal('hkLocal') })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = HULocalAccountIdentificationSchema
          const M1 = Schema.Struct({ type: Schema.Literal('huLocal') })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = IbanAccountIdentificationSchema
          const M1 = Schema.Struct({ type: Schema.Literal('iban') })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = NOLocalAccountIdentificationSchema
          const M1 = Schema.Struct({ type: Schema.Literal('noLocal') })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = NZLocalAccountIdentificationSchema
          const M1 = Schema.Struct({ type: Schema.Literal('nzLocal') })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = NumberAndBicAccountIdentificationSchema
          const M1 = Schema.Struct({ type: Schema.Literal('numberAndBic') })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = PLLocalAccountIdentificationSchema
          const M1 = Schema.Struct({ type: Schema.Literal('plLocal') })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = SELocalAccountIdentificationSchema
          const M1 = Schema.Struct({ type: Schema.Literal('seLocal') })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = SGLocalAccountIdentificationSchema
          const M1 = Schema.Struct({ type: Schema.Literal('sgLocal') })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = UKLocalAccountIdentificationSchema
          const M1 = Schema.Struct({ type: Schema.Literal('ukLocal') })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
        (() => {
          const M0 = USLocalAccountIdentificationSchema
          const M1 = Schema.Struct({ type: Schema.Literal('usLocal') })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
      ]).annotate({ description: 'Identification of the bank account.' }),
    ),
    accountType: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type of bank account.',
        jsonSchemaDeprecated: true,
      }),
    ),
    bankName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the banking institution where the bank account is held.',
      }),
    ),
    countryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the bank account is registered. For example, **NL**.',
      }),
    ),
    trustedSource: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Identifies if the bank account was created through [instant bank verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding).',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['accountIdentification', 'accountType', 'bankName', 'countryCode', 'trustedSource'].includes(
        key,
      ),
    ),
  ),
)

export type BankAccountInfo = Schema.Schema.Type<typeof BankAccountInfoSchema>

export const BirthDataSchema = Schema.StructWithRest(
  Schema.Struct({
    dateOfBirth: Schema.optionalKey(
      Schema.String.annotate({
        description: "The individual's date of birth, in YYYY-MM-DD format.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['dateOfBirth'].includes(key))),
)

export type BirthData = Schema.Schema.Type<typeof BirthDataSchema>

export const CapabilityProblemEntityRecursiveSchema = Schema.StructWithRest(
  Schema.Struct({
    documents: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of document IDs corresponding to the verification errors from capabilities.',
      }),
    ),
    id: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(
      Schema.Literals(['BankAccount', 'Document', 'LegalEntity', 'product']),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['documents', 'id', 'type'].includes(key)),
  ),
)

export type CapabilityProblemEntityRecursive = Schema.Schema.Type<
  typeof CapabilityProblemEntityRecursiveSchema
>

export const CapabilityProblemEntitySchema = Schema.StructWithRest(
  Schema.Struct({
    documents: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of document IDs corresponding to the verification errors from capabilities.',
      }),
    ),
    id: Schema.optionalKey(Schema.String),
    owner: Schema.optionalKey(CapabilityProblemEntityRecursiveSchema),
    type: Schema.optionalKey(
      Schema.Literals(['BankAccount', 'Document', 'LegalEntity', 'product']),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['documents', 'id', 'owner', 'type'].includes(key)),
  ),
)

export type CapabilityProblemEntity = Schema.Schema.Type<typeof CapabilityProblemEntitySchema>

export const RemediatingActionSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(Schema.String),
    message: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['code', 'message'].includes(key)),
  ),
)

export type RemediatingAction = Schema.Schema.Type<typeof RemediatingActionSchema>

export const VerificationErrorRecursiveSchema = Schema.StructWithRest(
  Schema.Struct({
    capabilities: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'acceptExternalFunding',
          'acceptPspFunding',
          'acceptTransactionInRestrictedCountries',
          'acceptTransactionInRestrictedCountriesCommercial',
          'acceptTransactionInRestrictedCountriesConsumer',
          'acceptTransactionInRestrictedIndustries',
          'acceptTransactionInRestrictedIndustriesCommercial',
          'acceptTransactionInRestrictedIndustriesConsumer',
          'acquiring',
          'atmWithdrawal',
          'atmWithdrawalCommercial',
          'atmWithdrawalConsumer',
          'atmWithdrawalInRestrictedCountries',
          'atmWithdrawalInRestrictedCountriesCommercial',
          'atmWithdrawalInRestrictedCountriesConsumer',
          'authorisedPaymentInstrumentUser',
          'getGrantOffers',
          'issueBankAccount',
          'issueCard',
          'issueCardCommercial',
          'issueCardConsumer',
          'issueChargeCard',
          'issueChargeCardCommercial',
          'issueCreditLimit',
          'localAcceptance',
          'payout',
          'payoutToTransferInstrument',
          'processing',
          'receiveFromBalanceAccount',
          'receiveFromPlatformPayments',
          'receiveFromThirdParty',
          'receiveFromTransferInstrument',
          'receiveGrants',
          'receivePayments',
          'sendToBalanceAccount',
          'sendToThirdParty',
          'sendToTransferInstrument',
          'thirdPartyFunding',
          'useCard',
          'useCardCommercial',
          'useCardConsumer',
          'useCardInRestrictedCountries',
          'useCardInRestrictedCountriesCommercial',
          'useCardInRestrictedCountriesConsumer',
          'useCardInRestrictedIndustries',
          'useCardInRestrictedIndustriesCommercial',
          'useCardInRestrictedIndustriesConsumer',
          'useChargeCard',
          'useChargeCardCommercial',
          'withdrawFromAtm',
          'withdrawFromAtmCommercial',
          'withdrawFromAtmConsumer',
          'withdrawFromAtmInRestrictedCountries',
          'withdrawFromAtmInRestrictedCountriesCommercial',
          'withdrawFromAtmInRestrictedCountriesConsumer',
        ]),
      ).annotate({
        description:
          'Contains key-value pairs that specify the actions that the legal entity can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing.The value is an object containing the settings for the capability.',
      }),
    ),
    code: Schema.optionalKey(Schema.String.annotate({ description: 'The general error code.' })),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'The general error message.' }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'dataMissing',
        'dataReview',
        'invalidInput',
        'pendingStatus',
        'rejected',
      ]).annotate({
        description:
          'The type of error.\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **rejected**\n*  **dataReview**\n\n',
      }),
    ),
    remediatingActions: Schema.optionalKey(
      Schema.Array(RemediatingActionSchema).annotate({
        description: 'An object containing possible solutions to fix a verification error.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['capabilities', 'code', 'message', 'type', 'remediatingActions'].includes(key),
    ),
  ),
)

export type VerificationErrorRecursive = Schema.Schema.Type<typeof VerificationErrorRecursiveSchema>

export const VerificationErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    capabilities: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'acceptExternalFunding',
          'acceptPspFunding',
          'acceptTransactionInRestrictedCountries',
          'acceptTransactionInRestrictedCountriesCommercial',
          'acceptTransactionInRestrictedCountriesConsumer',
          'acceptTransactionInRestrictedIndustries',
          'acceptTransactionInRestrictedIndustriesCommercial',
          'acceptTransactionInRestrictedIndustriesConsumer',
          'acquiring',
          'atmWithdrawal',
          'atmWithdrawalCommercial',
          'atmWithdrawalConsumer',
          'atmWithdrawalInRestrictedCountries',
          'atmWithdrawalInRestrictedCountriesCommercial',
          'atmWithdrawalInRestrictedCountriesConsumer',
          'authorisedPaymentInstrumentUser',
          'getGrantOffers',
          'issueBankAccount',
          'issueCard',
          'issueCardCommercial',
          'issueCardConsumer',
          'issueChargeCard',
          'issueChargeCardCommercial',
          'issueCreditLimit',
          'localAcceptance',
          'payout',
          'payoutToTransferInstrument',
          'processing',
          'receiveFromBalanceAccount',
          'receiveFromPlatformPayments',
          'receiveFromThirdParty',
          'receiveFromTransferInstrument',
          'receiveGrants',
          'receivePayments',
          'sendToBalanceAccount',
          'sendToThirdParty',
          'sendToTransferInstrument',
          'thirdPartyFunding',
          'useCard',
          'useCardCommercial',
          'useCardConsumer',
          'useCardInRestrictedCountries',
          'useCardInRestrictedCountriesCommercial',
          'useCardInRestrictedCountriesConsumer',
          'useCardInRestrictedIndustries',
          'useCardInRestrictedIndustriesCommercial',
          'useCardInRestrictedIndustriesConsumer',
          'useChargeCard',
          'useChargeCardCommercial',
          'withdrawFromAtm',
          'withdrawFromAtmCommercial',
          'withdrawFromAtmConsumer',
          'withdrawFromAtmInRestrictedCountries',
          'withdrawFromAtmInRestrictedCountriesCommercial',
          'withdrawFromAtmInRestrictedCountriesConsumer',
        ]),
      ).annotate({
        description:
          'Contains key-value pairs that specify the actions that the legal entity can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing.The value is an object containing the settings for the capability.',
      }),
    ),
    code: Schema.optionalKey(Schema.String.annotate({ description: 'The general error code.' })),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'The general error message.' }),
    ),
    remediatingActions: Schema.optionalKey(
      Schema.Array(RemediatingActionSchema).annotate({
        description: 'An object containing possible solutions to fix a verification error.',
      }),
    ),
    subErrors: Schema.optionalKey(
      Schema.Array(VerificationErrorRecursiveSchema).annotate({
        description:
          'An array containing more granular information about the cause of the verification error.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'dataMissing',
        'dataReview',
        'invalidInput',
        'pendingStatus',
        'rejected',
      ]).annotate({
        description:
          'The type of error.\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **rejected**\n*  **dataReview**\n\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['capabilities', 'code', 'message', 'remediatingActions', 'subErrors', 'type'].includes(key),
    ),
  ),
)

export type VerificationError = Schema.Schema.Type<typeof VerificationErrorSchema>

export const CapabilityProblemSchema = Schema.StructWithRest(
  Schema.Struct({
    entity: Schema.optionalKey(CapabilityProblemEntitySchema),
    verificationErrors: Schema.optionalKey(Schema.Array(VerificationErrorSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['entity', 'verificationErrors'].includes(key)),
  ),
)

export type CapabilityProblem = Schema.Schema.Type<typeof CapabilityProblemSchema>

export const FinancierSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: AmountSchema.annotate({
      description: 'The amount of the funds the financier provided.',
    }),
    firstName: Schema.String.annotate({ description: "The financier's first name." }),
    lastName: Schema.String.annotate({ description: "The financier's last name." }),
    location: Schema.String.annotate({
      description:
        'The city and country/region where the financier is currently located. For example: Chicago, USA',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['amount', 'firstName', 'lastName', 'location'].includes(key),
    ),
  ),
)

export type Financier = Schema.Schema.Type<typeof FinancierSchema>

export const SourceOfFundsSchema = Schema.StructWithRest(
  Schema.Struct({
    adyenProcessedFunds: Schema.Boolean.annotate({
      description:
        'Indicates whether the funds are coming from transactions processed by Adyen. If **false**, the `type` is required.',
    }),
    amount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'Required if `type` is **business**, **assetSale**, **gamblingWinnings** or **inheritance**.\n\nFor `type` **business**, provide the annual turn over of the business. For `type` **assetSale**, **gamblingWinnings** or **inheritance**, provide the amount of the funds.',
      }),
    ),
    assetMonthsHeld: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The number of months that the asset has been in possession of the user.\n\nFor example, if the source of funds is of type **cryptocurrencyIncome** then `assetMonthsHeld` is the number of months the user has owned the cryptocurrency.',
      }),
    ),
    cryptocurrencyExchange: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required if `type` is **cryptocurrencyIncome**. The cryptocurrency exchange where the funds were acquired.',
      }),
    ),
    dateOfFundsReceived: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'Required if `type` is **donations** or **inheritance**. The date the funds were received, in YYYY-MM-DD format.',
      }),
    ),
    dateOfSourceEvent: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'Required if `type` is **assetSale** or **gamblingWinnings**. The date the funds were received, in YYYY-MM-DD format.\n\nFor example, if the source of funds is of type **assetSale**, the dateOfSourceEvent is the date of the sale. If the source of funds is of type **gamblingWinnings**, the dateOfSourceEvent is the date of winnings.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required if `type` is **business** or **assetSale**. A description for the source of funds.\n\nFor example, for `type` **business**, provide a description of where the business transactions come from, such as payments through bank transfer. For `type` **assetSale**, provide a description of the asset. For example, the address of a residential property if it is a property sale.',
      }),
    ),
    financiers: Schema.optionalKey(
      Schema.Array(FinancierSchema).annotate({
        description:
          'Required if `type` is **thirdPartyFunding**. Information about the financiers.',
      }),
    ),
    originatorLegalEntityId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required if `type` is **donations** or **inheritance**. The legal entity ID representing the originator of the source of funds.\n\nFor example, if the source of funds is **inheritance**, then `originatorOfFundsReference` should be the legal entity reference of the benefactor.',
      }),
    ),
    purpose: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Required if `type` is **donations**. The reason for receiving the funds.',
      }),
    ),
    relationship: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required if `type` is **donations** or **inheritance**. The relationship of the originator of the funds to the recipient.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'business',
        'employment',
        'donations',
        'inheritance',
        'financialAid',
        'rentalIncome',
        'dividendIncome',
        'royaltyIncome',
        'thirdPartyFunding',
        'pensionIncome',
        'insuranceSettlement',
        'cryptocurrencyIncome',
        'assetSale',
        'loans',
        'gamblingWinnings',
      ]).annotate({
        description:
          'The type of the source of funds.\n\n\n\nPossible values:\n*  **business**\n*  **employment**\n*  **donations**\n*  **inheritance**\n*  **financialAid**\n*  **rentalIncome**\n*  **dividendIncome**\n*  **royaltyIncome**\n*  **thirdPartyFunding**\n*  **pensionIncome**\n*  **insuranceSettlement**\n*  **cryptocurrencyIncome**\n*  **assetSale**\n*  **loans**\n*  **gamblingWinnings**\n\n',
      }),
    ),
    website: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required if `type` is **gamblingWinnings**. The location of the gambling site for the winnings.\n\nFor example, if the source of funds is online gambling, provide the website of the gambling company.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'adyenProcessedFunds',
        'amount',
        'assetMonthsHeld',
        'cryptocurrencyExchange',
        'dateOfFundsReceived',
        'dateOfSourceEvent',
        'description',
        'financiers',
        'originatorLegalEntityId',
        'purpose',
        'relationship',
        'type',
        'website',
      ].includes(key),
    ),
  ),
)

export type SourceOfFunds = Schema.Schema.Type<typeof SourceOfFundsSchema>

export const WebDataSchema = Schema.StructWithRest(
  Schema.Struct({
    webAddress: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL of the website or the app store URL.' }),
    ),
    webAddressId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the web address.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['webAddress', 'webAddressId'].includes(key)),
  ),
)

export type WebData = Schema.Schema.Type<typeof WebDataSchema>

export const WebDataExemptionSchema = Schema.StructWithRest(
  Schema.Struct({
    reason: Schema.optionalKey(
      Schema.Literals(['noOnlinePresence', 'notCollectedDuringOnboarding']).annotate({
        description:
          'The reason why the web data was not provided. Possible value: **noOnlinePresence**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['reason'].includes(key))))

export type WebDataExemption = Schema.Schema.Type<typeof WebDataExemptionSchema>

export const BusinessLineSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'The unique identifier of the business line.',
      readOnly: true,
    }),
    industryCode: Schema.String.annotate({
      description:
        'A code that represents the industry of the legal entity for [marketplaces](https://docs.adyen.com/marketplaces/verification-requirements/reference-additional-products/#list-industry-codes) or [platforms](https://docs.adyen.com/platforms/verification-requirements/reference-additional-products/#list-industry-codes). For example, **4431A** for computer software stores.',
    }),
    industryCodeDescription: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the industry code.',
        readOnly: true,
      }),
    ),
    legalEntityId: Schema.String.annotate({
      description:
        'Unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) that owns the business line.',
    }),
    problems: Schema.optionalKey(
      Schema.Array(CapabilityProblemSchema).annotate({
        description: 'The verification errors related to capabilities for this supporting entity.',
      }),
    ),
    salesChannels: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
      }),
    ),
    service: Schema.Literals(['paymentProcessing', 'issuing', 'banking']).annotate({
      description:
        'The service for which you are creating the business line.\n\n\n\nPossible values:\n*  **paymentProcessing**\n*  **issuing**\n*  **banking**\n\n',
    }),
    sourceOfFunds: Schema.optionalKey(
      SourceOfFundsSchema.annotate({
        description:
          "Contains information about the source of your user's funds. Required only if the `service` is **banking** or **issuing**.",
      }),
    ),
    webData: Schema.optionalKey(
      Schema.Array(WebDataSchema).annotate({
        description:
          "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
      }),
    ),
    webDataExemption: Schema.optionalKey(
      WebDataExemptionSchema.annotate({
        description: 'The reason why the web data is not provided.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'industryCode',
        'industryCodeDescription',
        'legalEntityId',
        'problems',
        'salesChannels',
        'service',
        'sourceOfFunds',
        'webData',
        'webDataExemption',
      ].includes(key),
    ),
  ),
)

export type BusinessLine = Schema.Schema.Type<typeof BusinessLineSchema>

export const BusinessLineInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    industryCode: Schema.String.annotate({
      description:
        'A code that represents the industry of the legal entity for [marketplaces](https://docs.adyen.com/marketplaces/verification-requirements/reference-additional-products/#list-industry-codes) or [platforms](https://docs.adyen.com/platforms/verification-requirements/reference-additional-products/#list-industry-codes). For example, **4431A** for computer software stores.',
    }),
    industryCodeDescription: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the industry code.',
        readOnly: true,
      }),
    ),
    legalEntityId: Schema.String.annotate({
      description:
        'Unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) that owns the business line.',
    }),
    salesChannels: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
      }),
    ),
    service: Schema.Literals(['paymentProcessing', 'issuing', 'banking']).annotate({
      description:
        'The service for which you are creating the business line.\n\n\n\nPossible values:\n*  **paymentProcessing**\n*  **issuing**\n*  **banking**\n\n',
    }),
    sourceOfFunds: Schema.optionalKey(
      SourceOfFundsSchema.annotate({
        description:
          "Contains information about the source of your user's funds. Required only if the `service` is **banking** or **issuing**.",
      }),
    ),
    webData: Schema.optionalKey(
      Schema.Array(WebDataSchema).annotate({
        description:
          "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
      }),
    ),
    webDataExemption: Schema.optionalKey(
      WebDataExemptionSchema.annotate({
        description: 'The reason why the web data is not provided.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'industryCode',
        'industryCodeDescription',
        'legalEntityId',
        'salesChannels',
        'service',
        'sourceOfFunds',
        'webData',
        'webDataExemption',
      ].includes(key),
    ),
  ),
)

export type BusinessLineInfo = Schema.Schema.Type<typeof BusinessLineInfoSchema>

export const BusinessLineInfoUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    industryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A code that represents the industry of your legal entity. For example, **4431A** for computer software stores.',
      }),
    ),
    industryCodeDescription: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the industry code.',
        readOnly: true,
      }),
    ),
    salesChannels: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
      }),
    ),
    sourceOfFunds: Schema.optionalKey(
      SourceOfFundsSchema.annotate({
        description:
          "Contains information about the source of your user's funds. Required only if the `service` is **banking** or **issuing**.",
      }),
    ),
    webData: Schema.optionalKey(
      Schema.Array(WebDataSchema).annotate({
        description:
          "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
      }),
    ),
    webDataExemption: Schema.optionalKey(
      WebDataExemptionSchema.annotate({
        description: 'The reason why the web data is not provided.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'industryCode',
        'industryCodeDescription',
        'salesChannels',
        'sourceOfFunds',
        'webData',
        'webDataExemption',
      ].includes(key),
    ),
  ),
)

export type BusinessLineInfoUpdate = Schema.Schema.Type<typeof BusinessLineInfoUpdateSchema>

export const BusinessLinesSchema = Schema.StructWithRest(
  Schema.Struct({
    businessLines: Schema.Array(BusinessLineSchema).annotate({
      description: 'List of business lines.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['businessLines'].includes(key))),
)

export type BusinessLines = Schema.Schema.Type<typeof BusinessLinesSchema>

export const CalculatePciStatusRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalSalesChannels: Schema.optionalKey(
      Schema.Array(Schema.Literals(['eCommerce', 'ecomMoto', 'pos', 'posMoto'])).annotate({
        description:
          'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['additionalSalesChannels'].includes(key)),
  ),
)

export type CalculatePciStatusRequest = Schema.Schema.Type<typeof CalculatePciStatusRequestSchema>

export const CalculatePciStatusResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    signingRequired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the user is required to sign PCI questionnaires. If **false**, they do not need to sign any questionnaires.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['signingRequired'].includes(key)),
  ),
)

export type CalculatePciStatusResponse = Schema.Schema.Type<typeof CalculatePciStatusResponseSchema>

export const CalculateTermsOfServiceStatusResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    termsOfServiceTypes: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'adyenAccount',
          'adyenCapital',
          'adyenCapitalCashAdvance',
          'adyenCard',
          'adyenChargeCard',
          'adyenForPlatformsAdvanced',
          'adyenForPlatformsManage',
          'adyenFranchisee',
          'adyenIssuing',
          'adyenPccr',
          'directDebit',
          'kycOnInvite',
        ]),
      ).annotate({
        description:
          'The type of Terms of Service that the legal entity needs to accept. If empty, no Terms of Service needs to be accepted.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['termsOfServiceTypes'].includes(key)),
  ),
)

export type CalculateTermsOfServiceStatusResponse = Schema.Schema.Type<
  typeof CalculateTermsOfServiceStatusResponseSchema
>

export const CapabilitySettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    amountPerIndustry: Schema.optionalKey(
      Schema.Record(Schema.String, AmountSchema).annotate({
        description: 'The maximum amount a card holder can spend per industry.',
      }),
    ),
    authorizedCardUsers: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'The number of card holders who can use the card.' }),
    ),
    fundingSource: Schema.optionalKey(
      Schema.Array(Schema.Literals(['credit', 'debit', 'prepaid'])).annotate({
        description: 'The funding source of the card, for example **debit**.',
      }),
    ),
    interval: Schema.optionalKey(
      Schema.Literals(['daily', 'monthly', 'weekly']).annotate({
        description: 'The period when the rule conditions apply.',
      }),
    ),
    maxAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description: 'The maximum amount a card holder can withdraw per day.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amountPerIndustry',
        'authorizedCardUsers',
        'fundingSource',
        'interval',
        'maxAmount',
      ].includes(key),
    ),
  ),
)

export type CapabilitySettings = Schema.Schema.Type<typeof CapabilitySettingsSchema>

export const CheckTaxElectronicDeliveryConsentResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    US1099k: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Consent to electronically deliver tax form US1099-K.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['US1099k'].includes(key))))

export type CheckTaxElectronicDeliveryConsentResponse = Schema.Schema.Type<
  typeof CheckTaxElectronicDeliveryConsentResponseSchema
>

export const DataReviewConfirmationResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    dataReviewedAt: Schema.optionalKey(
      Schema.String.annotate({ description: 'Date when data review was confirmed.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['dataReviewedAt'].includes(key))),
)

export type DataReviewConfirmationResponse = Schema.Schema.Type<
  typeof DataReviewConfirmationResponseSchema
>

export const OwnerEntitySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description:
        'Unique identifier of the resource that owns the document. For `type` **legalEntity**, this value is the unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id). For `type` **bankAccount**, this value is the unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
    }),
    type: Schema.String.annotate({
      description:
        'Type of resource that owns the document.\n\nPossible values: **legalEntity**, **bankAccount**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'type'].includes(key))),
)

export type OwnerEntity = Schema.Schema.Type<typeof OwnerEntitySchema>

export const DocumentSchema = Schema.StructWithRest(
  Schema.Struct({
    attachment: Schema.optionalKey(
      AttachmentSchema.annotate({
        description: 'Object that contains the document.',
        jsonSchemaDeprecated: true,
      }),
    ),
    attachments: Schema.optionalKey(
      Schema.Array(AttachmentSchema).annotate({
        description:
          'Array that contains the document. The array supports multiple attachments for uploading different sides or pages of a document.',
      }),
    ),
    creationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The creation date of the document.', readOnly: true }),
    ),
    description: Schema.String.annotate({ description: 'Your description for the document.' }),
    expiryDate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The expiry date of the document, in YYYY-MM-DD format.',
        jsonSchemaDeprecated: true,
      }),
    ),
    fileName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The filename of the document.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the document.',
        readOnly: true,
      }),
    ),
    issuerCountry: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the document was issued. For example, **US**.',
        jsonSchemaDeprecated: true,
      }),
    ),
    issuerState: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The state or province where the document was issued (AU only).',
        jsonSchemaDeprecated: true,
      }),
    ),
    modificationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The modification date of the document.', readOnly: true }),
    ),
    number: Schema.optionalKey(
      Schema.String.annotate({ description: 'The number in the document.' }),
    ),
    owner: Schema.optionalKey(
      OwnerEntitySchema.annotate({
        description: 'Contains information about the resource that owns the document.',
      }),
    ),
    type: Schema.Literals([
      'bankStatement',
      'driversLicense',
      'identityCard',
      'nationalIdNumber',
      'passport',
      'proofOfAddress',
      'proofOfNationalIdNumber',
      'proofOfResidency',
      'registrationDocument',
      'vatDocument',
      'proofOfOrganizationTaxInfo',
      'proofOfIndividualTaxId',
      'proofOfOwnership',
      'proofOfSignatory',
      'liveSelfie',
      'proofOfIndustry',
      'constitutionalDocument',
      'proofOfFundingOrWealthSource',
      'proofOfRelationship',
      'proofOfDirector',
    ]).annotate({
      description:
        'Type of document, used when providing an ID number or uploading a document. The possible values depend on the legal entity type.\n\n* For **organization**, the `type` values can be **proofOfAddress**, **registrationDocument**, **vatDocument**, **proofOfOrganizationTaxInfo**, **proofOfOwnership**, **proofOfIndustry**, **proofOfSignatory**, **proofOfDirector**, or **proofOfFundingOrWealthSource**.\n\n* For **individual**, the `type` values can be **identityCard**, **driversLicense**, **passport**, **liveSelfie**, **proofOfNationalIdNumber**, **proofOfResidency**, **proofOfIndustry**, **proofOfIndividualTaxId**, **proofOfFundingOrWealthSource** or **proofOfRelationship**.\n\n* For **soleProprietorship**, the `type` values can be **constitutionalDocument**, **proofOfAddress**, or **proofOfIndustry**.\n\n* For **trust**, the `type` value is **constitutionalDocument**.\n\n* For **unincorporatedPartnership**, the `type` value is **constitutionalDocument**.\n\n* Use **bankStatement** to upload documents for a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'attachment',
        'attachments',
        'creationDate',
        'description',
        'expiryDate',
        'fileName',
        'id',
        'issuerCountry',
        'issuerState',
        'modificationDate',
        'number',
        'owner',
        'type',
      ].includes(key),
    ),
  ),
)

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const DocumentPageSchema = Schema.StructWithRest(
  Schema.Struct({
    pageName: Schema.optionalKey(Schema.String),
    pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    type: Schema.optionalKey(Schema.Literals(['BACK', 'FRONT', 'UNDEFINED'])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['pageName', 'pageNumber', 'type'].includes(key)),
  ),
)

export type DocumentPage = Schema.Schema.Type<typeof DocumentPageSchema>

export const DocumentReferenceSchema = Schema.StructWithRest(
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Identifies whether the document is active and used for checks.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your description for the document.' }),
    ),
    fileName: Schema.optionalKey(Schema.String.annotate({ description: 'Document name.' })),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the resource.' }),
    ),
    modificationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The modification date of the document.' }),
    ),
    pages: Schema.optionalKey(
      Schema.Array(DocumentPageSchema).annotate({ description: 'List of document pages' }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Type of document, used when providing an ID number or uploading a document.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['active', 'description', 'fileName', 'id', 'modificationDate', 'pages', 'type'].includes(
        key,
      ),
    ),
  ),
)

export type DocumentReference = Schema.Schema.Type<typeof DocumentReferenceSchema>

export const EntityReferenceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the resource.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))

export type EntityReference = Schema.Schema.Type<typeof EntityReferenceSchema>

export const FinancialReportSchema = Schema.StructWithRest(
  Schema.Struct({
    annualTurnover: Schema.optionalKey(
      Schema.String.annotate({ description: 'The annual turnover of the business.' }),
    ),
    balanceSheetTotal: Schema.optionalKey(
      Schema.String.annotate({ description: 'The balance sheet total of the business.' }),
    ),
    currencyOfFinancialData: Schema.optionalKey(
      Schema.String.annotate({ description: 'The currency used for the financial data.' }),
    ),
    dateOfFinancialData: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The date the financial data were provided, in YYYY-MM-DD format.',
      }),
    ),
    employeeCount: Schema.optionalKey(
      Schema.String.annotate({ description: 'The number of employees of the business.' }),
    ),
    netAssets: Schema.optionalKey(
      Schema.String.annotate({ description: 'The net assets of the business.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'annualTurnover',
        'balanceSheetTotal',
        'currencyOfFinancialData',
        'dateOfFinancialData',
        'employeeCount',
        'netAssets',
      ].includes(key),
    ),
  ),
)

export type FinancialReport = Schema.Schema.Type<typeof FinancialReportSchema>

export const GeneratePciDescriptionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalSalesChannels: Schema.optionalKey(
      Schema.Array(Schema.Literals(['eCommerce', 'ecomMoto', 'pos', 'posMoto'])).annotate({
        description:
          'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
      }),
    ),
    language: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Sets the language of the PCI questionnaire. Its value is a two-character [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1) language code, for example, **en**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['additionalSalesChannels', 'language'].includes(key)),
  ),
)

export type GeneratePciDescriptionRequest = Schema.Schema.Type<
  typeof GeneratePciDescriptionRequestSchema
>

export const GeneratePciDescriptionResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The generated questionnaires in a base64 encoded format.',
      }),
    ),
    language: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-letter [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code for the questionnaire. For example, **en**.',
      }),
    ),
    pciTemplateReferences: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The array of Adyen-generated unique identifiers for the questionnaires. If empty, the user is not required to sign questionnaires.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['content', 'language', 'pciTemplateReferences'].includes(key),
    ),
  ),
)

export type GeneratePciDescriptionResponse = Schema.Schema.Type<
  typeof GeneratePciDescriptionResponseSchema
>

export const GetAcceptedTermsOfServiceDocumentResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    document: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The accepted Terms of Service document in the requested format represented as a Base64-encoded bytes array.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the legal entity.' }),
    ),
    termsOfServiceAcceptanceReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An Adyen-generated reference for the accepted Terms of Service.',
      }),
    ),
    termsOfServiceDocumentFormat: Schema.optionalKey(
      Schema.Literals(['JSON', 'PDF', 'TXT']).annotate({
        description: 'The format of the Terms of Service document.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'document',
        'id',
        'termsOfServiceAcceptanceReference',
        'termsOfServiceDocumentFormat',
      ].includes(key),
    ),
  ),
)

export type GetAcceptedTermsOfServiceDocumentResponse = Schema.Schema.Type<
  typeof GetAcceptedTermsOfServiceDocumentResponseSchema
>

export const PciDocumentInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date the questionnaire was created, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the signed questionnaire.' }),
    ),
    validUntil: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The expiration date of the questionnaire, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['createdAt', 'id', 'validUntil'].includes(key)),
  ),
)

export type PciDocumentInfo = Schema.Schema.Type<typeof PciDocumentInfoSchema>

export const GetPciQuestionnaireInfosResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(PciDocumentInfoSchema).annotate({
        description: 'Information about the signed PCI questionnaires.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))

export type GetPciQuestionnaireInfosResponse = Schema.Schema.Type<
  typeof GetPciQuestionnaireInfosResponseSchema
>

export const GetPciQuestionnaireResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The generated questionnaire in a base64 encoded format.',
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date the questionnaire was created, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the signed questionnaire.' }),
    ),
    validUntil: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The expiration date of the questionnaire, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['content', 'createdAt', 'id', 'validUntil'].includes(key)),
  ),
)

export type GetPciQuestionnaireResponse = Schema.Schema.Type<
  typeof GetPciQuestionnaireResponseSchema
>

export const TermsOfServiceAcceptanceInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    acceptedBy: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the user that accepted the Terms of Service.',
      }),
    ),
    acceptedFor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the legal entity for which the Terms of Service are accepted.',
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date when the Terms of Service were accepted, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An Adyen-generated reference for the accepted Terms of Service.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'adyenAccount',
        'adyenCapital',
        'adyenCapitalCashAdvance',
        'adyenCard',
        'adyenChargeCard',
        'adyenForPlatformsAdvanced',
        'adyenForPlatformsManage',
        'adyenFranchisee',
        'adyenIssuing',
        'adyenPccr',
        'directDebit',
        'kycOnInvite',
      ]).annotate({
        description:
          'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
      }),
    ),
    validTo: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The expiration date for the Terms of Service acceptance, in ISO 8601 extended format. For example, 2022-12-18T00:00:00+01:00.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['acceptedBy', 'acceptedFor', 'createdAt', 'id', 'type', 'validTo'].includes(key),
    ),
  ),
)

export type TermsOfServiceAcceptanceInfo = Schema.Schema.Type<
  typeof TermsOfServiceAcceptanceInfoSchema
>

export const GetTermsOfServiceAcceptanceInfosResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(TermsOfServiceAcceptanceInfoSchema).annotate({
        description: 'The Terms of Service acceptance information.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))

export type GetTermsOfServiceAcceptanceInfosResponse = Schema.Schema.Type<
  typeof GetTermsOfServiceAcceptanceInfosResponseSchema
>

export const GetTermsOfServiceDocumentRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    language: Schema.String.annotate({
      description:
        'The language to be used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible values: **en** for English or **fr** for French.',
    }),
    termsOfServiceDocumentFormat: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The requested format for the Terms of Service document. Default value: JSON. Possible values: **JSON**, **PDF**, or **TXT**.',
      }),
    ),
    type: Schema.Literals([
      'adyenAccount',
      'adyenCapital',
      'adyenCapitalCashAdvance',
      'adyenCard',
      'adyenChargeCard',
      'adyenForPlatformsAdvanced',
      'adyenForPlatformsManage',
      'adyenFranchisee',
      'adyenIssuing',
      'adyenPccr',
      'directDebit',
      'kycOnInvite',
    ]).annotate({
      description:
        'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['language', 'termsOfServiceDocumentFormat', 'type'].includes(key),
    ),
  ),
)

export type GetTermsOfServiceDocumentRequest = Schema.Schema.Type<
  typeof GetTermsOfServiceDocumentRequestSchema
>

export const GetTermsOfServiceDocumentResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    document: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Terms of Service document in Base64-encoded format.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the legal entity.' }),
    ),
    language: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The language used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible value: **en** for English or **fr** for French.\n\nNote that French is only available for some integration types in certain countries/regions. Reach out to your Adyen contact for more information.',
      }),
    ),
    termsOfServiceDocumentFormat: Schema.optionalKey(
      Schema.String.annotate({ description: 'The format of the Terms of Service document.' }),
    ),
    termsOfServiceDocumentId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the Terms of Service document.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'adyenAccount',
        'adyenCapital',
        'adyenCapitalCashAdvance',
        'adyenCard',
        'adyenChargeCard',
        'adyenForPlatformsAdvanced',
        'adyenForPlatformsManage',
        'adyenFranchisee',
        'adyenIssuing',
        'adyenPccr',
        'directDebit',
        'kycOnInvite',
      ]).annotate({
        description:
          'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'document',
        'id',
        'language',
        'termsOfServiceDocumentFormat',
        'termsOfServiceDocumentId',
        'type',
      ].includes(key),
    ),
  ),
)

export type GetTermsOfServiceDocumentResponse = Schema.Schema.Type<
  typeof GetTermsOfServiceDocumentResponseSchema
>

export const IdentificationDataSchema = Schema.StructWithRest(
  Schema.Struct({
    cardNumber: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The card number of the document that was issued (AU only).',
      }),
    ),
    expiryDate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The expiry date of the document, in YYYY-MM-DD format.',
      }),
    ),
    issuerCountry: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the document was issued. For example, **US**.',
        jsonSchemaDeprecated: true,
      }),
    ),
    issuerState: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The state or province where the document was issued (AU only).',
      }),
    ),
    nationalIdExempt: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Applies only to individuals in the US. Set to **true** if the individual does not have an SSN. To verify their identity, Adyen will require them to upload an ID document.',
      }),
    ),
    number: Schema.optionalKey(
      Schema.String.annotate({ description: 'The number in the document.' }),
    ),
    type: Schema.Literals([
      'nationalIdNumber',
      'passport',
      'driversLicense',
      'identityCard',
    ]).annotate({
      description:
        'Type of identity data. For individuals, the following types are supported. See our [onboarding guide](https://docs.adyen.com/platforms/onboard-users/onboarding-steps/?onboarding_type=custom) for other supported countries.\n\n- Australia: **driversLicense**, **passport**\n\n- Hong Kong: **driversLicense**, **nationalIdNumber**, **passport**\n\n- New Zealand: **driversLicense**, **passport**\n\n- Singapore: **driversLicense**, **nationalIdNumber**, **passport** \n\n- All other supported countries: **nationalIdNumber**',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'cardNumber',
        'expiryDate',
        'issuerCountry',
        'issuerState',
        'nationalIdExempt',
        'number',
        'type',
      ].includes(key),
    ),
  ),
)

export type IdentificationData = Schema.Schema.Type<typeof IdentificationDataSchema>

export const NameSchema = Schema.StructWithRest(
  Schema.Struct({
    firstName: Schema.String.annotate({
      description:
        "The individual's first name. Must not be blank.\n\nThe combined length of `firstName` and `lastName` must be at least 3 characters. For example, a `firstName` of N and `lastName` of Ha is accepted.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
    }),
    infix: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The infix in the individual's name, if any.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only symbols, only numbers, or only spaces.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
      }),
    ),
    lastName: Schema.String.annotate({
      description:
        "The individual's last name. Must not be blank.\n\nThe combined length of `firstName` and `lastName` must be at least 3 characters.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['firstName', 'infix', 'lastName'].includes(key)),
  ),
)

export type Name = Schema.Schema.Type<typeof NameSchema>

export const PhoneNumberSchema = Schema.StructWithRest(
  Schema.Struct({
    number: Schema.String.annotate({
      description:
        'The full phone number, including the country code. For example, **+3112345678**.',
    }),
    phoneCountryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code prefix of the phone number. For example, **US** or **NL**.\n\nThe value of the `phoneCountryCode` is determined by the country code digit(s) of `phone.number`',
        readOnly: true,
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The type of phone number.\n Possible values: **mobile**, **landline**, **sip**, **fax.** ',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['number', 'phoneCountryCode', 'type'].includes(key)),
  ),
)

export type PhoneNumber = Schema.Schema.Type<typeof PhoneNumberSchema>

export const SupportSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The support email address of the legal entity. Required if you have a platform setup.',
      }),
    ),
    phone: Schema.optionalKey(
      PhoneNumberSchema.annotate({
        description:
          'The support phone number of the legal entity. Required if you have a platform setup.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['email', 'phone'].includes(key))),
)

export type Support = Schema.Schema.Type<typeof SupportSchema>

export const TaxInformationSchema = Schema.StructWithRest(
  Schema.Struct({
    country: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 2, {
          expected: 'a string of 2 characters',
        }),
      ).annotate({
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.',
      }),
    ),
    number: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The tax ID number (TIN) of the organization or individual.',
      }),
    ),
    numberAbsent: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Set this to **true** if the legal entity or legal arrangement does not have a tax ID number (TIN). Only applicable in Australia.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The TIN type depending on the country where it was issued. Only provide if the country has multiple tax IDs: Singapore, Sweden, the UK, or the US. For example, provide **SSN**, **EIN**, or **ITIN** for the US.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['country', 'number', 'numberAbsent', 'type'].includes(key)),
  ),
)

export type TaxInformation = Schema.Schema.Type<typeof TaxInformationSchema>

export const IndividualSchema = Schema.StructWithRest(
  Schema.Struct({
    birthData: Schema.optionalKey(
      BirthDataSchema.annotate({ description: "The individual's birth information." }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({ description: 'The email address of the legal entity.' }),
    ),
    identificationData: Schema.optionalKey(
      IdentificationDataSchema.annotate({
        description: "Information about the individual's identification document.",
      }),
    ),
    name: NameSchema.annotate({
      description:
        "The individual's name. The combined length of `firstName` and `lastName` must be at least 3 characters.\n\nOnly **-**, **—**, **.**, **/** are allowed as special characters.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
    }),
    nationality: Schema.optionalKey(
      Schema.String.annotate({ description: "The individual's nationality." }),
    ),
    phone: Schema.optionalKey(
      PhoneNumberSchema.annotate({ description: 'The phone number of the legal entity.' }),
    ),
    residentialAddress: AddressSchema.annotate({
      description:
        'The residential address of the individual. Individuals cannot use a PO box as their residential address.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    support: Schema.optionalKey(
      SupportSchema.annotate({
        description:
          'Support information for the legal entity. Required if you have a platform setup.',
      }),
    ),
    taxInformation: Schema.optionalKey(
      Schema.Array(TaxInformationSchema).annotate({
        description: 'The tax information of the individual.',
      }),
    ),
    webData: Schema.optionalKey(
      WebDataSchema.annotate({
        description: 'The website and app URL of the legal entity.',
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'birthData',
        'email',
        'identificationData',
        'name',
        'nationality',
        'phone',
        'residentialAddress',
        'support',
        'taxInformation',
        'webData',
      ].includes(key),
    ),
  ),
)

export type Individual = Schema.Schema.Type<typeof IndividualSchema>

export const SupportingEntityCapabilitySchema = Schema.StructWithRest(
  Schema.Struct({
    allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the capability is allowed for the supporting entity.\n\nIf a capability is allowed for a supporting entity but not for the parent legal entity, this means the legal entity has other supporting entities that failed verification.\n\n**You can use the allowed supporting entity** regardless of the verification status of other supporting entities.',
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Supporting entity reference ', readOnly: true }),
    ),
    requested: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether the supporting entity capability is requested. ',
        readOnly: true,
      }),
    ),
    verificationStatus: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The status of the verification checks for the capability of the supporting entity.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['allowed', 'id', 'requested', 'verificationStatus'].includes(key),
    ),
  ),
)

export type SupportingEntityCapability = Schema.Schema.Type<typeof SupportingEntityCapabilitySchema>

export const LegalEntityCapabilitySchema = Schema.StructWithRest(
  Schema.Struct({
    allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the capability is allowed. Adyen sets this to **true** if the verification is successful.',
        readOnly: true,
      }),
    ),
    allowedLevel: Schema.optionalKey(
      Schema.Literals(['high', 'low', 'medium', 'notApplicable']).annotate({
        description:
          'The capability level that is allowed for the legal entity.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
        readOnly: true,
      }),
    ),
    allowedSettings: Schema.optionalKey(
      CapabilitySettingsSchema.annotate({
        description: 'The settings that are allowed for the legal entity.',
        readOnly: true,
      }),
    ),
    requested: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the capability is requested. To check whether the legal entity is permitted to use the capability, refer to the `allowed` field.',
        readOnly: true,
      }),
    ),
    requestedLevel: Schema.optionalKey(
      Schema.Literals(['high', 'low', 'medium', 'notApplicable']).annotate({
        description:
          'The requested level of the capability. Some capabilities, such as those used in [card issuing](https://docs.adyen.com/issuing/add-capabilities#capability-levels), have different levels. Levels increase the capability, but also require additional checks and increased monitoring.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
        readOnly: true,
      }),
    ),
    requestedSettings: Schema.optionalKey(
      CapabilitySettingsSchema.annotate({
        description: 'The settings that are requested for the legal entity.',
        readOnly: true,
      }),
    ),
    transferInstruments: Schema.optionalKey(
      Schema.Array(SupportingEntityCapabilitySchema).annotate({
        description:
          'The capability status of transfer instruments associated with the legal entity.',
        readOnly: true,
      }),
    ),
    verificationStatus: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The status of the verification checks for the capability.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'allowed',
        'allowedLevel',
        'allowedSettings',
        'requested',
        'requestedLevel',
        'requestedSettings',
        'transferInstruments',
        'verificationStatus',
      ].includes(key),
    ),
  ),
)

export type LegalEntityCapability = Schema.Schema.Type<typeof LegalEntityCapabilitySchema>

export const LegalEntityAssociationSchema = Schema.StructWithRest(
  Schema.Struct({
    associatorId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of another legal entity with which the `legalEntityId` is associated. When the `legalEntityId` is associated to legal entities other than the current one, the response returns all the associations.',
        readOnly: true,
      }),
    ),
    entityType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The legal entity type of associated legal entity.\n\nFor example, **organization**, **soleProprietorship** or **individual**.',
        readOnly: true,
      }),
    ),
    jobTitle: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The individual's job title if the `type` is **uboThroughControl** or **signatory**.",
      }),
    ),
    legalEntityId: Schema.String.annotate({
      description:
        'The unique identifier of the associated [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id).',
    }),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the associated [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id).\n\n- For **individual**, `name.firstName` and `name.lastName`.\n- For **organization**, `legalName`.\n- For **soleProprietorship**, `name`.',
        readOnly: true,
      }),
    ),
    nominee: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Default value: **false**\nSet to **true** if the entity association `type` **director**, **secondaryPartner** or **shareholder** is also a nominee. Only applicable to New Zealand.',
      }),
    ),
    relationship: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The individual's relationship to a legal representative if the `type` is **legalRepresentative**. Possible values: **parent**, **guardian**.",
      }),
    ),
    settlorExemptionReason: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Defines the KYC exemption reason for a settlor associated with a trust. Only applicable to trusts in Australia.\n\nFor example, **professionalServiceProvider**, **deceased**, or **contributionBelowThreshold**.',
      }),
    ),
    type: Schema.Literals([
      'definedBeneficiary',
      'director',
      'immediateParentCompany',
      'legalRepresentative',
      'pciSignatory',
      'protector',
      'secondaryPartner',
      'secondaryTrustee',
      'settlor',
      'signatory',
      'soleProprietorship',
      'trust',
      'trustOwnership',
      'uboThroughControl',
      'uboThroughOwnership',
      'ultimateParentCompany',
      'undefinedBeneficiary',
      'unincorporatedPartnership',
    ]).annotate({
      description:
        'Defines the relationship of the legal entity to the current legal entity.\n\nPossible value for individuals: **legalRepresentative**.\n\nPossible values for organizations: **director**, **signatory**, **trustOwnership**, **uboThroughOwnership**, **uboThroughControl**, **ultimateParentCompany**, or **immediateParentCompany**.\n\nPossible values for sole proprietorships: **soleProprietorship**.\n\nPossible value for trusts: **trust**.\n\nPossible values for trust members: **definedBeneficiary**, **protector**, **secondaryTrustee**, **settlor**, **uboThroughControl**, or **uboThroughOwnership**.\n\nPossible value for unincorporated partnership: **unincorporatedPartnership**.\n\nPossible values for unincorporated partnership members: **secondaryPartner**, **uboThroughControl**, **uboThroughOwnership**',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'associatorId',
        'entityType',
        'jobTitle',
        'legalEntityId',
        'name',
        'nominee',
        'relationship',
        'settlorExemptionReason',
        'type',
      ].includes(key),
    ),
  ),
)

export type LegalEntityAssociation = Schema.Schema.Type<typeof LegalEntityAssociationSchema>

export const StockDataSchema = Schema.StructWithRest(
  Schema.Struct({
    marketIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The four-digit [Market Identifier Code](https://en.wikipedia.org/wiki/Market_Identifier_Code) of the stock market where the organization's stocks are traded.",
      }),
    ),
    stockNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The 12-digit International Securities Identification Number (ISIN) of the company, without dashes (-).',
      }),
    ),
    tickerSymbol: Schema.optionalKey(
      Schema.String.annotate({ description: 'The stock ticker symbol.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['marketIdentifier', 'stockNumber', 'tickerSymbol'].includes(key),
    ),
  ),
)

export type StockData = Schema.Schema.Type<typeof StockDataSchema>

export const TaxReportingClassificationSchema = Schema.StructWithRest(
  Schema.Struct({
    businessType: Schema.optionalKey(
      Schema.Literals([
        'other',
        'listedPublicCompany',
        'subsidiaryOfListedPublicCompany',
        'governmentalOrganization',
        'internationalOrganization',
        'financialInstitution',
      ]).annotate({
        description:
          "The organization's business type.\n\nPossible values: **other**, **listedPublicCompany**, **subsidiaryOfListedPublicCompany**, **governmentalOrganization**, **internationalOrganization**, **financialInstitution**.",
      }),
    ),
    financialInstitutionNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Global Intermediary Identification Number (GIIN) required for FATCA. Only required if the organization is a US financial institution and the `businessType` is **financialInstitution**.',
      }),
    ),
    mainSourceOfIncome: Schema.optionalKey(
      Schema.Literals([
        'businessOperation',
        'realEstateSales',
        'investmentInterestOrRoyalty',
        'propertyRental',
        'other',
      ]).annotate({
        description:
          "The organization's main source of income. Only required if `businessType` is **other**.\n\nPossible values: **businessOperation**, **realEstateSales**, **investmentInterestOrRoyalty**, **propertyRental**, **other**.",
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'nonFinancialNonReportable',
        'financialNonReportable',
        'nonFinancialActive',
        'nonFinancialPassive',
      ]).annotate({
        description:
          'The tax reporting classification type.\n\nPossible values: **nonFinancialNonReportable**, **financialNonReportable**, **nonFinancialActive**, **nonFinancialPassive**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['businessType', 'financialInstitutionNumber', 'mainSourceOfIncome', 'type'].includes(key),
    ),
  ),
)

export type TaxReportingClassification = Schema.Schema.Type<typeof TaxReportingClassificationSchema>

export const OrganizationSchema = Schema.StructWithRest(
  Schema.Struct({
    countryOfGoverningLaw: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
      }),
    ),
    dateOfIncorporation: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The date when the organization was incorporated in YYYY-MM-DD format.',
      }),
    ),
    dateOfInitiationOfLegalProceeding: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required if the value of `statusOfLegalProceeding` is one of the following:\n\n**underJudicialAdministration**, **bankruptcyInsolvency**, **otherLegalMeasures**\n\nThe date at which a legal proceeding was initiated, in **YYYY-MM-DD** format. Example: **2000-02-12**\n',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your description for the organization.' }),
    ),
    doingBusinessAs: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The organization's trading name, if different from the registered legal name.",
      }),
    ),
    doingBusinessAsAbsent: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Set this to **true** if the organization or legal arrangement does not have a `Doing business as` name.',
      }),
    ),
    economicSector: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The sector of the economy the legal entity operates within, represented by a 2-4 digit code that may include a ".". Example: 45.11\n\nYou can locate economic sector codes for your area by referencing codes defined by the NACE (Nomenclature of Economic Activities) used in the European Union.\n',
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({ description: 'The email address of the legal entity.' }),
    ),
    financialReports: Schema.optionalKey(
      Schema.Array(FinancialReportSchema).annotate({
        description: 'The financial report information of the organization.',
      }),
    ),
    globalLegalEntityIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The global legal entity identifier for the organization.\n\nThis field is not required if the `registrationNumber` for the organization has been provided.',
      }),
    ),
    headOfficeIndicator: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates that the registered business address is also the company's headquarters.",
      }),
    ),
    institutionalSector: Schema.optionalKey(
      Schema.Literals([
        'nonFinancialCorporation',
        'centralBank',
        'creditInstitutions',
        'depositTakingCorporations',
        'moneyMarketFunds',
        'nonMMFInvestmentFunds',
        'financialVehicleCorporation',
        'otherFinancialIntermediaries',
        'financialAuxiliaries',
        'captiveFinancialInstitutionsAndMoneyLenders',
        'insuranceCorporations',
        'pensionFunds',
        'centralGovernment',
        'stateGovernment',
        'localGovernment',
        'socialSecurityFunds',
        'nonProfitInstitutionsServingHouseholds',
      ]).annotate({ description: 'The institutional sector the organization operates within.' }),
    ),
    legalForm: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The type of business entity as defined in the national legal system. Use a legal form listed within the accepted legal forms compiled by the Central Bank of Europe.\n',
      }),
    ),
    legalName: Schema.String.annotate({
      description:
        "The organization's legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **\"**, **'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
    }),
    phone: Schema.optionalKey(
      PhoneNumberSchema.annotate({ description: 'The phone number of the legal entity.' }),
    ),
    principalPlaceOfBusiness: Schema.optionalKey(
      AddressSchema.annotate({
        description:
          'The address where the organization operates from. Provide this if the principal place of business is different from the `registeredAddress`.',
      }),
    ),
    registeredAddress: AddressSchema.annotate({
      description:
        'The address of the organization registered at their registrar (such as the Chamber of Commerce). If you use a PO box, you must also provide a `principalPlaceOfBusiness`. The principal place of business cannot be a PO box.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    registrationNumber: Schema.optionalKey(
      Schema.String.annotate({ description: "The organization's registration number." }),
    ),
    registrationNumberAbsent: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Set this to **true** if the organization does not have a registration number available. Only applicable for organizations in New Zealand, and incorporated partnerships and government organizations in Australia.',
      }),
    ),
    residentialAddressIndicator: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
      }),
    ),
    statusOfLegalProceeding: Schema.optionalKey(
      Schema.Literals([
        'noLegalActionsTaken',
        'underJudicialAdministration',
        'bankruptcyInsolvency',
        'otherLegalMeasures',
      ]).annotate({
        description:
          'The status of any current or past legal action taken against the legal entity.\n\nPossible values: **noLegalActionsTaken**, **underJudicialAdministration**, **bankruptcyInsolvency**, **otherLegalMeasures**\n\nIf the value of this field is **noLegalActionsTaken**, then `dateOfInitiationOfLegalProceeding` is not required. Otherwise, it is required.\n',
      }),
    ),
    stockData: Schema.optionalKey(
      StockDataSchema.annotate({
        description:
          "Information about the organization's publicly traded stock. Provide this object only if `type` is **listedPublicCompany**.",
      }),
    ),
    support: Schema.optionalKey(
      SupportSchema.annotate({
        description:
          'Support information for the legal entity. Required if you have a platform setup.',
      }),
    ),
    taxInformation: Schema.optionalKey(
      Schema.Array(TaxInformationSchema).annotate({
        description: 'The tax information of the organization.',
      }),
    ),
    taxReportingClassification: Schema.optionalKey(
      TaxReportingClassificationSchema.annotate({
        description:
          'The tax reporting classification (FATCA/CRS self-certification) of the organization. Not required if your organization is US-based and requests business bank account capabilities.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'associationIncorporated',
        'governmentalOrganization',
        'listedPublicCompany',
        'nonProfit',
        'partnershipIncorporated',
        'privateCompany',
      ]).annotate({
        description:
          'Type of organization.\n\nPossible values: **associationIncorporated**, **governmentalOrganization**, **listedPublicCompany**, **nonProfit**, **partnershipIncorporated**, **privateCompany**.',
      }),
    ),
    vatAbsenceReason: Schema.optionalKey(
      Schema.Literals(['industryExemption', 'belowTaxThreshold']).annotate({
        description:
          'The reason the organization has not provided a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
      }),
    ),
    vatNumber: Schema.optionalKey(
      Schema.String.annotate({ description: "The organization's VAT number." }),
    ),
    webData: Schema.optionalKey(
      WebDataSchema.annotate({
        description: 'The website and app URL of the legal entity.',
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'countryOfGoverningLaw',
        'dateOfIncorporation',
        'dateOfInitiationOfLegalProceeding',
        'description',
        'doingBusinessAs',
        'doingBusinessAsAbsent',
        'economicSector',
        'email',
        'financialReports',
        'globalLegalEntityIdentifier',
        'headOfficeIndicator',
        'institutionalSector',
        'legalForm',
        'legalName',
        'phone',
        'principalPlaceOfBusiness',
        'registeredAddress',
        'registrationNumber',
        'registrationNumberAbsent',
        'residentialAddressIndicator',
        'statusOfLegalProceeding',
        'stockData',
        'support',
        'taxInformation',
        'taxReportingClassification',
        'type',
        'vatAbsenceReason',
        'vatNumber',
        'webData',
      ].includes(key),
    ),
  ),
)

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const SoleProprietorshipSchema = Schema.StructWithRest(
  Schema.Struct({
    countryOfGoverningLaw: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
      }),
    ),
    dateOfIncorporation: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The date when the legal arrangement was incorporated in YYYY-MM-DD format.',
      }),
    ),
    doingBusinessAs: Schema.optionalKey(
      Schema.String.annotate({ description: 'The registered name, if different from the `name`.' }),
    ),
    doingBusinessAsAbsent: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
      }),
    ),
    financialReports: Schema.optionalKey(
      Schema.Array(FinancialReportSchema).annotate({
        description: 'The information from the financial report of the sole proprietorship.',
      }),
    ),
    name: Schema.String.annotate({
      description:
        'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    principalPlaceOfBusiness: Schema.optionalKey(
      AddressSchema.annotate({
        description:
          'The business address. Required if the principal place of business is different from the `registeredAddress`.',
      }),
    ),
    registeredAddress: AddressSchema.annotate({
      description:
        'The address registered at the registrar, such as the Chamber of Commerce. If you use a PO box, you must also provide a `principalPlaceOfBusiness`. The principal place of business cannot be a PO box.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    registrationNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The registration number.' }),
    ),
    residentialAddressIndicator: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
      }),
    ),
    taxAbsent: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ description: 'The tax information is absent.' }),
    ),
    taxInformation: Schema.optionalKey(
      Schema.Array(TaxInformationSchema).annotate({
        description: 'The tax information of the entity.',
      }),
    ),
    vatAbsenceReason: Schema.optionalKey(
      Schema.Literals(['industryExemption', 'belowTaxThreshold']).annotate({
        description:
          'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
      }),
    ),
    vatNumber: Schema.optionalKey(Schema.String.annotate({ description: 'The VAT number.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'countryOfGoverningLaw',
        'dateOfIncorporation',
        'doingBusinessAs',
        'doingBusinessAsAbsent',
        'financialReports',
        'name',
        'principalPlaceOfBusiness',
        'registeredAddress',
        'registrationNumber',
        'residentialAddressIndicator',
        'taxAbsent',
        'taxInformation',
        'vatAbsenceReason',
        'vatNumber',
      ].includes(key),
    ),
  ),
)

export type SoleProprietorship = Schema.Schema.Type<typeof SoleProprietorshipSchema>

export const TransferInstrumentReferenceSchema = Schema.StructWithRest(
  Schema.Struct({
    accountIdentifier: Schema.String.annotate({
      description: 'The masked IBAN or bank account number.',
    }),
    id: Schema.String.annotate({ description: 'The unique identifier of the resource.' }),
    realLastFour: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Four last digits of the bank account number. If the transfer instrument is created using [instant bank account verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding), and it is a virtual bank account, these digits may be different from the last four digits of the masked account number.',
      }),
    ),
    trustedSource: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Identifies if the bank account was created through [instant bank verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding).',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['accountIdentifier', 'id', 'realLastFour', 'trustedSource'].includes(key),
    ),
  ),
)

export type TransferInstrumentReference = Schema.Schema.Type<
  typeof TransferInstrumentReferenceSchema
>

export const UndefinedBeneficiarySchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The details of the undefined beneficiary.' }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of the undefined beneficiary.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'reference'].includes(key)),
  ),
)

export type UndefinedBeneficiary = Schema.Schema.Type<typeof UndefinedBeneficiarySchema>

export const TrustSchema = Schema.StructWithRest(
  Schema.Struct({
    countryOfGoverningLaw: Schema.String.annotate({
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
    }),
    dateOfIncorporation: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The date when the legal arrangement was incorporated in YYYY-MM-DD format.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A short description about the trust. Only applicable for charitable trusts in New Zealand.',
      }),
    ),
    doingBusinessAs: Schema.optionalKey(
      Schema.String.annotate({ description: 'The registered name, if different from the `name`.' }),
    ),
    doingBusinessAsAbsent: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
      }),
    ),
    name: Schema.String.annotate({
      description:
        'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    principalPlaceOfBusiness: Schema.optionalKey(
      AddressSchema.annotate({
        description:
          'The business address. Required if the principal place of business is different from the `registeredAddress`.',
      }),
    ),
    registeredAddress: AddressSchema.annotate({
      description:
        'The address registered at the registrar, such as the Chamber of Commerce. If you use a PO box, you must also provide a `principalPlaceOfBusiness`. The principal place of business cannot be a PO box.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    registrationNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The registration number.' }),
    ),
    residentialAddressIndicator: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
      }),
    ),
    taxInformation: Schema.optionalKey(
      Schema.Array(TaxInformationSchema).annotate({
        description: 'The tax information of the entity.',
      }),
    ),
    type: Schema.Literals([
      'businessTrust',
      'cashManagementTrust',
      'charitableTrust',
      'corporateUnitTrust',
      'deceasedEstate',
      'discretionaryTrust',
      'discretionaryInvestmentTrust',
      'discretionaryServicesManagementTrust',
      'discretionaryTradingTrust',
      'familyTrust',
      'firstHomeSaverAccountsTrust',
      'fixedTrust',
      'fixedUnitTrust',
      'hybridTrust',
      'listedPublicUnitTrust',
      'otherTrust',
      'pooledSuperannuationTrust',
      'publicTradingTrust',
      'unlistedPublicUnitTrust',
    ]).annotate({
      description:
        'Type of trust.\n\nSee possible values for trusts in [Australia](https://docs.adyen.com/platforms/verification-requirements/?tab=trust_3_4#trust-types-in-australia) and [New Zealand](https://docs.adyen.com/platforms/verification-requirements/?tab=trust_3_4#trust-types-in-new-zealand).',
    }),
    undefinedBeneficiaryInfo: Schema.optionalKey(
      Schema.Array(UndefinedBeneficiarySchema).annotate({
        description: 'The undefined beneficiary information of the entity.',
      }),
    ),
    vatAbsenceReason: Schema.optionalKey(
      Schema.Literals(['industryExemption', 'belowTaxThreshold']).annotate({
        description:
          'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
      }),
    ),
    vatNumber: Schema.optionalKey(Schema.String.annotate({ description: 'The VAT number.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'countryOfGoverningLaw',
        'dateOfIncorporation',
        'description',
        'doingBusinessAs',
        'doingBusinessAsAbsent',
        'name',
        'principalPlaceOfBusiness',
        'registeredAddress',
        'registrationNumber',
        'residentialAddressIndicator',
        'taxInformation',
        'type',
        'undefinedBeneficiaryInfo',
        'vatAbsenceReason',
        'vatNumber',
      ].includes(key),
    ),
  ),
)

export type Trust = Schema.Schema.Type<typeof TrustSchema>

export const UnincorporatedPartnershipSchema = Schema.StructWithRest(
  Schema.Struct({
    countryOfGoverningLaw: Schema.String.annotate({
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
    }),
    dateOfIncorporation: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The date when the legal arrangement was incorporated in YYYY-MM-DD format.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Short description about the Legal Arrangement.' }),
    ),
    doingBusinessAs: Schema.optionalKey(
      Schema.String.annotate({ description: 'The registered name, if different from the `name`.' }),
    ),
    doingBusinessAsAbsent: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
      }),
    ),
    name: Schema.String.annotate({
      description:
        'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    principalPlaceOfBusiness: Schema.optionalKey(
      AddressSchema.annotate({
        description:
          'The business address. Required if the principal place of business is different from the `registeredAddress`.',
      }),
    ),
    registeredAddress: AddressSchema.annotate({
      description:
        'The address registered at the registrar, such as the Chamber of Commerce. If you use a PO box, you must also provide a `principalPlaceOfBusiness`. The principal place of business cannot be a PO box.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    registrationNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The registration number.' }),
    ),
    residentialAddressIndicator: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
      }),
    ),
    taxInformation: Schema.optionalKey(
      Schema.Array(TaxInformationSchema).annotate({
        description: 'The tax information of the entity.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'limitedPartnership',
        'generalPartnership',
        'familyPartnership',
        'commercialPartnership',
        'publicPartnership',
        'otherPartnership',
        'gbr',
        'gmbh',
        'kgaa',
        'cv',
        'vof',
        'maatschap',
        'privateFundLimitedPartnership',
        'businessTrustEntity',
        'businessPartnership',
        'limitedLiabilityPartnership',
        'eg',
        'cooperative',
        'vos',
        'comunidadDeBienes',
        'herenciaYacente',
        'comunidadDePropietarios',
        'sep',
        'sca',
        'bt',
        'kkt',
        'scs',
        'snc',
      ]).annotate({
        description:
          'Type of Partnership.\n\nPossible values:\n*  **limitedPartnership**\n*  **generalPartnership**\n*  **familyPartnership**\n*  **commercialPartnership**\n*  **publicPartnership**\n*  **otherPartnership**\n*  **gbr**\n*  **gmbh**\n*  **kgaa**\n*  **cv**\n*  **vof**\n*  **maatschap**\n*  **privateFundLimitedPartnership**\n*  **businessTrustEntity**\n*  **businessPartnership**\n*  **limitedLiabilityPartnership**\n*  **eg**\n*  **cooperative**\n*  **vos**\n*  **comunidadDeBienes**\n*  **herenciaYacente**\n*  **comunidadDePropietarios**\n*  **sep**\n*  **sca**\n*  **bt**\n*  **kkt**\n*  **scs**\n*  **snc**\n\n',
        readOnly: true,
      }),
    ),
    vatAbsenceReason: Schema.optionalKey(
      Schema.Literals(['industryExemption', 'belowTaxThreshold']).annotate({
        description:
          'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
      }),
    ),
    vatNumber: Schema.optionalKey(Schema.String.annotate({ description: 'The VAT number.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'countryOfGoverningLaw',
        'dateOfIncorporation',
        'description',
        'doingBusinessAs',
        'doingBusinessAsAbsent',
        'name',
        'principalPlaceOfBusiness',
        'registeredAddress',
        'registrationNumber',
        'residentialAddressIndicator',
        'taxInformation',
        'type',
        'vatAbsenceReason',
        'vatNumber',
      ].includes(key),
    ),
  ),
)

export type UnincorporatedPartnership = Schema.Schema.Type<typeof UnincorporatedPartnershipSchema>

export const VerificationDeadlineSchema = Schema.StructWithRest(
  Schema.Struct({
    capabilities: Schema.Array(
      Schema.Literals([
        'acceptExternalFunding',
        'acceptPspFunding',
        'acceptTransactionInRestrictedCountries',
        'acceptTransactionInRestrictedCountriesCommercial',
        'acceptTransactionInRestrictedCountriesConsumer',
        'acceptTransactionInRestrictedIndustries',
        'acceptTransactionInRestrictedIndustriesCommercial',
        'acceptTransactionInRestrictedIndustriesConsumer',
        'acquiring',
        'atmWithdrawal',
        'atmWithdrawalCommercial',
        'atmWithdrawalConsumer',
        'atmWithdrawalInRestrictedCountries',
        'atmWithdrawalInRestrictedCountriesCommercial',
        'atmWithdrawalInRestrictedCountriesConsumer',
        'authorisedPaymentInstrumentUser',
        'getGrantOffers',
        'issueBankAccount',
        'issueCard',
        'issueCardCommercial',
        'issueCardConsumer',
        'issueChargeCard',
        'issueChargeCardCommercial',
        'issueCreditLimit',
        'localAcceptance',
        'payout',
        'payoutToTransferInstrument',
        'processing',
        'receiveFromBalanceAccount',
        'receiveFromPlatformPayments',
        'receiveFromThirdParty',
        'receiveFromTransferInstrument',
        'receiveGrants',
        'receivePayments',
        'sendToBalanceAccount',
        'sendToThirdParty',
        'sendToTransferInstrument',
        'thirdPartyFunding',
        'useCard',
        'useCardCommercial',
        'useCardConsumer',
        'useCardInRestrictedCountries',
        'useCardInRestrictedCountriesCommercial',
        'useCardInRestrictedCountriesConsumer',
        'useCardInRestrictedIndustries',
        'useCardInRestrictedIndustriesCommercial',
        'useCardInRestrictedIndustriesConsumer',
        'useChargeCard',
        'useChargeCardCommercial',
        'withdrawFromAtm',
        'withdrawFromAtmCommercial',
        'withdrawFromAtmConsumer',
        'withdrawFromAtmInRestrictedCountries',
        'withdrawFromAtmInRestrictedCountriesCommercial',
        'withdrawFromAtmInRestrictedCountriesConsumer',
      ]),
    ).annotate({
      description:
        'The list of capabilities that will be disallowed if information is not reviewed by the time of the deadline',
      readOnly: true,
    }),
    entityIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The unique identifiers of the legal entity or supporting entities that the deadline applies to',
        readOnly: true,
      }),
    ),
    expiresAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date that verification is due by before capabilities are disallowed.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['capabilities', 'entityIds', 'expiresAt'].includes(key)),
  ),
)

export type VerificationDeadline = Schema.Schema.Type<typeof VerificationDeadlineSchema>

export const LegalEntitySchema = Schema.StructWithRest(
  Schema.Struct({
    capabilities: Schema.optionalKey(
      Schema.Record(Schema.String, LegalEntityCapabilitySchema).annotate({
        description:
          'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      }),
    ),
    documentDetails: Schema.optionalKey(
      Schema.Array(DocumentReferenceSchema).annotate({
        description: 'List of documents uploaded for the legal entity.',
      }),
    ),
    documents: Schema.optionalKey(
      Schema.Array(EntityReferenceSchema).annotate({
        description: 'List of documents uploaded for the legal entity.',
        jsonSchemaDeprecated: true,
      }),
    ),
    entityAssociations: Schema.optionalKey(
      Schema.Array(LegalEntityAssociationSchema).annotate({
        description:
          'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
      }),
    ),
    id: Schema.String.annotate({
      description: 'The unique identifier of the legal entity.',
      readOnly: true,
    }),
    individual: Schema.optionalKey(
      IndividualSchema.annotate({
        description: 'Information about the individual. Required if `type` is **individual**.',
      }),
    ),
    organization: Schema.optionalKey(
      OrganizationSchema.annotate({
        description: 'Information about the organization. Required if `type` is **organization**.',
      }),
    ),
    problems: Schema.optionalKey(
      Schema.Array(CapabilityProblemSchema).annotate({
        description: 'List of verification errors related to capabilities for the legal entity.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({ description: 'Your reference for the legal entity, maximum 150 characters.' }),
    ),
    soleProprietorship: Schema.optionalKey(
      SoleProprietorshipSchema.annotate({
        description:
          'Information about the sole proprietorship. Required if `type` is **soleProprietorship**.',
      }),
    ),
    transferInstruments: Schema.optionalKey(
      Schema.Array(TransferInstrumentReferenceSchema).annotate({
        description: 'List of transfer instruments that the legal entity owns.',
        readOnly: true,
      }),
    ),
    trust: Schema.optionalKey(
      TrustSchema.annotate({
        description: 'Information about the trust. Required if `type` is **trust**.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'individual',
        'organization',
        'soleProprietorship',
        'trust',
        'unincorporatedPartnership',
      ]).annotate({
        description:
          'The type of legal entity.\n\nPossible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
      }),
    ),
    unincorporatedPartnership: Schema.optionalKey(
      UnincorporatedPartnershipSchema.annotate({
        description:
          'Information about the unincorporated partnership. Required if `type` is **unincorporatedPartnership**.',
      }),
    ),
    verificationDeadlines: Schema.optionalKey(
      Schema.Array(VerificationDeadlineSchema).annotate({
        description:
          'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
        readOnly: true,
      }),
    ),
    verificationPlan: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'capabilities',
        'documentDetails',
        'documents',
        'entityAssociations',
        'id',
        'individual',
        'organization',
        'problems',
        'reference',
        'soleProprietorship',
        'transferInstruments',
        'trust',
        'type',
        'unincorporatedPartnership',
        'verificationDeadlines',
        'verificationPlan',
      ].includes(key),
    ),
  ),
)

export type LegalEntity = Schema.Schema.Type<typeof LegalEntitySchema>

export const LegalEntityInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    capabilities: Schema.optionalKey(
      Schema.Record(Schema.String, LegalEntityCapabilitySchema).annotate({
        description:
          'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      }),
    ),
    entityAssociations: Schema.optionalKey(
      Schema.Array(LegalEntityAssociationSchema).annotate({
        description:
          'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
      }),
    ),
    individual: Schema.optionalKey(
      IndividualSchema.annotate({
        description: 'Information about the individual. Required if `type` is **individual**.',
      }),
    ),
    organization: Schema.optionalKey(
      OrganizationSchema.annotate({
        description: 'Information about the organization. Required if `type` is **organization**.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({ description: 'Your reference for the legal entity, maximum 150 characters.' }),
    ),
    soleProprietorship: Schema.optionalKey(
      SoleProprietorshipSchema.annotate({
        description:
          'Information about the sole proprietorship. Required if `type` is **soleProprietorship**.',
      }),
    ),
    trust: Schema.optionalKey(
      TrustSchema.annotate({
        description: 'Information about the trust. Required if `type` is **trust**.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'individual',
        'organization',
        'soleProprietorship',
        'trust',
        'unincorporatedPartnership',
      ]).annotate({
        description:
          'The type of legal entity.\n\nPossible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
      }),
    ),
    unincorporatedPartnership: Schema.optionalKey(
      UnincorporatedPartnershipSchema.annotate({
        description:
          'Information about the unincorporated partnership. Required if `type` is **unincorporatedPartnership**.',
      }),
    ),
    verificationPlan: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'capabilities',
        'entityAssociations',
        'individual',
        'organization',
        'reference',
        'soleProprietorship',
        'trust',
        'type',
        'unincorporatedPartnership',
        'verificationPlan',
      ].includes(key),
    ),
  ),
)

export type LegalEntityInfo = Schema.Schema.Type<typeof LegalEntityInfoSchema>

export const LegalEntityInfoRequiredTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    capabilities: Schema.optionalKey(
      Schema.Record(Schema.String, LegalEntityCapabilitySchema).annotate({
        description:
          'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      }),
    ),
    entityAssociations: Schema.optionalKey(
      Schema.Array(LegalEntityAssociationSchema).annotate({
        description:
          'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
      }),
    ),
    individual: Schema.optionalKey(
      IndividualSchema.annotate({
        description: 'Information about the individual. Required if `type` is **individual**.',
      }),
    ),
    organization: Schema.optionalKey(
      OrganizationSchema.annotate({
        description: 'Information about the organization. Required if `type` is **organization**.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({ description: 'Your reference for the legal entity, maximum 150 characters.' }),
    ),
    soleProprietorship: Schema.optionalKey(
      SoleProprietorshipSchema.annotate({
        description:
          'Information about the sole proprietorship. Required if `type` is **soleProprietorship**.',
      }),
    ),
    trust: Schema.optionalKey(
      TrustSchema.annotate({
        description: 'Information about the trust. Required if `type` is **trust**.',
      }),
    ),
    type: Schema.Literals([
      'individual',
      'organization',
      'soleProprietorship',
      'trust',
      'unincorporatedPartnership',
    ]).annotate({
      description:
        'The type of legal entity.\n\n Possible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
    }),
    unincorporatedPartnership: Schema.optionalKey(
      UnincorporatedPartnershipSchema.annotate({
        description:
          'Information about the unincorporated partnership. Required if `type` is **unincorporatedPartnership**.',
      }),
    ),
    verificationPlan: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'capabilities',
        'entityAssociations',
        'individual',
        'organization',
        'reference',
        'soleProprietorship',
        'trust',
        'type',
        'unincorporatedPartnership',
        'verificationPlan',
      ].includes(key),
    ),
  ),
)

export type LegalEntityInfoRequiredType = Schema.Schema.Type<
  typeof LegalEntityInfoRequiredTypeSchema
>

export const OnboardingLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL of the hosted onboarding page where you need to redirect your user. This URL:\n\n - Expires after 4 minutes.\n\n- Can only be used once.\n\n- Can only be clicked once by the user.\n\nIf the link expires, you need to create a new link.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['url'].includes(key))))

export type OnboardingLink = Schema.Schema.Type<typeof OnboardingLinkSchema>

export const OnboardingLinkSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    acceptedCountries: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of countries the user can choose from in hosted onboarding when `editPrefilledCountry` is allowed.\n\nThe value must be in the two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code format.\n\nThe array is empty by default, allowing all [countries and regions supported by hosted onboarding](https://docs.adyen.com/platforms/onboard-users/#hosted-onboarding).',
      }),
    ),
    allowBankAccountFormatSelection: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Default value: **false**\n\nIndicates if the user can select the format for their payout account (if applicable).',
      }),
    ),
    allowDebugUi: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Default value: **true**\n\nIndicates whether the debug user interface (UI) is enabled. The debug UI provides information for your support staff to diagnose and resolve user issues during onboarding. It can be accessed using a keyboard shortcut.',
      }),
    ),
    allowIntraRegionCrossBorderPayout: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Default value: **false**\n\nIndicates if the user can select a payout account in a different EU/EEA location (including Switzerland and the UK) than the location of their legal entity.',
      }),
    ),
    changeLegalEntityType: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Default value: **true**\n\nIndicates if the user can change their legal entity type.',
      }),
    ),
    editPrefilledCountry: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Default value: **true**\n\nIndicates if the user can change the country of their legal entity's address, for example the registered address of an organization.",
      }),
    ),
    enforceLegalAge: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Default value: **false**\n\nIndicates if only users above the age of 18 can be onboarded.',
      }),
    ),
    hideOnboardingIntroductionIndividual: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the individual legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      }),
    ),
    hideOnboardingIntroductionOrganization: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the organization legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      }),
    ),
    hideOnboardingIntroductionSoleProprietor: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the sole proprietorship legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      }),
    ),
    hideOnboardingIntroductionTrust: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the trust legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      }),
    ),
    instantBankVerification: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Default value: **true**\n\nIndicates if the user can initiate the verification process through open banking providers, like Plaid or Tink.',
      }),
    ),
    requirePciSignEcomMoto: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **ecomMoto** sales channel type.',
      }),
    ),
    requirePciSignEcommerce: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **eCommerce** sales channel type.',
      }),
    ),
    requirePciSignPos: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **pos** sales channel type.',
      }),
    ),
    requirePciSignPosMoto: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **posMoto** sales channel type.',
      }),
    ),
    transferInstrumentLimit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of transfer instruments the user can create.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'acceptedCountries',
        'allowBankAccountFormatSelection',
        'allowDebugUi',
        'allowIntraRegionCrossBorderPayout',
        'changeLegalEntityType',
        'editPrefilledCountry',
        'enforceLegalAge',
        'hideOnboardingIntroductionIndividual',
        'hideOnboardingIntroductionOrganization',
        'hideOnboardingIntroductionSoleProprietor',
        'hideOnboardingIntroductionTrust',
        'instantBankVerification',
        'requirePciSignEcomMoto',
        'requirePciSignEcommerce',
        'requirePciSignPos',
        'requirePciSignPosMoto',
        'transferInstrumentLimit',
      ].includes(key),
    ),
  ),
)

export type OnboardingLinkSettings = Schema.Schema.Type<typeof OnboardingLinkSettingsSchema>

export const OnboardingLinkInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    locale: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The language that will be used for the page, specified by a combination of two letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language and [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes. See possible valuesfor [marketplaces](https://docs.adyen.com/marketplaces/onboard-users/hosted#supported-languages) or [platforms](https://docs.adyen.com/platforms/onboard-users/hosted#supported-languages). \n\nIf not specified in the request or if the language is not supported, the page uses the browser language. If the browser language is not supported, the page uses **en-US** by default.',
      }),
    ),
    redirectUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL where the user is redirected after they complete hosted onboarding.',
      }),
    ),
    settings: Schema.optionalKey(
      OnboardingLinkSettingsSchema.annotate({
        description:
          'Key-value pairs indicating the settings for the hosted onboarding page. The key represents a specific setting.',
      }),
    ),
    themeId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the hosted onboarding theme.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['locale', 'redirectUrl', 'settings', 'themeId'].includes(key),
    ),
  ),
)

export type OnboardingLinkInfo = Schema.Schema.Type<typeof OnboardingLinkInfoSchema>

export const OnboardingThemeSchema = Schema.StructWithRest(
  Schema.Struct({
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The creation date of the theme.' }),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the theme.' }),
    ),
    id: Schema.String.annotate({ description: 'The unique identifier of the theme.' }),
    properties: Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The properties of the theme.',
    }),
    updatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date when the theme was last updated.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['createdAt', 'description', 'id', 'properties', 'updatedAt'].includes(key),
    ),
  ),
)

export type OnboardingTheme = Schema.Schema.Type<typeof OnboardingThemeSchema>

export const OnboardingThemesSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The next page. Only present if there is a next page.',
      }),
    ),
    previous: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The previous page. Only present if there is a previous page.',
      }),
    ),
    themes: Schema.Array(OnboardingThemeSchema).annotate({
      description: 'List of onboarding themes.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['next', 'previous', 'themes'].includes(key)),
  ),
)

export type OnboardingThemes = Schema.Schema.Type<typeof OnboardingThemesSchema>

export const PciSigningRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    pciTemplateReferences: Schema.Array(Schema.String).annotate({
      description: 'The array of Adyen-generated unique identifiers for the questionnaires.',
    }),
    signedBy: Schema.String.annotate({
      description:
        'The [legal entity ID](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) of the individual who signs the PCI questionnaire.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['pciTemplateReferences', 'signedBy'].includes(key)),
  ),
)

export type PciSigningRequest = Schema.Schema.Type<typeof PciSigningRequestSchema>

export const PciSigningResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    pciQuestionnaireIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The unique identifiers of the signed PCI documents.',
      }),
    ),
    signedBy: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [legal entity ID](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) of the individual who signed the PCI questionnaire.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['pciQuestionnaireIds', 'signedBy'].includes(key)),
  ),
)

export type PciSigningResponse = Schema.Schema.Type<typeof PciSigningResponseSchema>

export const ServiceErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    errorCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Schema.optionalKey(
      Schema.String.annotate({ description: 'The category of the error.' }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'A short explanation of the issue.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The PSP reference of the payment.' }),
    ),
    status: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP response status.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['errorCode', 'errorType', 'message', 'pspReference', 'status'].includes(key),
    ),
  ),
)

export type ServiceError = Schema.Schema.Type<typeof ServiceErrorSchema>

export const SetTaxElectronicDeliveryConsentRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    US1099k: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Consent to electronically deliver tax form US1099-K.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['US1099k'].includes(key))))

export type SetTaxElectronicDeliveryConsentRequest = Schema.Schema.Type<
  typeof SetTaxElectronicDeliveryConsentRequestSchema
>

export const TransferInstrumentSchema = Schema.StructWithRest(
  Schema.Struct({
    bankAccount: BankAccountInfoSchema.annotate({
      description: "Contains information about the legal entity's bank account.",
    }),
    capabilities: Schema.optionalKey(
      Schema.Record(Schema.String, SupportingEntityCapabilitySchema).annotate({
        description: 'List of capabilities for this transfer instrument.',
      }),
    ),
    documentDetails: Schema.optionalKey(
      Schema.Array(DocumentReferenceSchema).annotate({
        description: 'List of documents uploaded for the transfer instrument.',
      }),
    ),
    id: Schema.String.annotate({
      description: 'The unique identifier of the transfer instrument.',
      readOnly: true,
    }),
    legalEntityId: Schema.String.annotate({
      description:
        'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
    }),
    problems: Schema.optionalKey(
      Schema.Array(CapabilityProblemSchema).annotate({
        description:
          'The verification errors related to capabilities for this transfer instrument.',
      }),
    ),
    type: Schema.Literals(['bankAccount', 'recurringDetail']).annotate({
      description: 'The type of transfer instrument.\n\nPossible value: **bankAccount**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'bankAccount',
        'capabilities',
        'documentDetails',
        'id',
        'legalEntityId',
        'problems',
        'type',
      ].includes(key),
    ),
  ),
)

export type TransferInstrument = Schema.Schema.Type<typeof TransferInstrumentSchema>

export const TransferInstrumentInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    bankAccount: BankAccountInfoSchema.annotate({
      description: "Contains information about the legal entity's bank account.",
    }),
    legalEntityId: Schema.String.annotate({
      description:
        'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
    }),
    type: Schema.Literals(['bankAccount', 'recurringDetail']).annotate({
      description: 'The type of transfer instrument.\n\nPossible value: **bankAccount**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['bankAccount', 'legalEntityId', 'type'].includes(key)),
  ),
)

export type TransferInstrumentInfo = Schema.Schema.Type<typeof TransferInstrumentInfoSchema>

export const VerificationErrorsSchema = Schema.StructWithRest(
  Schema.Struct({
    problems: Schema.optionalKey(
      Schema.Array(CapabilityProblemSchema).annotate({
        description: 'List of the verification errors.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['problems'].includes(key))))

export type VerificationErrors = Schema.Schema.Type<typeof VerificationErrorsSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const GetBusinessLinesIdSuccess200Example = {
  summary: 'Details of a business line',
  description: 'Example response when getting the details of a business line',
  value: {
    service: 'banking',
    industryCode: '4531',
    legalEntityId: 'LE00000000000000000000001',
    sourceOfFunds: {
      adyenProcessedFunds: false,
      description: 'Funds from my flower shop business',
      type: 'business',
    },
    webData: [{ webAddress: 'https://www.adyen.com', webAddressId: 'SE322JV223222J5H8V87B3DHN' }],
    id: 'SE322KH223222F5GV2SQ924F6',
  },
}
export const GetDocumentsIdSuccess200Example = {
  summary: 'Details of a document',
  description: 'Example response when getting document details',
  value: {
    type: 'registrationDocument',
    attachments: [{ content: 'JVBERi0xLjQKJcOkw7zDtsOfCjIgMCBv+f/ub0j6JPRX+E3EmC==' }],
    description: 'Registration doc for Example Company',
    fileName: 'Registration doc for Example Company',
    owner: { id: 'LE00000000000000000000001', type: 'legalEntity' },
    id: 'SE322JV223222F5GV2N9L8GDK',
  },
}
export const GetLegalEntitiesIdBusinessLinesSuccess200Example = {
  summary: 'List of business lines for a legal entity',
  description: 'Example response when getting the list of business lines for a legal entity',
  value: {
    businessLines: [
      {
        service: 'banking',
        industryCode: '55',
        legalEntityId: 'LE00000000000000000000001',
        sourceOfFunds: {
          adyenProcessedFunds: false,
          description: 'Funds from my flower shop business',
          type: 'business',
        },
        webData: [
          { webAddress: 'https://www.adyen.com', webAddressId: 'SE577HA334222K5H8V87B3BPU' },
        ],
        id: 'SE322JV223222F5GVGMLNB83F',
      },
      {
        service: 'paymentProcessing',
        industryCode: '339E',
        legalEntityId: 'LE00000000000000000000001',
        salesChannels: ['eCommerce', 'ecomMoto'],
        webData: [{ webAddress: 'https://yoururl.com', webAddressId: 'SE908HJ723222F5GVGPNR55YH' }],
        id: 'SE322JV223222F5GVGPNRB9GJ',
      },
    ],
  },
}
export const GetLegalEntitiesIdPciQuestionnairesPciidSuccess200Example = {
  summary: 'Details of a PCI questionnaire',
  description: 'Example response when getting the details of a PCI questionnaire',
  value: {
    content: 'JVBERi0xLjQKJcOkw7zDtsOfCjIgMCBv+f/ub0j6JPRX+E3EmC==',
    createdAt: '2023-03-02T17:54:19.538365Z',
    id: 'PCID422GZ22322565HHMH48CW63CPH',
    validUntil: '2024-03-01T17:54:19.538365Z',
  },
}
export const GetLegalEntitiesIdPciQuestionnairesSuccess200Example = {
  summary: 'Details of PCI questionnaires signed by a user',
  description: 'Example response when getting the list of PCI questionnaires',
  value: {
    data: [
      {
        createdAt: '2023-03-02T17:54:19.538365Z',
        id: 'PCID422GZ22322565HHMH48CW63CPH',
        validUntil: '2024-03-01T17:54:19.538365Z',
      },
      {
        createdAt: '2023-03-02T17:54:19.538365Z',
        id: 'PCID422GZ22322565HHMH49CW75Z9H',
        validUntil: '2024-03-01T17:54:19.538365Z',
      },
    ],
  },
}
export const GetLegalEntitiesIdSuccess200Example = {
  summary: 'Details of a legal entity',
  description: 'Example response when getting the details of a legal entity',
  value: {
    capabilities: {
      sendToTransferInstrument: {
        allowed: false,
        requested: true,
        transferInstruments: [
          {
            allowed: false,
            id: 'SE322KH223222F5GXZFNM3BGP',
            requested: true,
            verificationStatus: 'pending',
          },
        ],
        verificationStatus: 'pending',
      },
      receivePayments: { allowed: false, requested: true, verificationStatus: 'pending' },
      sendToBalanceAccount: { allowed: false, requested: true, verificationStatus: 'pending' },
      receiveFromPlatformPayments: {
        allowed: false,
        requested: true,
        verificationStatus: 'pending',
      },
      receiveFromBalanceAccount: { allowed: false, requested: true, verificationStatus: 'pending' },
    },
    individual: {
      email: 's.hopper@example.com',
      birthData: { dateOfBirth: '1990-06-21' },
      name: { firstName: 'Simone', lastName: 'Hopper' },
      phone: { number: '+31858888138', phoneCountryCode: 'NL', type: 'mobile' },
      residentialAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
        street2: '274',
      },
    },
    type: 'individual',
    id: 'YOUR_LEGAL_ENTITY',
    transferInstruments: [
      {
        id: 'SE322KH223222F5GXZFNM3BGP',
        accountIdentifier: 'NL**ABNA******0123',
        trustedSource: false,
      },
    ],
  },
}
export const GetLegalEntitiesIdTermsOfServiceAcceptanceInfosSuccess200Example = {
  summary: 'Terms of Service information for a legal entity',
  description: 'Example response when getting Terms of Service information for a legal entity',
  value: {
    data: [
      {
        acceptedBy: 'LE00000000000000000000002',
        acceptedFor: 'LE00000000000000000000001',
        createdAt: '2022-12-05T13:36:58.212253Z',
        id: 'TOSA000AB00000000B2AAAB2BA0AA0',
        type: 'adyenIssuing',
      },
    ],
  },
}
export const GetLegalEntitiesIdTermsOfServiceStatusSuccess200Example = {
  summary: 'Terms of Service status for a legal entity',
  description: 'Example response when getting the type of Terms of Service',
  value: { termsOfServiceTypes: ['adyenIssuing'] },
}
export const GetThemesIdSuccess200Example = {
  summary: 'Details of a page theme',
  description: 'Example response when getting the details of a page theme',
  value: {
    description: 'Light colors theme',
    properties: {
      privacyStatementPage: 'https://www.adyen.com/legal/terms-and-conditions',
      supportPage: 'https://www.adyen.com/contact',
      logo: 'ONBA422JV223222D5FWC4TK25S3DQW',
      pageTitle: 'Example onboarding light colors',
      backgroundColor: '#FFFFFF',
      faqPage: 'https://docs.adyen.com/hosted-onboarding-faqs',
      backgroundImage: 'ONBA422JV223222D5G82M96F6P2VTV',
      pageLayout: 'withBackground',
    },
    createdAt: '2022-06-22T00:00:00+02:00',
    id: 'ONBT422KH223222D5G82M968PB46HR',
    updatedAt: '2022-08-25T00:00:00+02:00',
  },
}
export const GetThemesSuccess200Example = {
  summary: 'List of hosted onboarding themes for your balance platform',
  description: 'Example response when getting the list of hosted onboarding themes',
  value: {
    themes: [
      {
        description: 'Dark colors theme',
        properties: {
          supportPage: 'https://www.adyen.com/contact',
          logo: 'ONBA422JV223222D5G8VG2T8JV39GV',
          pageTitle: 'Example onboarding dark colors',
          backgroundColor: '#000000',
          faqPage: 'https://docs.adyen.com/hosted-onboarding-faqs',
          backgroundImage: 'ONBA422KH223222D5G8VG2TG9S5ZBH',
          pageLayout: 'withBackground',
        },
        createdAt: '2022-01-20T00:00:00+01:00',
        id: 'ONBT422JV223222D5FGJ77B9C52WNN',
        updatedAt: '2022-08-25T00:00:00+02:00',
      },
      {
        description: 'Light colors theme',
        properties: {
          privacyStatementPage: 'https://www.adyen.com/legal/terms-and-conditions',
          supportPage: 'https://www.adyen.com/contact',
          logo: 'ONBA422JV223222D5FWC4TK25S3DQW',
          pageTitle: 'Example onboarding light colors',
          backgroundColor: '#FFFFFF',
          faqPage: 'https://docs.adyen.com/hosted-onboarding-faqs',
          backgroundImage: 'ONBA422JV223222D5G82M96F6P2VTV',
          pageLayout: 'withBackground',
        },
        createdAt: '2022-06-22T00:00:00+02:00',
        id: 'ONBT422KH223222D5G82M968PB46HR',
        updatedAt: '2022-08-25T00:00:00+02:00',
      },
    ],
  },
}
export const GetTransferInstrumentsIdSuccess200Example = {
  summary: 'Details of a transfer instrument',
  description: 'Example response when getting the details of a new transfer instrument',
  value: {
    bankAccount: {
      accountIdentification: { type: 'iban', iban: 'NL62ABNA0000000123' },
      countryCode: 'NL',
    },
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
    id: 'SE322KH223222F5GXZFNM3BGP',
  },
}
export const PatchBusinessLinesIdUpdateBusinessLineExample = {
  summary: 'Update a business line',
  description: 'Example request for updating the industry code of a business line',
  value: { industryCode: '55', webData: [{ webAddress: 'https://www.example.com' }] },
}
export const PatchBusinessLinesIdUpdateBusinessLine200Example = {
  summary: 'Business line updated',
  description: 'Example response for updating the industry code of a business line',
  value: {
    service: 'banking',
    industryCode: '55',
    legalEntityId: 'LE00000000000000000000001',
    sourceOfFunds: {
      adyenProcessedFunds: false,
      description: 'Funds from my flower shop business',
      type: 'business',
    },
    webData: [{ webAddress: 'https://www.example.com', webAddressId: 'SE966LI345672J5H8V87B3FGH' }],
    id: 'SE322JV223222F5GVGMLNB83F',
  },
}
export const PatchDocumentsIdUpdateDocumentExample = {
  summary: 'Update a document',
  description: 'Example request for updating a document',
  value: { type: 'proofOfIndustry', description: 'Proof of industry doc for Example Company' },
}
export const PatchDocumentsIdUpdateDocument200Example = {
  summary: 'Document updated',
  description: 'Example response when a document is updated',
  value: {
    type: 'proofOfIndustry',
    attachments: [{ content: 'JVBERi0xLjQKJcOkw7zDtsOfCjIgMCBv+f/ub0j6JPRX+E3EmC==' }],
    description: 'Proof of industry for Example Company',
    fileName: 'Proof of industry for Example Company',
    owner: { id: 'LE00000000000000000000001', type: 'legalEntity' },
    id: 'SE322JV223222F5GV2N9L8GDK',
  },
}
export const PatchLegalEntitiesIdChangeLegalEntityTypeExample = {
  summary: 'Change a legal entity from an organization to an individual',
  description: 'Example request when changing the legal entity type',
  value: { type: 'individual' },
}
export const PatchLegalEntitiesIdChangeLegalEntityType200Example = {
  summary: 'Legal entity type changed',
  description: 'Example response when changing the legal entity type',
  value: {
    individual: {
      name: { firstName: 'Explorer', lastName: 'Company based in US' },
      residentialAddress: { country: 'US' },
    },
    type: 'individual',
    id: 'LE00000000000000000000001',
  },
}
export const PatchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidUpdateTermsofServiceExample =
  {
    summary: 'Accept the Terms of Service document',
    description: 'Example request for accepting the Terms of Service document',
    value: { acceptedBy: 'LE00000000000000000000002' },
  }
export const PatchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidUpdateTermsofService200Example =
  {
    summary: 'Terms of Service document accepted',
    description: 'Example response when accepting a Terms of Service document',
    value: {
      acceptedBy: 'LE00000000000000000000002',
      id: 'TOSA000AB00000000B2AAAB2BA0AA0',
      language: 'en',
      termsOfServiceDocumentId: 'abc123',
      type: 'adyenIssuing',
    },
  }
export const PatchLegalEntitiesIdUpdateLegalEntityOrganizationExample = {
  summary: 'Add entity associations to an organization',
  description: 'Example request adding entity associations to a legal entity',
  value: {
    entityAssociations: [
      { jobTitle: 'CEO', legalEntityId: 'LE00000000000000000000002', type: 'uboThroughControl' },
    ],
  },
}
export const PatchLegalEntitiesIdUpdateLegalEntityOrganization200Example = {
  summary: 'Entity associations added',
  description: 'Example response for adding an entity association to an organization',
  value: {
    entityAssociations: [
      {
        associatorId: 'LE00000000000000000000001',
        entityType: 'individual',
        jobTitle: 'CEO',
        legalEntityId: 'LE00000000000000000000002',
        name: 'Simone Hopper',
        type: 'uboThroughControl',
      },
    ],
    organization: {
      email: 'john.doe@adyen.com',
      phone: { number: '646467363', type: 'mobile' },
      description: 'FinTech',
      doingBusinessAs: 'Adyen BV',
      legalName: 'Adyen BV',
      registeredAddress: {
        city: 'AMS',
        country: 'NL',
        postalCode: '1234EE',
        stateOrProvince: 'NH',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
      registrationNumber: '',
      stockData: { marketIdentifier: 'ADYN', stockNumber: 'NL012345ABC4', tickerSymbol: 'ADYN.M' },
      type: 'listedPublicCompany',
    },
    type: 'organization',
    id: 'LE00000000000000000000001',
  },
}
export const PatchLegalEntitiesIdUpdateLegalEntitySolePropExample = {
  summary: 'Add entity associations to a sole proprietorship',
  description: 'Example request adding an entity association to a sole proprietorship',
  value: {
    entityAssociations: [
      { legalEntityId: 'LE00000000000000000000002', type: 'soleProprietorship' },
    ],
  },
}
export const PatchLegalEntitiesIdUpdateLegalEntitySoleProp200Example = {
  summary: 'Entity association added to a sole proprietorship',
  description: 'Example response for adding an entity association to a sole proprietorship',
  value: {
    entityAssociations: [
      {
        associatorId: 'LE00000000000000000000001',
        entityType: 'soleProprietorship',
        legalEntityId: 'LE00000000000000000000002',
        type: 'soleProprietorship',
      },
    ],
    individual: {
      email: 's.eller@example.com',
      birthData: { dateOfBirth: '1990-06-21' },
      name: { firstName: 'Shelly', lastName: 'Eller' },
      residentialAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
    },
    type: 'individual',
    id: 'LE00000000000000000000001',
  },
}
export const PatchLegalEntitiesIdUpdateLegalRepresentativeExample = {
  summary: 'Associate a legal representative with a minor user',
  description: 'Example request associating a legal representative with a minor user',
  value: {
    entityAssociations: [
      {
        legalEntityId: 'LE00000000000000000000002',
        relationship: 'parent',
        type: 'legalRepresentative',
      },
    ],
  },
}
export const PatchLegalEntitiesIdUpdateLegalRepresentative200Example = {
  summary: 'Legal representative associated',
  description: 'Example response for associating a legal representative with a minor user',
  value: {
    entityAssociations: [
      {
        associatorId: 'LE00000000000000000000001',
        legalEntityId: 'LE00000000000000000000002',
        name: 'Simone Hopper',
        type: 'legalRepresentative',
      },
    ],
    individual: {
      email: 's.eller@example.com',
      birthData: { dateOfBirth: '1990-06-21' },
      name: { firstName: 'Shelly', lastName: 'Eller' },
      residentialAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
    },
    type: 'individual',
    id: 'LE00000000000000000000001',
  },
}
export const PatchLegalEntitiesIdUpdateTrustMemberExample = {
  summary: 'Associate a trust member with a trust',
  description: 'Example request associating a trust member with a trust',
  value: {
    entityAssociations: [{ legalEntityId: 'LE00000000000000000000002', type: 'protector' }],
  },
}
export const PatchLegalEntitiesIdUpdateTrustMember200Example = {
  summary: 'Trust member associated',
  description: 'Example response for associating a trust member with a trust',
  value: {
    entityAssociations: [
      {
        associatorId: 'LE00000000000000000000001',
        legalEntityId: 'LE00000000000000000000002',
        name: 'Simone Hopper',
        type: 'protector',
      },
    ],
    trust: {
      name: 'Example Trust',
      type: 'fixedUnitTrust',
      doingBusinessAs: "West's Store",
      countryOfGoverningLaw: 'AU',
      taxInformation: [{ country: 'AU', type: 'ABN', number: '12345678901' }],
      registeredAddress: {
        street: 'Winfield Avenue',
        city: 'Sydney',
        postalCode: '1197',
        stateOrProvince: 'NSW',
        country: 'AU',
      },
      undefinedBeneficiaryInfo: [{ description: 'My future children' }],
    },
    type: 'trust',
    id: 'LE00000000000000000000001',
  },
}
export const PatchLegalEntitiesIdUpdateTrustMemberExemptExample = {
  summary: 'Associate an exempt settlor with a trust',
  description: 'Example request associating an exempt settlor with a trust',
  value: {
    entityAssociations: [
      {
        legalEntityId: 'LE00000000000000000000002',
        type: 'settlor',
        entityType: 'individual',
        settlorExemptionReason: ['deceased', 'professionalServiceProvider'],
      },
    ],
  },
}
export const PatchLegalEntitiesIdUpdateTrustMemberExempt200Example = {
  summary: 'Exempt settlor associated',
  description: 'Example response for associating an exempt settlor with a trust',
  value: {
    entityAssociations: [
      {
        associatorId: 'LE00000000000000000000001',
        legalEntityId: 'LE00000000000000000000002',
        type: 'settlor',
        entityType: 'individual',
        settlorExemptionReason: ['deceased', 'professionalServiceProvider'],
      },
    ],
    trust: {
      name: 'Example Trust',
      type: 'fixedUnitTrust',
      doingBusinessAs: "West's Store",
      countryOfGoverningLaw: 'AU',
      taxInformation: [{ country: 'AU', type: 'ABN', number: '12345678901' }],
      registeredAddress: {
        street: 'Winfield Avenue',
        city: 'Sydney',
        postalCode: '1197',
        stateOrProvince: 'NSW',
        country: 'AU',
      },
      undefinedBeneficiaryInfo: [{ description: 'My future children' }],
    },
    type: 'trust',
    id: 'LE00000000000000000000001',
  },
}
export const PatchTransferInstrumentsIdUpdateTransferInstrumentExample = {
  summary: 'Update a transfer instrument',
  description: 'Example request for updating a transfer instrument',
  value: {
    bankAccount: { accountIdentification: { type: 'iban', iban: 'NL02ABNA0123456789' } },
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
  },
}
export const PatchTransferInstrumentsIdUpdateTransferInstrument200Example = {
  summary: 'Transfer instrument updated',
  description: 'Example response for updating a transfer instrument',
  value: {
    bankAccount: {
      accountIdentification: { type: 'iban', iban: 'NL02ABNA0123456789' },
      countryCode: 'NL',
    },
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
    id: 'SE322KH223222F5GXZFNM3BGP',
  },
}
export const PostBusinessLinesCreateBusinessLinesBusinessAccountsExample = {
  summary: 'Create a business line for a business account',
  description: 'Example request for creating a business line for a business account',
  value: {
    service: 'banking',
    industryCode: '4531',
    webData: [{ webAddress: 'https://www.adyen.com' }],
    legalEntityId: 'LE00000000000000000000001',
    sourceOfFunds: {
      type: 'business',
      amount: { currency: 'EUR', value: 600000 },
      adyenProcessedFunds: false,
      description: 'Funds from my flower shop business',
    },
  },
}
export const PostBusinessLinesCreateBusinessLinesBusinessAccounts200Example = {
  summary: 'Business line created',
  description: 'Example response for creating a business line for a business account',
  value: {
    industryCode: '4531',
    legalEntityId: 'LE00000000000000000000001',
    service: 'banking',
    sourceOfFunds: {
      adyenProcessedFunds: false,
      amount: { currency: 'EUR', value: 600000 },
      description: 'Funds from my flower shop business',
      type: 'business',
    },
    webData: [{ webAddress: 'https://www.adyen.com', webAddressId: 'SE322JV223222F5H4CQGS77V4' }],
    id: 'SE322KT223222D5FJ7TJN2986',
  },
}
export const PostBusinessLinesCreateBusinessLinesIssuingExample = {
  summary: 'Create a business line for card issuing',
  description: 'Example request for creating a business line for card issuing',
  value: {
    legalEntityId: 'LE00000000000000000000001',
    service: 'issuing',
    industryCode: '45391',
    sourceOfFunds: {
      adyenProcessedFunds: false,
      type: 'assetSale',
      dateOfSourceEvent: '2024-12-03',
      description: 'Sale of my property at Turfmarkt 654A, Haarlem, 2011CA.',
      amount: { currency: 'EUR', value: 600000 },
    },
  },
}
export const PostBusinessLinesCreateBusinessLinesIssuing200Example = {
  summary: 'Business line created',
  description: 'Example response for creating a business line for card issuing',
  value: {
    industryCode: '45391',
    legalEntityId: 'LE00000000000000000000001',
    service: 'issuing',
    sourceOfFunds: {
      adyenProcessedFunds: false,
      amount: { currency: 'EUR', value: 600000 },
      dateOfSourceEvent: '2024-12-03',
      description: 'Sale of my property at Turfmarkt 654A, Haarlem, 2011CA.',
      type: 'assetSale',
    },
    id: 'SE3292Q22322695M2KT779RHG',
  },
}
export const PostBusinessLinesCreateBusinessLinesReceiveExample = {
  summary: 'Create a business line for receiving payments',
  description: 'Example request for creating a business line for receiving payments',
  value: {
    service: 'paymentProcessing',
    industryCode: '339E',
    salesChannels: ['eCommerce', 'ecomMoto'],
    legalEntityId: 'LE00000000000000000000001',
    webData: [{ webAddress: 'https://yoururl.com' }],
  },
}
export const PostBusinessLinesCreateBusinessLinesReceive200Example = {
  summary: 'Business line created',
  description: 'Example response for creating a business line for receiving payments',
  value: {
    service: 'paymentProcessing',
    industryCode: '339E',
    legalEntityId: 'LE00000000000000000000001',
    salesChannels: ['eCommerce', 'ecomMoto'],
    webData: [{ webAddress: 'https://yoururl.com', webAddressId: 'SE654AC923222F5H4CQGS77V4' }],
    id: 'SE322KT223222D5FJ7TJN2986',
  },
}
export const PostDocumentsUploadDocumentExample = {
  summary: 'Upload a document',
  description: 'Example request for uploading a document',
  value: {
    type: 'registrationDocument',
    attachments: [{ content: 'JVBERi0xLjQKJcOkw7zDtsOfCjIgMCBv+f/ub0j6JPRX+E3EmC==' }],
    description: 'Registration doc for Example Company',
    owner: { id: 'LE00000000000000000000001', type: 'legalEntity' },
  },
}
export const PostDocumentsUploadDocument200Example = {
  summary: 'Document uploaded',
  description: 'Example response when a document is uploaded',
  value: {
    type: 'registrationDocument',
    attachments: [{ content: 'JVBERi0xLjQKJcOkw7zDtsOfCjIgMCBv+f/ub0j6JPRX+E3EmC==' }],
    description: 'Registration doc for Example Company',
    fileName: 'Registration doc for Example Company',
    owner: { id: 'LE00000000000000000000001', type: 'legalEntity' },
    id: 'SE322JV223222F5GV2N9L8GDK',
  },
}
export const PostLegalEntitiesCreateLegalEntityIndividualAUExample = {
  summary: 'Create a legal entity for an individual residing in Australia',
  description:
    'Example request for creating a legal entity for an individual residing in Australia',
  value: {
    type: 'individual',
    individual: {
      residentialAddress: {
        city: 'Sydney',
        country: 'AU',
        postalCode: '1122',
        stateOrProvince: 'NSW',
        street: 'Winfield Avenue',
        street2: '12',
      },
      name: { firstName: 'Shelly', lastName: 'Eller' },
      identificationData: {
        issuerState: 'NSW',
        number: '1234567891',
        type: 'driversLicense',
        cardNumber: '112327',
      },
      birthData: { dateOfBirth: '1991-01-01' },
      email: 's.hopper@example.com',
    },
  },
}
export const PostLegalEntitiesCreateLegalEntityIndividualAU200Example = {
  summary: 'Individual legal entity created',
  description:
    'Example response for creating a legal entity for an individual residing in Australia',
  value: {
    individual: {
      email: 's.hopper@example.com',
      birthData: { dateOfBirth: '1991-01-01' },
      identificationData: {
        cardNumber: '112327',
        issuerState: 'NSW',
        number: '1234567891',
        type: 'driversLicense',
      },
      name: { firstName: 'Shelly', lastName: 'Eller' },
      residentialAddress: {
        city: 'Sydney',
        country: 'AU',
        postalCode: '1122',
        stateOrProvince: 'NSW',
        street: 'Winfield Avenue',
        street2: '12',
      },
    },
    type: 'individual',
    id: 'LE00000000000000000000001',
  },
}
export const PostLegalEntitiesCreateLegalEntityIndividualNLExample = {
  summary: 'Create a legal entity for an individual residing in the Netherlands',
  description:
    'Example request for creating a legal entity for an individual residing in the Netherlands',
  value: {
    type: 'individual',
    individual: {
      residentialAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
      name: { firstName: 'Shelly', lastName: 'Eller' },
      phone: { number: '+31858888138', type: 'mobile' },
      birthData: { dateOfBirth: '1990-06-21' },
      email: 's.eller@example.com',
    },
  },
}
export const PostLegalEntitiesCreateLegalEntityIndividualNL200Example = {
  summary: 'Individual legal entity created',
  description:
    'Example response for creating a legal entity for an individual residing in the Netherlands',
  value: {
    individual: {
      email: 's.eller@example.com',
      birthData: { dateOfBirth: '1990-06-21' },
      name: { firstName: 'Shelly', lastName: 'Eller' },
      phone: { number: '+31858888138', phoneCountryCode: 'NL', type: 'mobile' },
      residentialAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
    },
    type: 'individual',
    id: 'LE00000000000000000000001',
  },
}
export const PostLegalEntitiesCreateLegalEntityIndividualUSExample = {
  summary: 'Create a legal entity for an individual residing in the US',
  description: 'Example request for creating a legal entity for an individual residing in the US',
  value: {
    type: 'individual',
    individual: {
      residentialAddress: {
        city: 'New York',
        country: 'US',
        postalCode: '10003',
        stateOrProvince: 'NY',
        street: '71 5th Avenue',
        street2: '11th floor',
      },
      phone: { number: '+14153671502', type: 'mobile' },
      name: { firstName: 'Shelly', lastName: 'Eller' },
      birthData: { dateOfBirth: '1990-06-21' },
      email: 's.eller@example.com',
    },
  },
}
export const PostLegalEntitiesCreateLegalEntityIndividualUS200Example = {
  summary: 'Individual legal entity created',
  description: 'Example response for creating a legal entity for an individual residing in the US',
  value: {
    individual: {
      email: 's.eller@example.com',
      phone: { number: '+14153671502', type: 'mobile' },
      birthData: { dateOfBirth: '1990-06-21' },
      name: { firstName: 'Shelly', lastName: 'Eller' },
      residentialAddress: {
        city: 'New York',
        country: 'US',
        postalCode: '10003',
        stateOrProvince: 'NY',
        street: '71 5th Avenue',
        street2: '11th floor',
      },
    },
    type: 'individual',
    id: 'LE00000000000000000000001',
  },
}
export const PostLegalEntitiesCreateLegalEntityOrganizationNLExample = {
  summary: 'Create a legal entity for a Dutch organization',
  description:
    'Example request for creating a legal entity for an organization operating in the Netherlands',
  value: {
    type: 'organization',
    organization: {
      legalName: 'Explorer Company based in NL',
      doingBusinessAs: 'API Company Trading',
      type: 'privateCompany',
      registeredAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
      registrationNumber: '34179503',
      email: 'organization@example.com',
    },
    entityAssociations: [
      { jobTitle: 'CEO', legalEntityId: 'LE00000000000000000000001', type: 'signatory' },
    ],
  },
}
export const PostLegalEntitiesCreateLegalEntityOrganizationNL200Example = {
  summary: 'Organization legal entity created',
  description:
    'Example response for creating a legal entity for an organization operating in the Netherlands',
  value: {
    entityAssociations: [
      {
        associatorId: 'LE00000000000000000000002',
        entityType: 'individual',
        jobTitle: 'CEO',
        legalEntityId: 'LE00000000000000000000001',
        name: 'Simone Hopper',
        type: 'signatory',
      },
    ],
    organization: {
      email: 'organization@example.com',
      doingBusinessAs: 'API Company Trading',
      legalName: 'Explorer Company based in NL',
      registeredAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
      registrationNumber: '34179503',
      type: 'privateCompany',
    },
    type: 'organization',
    id: 'LE00000000000000000000002',
  },
}
export const PostLegalEntitiesCreateLegalEntityOrganizationUSExample = {
  summary: 'Create a legal entity for an organization in the US',
  description:
    'Example request for creating a legal entity for an organization operating in the US',
  value: {
    type: 'organization',
    organization: {
      legalName: 'Explorer Company based in US',
      registrationNumber: '101002749',
      type: 'privateCompany',
      registeredAddress: {
        city: 'New York',
        country: 'US',
        postalCode: '10003',
        stateOrProvince: 'NY',
        street: '71 5th Avenue',
        street2: '11th floor',
      },
    },
  },
}
export const PostLegalEntitiesCreateLegalEntityOrganizationUS200Example = {
  summary: 'Organization legal entity created',
  description:
    'Example response for creating a legal entity for an organization operating in the US',
  value: {
    organization: {
      legalName: 'Explorer Company based in US',
      registrationNumber: '101002749',
      registeredAddress: {
        city: 'New York',
        country: 'US',
        postalCode: '10003',
        stateOrProvince: 'NY',
        street: '71 5th Avenue',
        street2: '11th floor',
      },
      type: 'privateCompany',
    },
    type: 'organization',
    id: 'LE00000000000000000000001',
  },
}
export const PostLegalEntitiesCreateLegalEntityPaymentInstrumentUserExample = {
  summary: 'Create an authorized user for an issued card.',
  description: 'Example request for creating an authorized user for an issued card',
  value: {
    type: 'individual',
    individual: {
      residentialAddress: { country: 'NL' },
      name: { firstName: 'John', lastName: 'Test' },
      birthData: { dateOfBirth: '1990-01-01' },
    },
    capabilities: {
      authorisedPaymentInstrumentUser: { requested: true, requestedLevel: 'notApplicable' },
    },
  },
}
export const PostLegalEntitiesCreateLegalEntityPaymentInstrumentUser200Example = {
  summary: 'Authorized user for an issued card created.',
  description: 'Example response for creating an authorized user for an issued card',
  value: {
    capabilities: {
      authorisedPaymentInstrumentUser: {
        allowed: false,
        requested: true,
        verificationStatus: 'pending',
      },
    },
    individual: {
      birthData: { dateOfBirth: '1990-01-01' },
      name: { firstName: 'John', lastName: 'Test' },
      residentialAddress: { country: 'NL' },
    },
    type: 'individual',
    id: 'LE32DBK223226C5M7MSG8CPD2',
  },
}
export const PostLegalEntitiesCreateLegalEntitySolePropNLExample = {
  summary: 'Create a legal entity for a Dutch sole proprietor',
  description:
    'Example request for creating a legal entity for a sole proprietor operating in the Netherlands',
  value: {
    type: 'soleProprietorship',
    soleProprietorship: {
      name: 'Shelly Seller Sole Trader',
      countryOfGoverningLaw: 'NL',
      registeredAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
    },
  },
}
export const PostLegalEntitiesCreateLegalEntitySolePropNL200Example = {
  summary: 'Sole proprietor legal entity created',
  description:
    'Example response for creating a legal entity for a sole proprietor operating in the Netherlands',
  value: {
    type: 'soleProprietorship',
    soleProprietorship: {
      name: 'Shelly Seller Sole Trader',
      countryOfGoverningLaw: 'NL',
      registeredAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
    },
    id: 'LE00000000000000000000001',
  },
}
export const PostLegalEntitiesCreateLegalEntitySolePropUSExample = {
  summary: 'Create a legal entity for a sole proprietor in the US',
  description:
    'Example request for creating a legal entity for a sole proprietor operating in the US',
  value: {
    type: 'soleProprietorship',
    soleProprietorship: {
      name: 'Shelly Eller Sole Trader',
      countryOfGoverningLaw: 'US',
      registeredAddress: {
        city: 'New York',
        country: 'US',
        postalCode: '10003',
        stateOrProvince: 'NY',
        street: '71 5th Avenue',
        street2: '11th floor',
      },
    },
  },
}
export const PostLegalEntitiesCreateLegalEntitySolePropUS200Example = {
  summary: 'Sole proprietor legal entity created',
  description:
    'Example response for creating a legal entity for a sole proprietor operating in the US',
  value: {
    type: 'soleProprietorship',
    soleProprietorship: {
      name: 'Shelly Eller Sole Trader',
      countryOfGoverningLaw: 'US',
      registeredAddress: {
        city: 'New York',
        country: 'US',
        postalCode: '10003',
        stateOrProvince: 'NY',
        street: '71 5th Avenue',
        street2: '11th floor',
      },
    },
    id: 'LE00000000000000000000001',
  },
}
export const PostLegalEntitiesCreateTrustAUExample = {
  summary: 'Create a legal entity for a trust in Australia',
  description: 'Example request for creating a legal entity for a trust in Australia',
  value: {
    type: 'trust',
    trust: {
      name: 'Example Trust',
      type: 'fixedUnitTrust',
      doingBusinessAs: "West's Store",
      countryOfGoverningLaw: 'AU',
      taxInformation: [{ country: 'AU', type: 'ABN', number: '12345678123' }],
      registeredAddress: {
        street: 'Winfield Avenue',
        city: 'Sydney',
        postalCode: '1197',
        stateOrProvince: 'NSW',
        country: 'AU',
      },
      undefinedBeneficiaryInfo: [{ description: 'My future children' }],
    },
  },
}
export const PostLegalEntitiesCreateTrustAU200Example = {
  summary: 'Trust legal entity created',
  description: 'Example response for creating a legal entity for a trust in Australia',
  value: {
    trust: {
      countryOfGoverningLaw: 'AU',
      doingBusinessAs: "West's Store",
      name: 'Example Trust',
      registeredAddress: {
        city: 'Sydney',
        country: 'AU',
        postalCode: '1197',
        stateOrProvince: 'NSW',
        street: 'Winfield Avenue',
      },
      taxInformation: [{ country: 'AU', number: '12345678901', type: 'ABN' }],
      type: 'fixedUnitTrust',
      undefinedBeneficiaryInfo: [
        { description: 'My future children', reference: 'SE322KH223222J5HJ6JRB75HQ' },
      ],
    },
    type: 'trust',
    id: 'LE322KH223222J5HJ6JRB75C5',
  },
}
export const PostLegalEntitiesCreateUnincorporatedPartnershipAUExample = {
  summary: 'Create a legal entity for an unincorporated partnership in Australia',
  description:
    'Example request for creating a legal entity for an unincorporated partnership in Australia',
  value: {
    type: 'unincorporatedPartnership',
    unincorporatedPartnership: {
      name: 'West Family Partnership',
      type: 'familyPartnership',
      doingBusinessAs: '',
      countryOfGoverningLaw: 'AU',
      taxInformation: [{ country: 'AU', type: 'ABN', number: '12345678901' }],
      registeredAddress: {
        street: ' 53 Winterfield Avenue',
        city: 'Sydney',
        postalCode: '1197',
        stateOrProvince: 'NSW',
        country: 'AU',
      },
      principalPlaceOfBusiness: {
        street: 'East City Street ',
        street2: '222',
        city: 'Sydney',
        postalCode: '5566',
        stateOrProvince: 'NSW',
        country: 'AU',
      },
    },
  },
}
export const PostLegalEntitiesCreateUnincorporatedPartnershipAU200Example = {
  summary: 'Unincorporated partnership legal entity created',
  description:
    'Example response for creating a legal entity for an unincorporated partnership in Australia',
  value: {
    unincorporatedPartnership: {
      countryOfGoverningLaw: 'AU',
      doingBusinessAs: '',
      name: 'West Family Partnership',
      registeredAddress: {
        city: 'Sydney',
        country: 'AU',
        postalCode: '1197',
        stateOrProvince: 'NSW',
        street: 'Winterfield Avenue',
      },
      principalPlaceOfBusiness: {
        street: '53 Winterfield Avenue',
        city: 'Sydney',
        postalCode: '1197',
        stateOrProvince: 'NSW',
        country: 'AU',
      },
      taxInformation: [{ country: 'AU', number: '12345678901', type: 'ABN' }],
      type: 'familyPartnership',
    },
    type: 'unincorporatedPartnership',
    id: 'LE322KH223222J5HJ6JRB78K8',
  },
}
export const PostLegalEntitiesIdCheckVerificationErrorsCheckVerificationErrors200Example = {
  summary: 'Verification errors for a legal entity',
  description: 'Example response when checking the verification errors of a legal entity',
  value: {
    problems: [
      {
        entity: { id: 'LE00000000000000000000001', type: 'LegalEntity' },
        verificationErrors: [
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8179',
            message: "'vatNumber' was missing.",
            remediatingActions: [
              { code: '2_158', message: "Add 'organization.vatNumber' to legal entity." },
            ],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8067',
            message: "'Signatory' was missing.",
            remediatingActions: [
              {
                code: '2_124',
                message:
                  "Add 'organization.entityAssociations' of type 'signatory' to legal entity",
              },
            ],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8189',
            message: "'UBO through control' was missing.",
            remediatingActions: [
              {
                code: '2_151',
                message:
                  "Add 'organization.entityAssociations' of type 'uboThroughControl' to legal entity",
              },
            ],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments'],
            code: '2_8190',
            message: "'businessLine' was missing.",
            remediatingActions: [{ code: '2_136', message: 'Add business line' }],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8021',
            message: "'individual.residentialAddress.postalCode' was missing.",
            remediatingActions: [
              {
                code: '2_108',
                message: "Add 'individual.residentialAddress.postalCode' to legal entity",
              },
            ],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8064',
            message: "'UBO through ownership' was missing.",
            remediatingActions: [
              {
                code: '2_123',
                message:
                  "Add 'organization.entityAssociations' of type 'uboThroughOwnership' to legal entity",
              },
            ],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8141',
            message: "'Registration document' was missing.",
            remediatingActions: [{ code: '1_501', message: 'Upload a registration document' }],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8019',
            message: "'individual.residentialAddress.street' was missing.",
            remediatingActions: [
              {
                code: '2_106',
                message: "Add 'individual.residentialAddress.street' to legal entity",
              },
            ],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8020',
            message: "'individual.residentialAddress.city' was missing.",
            remediatingActions: [
              {
                code: '2_107',
                message: "Add 'individual.residentialAddress.city' to legal entity",
              },
            ],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8045',
            message: "'organization.taxId' was missing.",
            remediatingActions: [
              { code: '2_118', message: "Add 'organization.taxId' to legal entity" },
            ],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8043',
            message: "'organization.registrationNumber' was missing.",
            remediatingActions: [
              { code: '2_117', message: "Add 'organization.registrationNumber' to legal entity" },
            ],
            type: 'dataMissing',
          },
        ],
      },
    ],
  },
}
export const PostLegalEntitiesIdConfirmDataReviewConfirmDataReview200Example = {
  summary: 'Data review for a legal entity',
  description: 'Example response when reviewing the data for a legal entity',
  value: { dataReviewedAt: '2023-11-13T15:19:02Z' },
}
export const PostLegalEntitiesIdOnboardingLinksCreateOnboardingLinkExample = {
  summary: 'Create a hosted onboarding link',
  description: 'Example request for creating a hosted onboarding link',
  value: {
    themeId: 'YOUR_THEME_ID',
    redirectUrl: 'https://your-company.example.com',
    locale: 'nl-NL',
  },
}
export const PostLegalEntitiesIdOnboardingLinksCreateOnboardingLink200Example = {
  summary: 'Hosted onboarding link created',
  description: 'Example response for a hosted onboarding link',
  value: {
    url: 'https://balanceplatform-test.adyen.com/balanceplatform/uo/form/xtl-...?signature=..&cd=..&redirectUrl=https%3A%2F%2Fyour-company.example.com%2F&expiry=1667226404807&locale=nl-NL',
  },
}
export const PostLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesCreatePciQuestionnaireExample =
  {
    summary: 'Generate PCI questionnaires',
    description: 'Example request for generating PCI questionnaires in French',
    value: { language: 'fr' },
  }
export const PostLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesCreatePciQuestionnaire200Example =
  {
    summary: 'PCI questionnaires returned',
    description: 'Example response for getting PCI questionnaires',
    value: {
      content: 'JVBERi0xLjQKJcOkw7zDtsOfCjIgMCBv+f/ub0j6JPRX+E3EmC==',
      language: 'fr',
      pciTemplateReferences: ['PCIT-T7KC6VGL', 'PCIT-PKB6DKS4'],
    },
  }
export const PostLegalEntitiesIdPciQuestionnairesSignPciTemplatesSignPciQuestionnaireExample = {
  summary: 'Sign PCI questionnaires',
  description: 'Example request for signing PCI questionnaires',
  value: {
    signedBy: 'LE00000000000000000000002',
    pciTemplateReferences: ['PCIT-T7KC6VGL', 'PCIT-PKB6DKS4'],
  },
}
export const PostLegalEntitiesIdPciQuestionnairesSignPciTemplatesSignPciQuestionnaire200Example = {
  summary: 'PCI questionnaires signed',
  description: 'Example response for signing PCI questionnaires',
  value: {
    pciQuestionnaireIds: ['PCID422GZ22322565HHMH48CW63CPH', 'PCID422GZ22322565HHMH49CW75Z9H'],
  },
}
export const PostLegalEntitiesIdTermsOfServiceCreateTermsofServiceExample = {
  summary: 'Get the Terms of Service document',
  description: 'Example request for getting the Terms of Service document',
  value: { type: 'adyenIssuing', language: 'en' },
}
export const PostLegalEntitiesIdTermsOfServiceCreateTermsofService200Example = {
  summary: 'Terms of Service document returned',
  description: 'Example response for getting a Terms of Service document',
  value: {
    id: 'LE00000000000000000000001',
    type: 'adyenIssuing',
    language: 'en',
    document: 'JVBERi0xLjQKJcOkw7zDtsOfCjIgMCBv+f/ub0j6JPRX+E3EmC==',
    termsOfServiceDocumentId: 'abc123',
    termsOfServiceDocumentFormat: 'JSON',
  },
}
export const PostTransferInstrumentsCreateTransferInstrumentEURExample = {
  summary: 'Add an EU bank account',
  description: 'Example request for creating an EU transfer instrument',
  value: {
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
    bankAccount: { accountIdentification: { type: 'iban', iban: 'NL62ABNA0000000123' } },
  },
}
export const PostTransferInstrumentsCreateTransferInstrumentEUR200Example = {
  summary: 'EU bank account added',
  description:
    'Example response for adding an EU bank account as a transfer instrument of a legal entity',
  value: {
    bankAccount: {
      accountIdentification: { type: 'iban', iban: 'NL62ABNA0000000123' },
      countryCode: 'NL',
      trustedSource: false,
    },
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
    capabilities: {
      sendToTransferInstrument: { allowed: false, requested: true, verificationStatus: 'pending' },
    },
    id: 'SE322KH223222F5GXZFNM3BGP',
  },
}
export const PostTransferInstrumentsCreateTransferInstrumentUKExample = {
  summary: 'Add a UK bank account',
  description: 'Example request for creating a UK transfer instrument',
  value: {
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
    bankAccount: {
      accountIdentification: { type: 'ukLocal', accountNumber: '00000123', sortCode: '090102' },
    },
  },
}
export const PostTransferInstrumentsCreateTransferInstrumentUK200Example = {
  summary: 'UK bank account added',
  description:
    'Example response for adding a UK bank account as a transfer instrument of a legal entity',
  value: {
    bankAccount: {
      accountIdentification: { type: 'ukLocal', accountNumber: '00000123', sortCode: '090102' },
      countryCode: 'GB',
      trustedSource: false,
    },
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
    id: 'SE3293N223226C5M9TQ9GFBRV',
  },
}
export const PostTransferInstrumentsCreateTransferInstrumentUSDExample = {
  summary: 'Add a US bank account',
  description: 'Example request for creating a US transfer instrument',
  value: {
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
    bankAccount: {
      accountIdentification: {
        type: 'usLocal',
        accountNumber: '0000000123',
        routingNumber: '121202211',
      },
    },
  },
}
export const PostTransferInstrumentsCreateTransferInstrumentUSD200Example = {
  summary: 'US bank account added',
  description:
    'Example response for adding a US bank account as a transfer instrument of a legal entity',
  value: {
    bankAccount: {
      accountIdentification: {
        type: 'usLocal',
        accountNumber: '0000000123',
        accountType: 'checking',
        routingNumber: '121202211',
      },
      countryCode: 'US',
      trustedSource: false,
    },
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
    capabilities: {
      sendToTransferInstrument: { allowed: false, requested: true, verificationStatus: 'pending' },
    },
    id: 'SE322JV223222F5GJVKHH8DTC',
  },
}

export const postBusinessLinesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BusinessLineInfoSchema),
  response: Schema.toStandardSchemaV1(BusinessLineSchema),
})

export const getBusinessLinesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(BusinessLineSchema),
})

export const deleteBusinessLinesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchBusinessLinesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BusinessLineInfoUpdateSchema),
  response: Schema.toStandardSchemaV1(BusinessLineSchema),
})

export const postDocumentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-requested-verification-code': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DocumentSchema),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const getDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skipContent: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const deleteDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-requested-verification-code': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DocumentSchema),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const postLegalEntitiesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-requested-verification-code': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LegalEntityInfoRequiredTypeSchema),
  response: Schema.toStandardSchemaV1(LegalEntitySchema),
})

export const getLegalEntitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(LegalEntitySchema),
})

export const patchLegalEntitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-requested-verification-code': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LegalEntityInfoSchema),
  response: Schema.toStandardSchemaV1(LegalEntitySchema),
})

export const getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ id: Schema.String, termsofserviceacceptancereference: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ termsOfServiceDocumentFormat: Schema.optionalKey(Schema.String) }),
    ),
    response: Schema.toStandardSchemaV1(GetAcceptedTermsOfServiceDocumentResponseSchema),
  })

export const getLegalEntitiesIdBusinessLinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(BusinessLinesSchema),
})

export const postLegalEntitiesIdCheckTaxElectronicDeliveryConsentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(CheckTaxElectronicDeliveryConsentResponseSchema),
})

export const postLegalEntitiesIdCheckVerificationErrorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(VerificationErrorsSchema),
})

export const postLegalEntitiesIdConfirmDataReviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(DataReviewConfirmationResponseSchema),
})

export const postLegalEntitiesIdOnboardingLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(OnboardingLinkInfoSchema),
  response: Schema.toStandardSchemaV1(OnboardingLinkSchema),
})

export const getLegalEntitiesIdPciQuestionnairesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetPciQuestionnaireInfosResponseSchema),
})

export const postLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(GeneratePciDescriptionRequestSchema),
  response: Schema.toStandardSchemaV1(GeneratePciDescriptionResponseSchema),
})

export const postLegalEntitiesIdPciQuestionnairesSignPciTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(PciSigningRequestSchema),
  response: Schema.toStandardSchemaV1(PciSigningResponseSchema),
})

export const postLegalEntitiesIdPciQuestionnairesSigningRequiredHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CalculatePciStatusRequestSchema),
  response: Schema.toStandardSchemaV1(CalculatePciStatusResponseSchema),
})

export const getLegalEntitiesIdPciQuestionnairesPciidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, pciid: Schema.String })),
  response: Schema.toStandardSchemaV1(GetPciQuestionnaireResponseSchema),
})

export const postLegalEntitiesIdSetTaxElectronicDeliveryConsentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SetTaxElectronicDeliveryConsentRequestSchema),
})

export const postLegalEntitiesIdTermsOfServiceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(GetTermsOfServiceDocumentRequestSchema),
  response: Schema.toStandardSchemaV1(GetTermsOfServiceDocumentResponseSchema),
})

export const patchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, termsofservicedocumentid: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AcceptTermsOfServiceRequestSchema),
  response: Schema.toStandardSchemaV1(AcceptTermsOfServiceResponseSchema),
})

export const getLegalEntitiesIdTermsOfServiceAcceptanceInfosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetTermsOfServiceAcceptanceInfosResponseSchema),
})

export const getLegalEntitiesIdTermsOfServiceStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(CalculateTermsOfServiceStatusResponseSchema),
})

export const postLegalEntitiesIdRequestPeriodicReviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getThemesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OnboardingThemesSchema),
})

export const getThemesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(OnboardingThemeSchema),
})

export const postTransferInstrumentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-requested-verification-code': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(TransferInstrumentInfoSchema),
  response: Schema.toStandardSchemaV1(TransferInstrumentSchema),
})

export const getTransferInstrumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(TransferInstrumentSchema),
})

export const deleteTransferInstrumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchTransferInstrumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-requested-verification-code': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(TransferInstrumentInfoSchema),
  response: Schema.toStandardSchemaV1(TransferInstrumentSchema),
})
