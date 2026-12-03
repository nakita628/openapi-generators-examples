import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'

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

export type AULocalAccountIdentificationSchema = Schema.Schema.Type<
  typeof AULocalAccountIdentificationSchema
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

export type AdditionalBankIdentificationSchema = Schema.Schema.Type<
  typeof AdditionalBankIdentificationSchema
>

export const AddressSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
      ).annotate({
        description:
          'The name of the city.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
      }),
    ),
    country: Schema.String.annotate({
      description:
        'The two-character ISO 3166-1 alpha-2 country code. For example, **US**, **NL**, or **GB**.',
    }),
    line1: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The first line of the street address.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
      }),
    ),
    line2: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The second line of the street address.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
      }),
    ),
    postalCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
      ).annotate({
        description:
          'The postal code.\nMaximum length:\n* 5 digits for an address in the US.\n* 10 characters for an address in all other countries.\n\nSupported characters: **[a-z] [A-Z] [0-9]** and Space.\n\n> Required for addresses in the US.\n',
      }),
    ),
    stateOrProvince: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '   The two-letter ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n\n   > Required for the US and Canada.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['city', 'country', 'line1', 'line2', 'postalCode', 'stateOrProvince'].includes(key),
    ),
  ),
)

export type AddressSchema = Schema.Schema.Type<typeof AddressSchema>

export const LegSchema = Schema.StructWithRest(
  Schema.Struct({
    arrivalAirportCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The IATA 3-letter airport code of the destination airport. This field is required if the airline data includes leg details.',
      }),
    ),
    basicFareCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The basic fare code for this leg.' }),
    ),
    carrierCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'IATA code of the carrier operating the flight.' }),
    ),
    departureAirportCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The IATA three-letter airport code of the departure airport. This field is required if the airline data includes leg details',
      }),
    ),
    departureDate: Schema.optionalKey(
      Schema.String.annotate({ description: 'The flight departure date.' }),
    ),
    flightNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The flight identifier.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'arrivalAirportCode',
        'basicFareCode',
        'carrierCode',
        'departureAirportCode',
        'departureDate',
        'flightNumber',
      ].includes(key),
    ),
  ),
)

export type LegSchema = Schema.Schema.Type<typeof LegSchema>

export const AirlineSchema = Schema.StructWithRest(
  Schema.Struct({
    legs: Schema.optionalKey(
      Schema.Array(LegSchema).annotate({
        description: 'Details about the flight legs for this ticket.',
      }),
    ),
    ticketNumber: Schema.optionalKey(
      Schema.String.annotate({ description: "The ticket's unique identifier" }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['legs', 'ticketNumber'].includes(key)),
  ),
)

export type AirlineSchema = Schema.Schema.Type<typeof AirlineSchema>

export const AmountSchema = Schema.Struct({
  currency: Schema.String.annotate({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  }),
  value: Schema.Union([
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
    .annotate({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
})

export type AmountSchema = Schema.Schema.Type<typeof AmountSchema>

export const AmountAdjustmentSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(AmountSchema.annotate({ description: 'The adjustment amount.' })),
    amountAdjustmentType: Schema.optionalKey(
      Schema.Literals(['atmMarkup', 'authHoldReserve', 'exchange', 'forexMarkup']).annotate({
        description:
          'The type of markup that is applied to an authorised payment.\n\nPossible values: **exchange**, **forexMarkup**, **authHoldReserve**, **atmMarkup**.',
      }),
    ),
    basepoints: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The basepoints associated with the applied markup.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['amount', 'amountAdjustmentType', 'basepoints'].includes(key),
    ),
  ),
)

export type AmountAdjustmentSchema = Schema.Schema.Type<typeof AmountAdjustmentSchema>

export const ApproveTransfersRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    transferIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Contains the unique identifiers of the transfers that you want to approve.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['transferIds'].includes(key))),
)

export type ApproveTransfersRequestSchema = Schema.Schema.Type<typeof ApproveTransfersRequestSchema>

export const BRLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: 'The bank account number, without separators or whitespace.' }),
    bankCode: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'The 3-digit bank code, with leading zeros.' }),
    branchNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({
      description: 'The bank account branch number, without separators or whitespace.',
    }),
    ispb: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ).annotate({ description: 'The 8-digit ISPB, with leading zeros.' }),
    ),
    type: Schema.Literal('brLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('brLocal')))
      .annotate({ description: '**brLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['accountNumber', 'bankCode', 'branchNumber', 'ispb', 'type'].includes(key),
    ),
  ),
)

export type BRLocalAccountIdentificationSchema = Schema.Schema.Type<
  typeof BRLocalAccountIdentificationSchema
>

export const BalanceMutationSchema = Schema.StructWithRest(
  Schema.Struct({
    balance: Schema.optionalKey(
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
        .annotate({
          description:
            "The amount in the payment's currency that is debited or credited on the balance accounting register.",
        }),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    received: Schema.optionalKey(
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
        .annotate({
          description:
            "The amount in the payment's currency that is debited or credited on the received accounting register.",
        }),
    ),
    reserved: Schema.optionalKey(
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
        .annotate({
          description:
            "The amount in the payment's currency that is debited or credited on the reserved accounting register.",
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['balance', 'currency', 'received', 'reserved'].includes(key),
    ),
  ),
)

export type BalanceMutationSchema = Schema.Schema.Type<typeof BalanceMutationSchema>

export const PartyIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(
      AddressSchema.annotate({ description: 'The address of the bank account or card owner.' }),
    ),
    dateOfBirth: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'The date of birth of the individual in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format. For example, **YYYY-MM-DD**.\n\nAllowed only when `type` is **individual**.',
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ).annotate({
        description:
          'The email address of the organization or individual. Maximum length: 254 characters.',
      }),
    ),
    firstName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The first name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
      }),
    ),
    fullName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The full name of the entity that owns the bank account or card.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.\n\nRequired when `category` is **bank**.',
      }),
    ),
    lastName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The last name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({
        description:
          "A unique reference to identify the party or counterparty involved in the transfer. For example, your client's unique wallet or payee ID.\n\nRequired when you include `cardIdentification.storedPaymentMethodId`.",
      }),
    ),
    type: Schema.Literals(['individual', 'organization', 'unknown'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('unknown')))
      .annotate({
        description:
          'The type of entity that owns the bank account or card.\n\nPossible values: **individual**, **organization**, or **unknown**.\n\nRequired when `category` is **card**. In this case, the value must be **individual**.',
      }),
    url: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'The URL of the organization or individual. Maximum length: 255 characters.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'address',
        'dateOfBirth',
        'email',
        'firstName',
        'fullName',
        'lastName',
        'reference',
        'type',
        'url',
      ].includes(key),
    ),
  ),
)

export type PartyIdentificationSchema = Schema.Schema.Type<typeof PartyIdentificationSchema>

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

export type CALocalAccountIdentificationSchema = Schema.Schema.Type<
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

export type CZLocalAccountIdentificationSchema = Schema.Schema.Type<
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

export type DKLocalAccountIdentificationSchema = Schema.Schema.Type<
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

export type HKLocalAccountIdentificationSchema = Schema.Schema.Type<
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

export type HULocalAccountIdentificationSchema = Schema.Schema.Type<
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

export type IbanAccountIdentificationSchema = Schema.Schema.Type<
  typeof IbanAccountIdentificationSchema
>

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

export type NOLocalAccountIdentificationSchema = Schema.Schema.Type<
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

export type NZLocalAccountIdentificationSchema = Schema.Schema.Type<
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

export type NumberAndBicAccountIdentificationSchema = Schema.Schema.Type<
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

export type PLLocalAccountIdentificationSchema = Schema.Schema.Type<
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

export type SELocalAccountIdentificationSchema = Schema.Schema.Type<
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

export type SGLocalAccountIdentificationSchema = Schema.Schema.Type<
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

export type UKLocalAccountIdentificationSchema = Schema.Schema.Type<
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

export type USLocalAccountIdentificationSchema = Schema.Schema.Type<
  typeof USLocalAccountIdentificationSchema
>

export const BankAccountV3Schema = Schema.StructWithRest(
  Schema.Struct({
    accountHolder: PartyIdentificationSchema.annotate({
      description: 'Information about the owner of the bank account.',
    }),
    accountIdentification: Schema.Union([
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
      })(),
      (() => {
        const M0 = BRLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('brLocal') })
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
      })(),
    ]).annotate({
      description:
        'Contains the bank account details. The fields required in this object depend on the country of the bank account and the currency of the transfer.',
    }),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique token that identifies the stored bank account details of the counterparty for a payout.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['accountHolder', 'accountIdentification', 'storedPaymentMethodId'].includes(key),
    ),
  ),
)

export type BankAccountV3Schema = Schema.Schema.Type<typeof BankAccountV3Schema>

export const BankCategoryDataSchema = Schema.StructWithRest(
  Schema.Struct({
    priority: Schema.optionalKey(
      Schema.Literals(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']).annotate({
        description:
          'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
      }),
    ),
    type: Schema.Literal('bank')
      .pipe(Schema.withDecodingDefault(Effect.succeed('bank')))
      .annotate({ description: '**bank**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['priority', 'type'].includes(key)),
  ),
)

export type BankCategoryDataSchema = Schema.Schema.Type<typeof BankCategoryDataSchema>

export const CancelTransfersRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    transferIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Contains the unique identifiers of the transfers that you want to cancel.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['transferIds'].includes(key))),
)

export type CancelTransfersRequestSchema = Schema.Schema.Type<typeof CancelTransfersRequestSchema>

export const CapitalBalanceSchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.String.annotate({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
    fee: Schema.Union([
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
      .annotate({ description: 'Fee amount.' }),
    principal: Schema.Union([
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
      .annotate({ description: 'Principal amount.' }),
    total: Schema.Union([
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
      .annotate({ description: 'Total amount. A sum of principal amount and fee amount.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['currency', 'fee', 'principal', 'total'].includes(key)),
  ),
)

export type CapitalBalanceSchema = Schema.Schema.Type<typeof CapitalBalanceSchema>

export const GrantCounterpartySchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The identifier of the receiving account holder.' }),
    ),
    balanceAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The identifier of the balance account that belongs to the receiving account holder.',
      }),
    ),
    transferInstrumentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The identifier of the transfer instrument that belongs to the legal entity of the account holder.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['accountHolderId', 'balanceAccountId', 'transferInstrumentId'].includes(key),
    ),
  ),
)

export type GrantCounterpartySchema = Schema.Schema.Type<typeof GrantCounterpartySchema>

export const FeeSchema = Schema.Struct({
  amount: AmountSchema.annotate({ description: 'Contains the fee amount.' }),
})

export type FeeSchema = Schema.Schema.Type<typeof FeeSchema>

export const RepaymentTermSchema = Schema.StructWithRest(
  Schema.Struct({
    estimatedDays: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The estimated term for repaying the grant, in days.',
    }),
    maximumDays: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The maximum term for repaying the grant, in days. Only applies when `contractType` is **loan**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['estimatedDays', 'maximumDays'].includes(key)),
  ),
)

export type RepaymentTermSchema = Schema.Schema.Type<typeof RepaymentTermSchema>

export const ThresholdRepaymentSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: AmountSchema.annotate({ description: 'The amount to be repaid on a 30-day basis.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['amount'].includes(key))))

export type ThresholdRepaymentSchema = Schema.Schema.Type<typeof ThresholdRepaymentSchema>

export const RepaymentSchema = Schema.StructWithRest(
  Schema.Struct({
    basisPoints: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The repayment that is deducted daily from incoming net volume, in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).',
    }),
    term: Schema.optionalKey(
      RepaymentTermSchema.annotate({
        description: 'An object containing the details of the configuration for repayment term.',
      }),
    ),
    threshold: Schema.optionalKey(
      ThresholdRepaymentSchema.annotate({
        description: 'An object containing the details of the 30-day repayment threshold.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['basisPoints', 'term', 'threshold'].includes(key)),
  ),
)

export type RepaymentSchema = Schema.Schema.Type<typeof RepaymentSchema>

export const CapitalGrantSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'An object containing the amount of the grant, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    balances: CapitalBalanceSchema.annotate({
      description: 'An object containing the details of the existing grant.',
    }),
    counterparty: Schema.optionalKey(
      GrantCounterpartySchema.annotate({
        description: 'An object containing the details of the receiving party of the grant.',
      }),
    ),
    fee: Schema.optionalKey(
      FeeSchema.annotate({
        description:
          'An object containing the fee currency and value, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    grantAccountId: Schema.String.annotate({
      description: 'The identifier of the grant account used for the grant.',
    }),
    grantOfferId: Schema.String.annotate({
      description:
        'The identifier of the grant offer that has been selected and from which the grant details will be used.',
    }),
    id: Schema.String.annotate({ description: 'The identifier of the grant reference.' }),
    repayment: Schema.optionalKey(
      RepaymentSchema.annotate({
        description: 'An object containing the details of the 30-day repayment threshold.',
      }),
    ),
    status: Schema.Literals([
      'Pending',
      'Active',
      'Repaid',
      'Failed',
      'WrittenOff',
      'Revoked',
    ]).annotate({
      description:
        'The current status of the grant. Possible values: **Pending**, **Active**, **Repaid**, **WrittenOff**, **Failed**, **Revoked**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'balances',
        'counterparty',
        'fee',
        'grantAccountId',
        'grantOfferId',
        'id',
        'repayment',
        'status',
      ].includes(key),
    ),
  ),
)

export type CapitalGrantSchema = Schema.Schema.Type<typeof CapitalGrantSchema>

export const GrantInfoCounterpartySchema = Schema.StructWithRest(
  Schema.Struct({
    balanceAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The identifier of the balance account that belongs to the receiving account holder.',
      }),
    ),
    transferInstrumentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The identifier of the transfer instrument that belongs to the legal entity of the account holder.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['balanceAccountId', 'transferInstrumentId'].includes(key)),
  ),
)

export type GrantInfoCounterpartySchema = Schema.Schema.Type<typeof GrantInfoCounterpartySchema>

export const CapitalGrantInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    counterparty: Schema.optionalKey(
      GrantInfoCounterpartySchema.annotate({
        description: 'An object containing the details of the receiving party of the grant.',
      }),
    ),
    grantAccountId: Schema.String.annotate({
      description: 'The identifier of the grant account used for the grant.',
    }),
    grantOfferId: Schema.String.annotate({
      description:
        'The identifier of the grant offer that has been selected and from which the grant details will be used.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['counterparty', 'grantAccountId', 'grantOfferId'].includes(key),
    ),
  ),
)

export type CapitalGrantInfoSchema = Schema.Schema.Type<typeof CapitalGrantInfoSchema>

export const CapitalGrantsSchema = Schema.StructWithRest(
  Schema.Struct({
    grants: Schema.Array(CapitalGrantSchema).annotate({
      description: 'The unique identifier of the grant.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['grants'].includes(key))))

export type CapitalGrantsSchema = Schema.Schema.Type<typeof CapitalGrantsSchema>

export const CardIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    expiryMonth: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 2, {
          expected: 'a string of 2 characters',
        }),
      ).annotate({
        description:
          'The expiry month of the card.\n\nFormat: two digits. Add a leading zero for single-digit months. For example:\n* 03 = March\n* 11 = November',
      }),
    ),
    expiryYear: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 4, {
          expected: 'a string of 4 characters',
        }),
      ).annotate({
        description: 'The expiry year of the card.\n\nFormat: four digits. For example: 2020',
      }),
    ),
    issueNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ).annotate({
        description: 'The issue number of the card. Applies only to some UK debit cards.',
      }),
    ),
    number: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 4, {
          expected: 'a string of at least 4 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 19, {
          expected: 'a string of at most 19 characters',
        }),
      ).annotate({
        description:
          'The card number without any separators.\n\nFor security, the response only includes the last four digits of the card number.',
      }),
    ),
    startMonth: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 2, {
          expected: 'a string of 2 characters',
        }),
      ).annotate({
        description:
          'The month when the card was issued. Applies only to some UK debit cards.\n\nFormat: two digits. Add a leading zero for single-digit months. For example:\n* 03 = March\n* 11 = November',
      }),
    ),
    startYear: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 4, {
          expected: 'a string of 4 characters',
        }),
      ).annotate({
        description:
          'The year when the card was issued. Applies only to some UK debit cards.\n\nFormat: four digits. For example: 2020',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique [token](/payouts/payout-service/pay-out-to-cards/manage-card-information#save-card-details) created to identify the counterparty.\n\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'expiryMonth',
        'expiryYear',
        'issueNumber',
        'number',
        'startMonth',
        'startYear',
        'storedPaymentMethodId',
      ].includes(key),
    ),
  ),
)

export type CardIdentificationSchema = Schema.Schema.Type<typeof CardIdentificationSchema>

export const CardSchema = Schema.StructWithRest(
  Schema.Struct({
    cardHolder: PartyIdentificationSchema.annotate({
      description: 'Contains information about the cardholder.',
    }),
    cardIdentification: CardIdentificationSchema.annotate({
      description: 'Contains the identification details of the card.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['cardHolder', 'cardIdentification'].includes(key)),
  ),
)

export type CardSchema = Schema.Schema.Type<typeof CardSchema>

export const ConfirmationTrackingDataSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['credited', 'accepted']).annotate({
      description:
        "The status of the transfer.\n\nPossible values:\n\n - **credited**: the funds are credited to your user's transfer instrument or bank account.- **accepted**: the request is accepted by the integration.",
    }),
    type: Schema.Literal('confirmation')
      .pipe(Schema.withDecodingDefault(Effect.succeed('confirmation')))
      .annotate({
        description:
          "The type of the tracking event.\n\nPossible values:\n\n - **confirmation**: the transfer passed Adyen's internal review.",
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['status', 'type'].includes(key))),
)

export type ConfirmationTrackingDataSchema = Schema.Schema.Type<
  typeof ConfirmationTrackingDataSchema
>

export const CounterpartyInfoV3Schema = Schema.StructWithRest(
  Schema.Struct({
    balanceAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
      }),
    ),
    bankAccount: Schema.optionalKey(
      BankAccountV3Schema.annotate({
        description: 'Contains information about the counterparty bank account.',
      }),
    ),
    card: Schema.optionalKey(
      CardSchema.annotate({ description: 'Contains information about the counterparty card.' }),
    ),
    transferInstrumentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['balanceAccountId', 'bankAccount', 'card', 'transferInstrumentId'].includes(key),
    ),
  ),
)

export type CounterpartyInfoV3Schema = Schema.Schema.Type<typeof CounterpartyInfoV3Schema>

export const NameLocationSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(
      Schema.String.annotate({ description: 'The city where the merchant is located.' }),
    ),
    country: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The country where the merchant is located in [three-letter country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
      }),
    ),
    countryOfOrigin: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The home country in [three-digit country code](https://en.wikipedia.org/wiki/ISO_3166-1_numeric) format, used for government-controlled merchants such as embassies.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: "The name of the merchant's shop or service." }),
    ),
    rawData: Schema.optionalKey(Schema.String.annotate({ description: 'The raw data.' })),
    state: Schema.optionalKey(
      Schema.String.annotate({ description: 'The state where the merchant is located.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['city', 'country', 'countryOfOrigin', 'name', 'rawData', 'state'].includes(key),
    ),
  ),
)

export type NameLocationSchema = Schema.Schema.Type<typeof NameLocationSchema>

export const MerchantDataSchema = Schema.StructWithRest(
  Schema.Struct({
    acquirerId: Schema.optionalKey(
      Schema.String.annotate({ description: "The unique identifier of the merchant's acquirer." }),
    ),
    mcc: Schema.optionalKey(Schema.String.annotate({ description: 'The merchant category code.' })),
    merchantId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the merchant.' }),
    ),
    nameLocation: Schema.optionalKey(
      NameLocationSchema.annotate({
        description: 'Contains the name and location of the merchant.',
      }),
    ),
    postalCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The postal code of the merchant.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['acquirerId', 'mcc', 'merchantId', 'nameLocation', 'postalCode'].includes(key),
    ),
  ),
)

export type MerchantDataSchema = Schema.Schema.Type<typeof MerchantDataSchema>

export const CounterpartyV3Schema = Schema.StructWithRest(
  Schema.Struct({
    balanceAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
      }),
    ),
    bankAccount: Schema.optionalKey(
      BankAccountV3Schema.annotate({
        description: 'Contains information about the counterparty bank account.',
      }),
    ),
    card: Schema.optionalKey(
      CardSchema.annotate({ description: 'Contains information about the counterparty card.' }),
    ),
    merchant: Schema.optionalKey(
      MerchantDataSchema.annotate({ description: 'Contains information about the merchant.' }),
    ),
    transferInstrumentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['balanceAccountId', 'bankAccount', 'card', 'merchant', 'transferInstrumentId'].includes(key),
    ),
  ),
)

export type CounterpartyV3Schema = Schema.Schema.Type<typeof CounterpartyV3Schema>

export const DirectDebitInformationSchema = Schema.StructWithRest(
  Schema.Struct({
    dateOfSignature: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date when the direct debit mandate was accepted by your user, in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format.',
      }),
    ),
    dueDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: "The date when the funds are deducted from your user's balance account.",
      }),
    ),
    mandateId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Your unique identifier for the direct debit mandate.',
      }),
    ),
    sequenceType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Identifies the direct debit transfer's type.\nPossible values: **OneOff**, **First**, **Recurring**, **Final**.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['dateOfSignature', 'dueDate', 'mandateId', 'sequenceType'].includes(key),
    ),
  ),
)

export type DirectDebitInformationSchema = Schema.Schema.Type<typeof DirectDebitInformationSchema>

export const EstimationTrackingDataSchema = Schema.StructWithRest(
  Schema.Struct({
    estimatedArrivalTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The estimated time the beneficiary should have access to the funds.',
    }),
    type: Schema.Literal('estimation')
      .pipe(Schema.withDecodingDefault(Effect.succeed('estimation')))
      .annotate({
        description:
          'The type of tracking event. \n\nPossible values: \n\n- **estimation**: the estimated date and time of when the funds will be credited has been determined.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['estimatedArrivalTime', 'type'].includes(key)),
  ),
)

export type EstimationTrackingDataSchema = Schema.Schema.Type<typeof EstimationTrackingDataSchema>

export const ExecutionDateSchema = Schema.StructWithRest(
  Schema.Struct({
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'The date when the transfer will be processed. This date must be:\n* Within 30 days of the current date.\n* In the [ISO 8601 format](https://www.iso.org/iso-8601-date-and-time-format.html) **YYYY-MM-DD**. For example: 2025-01-31',
      }),
    ),
    timezone: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The timezone that applies to the execution date. Use a timezone identifier from the [tz database](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).\n\nExample: **America/Los_Angeles**.\n Default value: **Europe/Amsterdam**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['date', 'timezone'].includes(key)),
  ),
)

export type ExecutionDateSchema = Schema.Schema.Type<typeof ExecutionDateSchema>

export const ExternalReasonSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(Schema.String.annotate({ description: 'The reason code.' })),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the reason code.' }),
    ),
    namespace: Schema.optionalKey(
      Schema.String.annotate({ description: 'The namespace for the reason code.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['code', 'description', 'namespace'].includes(key)),
  ),
)

export type ExternalReasonSchema = Schema.Schema.Type<typeof ExternalReasonSchema>

export const LinkSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.optionalKey(Schema.String.annotate({ description: 'The link to the resource.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['href'].includes(key))))

export type LinkSchema = Schema.Schema.Type<typeof LinkSchema>

export const LinksSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(
      LinkSchema.annotate({ description: 'Contains a link to the next page.' }),
    ),
    prev: Schema.optionalKey(
      LinkSchema.annotate({ description: 'Contains a link to the previous page.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['next', 'prev'].includes(key))),
)

export type LinksSchema = Schema.Schema.Type<typeof LinksSchema>

export const ResourceReferenceSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the resource.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the resource.' }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The reference for the resource.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'id', 'reference'].includes(key)),
  ),
)

export type ResourceReferenceSchema = Schema.Schema.Type<typeof ResourceReferenceSchema>

export const InternalCategoryDataSchema = Schema.StructWithRest(
  Schema.Struct({
    modificationMerchantReference: Schema.optionalKey(
      Schema.String.annotate({
        description: "The capture's merchant reference included in the transfer.",
      }),
    ),
    modificationPspReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The capture reference included in the transfer.' }),
    ),
    type: Schema.Literal('internal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('internal')))
      .annotate({ description: '**internal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['modificationMerchantReference', 'modificationPspReference', 'type'].includes(key),
    ),
  ),
)

export type InternalCategoryDataSchema = Schema.Schema.Type<typeof InternalCategoryDataSchema>

export const RelayedAuthorisationDataSchema = Schema.StructWithRest(
  Schema.Struct({
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Contains key-value pairs of your references and descriptions, for example, `customId`:`your-own-custom-field-12345`.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your reference for the relayed authorisation data.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['metadata', 'reference'].includes(key)),
  ),
)

export type RelayedAuthorisationDataSchema = Schema.Schema.Type<
  typeof RelayedAuthorisationDataSchema
>

export const ThreeDSecureSchema = Schema.StructWithRest(
  Schema.Struct({
    acsTransactionId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The transaction identifier for the Access Control Server',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['acsTransactionId'].includes(key)),
  ),
)

export type ThreeDSecureSchema = Schema.Schema.Type<typeof ThreeDSecureSchema>

export const TransferNotificationValidationFactSchema = Schema.StructWithRest(
  Schema.Struct({
    result: Schema.optionalKey(
      Schema.String.annotate({ description: 'The evaluation result of the validation fact.' }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'The type of the validation fact.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['result', 'type'].includes(key))),
)

export type TransferNotificationValidationFactSchema = Schema.Schema.Type<
  typeof TransferNotificationValidationFactSchema
>

export const IssuedCardSchema = Schema.StructWithRest(
  Schema.Struct({
    authorisationType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The authorisation type. For example, **defaultAuthorisation**, **preAuthorisation**, **finalAuthorisation**',
      }),
    ),
    networkVariant: Schema.optionalKey(
      Schema.Literals(['maestro_us', 'mastercard', 'visa']).annotate({
        description:
          'The card variant associated with the payment network used to route or process the transaction. For single-network cards, this matches the `brandVariant`. For US dual-network cards routed over an alternate network, this value reflects the specific tier or sub-type under that processing network.',
      }),
    ),
    panEntryMode: Schema.optionalKey(
      Schema.Literals([
        'chip',
        'cof',
        'contactless',
        'ecommerce',
        'magstripe',
        'manual',
        'token',
      ]).annotate({
        description:
          'Indicates the method used for entering the PAN to initiate a transaction.\n\nPossible values: **manual**, **chip**, **magstripe**, **contactless**, **cof**, **ecommerce**, **token**.',
      }),
    ),
    processingType: Schema.optionalKey(
      Schema.Literals([
        'atmWithdraw',
        'balanceInquiry',
        'ecommerce',
        'moto',
        'pos',
        'purchaseWithCashback',
        'recurring',
        'token',
      ]).annotate({
        description:
          'Contains information about how the payment was processed.\n\nPossible values: **atmWithdraw**, **balanceInquiry**, **ecommerce**, **moto**, **pos**, **purchaseWithCashback**, **recurring**, **token**.',
      }),
    ),
    relayedAuthorisationData: Schema.optionalKey(
      RelayedAuthorisationDataSchema.annotate({
        description:
          'If you are using relayed authorisation, this object contains information from the relayed authorisation response from your server.',
      }),
    ),
    schemeTraceId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The identifier of the original payment. This ID is provided by the scheme and can be alphanumeric or numeric, depending on the scheme. The `schemeTraceID` should refer to an original `schemeUniqueTransactionID` provided in an earlier payment (not necessarily processed by Adyen). A `schemeTraceId` is typically available for authorization adjustments or recurring payments.',
      }),
    ),
    schemeUniqueTransactionId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier created by the scheme. This ID can be alphanumeric or numeric depending on the scheme.',
      }),
    ),
    threeDSecure: Schema.optionalKey(
      ThreeDSecureSchema.annotate({
        description: 'The data of the result from the 3DS authentication.',
      }),
    ),
    type: Schema.Literal('issuedCard')
      .pipe(Schema.withDecodingDefault(Effect.succeed('issuedCard')))
      .annotate({ description: '**issuedCard**' }),
    validationFacts: Schema.optionalKey(
      Schema.Array(TransferNotificationValidationFactSchema).annotate({
        description:
          'The evaluation of the validation facts. See [validation checks](https://docs.adyen.com/issuing/validation-checks) for more information.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'authorisationType',
        'networkVariant',
        'panEntryMode',
        'processingType',
        'relayedAuthorisationData',
        'schemeTraceId',
        'schemeUniqueTransactionId',
        'threeDSecure',
        'type',
        'validationFacts',
      ].includes(key),
    ),
  ),
)

export type IssuedCardSchema = Schema.Schema.Type<typeof IssuedCardSchema>

export const PlatformPaymentSchema = Schema.StructWithRest(
  Schema.Struct({
    modificationMerchantReference: Schema.optionalKey(
      Schema.String.annotate({
        description: "The capture's merchant reference included in the transfer.",
      }),
    ),
    modificationPspReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The capture reference included in the transfer.' }),
    ),
    paymentMerchantReference: Schema.optionalKey(
      Schema.String.annotate({
        description: "The payment's merchant reference included in the transfer.",
      }),
    ),
    platformPaymentType: Schema.optionalKey(
      Schema.Literals([
        'AcquiringFees',
        'AdyenCommission',
        'AdyenFees',
        'AdyenMarkup',
        'BalanceAccount',
        'ChargebackRemainder',
        'Commission',
        'DCCMarkup',
        'DCCPlatformCommission',
        'Default',
        'Interchange',
        'PaymentFee',
        'Remainder',
        'SchemeFee',
        'Surcharge',
        'Tip',
        'TopUp',
        'VAT',
      ]).annotate({
        description:
          "Specifies the nature of the transfer. This parameter helps categorize transfers so you can reconcile transactions at a later time, using the Balance Platform Accounting Report for [marketplaces](https://docs.adyen.com/marketplaces/reports-and-fees/balance-platform-accounting-report/) or [platforms](https://docs.adyen.com/platforms/reports-and-fees/balance-platform-accounting-report/).\n\nPossible values:\n\n* **AcquiringFees**: The acquiring fee (the aggregated amount of interchange and scheme fee) incurred on a transaction.\n\n* **AdyenCommission**: The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing).\n\n* **AdyenFees**: All transaction fees due to Adyen. This is the aggregated amount of Adyen's commission and markup.\n\n* **AdyenMarkup**: The transaction fee due to Adyen under [Interchange++ pricing](https://www.adyen.com/pricing).\n\n* **BalanceAccount**: The amount booked to your user after the deduction of the relevant fees.\n\n* **Commission**: Your platform's or marketplace's commission on a transaction.\n\n* **DCCPlatformCommission**: **deprecated** The Dynamic Currency Conversion (DCC) fee on a transaction.\n\n* **DCCMarkup**: The Dynamic Currency Conversion (DCC) fee on a transaction.\n\n* **Interchange**: The interchange fee (fee paid to the issuer) incurred on a transaction.\n\n* **PaymentFee**: The aggregated amount of all transaction fees.\n\n* **Remainder**: The leftover amount after currency conversion.\n\n* **SchemeFee**: The scheme fee incurred on a transaction.\n\n* **Surcharge**: The surcharge paid by the customer on a transaction.\n\n* **Tip**: The tip paid by the customer.\n\n* **TopUp**: An incoming transfer to top up your user's balance account.\n\n* **VAT**: The value-added tax charged on the payment.",
      }),
    ),
    pspPaymentReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The payment reference included in the transfer.' }),
    ),
    type: Schema.Literal('platformPayment')
      .pipe(Schema.withDecodingDefault(Effect.succeed('platformPayment')))
      .annotate({ description: '**platformPayment**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'modificationMerchantReference',
        'modificationPspReference',
        'paymentMerchantReference',
        'platformPaymentType',
        'pspPaymentReference',
        'type',
      ].includes(key),
    ),
  ),
)

export type PlatformPaymentSchema = Schema.Schema.Type<typeof PlatformPaymentSchema>

export const TransferNotificationMerchantDataSchema = Schema.StructWithRest(
  Schema.Struct({
    acquirerId: Schema.optionalKey(
      Schema.String.annotate({ description: "The unique identifier of the merchant's acquirer." }),
    ),
    city: Schema.optionalKey(
      Schema.String.annotate({ description: 'The city where the merchant is located.' }),
    ),
    country: Schema.optionalKey(
      Schema.String.annotate({ description: 'The country where the merchant is located.' }),
    ),
    countryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The two-character country code of the merchant's location, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
      }),
    ),
    mcc: Schema.optionalKey(Schema.String.annotate({ description: 'The merchant category code.' })),
    merchantId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the merchant.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: "The name of the merchant's shop or service." }),
    ),
    postalCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The postal code of the merchant.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'acquirerId',
        'city',
        'country',
        'countryCode',
        'mcc',
        'merchantId',
        'name',
        'postalCode',
      ].includes(key),
    ),
  ),
)

export type TransferNotificationMerchantDataSchema = Schema.Schema.Type<
  typeof TransferNotificationMerchantDataSchema
>

export const TransferNotificationCounterPartySchema = Schema.StructWithRest(
  Schema.Struct({
    balanceAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
      }),
    ),
    bankAccount: Schema.optionalKey(
      BankAccountV3Schema.annotate({
        description: 'Contains information about the counterparty bank account.',
      }),
    ),
    card: Schema.optionalKey(
      CardSchema.annotate({ description: 'Contains information about the counterparty card.' }),
    ),
    merchant: Schema.optionalKey(
      TransferNotificationMerchantDataSchema.annotate({
        description: 'Contains information about the merchant.',
      }),
    ),
    transferInstrumentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['balanceAccountId', 'bankAccount', 'card', 'merchant', 'transferInstrumentId'].includes(key),
    ),
  ),
)

export type TransferNotificationCounterPartySchema = Schema.Schema.Type<
  typeof TransferNotificationCounterPartySchema
>

export const InterchangeDataSchema = Schema.StructWithRest(
  Schema.Struct({
    interchangeAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description: 'The currency and value of the adjusted interchange fee.',
      }),
    ),
    interchangeRateIndicator: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A 3-character alphanumeric code assigned by Visa that identifies the specific interchange reimbursement program a transaction qualified for. The code is assigned based on the card type, entry mode, and security data provided.',
      }),
    ),
    type: Schema.Literal('interchangeData')
      .pipe(Schema.withDecodingDefault(Effect.succeed('interchangeData')))
      .annotate({
        description:
          'The type of events data. \n\nPossible values: \n\n - **interchangeData**: information about the interchange fee applied to a transaction.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['interchangeAmount', 'interchangeRateIndicator', 'type'].includes(key),
    ),
  ),
)

export type InterchangeDataSchema = Schema.Schema.Type<typeof InterchangeDataSchema>

export const IssuingTransactionDataSchema = Schema.StructWithRest(
  Schema.Struct({
    captureCycleId: Schema.optionalKey(
      Schema.String.annotate({ description: 'captureCycleId associated with transfer event.' }),
    ),
    type: Schema.Literal('issuingTransactionData')
      .pipe(Schema.withDecodingDefault(Effect.succeed('issuingTransactionData')))
      .annotate({
        description:
          'The type of events data. \n\nPossible values: \n\n - **issuingTransactionData**: issuing transaction data',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['captureCycleId', 'type'].includes(key)),
  ),
)

export type IssuingTransactionDataSchema = Schema.Schema.Type<typeof IssuingTransactionDataSchema>

export const LodgingSchema = Schema.StructWithRest(
  Schema.Struct({
    checkInDate: Schema.optionalKey(Schema.String.annotate({ description: 'The check-in date.' })),
    numberOfNights: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of nights the room is booked for.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['checkInDate', 'numberOfNights'].includes(key)),
  ),
)

export type LodgingSchema = Schema.Schema.Type<typeof LodgingSchema>

export const MerchantPurchaseDataSchema = Schema.StructWithRest(
  Schema.Struct({
    airline: Schema.optionalKey(AirlineSchema.annotate({ description: 'Airline information.' })),
    lodging: Schema.optionalKey(
      Schema.Array(LodgingSchema).annotate({ description: 'Lodging information.' }),
    ),
    type: Schema.Literal('merchantPurchaseData')
      .pipe(Schema.withDecodingDefault(Effect.succeed('merchantPurchaseData')))
      .annotate({
        description:
          'The type of events data. \n\nPossible values: \n\n - **merchantPurchaseData**: merchant purchase data',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['airline', 'lodging', 'type'].includes(key)),
  ),
)

export type MerchantPurchaseDataSchema = Schema.Schema.Type<typeof MerchantPurchaseDataSchema>

export const ModificationSchema = Schema.StructWithRest(
  Schema.Struct({
    direction: Schema.optionalKey(
      Schema.String.annotate({ description: 'The direction of the money movement.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Our reference for the modification.' }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Your reference for the modification, used internally within your platform.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals([
        'approvalPending',
        'atmWithdrawal',
        'atmWithdrawalReversalPending',
        'atmWithdrawalReversed',
        'authAdjustmentAuthorised',
        'authAdjustmentError',
        'authAdjustmentRefused',
        'authorised',
        'bankTransfer',
        'bankTransferPending',
        'booked',
        'bookingPending',
        'cancelled',
        'capturePending',
        'captureReversalPending',
        'captureReversed',
        'captured',
        'capturedExternally',
        'chargeback',
        'chargebackExternally',
        'chargebackPending',
        'chargebackReversalPending',
        'chargebackReversed',
        'credited',
        'depositCorrection',
        'depositCorrectionPending',
        'dispute',
        'disputeClosed',
        'disputeExpired',
        'disputeNeedsReview',
        'error',
        'expired',
        'failed',
        'fee',
        'feePending',
        'interchangeAdjusted',
        'internalTransfer',
        'internalTransferPending',
        'invoiceDeduction',
        'invoiceDeductionPending',
        'manualCorrectionPending',
        'manuallyCorrected',
        'matchedStatement',
        'matchedStatementPending',
        'merchantPayin',
        'merchantPayinPending',
        'merchantPayinReversed',
        'merchantPayinReversedPending',
        'miscCost',
        'miscCostPending',
        'paymentCost',
        'paymentCostPending',
        'pending',
        'pendingApproval',
        'pendingExecution',
        'received',
        'refundPending',
        'refundReversalPending',
        'refundReversed',
        'refunded',
        'refundedExternally',
        'refused',
        'rejected',
        'reserveAdjustment',
        'reserveAdjustmentPending',
        'returned',
        'reversalReceived',
        'reversed',
        'secondChargeback',
        'secondChargebackPending',
        'undefined',
      ]).annotate({ description: 'The status of the transfer event.' }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'The type of transfer modification.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['direction', 'id', 'reference', 'status', 'type'].includes(key),
    ),
  ),
)

export type ModificationSchema = Schema.Schema.Type<typeof ModificationSchema>

export const UKFpsTracingDataSchema = Schema.StructWithRest(
  Schema.Struct({
    fpid: Schema.String.annotate({
      description:
        'The FPS trace number. This is a unique identifier assigned to transfers processed by [FPS](https://www.bankofengland.co.uk/payment-systems/services/faster-payments-service).',
    }),
    type: Schema.Literal('ukFps')
      .pipe(Schema.withDecodingDefault(Effect.succeed('ukFps')))
      .annotate({ description: '**ukFps**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['fpid', 'type'].includes(key))),
)

export type UKFpsTracingDataSchema = Schema.Schema.Type<typeof UKFpsTracingDataSchema>

export const USAchTracingDataSchema = Schema.StructWithRest(
  Schema.Struct({
    traceNumber: Schema.String.annotate({
      description:
        'The ACH trace number. This is a unique 15-digit identifier assigned to transfers processed by [ACH](https://fiscal.treasury.gov/payments-from-government/automated-clearing-house-ach).',
    }),
    type: Schema.Literal('usAch')
      .pipe(Schema.withDecodingDefault(Effect.succeed('usAch')))
      .annotate({ description: '**usAch**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['traceNumber', 'type'].includes(key)),
  ),
)

export type USAchTracingDataSchema = Schema.Schema.Type<typeof USAchTracingDataSchema>

export const InternalReviewTrackingDataSchema = Schema.StructWithRest(
  Schema.Struct({
    reason: Schema.optionalKey(
      Schema.Literal('refusedForRegulatoryReasons').annotate({
        description:
          "The reason why the transfer failed Adyen's internal review. \n\nPossible values:\n\n- **refusedForRegulatoryReasons**: the transfer does not comply with Adyen's risk policy. For more information, [contact the Support Team](https://www.adyen.help/hc/en-us/requests/new). ",
      }),
    ),
    status: Schema.Literals(['pending', 'failed']).annotate({
      description:
        "The status of the transfer.\n\nPossible values:\n\n - **pending**: the transfer is under internal review by Adyen.\n\n- **failed**: the transfer failed Adyen's internal review. For details, see `reason`.\n\n",
    }),
    type: Schema.Literal('internalReview')
      .pipe(Schema.withDecodingDefault(Effect.succeed('internalReview')))
      .annotate({
        description:
          "The type of tracking event. \n\nPossible values: \n\n - **internalReview**: the transfer was flagged because it does not comply with Adyen's risk policy.",
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['reason', 'status', 'type'].includes(key)),
  ),
)

export type InternalReviewTrackingDataSchema = Schema.Schema.Type<
  typeof InternalReviewTrackingDataSchema
>

export const TransferEventSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The original journal amount. Only applicable for [issuing](https://docs.adyen.com/issuing/) integrations.',
      }),
    ),
    amountAdjustments: Schema.optionalKey(
      Schema.Array(AmountAdjustmentSchema).annotate({
        description:
          'The amount adjustments in this transfer. Only applicable for [issuing](https://docs.adyen.com/issuing/) integrations.',
      }),
    ),
    arn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Scheme unique arn identifier useful for tracing captures, chargebacks, refunds, etc.',
      }),
    ),
    bookingDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date when the transfer request was sent.' }),
    ),
    estimatedArrivalTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The estimated time when the beneficiary should have access to the funds.',
      }),
    ),
    eventsData: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          (() => {
            const M0 = InterchangeDataSchema
            const M1 = Schema.Struct({ type: Schema.Literal('interchangeData') })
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
            const M0 = IssuingTransactionDataSchema
            const M1 = Schema.Struct({ type: Schema.Literal('issuingTransactionData') })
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
            const M0 = MerchantPurchaseDataSchema
            const M1 = Schema.Struct({ type: Schema.Literal('merchantPurchaseData') })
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
        ]),
      ).annotate({ description: 'A list of event data.' }),
    ),
    externalReason: Schema.optionalKey(
      ExternalReasonSchema.annotate({
        description: 'The external reason for the transfer status.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the transfer event.' }),
    ),
    modification: Schema.optionalKey(
      ModificationSchema.annotate({
        description:
          'The payment modification. Only applicable for [returned internal transfers](https://docs.adyen.com/platforms/internal-fund-transfers/internal-transfer-webhooks/#returned-internal-transfer).',
      }),
    ),
    mutations: Schema.optionalKey(
      Schema.Array(BalanceMutationSchema).annotate({
        description: 'The list of balance mutations per event.',
      }),
    ),
    originalAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The amount in the original currency. Only applicable for [issuing](https://docs.adyen.com/issuing/) integrations. ',
      }),
    ),
    reason: Schema.optionalKey(
      Schema.Literals([
        'accountHierarchyNotActive',
        'amountLimitExceeded',
        'approvalExpired',
        'approved',
        'avsDeclined',
        'balanceAccountTemporarilyBlockedByTransactionRule',
        'blockCard',
        'callReferral',
        'cancelled',
        'captureCard',
        'cardExpired',
        'cardholderAuthenticationRequired',
        'cashbackAmountExceedsLimit',
        'cavvDeclined',
        'contactlessFallback',
        'contactlessLimitReached',
        'counterpartyAccountBlocked',
        'counterpartyAccountClosed',
        'counterpartyAccountNotFound',
        'counterpartyAddressRequired',
        'counterpartyBankTimedOut',
        'counterpartyBankUnavailable',
        'cryptographicFailure',
        'cvcDeclined',
        'declined',
        'declinedByBapValidation',
        'declinedByTransactionRule',
        'declinedNonGeneric',
        'directDebitNotSupported',
        'doNotHonor',
        'domesticDebitTransactionNotAllowed',
        'duplicateTransmissionDetected',
        'error',
        'formatError',
        'fraud',
        'fraudCancelled',
        'honorWithId',
        'internalTimeout',
        'invalidAccount',
        'invalidAmount',
        'invalidAuthorizationLifeCycle',
        'invalidCard',
        'invalidExpiryDate',
        'invalidFromAccount',
        'invalidIssuer',
        'invalidMerchant',
        'invalidPin',
        'invalidToAccount',
        'invalidTransaction',
        'issuerSuspectedFraud',
        'lostCard',
        'mobilePinRequired',
        'noCheckingAccount',
        'noSavingsAccount',
        'not3dAuthenticated',
        'notEnoughBalance',
        'notSubmitted',
        'notSupported',
        'partiallyApproved',
        'pending',
        'pendingApproval',
        'pendingExecution',
        'pinNotChanged',
        'pinRequired',
        'pinTriesExceeded',
        'pinValidationNotPossible',
        'purchaseAmountOnlyNoCashBack',
        'refusedByCounterpartyBank',
        'refusedByCustomer',
        'restrictedCard',
        'revocationOfAuth',
        'routeNotFound',
        'scaAuthenticationRequired',
        'scaFailed',
        'schemeAdvice',
        'securityViolation',
        'shopperCancelled',
        'stolenCard',
        'threedsDynamicLinkingMismatch',
        'transactionNotPermitted',
        'transferInstrumentDoesNotExist',
        'unableToRouteTransaction',
        'unknown',
        'withdrawalAmountExceeded',
        'withdrawalCountExceeded',
      ]).annotate({ description: 'The reason for the transfer status.' }),
    ),
    status: Schema.optionalKey(
      Schema.Literals([
        'approvalPending',
        'atmWithdrawal',
        'atmWithdrawalReversalPending',
        'atmWithdrawalReversed',
        'authAdjustmentAuthorised',
        'authAdjustmentError',
        'authAdjustmentRefused',
        'authorised',
        'bankTransfer',
        'bankTransferPending',
        'booked',
        'bookingPending',
        'cancelled',
        'capturePending',
        'captureReversalPending',
        'captureReversed',
        'captured',
        'capturedExternally',
        'chargeback',
        'chargebackExternally',
        'chargebackPending',
        'chargebackReversalPending',
        'chargebackReversed',
        'credited',
        'depositCorrection',
        'depositCorrectionPending',
        'dispute',
        'disputeClosed',
        'disputeExpired',
        'disputeNeedsReview',
        'error',
        'expired',
        'failed',
        'fee',
        'feePending',
        'interchangeAdjusted',
        'internalTransfer',
        'internalTransferPending',
        'invoiceDeduction',
        'invoiceDeductionPending',
        'manualCorrectionPending',
        'manuallyCorrected',
        'matchedStatement',
        'matchedStatementPending',
        'merchantPayin',
        'merchantPayinPending',
        'merchantPayinReversed',
        'merchantPayinReversedPending',
        'miscCost',
        'miscCostPending',
        'paymentCost',
        'paymentCostPending',
        'pending',
        'pendingApproval',
        'pendingExecution',
        'received',
        'refundPending',
        'refundReversalPending',
        'refundReversed',
        'refunded',
        'refundedExternally',
        'refused',
        'rejected',
        'reserveAdjustment',
        'reserveAdjustmentPending',
        'returned',
        'reversalReceived',
        'reversed',
        'secondChargeback',
        'secondChargebackPending',
        'undefined',
      ]).annotate({ description: 'The status of the transfer event.' }),
    ),
    tracingData: Schema.optionalKey(
      Schema.Union([
        (() => {
          const M0 = UKFpsTracingDataSchema
          const M1 = Schema.Struct({ type: Schema.Literal('ukFps') })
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
          const M0 = USAchTracingDataSchema
          const M1 = Schema.Struct({ type: Schema.Literal('usAch') })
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
      ]).annotate({ description: 'Additional tracing information for the tracing event.' }),
    ),
    trackingData: Schema.optionalKey(
      Schema.Union([
        (() => {
          const M0 = ConfirmationTrackingDataSchema
          const M1 = Schema.Struct({ type: Schema.Literal('confirmation') })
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
          const M0 = EstimationTrackingDataSchema
          const M1 = Schema.Struct({ type: Schema.Literal('estimation') })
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
          const M0 = InternalReviewTrackingDataSchema
          const M1 = Schema.Struct({ type: Schema.Literal('internalReview') })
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
      ]).annotate({ description: 'Additional information for the tracking event.' }),
    ),
    transactionId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The id of the transaction that is related to this accounting event. Only sent for events of type **accounting** where the balance changes.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['accounting', 'tracing', 'tracking']).annotate({
        description:
          'The type of the transfer event. Possible values: **accounting**, **tracing**, **tracking**.',
      }),
    ),
    updateDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date when the tracking status was updated.' }),
    ),
    valueDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date when the funds are expected to be deducted from or credited to the balance account. This date can be in either the past or future.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'amountAdjustments',
        'arn',
        'bookingDate',
        'estimatedArrivalTime',
        'eventsData',
        'externalReason',
        'id',
        'modification',
        'mutations',
        'originalAmount',
        'reason',
        'status',
        'tracingData',
        'trackingData',
        'transactionId',
        'type',
        'updateDate',
        'valueDate',
      ].includes(key),
    ),
  ),
)

export type TransferEventSchema = Schema.Schema.Type<typeof TransferEventSchema>

export const NetworkReasonSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The network-specific reason code. Use `namespace` to identify the code set.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'A human-readable description of the reason code.' }),
    ),
    namespace: Schema.optionalKey(
      Schema.Literals([
        'iso8583ResponseCode',
        'ukFpsRejectionCode',
        'ukFpsReturnReasonCode',
        'usAchCorrectionReasonCode',
        'usAchReturnReasonCode',
      ]).annotate({
        description:
          'The category of codes that `code` belongs to. The `namespace` identifies the payment network and the type of reason\n\nPossible values:\n*  **ukFpsRejectionCode** : Reason code for a rejected Faster Payments transfer.\n*  **ukFpsReturnReasonCode** : Reason code for a returned Faster Payments transfer.\n*  **usAchReturnReasonCode** : Reason code for a returned ACH transfer.\n*  **usAchCorrectionReasonCode** : Reason code for an ACH Notification of Change.\n*  **iso8583ResponseCode** : ISO 8583 response code for a card transfer.\n\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['code', 'description', 'namespace'].includes(key)),
  ),
)

export type NetworkReasonSchema = Schema.Schema.Type<typeof NetworkReasonSchema>

export const PaymentInstrumentSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the resource.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the resource.' }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The reference for the resource.' }),
    ),
    tokenType: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type of wallet that the network token is associated with.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'id', 'reference', 'tokenType'].includes(key),
    ),
  ),
)

export type PaymentInstrumentSchema = Schema.Schema.Type<typeof PaymentInstrumentSchema>

export const TransferReviewSchema = Schema.StructWithRest(
  Schema.Struct({
    numberOfApprovalsRequired: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Shows the number of [approvals](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) required to process the transfer.',
      }),
    ),
    scaOnApproval: Schema.optionalKey(
      Schema.Literals(['completed', 'notApplicable', 'required']).annotate({
        description:
          'Shows the status of the Strong Customer Authentication (SCA) process.\n\nPossible values: **required**, **notApplicable**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['numberOfApprovalsRequired', 'scaOnApproval'].includes(key)),
  ),
)

export type TransferReviewSchema = Schema.Schema.Type<typeof TransferReviewSchema>

export const TransactionRuleReferenceSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the resource.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the resource.' }),
    ),
    outcomeType: Schema.optionalKey(
      Schema.String.annotate({ description: 'The outcome type of the rule.' }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The reference for the resource.' }),
    ),
    score: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The transaction score determined by the rule. Returned only when `outcomeType` is **scoreBased**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'id', 'outcomeType', 'reference', 'score'].includes(key),
    ),
  ),
)

export type TransactionRuleReferenceSchema = Schema.Schema.Type<
  typeof TransactionRuleReferenceSchema
>

export const TransactionRuleSourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the resource, when applicable.' }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Indicates the type of resource for which the transaction rule is defined.\n\nPossible values:\n\n * **PaymentInstrumentGroup**\n\n* **PaymentInstrument**\n\n* **BalancePlatform**\n\n* **EntityUsageConfiguration**\n\n* **PlatformRule**: The transaction rule is a platform-wide rule imposed by Adyen.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'type'].includes(key))),
)

export type TransactionRuleSourceSchema = Schema.Schema.Type<typeof TransactionRuleSourceSchema>

export const TransactionEventViolationSchema = Schema.StructWithRest(
  Schema.Struct({
    reason: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An explanation about why the transaction rule failed.',
      }),
    ),
    transactionRule: Schema.optionalKey(
      TransactionRuleReferenceSchema.annotate({
        description: 'Contains information about the transaction rule.',
      }),
    ),
    transactionRuleSource: Schema.optionalKey(
      TransactionRuleSourceSchema.annotate({
        description:
          'Contains information about the resource to which the transaction rule applies.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['reason', 'transactionRule', 'transactionRuleSource'].includes(key),
    ),
  ),
)

export type TransactionEventViolationSchema = Schema.Schema.Type<
  typeof TransactionEventViolationSchema
>

export const TransactionRulesResultSchema = Schema.StructWithRest(
  Schema.Struct({
    advice: Schema.optionalKey(
      Schema.String.annotate({ description: 'The advice given by the Risk analysis.' }),
    ),
    allHardBlockRulesPassed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the transaction passed the evaluation for all hardblock rules',
      }),
    ),
    score: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The score of the Risk analysis.',
      }),
    ),
    triggeredTransactionRules: Schema.optionalKey(
      Schema.Array(TransactionEventViolationSchema).annotate({
        description: 'Array containing all the transaction rules that the transaction triggered.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['advice', 'allHardBlockRulesPassed', 'score', 'triggeredTransactionRules'].includes(key),
    ),
  ),
)

export type TransactionRulesResultSchema = Schema.Schema.Type<typeof TransactionRulesResultSchema>

export const FundingInstrumentSchema = Schema.StructWithRest(
  Schema.Struct({
    cardIdentification: Schema.optionalKey(
      CardIdentificationSchema.annotate({
        description:
          'Card details used for the transfer, such as the Primary Account Number (PAN) or stored payment method ID. Required if `sourceOfFunds` is **DEBIT**. Provide either:\n - `storedPaymentMethodId` or \n - `expiryMonth`, `expiryYear`, and `number`.',
      }),
    ),
    networkPaymentReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique reference assigned by the card network for the pay-in transaction.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your internal reference that identifies this funding instrument. Required if `sourceOfFunds` is **DEPOSIT_ACCOUNT**.',
      }),
    ),
    sourceOfFunds: Schema.optionalKey(
      Schema.Literals(['DEBIT', 'DEPOSIT_ACCOUNT']).annotate({
        description:
          'Indicates where the funds used for the transfer originated. Possible values are:\n- **DEBIT** for card-to-card transfers.\n- **DEPOSIT_ACCOUNT** for wallet-to-card transfers.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['cardIdentification', 'networkPaymentReference', 'reference', 'sourceOfFunds'].includes(key),
    ),
  ),
)

export type FundingInstrumentSchema = Schema.Schema.Type<typeof FundingInstrumentSchema>

export const UltimatePartyIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(
      AddressSchema.annotate({ description: 'The address of the bank account or card owner.' }),
    ),
    dateOfBirth: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'The date of birth of the individual in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format. For example, **YYYY-MM-DD**.\n\nAllowed only when `type` is **individual**.',
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ).annotate({
        description:
          'The email address of the organization or individual. Maximum length: 254 characters.',
      }),
    ),
    firstName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The first name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
      }),
    ),
    fullName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The full name of the entity that owns the bank account or card.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.\n\nRequired when `category` is **bank**.',
      }),
    ),
    fundingInstrument: Schema.optionalKey(
      FundingInstrumentSchema.annotate({
        description: 'Details of the card or token used to fund the pay-in transaction.',
      }),
    ),
    lastName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The last name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({
        description:
          "A unique reference to identify the party or counterparty involved in the transfer. For example, your client's unique wallet or payee ID.\n\nRequired when you include `cardIdentification.storedPaymentMethodId`.",
      }),
    ),
    type: Schema.Literals(['individual', 'organization', 'unknown'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('unknown')))
      .annotate({
        description:
          'The type of entity that owns the bank account or card.\n\nPossible values: **individual**, **organization**, or **unknown**.\n\nRequired when `category` is **card**. In this case, the value must be **individual**.',
      }),
    url: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'The URL of the organization or individual. Maximum length: 255 characters.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'address',
        'dateOfBirth',
        'email',
        'firstName',
        'fullName',
        'fundingInstrument',
        'lastName',
        'reference',
        'type',
        'url',
      ].includes(key),
    ),
  ),
)

export type UltimatePartyIdentificationSchema = Schema.Schema.Type<
  typeof UltimatePartyIdentificationSchema
>

export const TransferDataSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolder: Schema.optionalKey(
      ResourceReferenceSchema.annotate({
        description:
          'The account holder associated with the balance account involved in the transfer.',
      }),
    ),
    amount: AmountSchema.annotate({ description: 'The amount of the transfer.' }),
    balanceAccount: Schema.optionalKey(
      ResourceReferenceSchema.annotate({
        description: 'Contains information about the balance account involved in the transfer.',
      }),
    ),
    balancePlatform: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the balance platform.' }),
    ),
    balances: Schema.optionalKey(
      Schema.Array(BalanceMutationSchema).annotate({
        description: 'The list of the latest balance statuses in the transfer.',
      }),
    ),
    category: Schema.Literals([
      'bank',
      'card',
      'grants',
      'interest',
      'internal',
      'issuedCard',
      'platformPayment',
      'topUp',
    ]).annotate({
      description:
        'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **grants**: A transfer related to a capital grant, such as a disbursement or a repayment.\n\n- **interest**: A transfer that settles accrued [interest](https://docs.adyen.com/business-accounts/earn-returns) on a business account.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
    }),
    categoryData: Schema.optionalKey(
      Schema.Union([
        (() => {
          const M0 = BankCategoryDataSchema
          const M1 = Schema.Struct({ type: Schema.Literal('bank') })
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
          const M0 = InternalCategoryDataSchema
          const M1 = Schema.Struct({ type: Schema.Literal('internal') })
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
          const M0 = IssuedCardSchema
          const M1 = Schema.Struct({ type: Schema.Literal('issuedCard') })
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
          const M0 = PlatformPaymentSchema
          const M1 = Schema.Struct({ type: Schema.Literal('platformPayment') })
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
      ]).annotate({ description: 'The relevant data according to the transfer category.' }),
    ),
    counterparty: Schema.optionalKey(
      TransferNotificationCounterPartySchema.annotate({
        description: 'The other party in the transfer.',
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the transfer was created, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    creationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
        jsonSchemaDeprecated: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
      }),
    ),
    directDebitInformation: Schema.optionalKey(
      DirectDebitInformationSchema.annotate({ description: 'The details of the direct debit.' }),
    ),
    direction: Schema.optionalKey(
      Schema.Literals(['incoming', 'outgoing']).annotate({
        description:
          'The direction of the transfer.\n\nPossible values: **incoming**, **outgoing**.',
      }),
    ),
    eventId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the latest transfer event. Included only when the `category` is **issuedCard**.',
      }),
    ),
    events: Schema.optionalKey(
      Schema.Array(TransferEventSchema).annotate({
        description: 'The list of events leading up to the current status of the transfer.',
      }),
    ),
    executionDate: Schema.optionalKey(
      ExecutionDateSchema.annotate({
        description:
          'Contains information about the date when the transfer will be processed. The execution date must be within 30 days of the current date.\n\nUntil the execution date:\n- The `status` of the transfer remains as **received**.\n- The `reason` of the transfer remains as **pending**.\n\n',
      }),
    ),
    externalReason: Schema.optionalKey(
      ExternalReasonSchema.annotate({ description: 'The external reason of this transfer.' }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the resource.' })),
    networkReason: Schema.optionalKey(
      NetworkReasonSchema.annotate({
        description:
          'Contains information that explains why the transfer was rejected or returned by the network.',
      }),
    ),
    paymentInstrument: Schema.optionalKey(
      PaymentInstrumentSchema.annotate({
        description: 'Contains information about the payment instrument used in the transfer.',
      }),
    ),
    reason: Schema.optionalKey(
      Schema.Literals([
        'accountHierarchyNotActive',
        'amountLimitExceeded',
        'approvalExpired',
        'approved',
        'avsDeclined',
        'balanceAccountTemporarilyBlockedByTransactionRule',
        'blockCard',
        'callReferral',
        'cancelled',
        'captureCard',
        'cardExpired',
        'cardholderAuthenticationRequired',
        'cashbackAmountExceedsLimit',
        'cavvDeclined',
        'contactlessFallback',
        'contactlessLimitReached',
        'counterpartyAccountBlocked',
        'counterpartyAccountClosed',
        'counterpartyAccountNotFound',
        'counterpartyAddressRequired',
        'counterpartyBankTimedOut',
        'counterpartyBankUnavailable',
        'cryptographicFailure',
        'cvcDeclined',
        'declined',
        'declinedByBapValidation',
        'declinedByTransactionRule',
        'declinedNonGeneric',
        'directDebitNotSupported',
        'doNotHonor',
        'domesticDebitTransactionNotAllowed',
        'duplicateTransmissionDetected',
        'error',
        'formatError',
        'fraud',
        'fraudCancelled',
        'honorWithId',
        'internalTimeout',
        'invalidAccount',
        'invalidAmount',
        'invalidAuthorizationLifeCycle',
        'invalidCard',
        'invalidExpiryDate',
        'invalidFromAccount',
        'invalidIssuer',
        'invalidMerchant',
        'invalidPin',
        'invalidToAccount',
        'invalidTransaction',
        'issuerSuspectedFraud',
        'lostCard',
        'mobilePinRequired',
        'noCheckingAccount',
        'noSavingsAccount',
        'not3dAuthenticated',
        'notEnoughBalance',
        'notSubmitted',
        'notSupported',
        'partiallyApproved',
        'pending',
        'pendingApproval',
        'pendingExecution',
        'pinNotChanged',
        'pinRequired',
        'pinTriesExceeded',
        'pinValidationNotPossible',
        'purchaseAmountOnlyNoCashBack',
        'refusedByCounterpartyBank',
        'refusedByCustomer',
        'restrictedCard',
        'revocationOfAuth',
        'routeNotFound',
        'scaAuthenticationRequired',
        'scaFailed',
        'schemeAdvice',
        'securityViolation',
        'shopperCancelled',
        'stolenCard',
        'threedsDynamicLinkingMismatch',
        'transactionNotPermitted',
        'transferInstrumentDoesNotExist',
        'unableToRouteTransaction',
        'unknown',
        'withdrawalAmountExceeded',
        'withdrawalCountExceeded',
      ]).annotate({ description: 'Additional information about the status of the transfer.' }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({
        description:
          "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
      }),
    ),
    referenceForBeneficiary: Schema.optionalKey(
      Schema.String.annotate({
        description:
          ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both the source and recipient of funds.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.The maximum length depends on the `category`.\n\n - **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
      }),
    ),
    review: Schema.optionalKey(
      TransferReviewSchema.annotate({
        description: 'Contains status updates related to additional reviews.',
      }),
    ),
    sequenceNumber: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The sequence number of the transfer webhook. The numbers start from 1 and increase with each new webhook for a specific transfer.\n\nThe sequence number can help you restore the correct sequence of events even if they arrive out of order.',
      }),
    ),
    status: Schema.Literals([
      'approvalPending',
      'atmWithdrawal',
      'atmWithdrawalReversalPending',
      'atmWithdrawalReversed',
      'authAdjustmentAuthorised',
      'authAdjustmentError',
      'authAdjustmentRefused',
      'authorised',
      'bankTransfer',
      'bankTransferPending',
      'booked',
      'bookingPending',
      'cancelled',
      'capturePending',
      'captureReversalPending',
      'captureReversed',
      'captured',
      'capturedExternally',
      'chargeback',
      'chargebackExternally',
      'chargebackPending',
      'chargebackReversalPending',
      'chargebackReversed',
      'credited',
      'depositCorrection',
      'depositCorrectionPending',
      'dispute',
      'disputeClosed',
      'disputeExpired',
      'disputeNeedsReview',
      'error',
      'expired',
      'failed',
      'fee',
      'feePending',
      'interchangeAdjusted',
      'internalTransfer',
      'internalTransferPending',
      'invoiceDeduction',
      'invoiceDeductionPending',
      'manualCorrectionPending',
      'manuallyCorrected',
      'matchedStatement',
      'matchedStatementPending',
      'merchantPayin',
      'merchantPayinPending',
      'merchantPayinReversed',
      'merchantPayinReversedPending',
      'miscCost',
      'miscCostPending',
      'paymentCost',
      'paymentCostPending',
      'pending',
      'pendingApproval',
      'pendingExecution',
      'received',
      'refundPending',
      'refundReversalPending',
      'refundReversed',
      'refunded',
      'refundedExternally',
      'refused',
      'rejected',
      'reserveAdjustment',
      'reserveAdjustmentPending',
      'returned',
      'reversalReceived',
      'reversed',
      'secondChargeback',
      'secondChargebackPending',
      'undefined',
    ]).annotate({
      description:
        "The result of the transfer.\n\nFor example:\n\n- **received**: an outgoing transfer request is created.\n- **refused**: the transfer request is rejected by Adyen for one of the following reasons:\n  - Transfer limit exceeded.\n  - Transaction rule requirements violated.\n- **authorised**: the transfer request is authorized and the funds are reserved.\n- **booked**: the funds are deducted from your user's balance account.\n - **failed**: the transfer is rejected by the counterparty's bank.\n- **returned**: the transfer is returned by the counterparty's bank.",
    }),
    tracing: Schema.optionalKey(
      Schema.Union([
        (() => {
          const M0 = UKFpsTracingDataSchema
          const M1 = Schema.Struct({ type: Schema.Literal('ukFps') })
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
          const M0 = USAchTracingDataSchema
          const M1 = Schema.Struct({ type: Schema.Literal('usAch') })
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
      ]).annotate({
        description:
          'Contains information for tracing the transfer after Adyen forwards it to the network.',
      }),
    ),
    tracking: Schema.optionalKey(
      Schema.Union([
        (() => {
          const M0 = ConfirmationTrackingDataSchema
          const M1 = Schema.Struct({ type: Schema.Literal('confirmation') })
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
          const M0 = EstimationTrackingDataSchema
          const M1 = Schema.Struct({ type: Schema.Literal('estimation') })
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
          const M0 = InternalReviewTrackingDataSchema
          const M1 = Schema.Struct({ type: Schema.Literal('internalReview') })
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
      ]).annotate({ description: 'The latest tracking information of the transfer.' }),
    ),
    transactionRulesResult: Schema.optionalKey(
      TransactionRulesResultSchema.annotate({
        description: 'Contains the results of the evaluation of the transaction rules.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'payment',
        'capture',
        'captureReversal',
        'refund',
        'refundReversal',
        'chargeback',
        'chargebackCorrection',
        'chargebackReversal',
        'chargebackReversalCorrection',
        'secondChargeback',
        'secondChargebackCorrection',
        'atmWithdrawal',
        'atmWithdrawalReversal',
        'internalTransfer',
        'internalDirectDebit',
        'manualCorrection',
        'invoiceDeduction',
        'depositCorrection',
        'reserveAdjustment',
        'bankTransfer',
        'bankDirectDebit',
        'cardTransfer',
        'miscCost',
        'paymentCost',
        'fee',
        'leftover',
        'grant',
        'capitalFundsCollection',
        'cashOutInstruction',
        'cashoutFee',
        'cashoutRepayment',
        'cashoutFunding',
        'repayment',
        'installment',
        'installmentReversal',
        'balanceAdjustment',
        'balanceRollover',
        'balanceMigration',
        'interestPayout',
        'fxSell',
        'fxBuy',
      ]).annotate({
        description:
          'The type of transfer or transaction. For example, **refund**, **payment**, **internalTransfer**, **bankTransfer**.',
      }),
    ),
    ultimateParty: Schema.optionalKey(
      UltimatePartyIdentificationSchema.annotate({
        description: 'The ultimate sender of the funds of the transfer (ultimate debtor).',
      }),
    ),
    updatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountHolder',
        'amount',
        'balanceAccount',
        'balancePlatform',
        'balances',
        'category',
        'categoryData',
        'counterparty',
        'createdAt',
        'creationDate',
        'description',
        'directDebitInformation',
        'direction',
        'eventId',
        'events',
        'executionDate',
        'externalReason',
        'id',
        'networkReason',
        'paymentInstrument',
        'reason',
        'reference',
        'referenceForBeneficiary',
        'review',
        'sequenceNumber',
        'status',
        'tracing',
        'tracking',
        'transactionRulesResult',
        'type',
        'ultimateParty',
        'updatedAt',
      ].includes(key),
    ),
  ),
)

export type TransferDataSchema = Schema.Schema.Type<typeof TransferDataSchema>

export const FindTransfersResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      LinksSchema.annotate({
        description: 'Contains links to the next and previous page whenever applicable.',
      }),
    ),
    data: Schema.optionalKey(
      Schema.Array(TransferDataSchema).annotate({
        description: 'Contains the transfers that match the query parameters.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['_links', 'data'].includes(key))),
)

export type FindTransfersResponseSchema = Schema.Schema.Type<typeof FindTransfersResponseSchema>

export const InvalidFieldSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Description of the validation error.' }),
  name: Schema.String.annotate({ description: 'The field that has an invalid value.' }),
  value: Schema.String.annotate({ description: 'The invalid value.' }),
})

export type InvalidFieldSchema = Schema.Schema.Type<typeof InvalidFieldSchema>

export const JSONObjectSchema = Schema.Struct({})

export type JSONObjectSchema = Schema.Schema.Type<typeof JSONObjectSchema>

export const RestServiceErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    detail: Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
    errorCode: Schema.String.annotate({ description: 'A code that identifies the problem type.' }),
    instance: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A unique URI that identifies the specific occurrence of the problem.',
      }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(InvalidFieldSchema).annotate({
        description: 'Detailed explanation of each validation error, when applicable.',
      }),
    ),
    requestId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A unique reference for the request, essentially the same as `pspReference`.',
      }),
    ),
    response: Schema.optionalKey(
      JSONObjectSchema.annotate({ description: 'JSON response payload.' }),
    ),
    status: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The HTTP status code.',
    }),
    title: Schema.String.annotate({
      description: 'A short, human-readable summary of the problem type.',
    }),
    type: Schema.String.annotate({
      description:
        'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'detail',
        'errorCode',
        'instance',
        'invalidFields',
        'requestId',
        'response',
        'status',
        'title',
        'type',
      ].includes(key),
    ),
  ),
)

export type RestServiceErrorSchema = Schema.Schema.Type<typeof RestServiceErrorSchema>

export const ReturnTransferRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: AmountSchema.annotate({
      description: 'Contains information about the amount to be returned.',
    }),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({
        description:
          'Your internal reference for the return. If you don\'t provide this in the request, Adyen generates a unique reference. This reference is used in all communication with you about the instruction status.\n\nWe recommend using a unique value per instruction.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['amount', 'reference'].includes(key)),
  ),
)

export type ReturnTransferRequestSchema = Schema.Schema.Type<typeof ReturnTransferRequestSchema>

export const ReturnTransferResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the return.' }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your internal reference for the return.' }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['Authorised', 'Declined']).annotate({
        description:
          'The resulting status of the return.\n\nPossible values: **Authorised**, **Declined**.',
      }),
    ),
    transferId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the original transfer.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'reference', 'status', 'transferId'].includes(key)),
  ),
)

export type ReturnTransferResponseSchema = Schema.Schema.Type<typeof ReturnTransferResponseSchema>

export const RoutingDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    detail: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    errorCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'A code that identifies the problem type.' }),
    ),
    priority: Schema.optionalKey(
      Schema.Literals(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']).annotate({
        description:
          'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A short, human-readable summary of the problem type.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['detail', 'errorCode', 'priority', 'title'].includes(key)),
  ),
)

export type RoutingDetailsSchema = Schema.Schema.Type<typeof RoutingDetailsSchema>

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

export type ServiceErrorSchema = Schema.Schema.Type<typeof ServiceErrorSchema>

export const TransferViewSchema = Schema.StructWithRest(
  Schema.Struct({
    categoryData: Schema.optionalKey(
      Schema.Union([
        (() => {
          const M0 = BankCategoryDataSchema
          const M1 = Schema.Struct({ type: Schema.Literal('bank') })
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
          const M0 = InternalCategoryDataSchema
          const M1 = Schema.Struct({ type: Schema.Literal('internal') })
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
          const M0 = IssuedCardSchema
          const M1 = Schema.Struct({ type: Schema.Literal('issuedCard') })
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
          const M0 = PlatformPaymentSchema
          const M1 = Schema.Struct({ type: Schema.Literal('platformPayment') })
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
      ]).annotate({ description: 'The relevant data according to the transfer category.' }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the resource.' })),
    reference: Schema.String.annotate({
      description:
        "The [`reference`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__reqParam_reference) from the `/transfers` request. If you haven't provided any, Adyen generates a unique reference.",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['categoryData', 'id', 'reference'].includes(key)),
  ),
)

export type TransferViewSchema = Schema.Schema.Type<typeof TransferViewSchema>

export const TransactionSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolder: ResourceReferenceSchema.annotate({
      description:
        'Contains information about the account holder associated with the `balanceAccount`.',
    }),
    amount: AmountSchema.annotate({
      description: 'Contains information about the amount of the transaction.',
    }),
    balanceAccount: ResourceReferenceSchema.annotate({
      description: 'Contains information about the balance account involved in the transaction.',
    }),
    balancePlatform: Schema.String.annotate({
      description: 'The unique identifier of the balance platform.',
    }),
    bookingDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the transaction was booked into the balance account.' }),
    creationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The `description` from the `/transfers` request.' }),
    ),
    id: Schema.String.annotate({ description: 'The unique identifier of the transaction.' }),
    paymentInstrument: Schema.optionalKey(
      PaymentInstrumentSchema.annotate({
        description:
          'Contains information about the payment instrument that was used for the transaction.',
      }),
    ),
    referenceForBeneficiary: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reference sent to or received from the counterparty.\n\n* For outgoing funds, this is the [`referenceForBeneficiary`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__resParam_referenceForBeneficiary) from the  [`/transfers`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__reqParam_referenceForBeneficiary) request.\n\n * For incoming funds, this is the reference from the sender.',
      }),
    ),
    status: Schema.Literals(['booked', 'pending']).annotate({
      description:
        'The status of the transaction.\n\n Possible values:\n\n* **pending**: The transaction is still pending.\n\n* **booked**: The transaction has been booked to the balance account.\n\n',
    }),
    transfer: Schema.optionalKey(
      TransferViewSchema.annotate({
        description: 'Contains information about the transfer related to the transaction.',
      }),
    ),
    valueDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date the transfer amount becomes available in the balance account.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountHolder',
        'amount',
        'balanceAccount',
        'balancePlatform',
        'bookingDate',
        'creationDate',
        'description',
        'id',
        'paymentInstrument',
        'referenceForBeneficiary',
        'status',
        'transfer',
        'valueDate',
      ].includes(key),
    ),
  ),
)

export type TransactionSchema = Schema.Schema.Type<typeof TransactionSchema>

export const TransactionSearchResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      LinksSchema.annotate({
        description: 'Contains links to the next and previous page whenever applicable.',
      }),
    ),
    data: Schema.optionalKey(
      Schema.Array(TransactionSchema).annotate({
        description: 'Contains the transactions that match the query parameters.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['_links', 'data'].includes(key))),
)

export type TransactionSearchResponseSchema = Schema.Schema.Type<
  typeof TransactionSearchResponseSchema
>

export const TransferSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolder: Schema.optionalKey(
      ResourceReferenceSchema.annotate({
        description:
          'The account holder associated with the balance account involved in the transfer.',
      }),
    ),
    amount: AmountSchema.annotate({ description: 'The amount of the transfer.' }),
    balanceAccount: Schema.optionalKey(
      ResourceReferenceSchema.annotate({
        description: 'Contains information about the balance account involved in the transfer.',
      }),
    ),
    category: Schema.Literals([
      'bank',
      'card',
      'grants',
      'interest',
      'internal',
      'issuedCard',
      'platformPayment',
      'topUp',
    ]).annotate({
      description:
        'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **grants**: A transfer related to a capital grant, such as a disbursement or a repayment.\n\n- **interest**: A transfer that settles accrued [interest](https://docs.adyen.com/business-accounts/earn-returns) on a business account.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
    }),
    categoryData: Schema.optionalKey(
      Schema.Union([
        (() => {
          const M0 = BankCategoryDataSchema
          const M1 = Schema.Struct({ type: Schema.Literal('bank') })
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
          const M0 = InternalCategoryDataSchema
          const M1 = Schema.Struct({ type: Schema.Literal('internal') })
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
          const M0 = IssuedCardSchema
          const M1 = Schema.Struct({ type: Schema.Literal('issuedCard') })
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
          const M0 = PlatformPaymentSchema
          const M1 = Schema.Struct({ type: Schema.Literal('platformPayment') })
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
      ]).annotate({ description: 'The relevant data according to the transfer category.' }),
    ),
    counterparty: CounterpartyV3Schema.annotate({
      description: 'The other party in the transfer.',
    }),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the transfer was created, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    creationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
        jsonSchemaDeprecated: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
      }),
    ),
    directDebitInformation: Schema.optionalKey(
      DirectDebitInformationSchema.annotate({ description: 'The details of the direct debit.' }),
    ),
    direction: Schema.optionalKey(
      Schema.Literals(['incoming', 'outgoing']).annotate({
        description:
          'The direction of the transfer.\n\nPossible values: **incoming**, **outgoing**.',
      }),
    ),
    executionDate: Schema.optionalKey(
      ExecutionDateSchema.annotate({
        description:
          'Contains information about the date when the transfer will be processed. The execution date must be within 30 days of the current date.\n\nUntil the execution date:\n- The `status` of the transfer remains as **received**.\n- The `reason` of the transfer remains as **pending**.\n\n',
      }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the resource.' })),
    paymentInstrument: Schema.optionalKey(
      PaymentInstrumentSchema.annotate({
        description: 'Contains information about the payment instrument used in the transfer.',
      }),
    ),
    reason: Schema.optionalKey(
      Schema.Literals([
        'accountHierarchyNotActive',
        'amountLimitExceeded',
        'approvalExpired',
        'approved',
        'avsDeclined',
        'balanceAccountTemporarilyBlockedByTransactionRule',
        'blockCard',
        'callReferral',
        'cancelled',
        'captureCard',
        'cardExpired',
        'cardholderAuthenticationRequired',
        'cashbackAmountExceedsLimit',
        'cavvDeclined',
        'contactlessFallback',
        'contactlessLimitReached',
        'counterpartyAccountBlocked',
        'counterpartyAccountClosed',
        'counterpartyAccountNotFound',
        'counterpartyAddressRequired',
        'counterpartyBankTimedOut',
        'counterpartyBankUnavailable',
        'cryptographicFailure',
        'cvcDeclined',
        'declined',
        'declinedByBapValidation',
        'declinedByTransactionRule',
        'declinedNonGeneric',
        'directDebitNotSupported',
        'doNotHonor',
        'domesticDebitTransactionNotAllowed',
        'duplicateTransmissionDetected',
        'error',
        'formatError',
        'fraud',
        'fraudCancelled',
        'honorWithId',
        'internalTimeout',
        'invalidAccount',
        'invalidAmount',
        'invalidAuthorizationLifeCycle',
        'invalidCard',
        'invalidExpiryDate',
        'invalidFromAccount',
        'invalidIssuer',
        'invalidMerchant',
        'invalidPin',
        'invalidToAccount',
        'invalidTransaction',
        'issuerSuspectedFraud',
        'lostCard',
        'mobilePinRequired',
        'noCheckingAccount',
        'noSavingsAccount',
        'not3dAuthenticated',
        'notEnoughBalance',
        'notSubmitted',
        'notSupported',
        'partiallyApproved',
        'pending',
        'pendingApproval',
        'pendingExecution',
        'pinNotChanged',
        'pinRequired',
        'pinTriesExceeded',
        'pinValidationNotPossible',
        'purchaseAmountOnlyNoCashBack',
        'refusedByCounterpartyBank',
        'refusedByCustomer',
        'restrictedCard',
        'revocationOfAuth',
        'routeNotFound',
        'scaAuthenticationRequired',
        'scaFailed',
        'schemeAdvice',
        'securityViolation',
        'shopperCancelled',
        'stolenCard',
        'threedsDynamicLinkingMismatch',
        'transactionNotPermitted',
        'transferInstrumentDoesNotExist',
        'unableToRouteTransaction',
        'unknown',
        'withdrawalAmountExceeded',
        'withdrawalCountExceeded',
      ]).annotate({ description: 'Additional information about the status of the transfer.' }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({
        description:
          "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
      }),
    ),
    referenceForBeneficiary: Schema.optionalKey(
      Schema.String.annotate({
        description:
          ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both the source and recipient of funds.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.The maximum length depends on the `category`.\n\n - **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
      }),
    ),
    review: Schema.optionalKey(
      TransferReviewSchema.annotate({
        description: 'Contains status updates related to additional reviews.',
      }),
    ),
    status: Schema.Literals([
      'approvalPending',
      'atmWithdrawal',
      'atmWithdrawalReversalPending',
      'atmWithdrawalReversed',
      'authAdjustmentAuthorised',
      'authAdjustmentError',
      'authAdjustmentRefused',
      'authorised',
      'bankTransfer',
      'bankTransferPending',
      'booked',
      'bookingPending',
      'cancelled',
      'capturePending',
      'captureReversalPending',
      'captureReversed',
      'captured',
      'capturedExternally',
      'chargeback',
      'chargebackExternally',
      'chargebackPending',
      'chargebackReversalPending',
      'chargebackReversed',
      'credited',
      'depositCorrection',
      'depositCorrectionPending',
      'dispute',
      'disputeClosed',
      'disputeExpired',
      'disputeNeedsReview',
      'error',
      'expired',
      'failed',
      'fee',
      'feePending',
      'interchangeAdjusted',
      'internalTransfer',
      'internalTransferPending',
      'invoiceDeduction',
      'invoiceDeductionPending',
      'manualCorrectionPending',
      'manuallyCorrected',
      'matchedStatement',
      'matchedStatementPending',
      'merchantPayin',
      'merchantPayinPending',
      'merchantPayinReversed',
      'merchantPayinReversedPending',
      'miscCost',
      'miscCostPending',
      'paymentCost',
      'paymentCostPending',
      'pending',
      'pendingApproval',
      'pendingExecution',
      'received',
      'refundPending',
      'refundReversalPending',
      'refundReversed',
      'refunded',
      'refundedExternally',
      'refused',
      'rejected',
      'reserveAdjustment',
      'reserveAdjustmentPending',
      'returned',
      'reversalReceived',
      'reversed',
      'secondChargeback',
      'secondChargebackPending',
      'undefined',
    ]).annotate({
      description:
        "The result of the transfer.\n\nFor example:\n\n- **received**: an outgoing transfer request is created.\n- **refused**: the transfer request is rejected by Adyen for one of the following reasons:\n  - Transfer limit exceeded.\n  - Transaction rule requirements violated.\n- **authorised**: the transfer request is authorized and the funds are reserved.\n- **booked**: the funds are deducted from your user's balance account.\n - **failed**: the transfer is rejected by the counterparty's bank.\n- **returned**: the transfer is returned by the counterparty's bank.",
    }),
    type: Schema.optionalKey(
      Schema.Literals([
        'payment',
        'capture',
        'captureReversal',
        'refund',
        'refundReversal',
        'chargeback',
        'chargebackCorrection',
        'chargebackReversal',
        'chargebackReversalCorrection',
        'secondChargeback',
        'secondChargebackCorrection',
        'atmWithdrawal',
        'atmWithdrawalReversal',
        'internalTransfer',
        'internalDirectDebit',
        'manualCorrection',
        'invoiceDeduction',
        'depositCorrection',
        'reserveAdjustment',
        'bankTransfer',
        'bankDirectDebit',
        'cardTransfer',
        'miscCost',
        'paymentCost',
        'fee',
        'leftover',
        'grant',
        'capitalFundsCollection',
        'cashOutInstruction',
        'cashoutFee',
        'cashoutRepayment',
        'cashoutFunding',
        'repayment',
        'installment',
        'installmentReversal',
        'balanceAdjustment',
        'balanceRollover',
        'balanceMigration',
        'interestPayout',
        'fxSell',
        'fxBuy',
      ]).annotate({
        description:
          'The type of transfer or transaction. For example, **refund**, **payment**, **internalTransfer**, **bankTransfer**.',
      }),
    ),
    ultimateParty: Schema.optionalKey(
      UltimatePartyIdentificationSchema.annotate({
        description: 'The ultimate sender of the funds of the transfer (ultimate debtor).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountHolder',
        'amount',
        'balanceAccount',
        'category',
        'categoryData',
        'counterparty',
        'createdAt',
        'creationDate',
        'description',
        'directDebitInformation',
        'direction',
        'executionDate',
        'id',
        'paymentInstrument',
        'reason',
        'reference',
        'referenceForBeneficiary',
        'review',
        'status',
        'type',
        'ultimateParty',
      ].includes(key),
    ),
  ),
)

export type TransferSchema = Schema.Schema.Type<typeof TransferSchema>

export const TransferRequestReviewSchema = Schema.StructWithRest(
  Schema.Struct({
    numberOfApprovalsRequired: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Specifies the number of [approvals](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) required to process the transfer.',
      }),
    ),
    scaOnApproval: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies whether you will initiate Strong Customer Authentication (SCA) in thePOST [/transfers/approve](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) request.\n\nOnly applies to transfers made with an Adyen [business account](https://docs.adyen.com/platforms/business-accounts).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['numberOfApprovalsRequired', 'scaOnApproval'].includes(key)),
  ),
)

export type TransferRequestReviewSchema = Schema.Schema.Type<typeof TransferRequestReviewSchema>

export const TransferInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: AmountSchema.annotate({ description: 'The amount of the transfer.' }),
    balanceAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the source [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).\n\nIf you want to make a transfer using a **virtual** **bankAccount** assigned to the balance account, you must specify the [payment instrument ID](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/paymentInstruments#responses-200-id) of the **virtual** **bankAccount**. If you only specify a balance account ID, Adyen uses the default **physical** **bankAccount** payment instrument assigned to the balance account.',
      }),
    ),
    category: Schema.Literals([
      'bank',
      'card',
      'internal',
      'issuedCard',
      'platformPayment',
      'topUp',
    ]).annotate({
      description:
        'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
    }),
    counterparty: CounterpartyInfoV3Schema.annotate({
      description:
        'The other party involved in the funds transfer. A bank account, a balance account, a card, or a transfer instrument is required.',
    }),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 140, {
          expected: 'a string of at most 140 characters',
        }),
      ).annotate({
        description:
          "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
      }),
    ),
    executionDate: Schema.optionalKey(
      ExecutionDateSchema.annotate({
        description:
          'The date when the transfer will be processed. This date must be within 30 days of the current date.\n\nUntil the `executionDate`:\n- The `status` of the transfer remains as **received**.\n- The `reason` of the transfer remains as **pending**.\n\n',
      }),
    ),
    paymentInstrumentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the source [payment instrument](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/paymentInstruments#responses-200-id).\n\nIf you want to make a transfer using a **virtual** **bankAccount**, you must specify the payment instrument ID of the **virtual** **bankAccount**. If you only specify a balance account ID, Adyen uses the default **physical** **bankAccount** payment instrument assigned to the balance account.',
      }),
    ),
    priorities: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']),
      ).annotate({
        description:
          " The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities. Adyen will try to pay out using the priority you list first. If that's not possible, it moves on to the next option in the order of your provided priorities. \n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nRequired for transfers with `category` **bank**. For more details, see [fallback priorities](https://docs.adyen.com/payouts/payout-service/payout-to-users/#fallback-priorities).",
      }),
    ),
    priority: Schema.optionalKey(
      Schema.Literals(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']).annotate({
        description:
          'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({
        description:
          "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
      }),
    ),
    referenceForBeneficiary: Schema.optionalKey(
      Schema.String.annotate({
        description:
          ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**. The maximum length depends on the `category`.\n\n- **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
      }),
    ),
    review: Schema.optionalKey(
      TransferRequestReviewSchema.annotate({
        description: 'Contains information required for triggering transfer reviews. ',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['bankTransfer', 'internalTransfer', 'internalDirectDebit']).annotate({
        description:
          'The type of transfer.\n\nPossible values:\n\n - **bankTransfer**: for push transfers to a transfer instrument or a bank account. The `category` must be **bank**.\n- **internalTransfer**: for push transfers between balance accounts. The `category` must be **internal**.\n- **internalDirectDebit**: for pull transfers (direct debits) between balance accounts. The `category` must be **internal**. \n\n',
      }),
    ),
    ultimateParty: Schema.optionalKey(
      UltimatePartyIdentificationSchema.annotate({
        description: 'The ultimate sender of the funds of the transfer (ultimate debtor).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'balanceAccountId',
        'category',
        'counterparty',
        'description',
        'executionDate',
        'paymentInstrumentId',
        'priorities',
        'priority',
        'reference',
        'referenceForBeneficiary',
        'review',
        'type',
        'ultimateParty',
      ].includes(key),
    ),
  ),
)

export type TransferInfoSchema = Schema.Schema.Type<typeof TransferInfoSchema>

export const TransferServiceRestServiceErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    detail: Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
    errorCode: Schema.String.annotate({ description: 'A code that identifies the problem type.' }),
    instance: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A unique URI that identifies the specific occurrence of the problem.',
      }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(InvalidFieldSchema).annotate({
        description: 'Detailed explanation of each validation error, when applicable.',
      }),
    ),
    requestId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A unique reference for the request, essentially the same as `pspReference`.',
      }),
    ),
    response: Schema.optionalKey(
      JSONObjectSchema.annotate({ description: 'JSON response payload.' }),
    ),
    routingDetails: Schema.optionalKey(
      Schema.Array(RoutingDetailsSchema).annotate({
        description:
          'Detailed explanation of each attempt to route the transfer with the priorities from the request.',
      }),
    ),
    status: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The HTTP status code.',
    }),
    title: Schema.String.annotate({
      description: 'A short, human-readable summary of the problem type.',
    }),
    type: Schema.String.annotate({
      description:
        'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'detail',
        'errorCode',
        'instance',
        'invalidFields',
        'requestId',
        'response',
        'routingDetails',
        'status',
        'title',
        'type',
      ].includes(key),
    ),
  ),
)

export type TransferServiceRestServiceErrorSchema = Schema.Schema.Type<
  typeof TransferServiceRestServiceErrorSchema
>

export const CashOutInfoCounterpartySchema = Schema.Struct({
  transferInstrumentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the counterparty transfer instrument.\n\nIf you do not provide this field, the cashout funds remain in the instructing balance account after the cashout transfer is settled.',
    }),
  ),
})

export type CashOutInfoCounterpartySchema = Schema.Schema.Type<typeof CashOutInfoCounterpartySchema>

export const CashOutTransferSchema = Schema.Struct({
  amount: AmountSchema.annotate({
    description:
      'The amount of the cashout instruction transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  }),
  id: Schema.String.annotate({ description: 'The reference of the cashout transfer.' }),
  type: Schema.Literals(['cashoutRepayment', 'cashoutFee']).annotate({
    description:
      "The type of the cashout transfer.\n\nPossible values: \n- **cashoutRepayment**: Corresponds to the transfer created to deduct the cashout amount after settlement.\n- **cashoutFee**: Corresponds to the transfer created to debit the cashout fee form the user's balance account.",
  }),
})

export type CashOutTransferSchema = Schema.Schema.Type<typeof CashOutTransferSchema>

export const CashOutSchema = Schema.Struct({
  amount: AmountSchema.annotate({
    description:
      'Contains the amount of the cashout, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  }),
  counterparty: Schema.optionalKey(
    CashOutInfoCounterpartySchema.annotate({
      description: 'Contains information about the counterparty of the cashout transfer.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nYour description of the cashout transfer. This description is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nIf you do not provide a description, Adyen generates a description automatically. This generated description is not returned in the response.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ? : ( ) . , ' + Space**.",
    }),
  ),
  fee: Schema.optionalKey(
    FeeSchema.annotate({
      description:
        'Contains the currency and value of the cashout fee, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    }),
  ),
  id: Schema.String.annotate({ description: 'The unique identifier of the cashout reference.' }),
  instructingBalanceAccountId: Schema.String.annotate({
    description: 'The unique identifier of the balance account that initiates the cashout request.',
  }),
  referenceForBeneficiary: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nThe reference that is sent to the recipient of a cashout transfer. This reference is also sent in all webhooks related to the cashout transfer, so you can use it to track the status of the transfer.\n\nIf you do not provide a reference for the beneficiary, Adyen generates one automatically. This generated reference for the beneficiary is not returned in the response.\n\nSupported characters: **a-z**, **A-Z**, **0-9**.',
    }),
  ),
  transferInstrumentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**Use `counterparty.transferInstrumentId` instead.**\n\nThe unique identifier of the counterparty transfer instrument.',
      jsonSchemaDeprecated: true,
    }),
  ),
  transfers: Schema.Array(CashOutTransferSchema).annotate({
    description: 'The list of transfers related to cashout.',
  }),
})

export type CashOutSchema = Schema.Schema.Type<typeof CashOutSchema>

export const CashOutInfoSchema = Schema.Struct({
  amount: AmountSchema.annotate({
    description:
      'Contains the amount of the cashout, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  }),
  counterparty: Schema.optionalKey(
    CashOutInfoCounterpartySchema.annotate({
      description: 'Contains information about the counterparty of the cashout transfer.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nYour description of the cashout transfer. This description is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nIf you do not provide a description, Adyen generates a description automatically. This generated description is not returned in the response.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ? : ( ) . , ' + Space**.",
    }),
  ),
  fee: Schema.optionalKey(
    FeeSchema.annotate({
      description:
        'Contains the currency and value of the cashout fee, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the resource.', readOnly: true }),
  ),
  instructingBalanceAccountId: Schema.String.annotate({
    description: 'The unique identifier of the balance account that initiates the cashout request.',
  }),
  referenceForBeneficiary: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nThe reference that is sent to the recipient of a cashout transfer. This reference is also sent in all webhooks related to the cashout transfer, so you can use it to track the status of the transfer.\n\nIf you do not provide a reference for the beneficiary, Adyen generates one automatically. This generated reference for the beneficiary is not returned in the response.\n\nSupported characters: **a-z**, **A-Z**, **0-9**.',
    }),
  ),
  transferInstrumentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**Use `counterparty.transferInstrumentId` instead.**\n\nThe unique identifier of the counterparty transfer instrument.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type CashOutInfoSchema = Schema.Schema.Type<typeof CashOutInfoSchema>

export const DefaultErrorResponseEntitySchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
  ),
  errorCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique business error code.' }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URI that identifies the specific occurrence of the problem if applicable.',
    }),
  ),
  invalidFields: Schema.optionalKey(
    Schema.Array(InvalidFieldSchema).annotate({
      description: 'Array of fields with validation errors when applicable.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique reference for the request.' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP status code.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short, human-readable summary of the problem type.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
    }),
  ),
}).annotate({
  description: 'Standardized error response following RFC-7807 format',
  jsonSchemaExternalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
})

export type DefaultErrorResponseEntitySchema = Schema.Schema.Type<
  typeof DefaultErrorResponseEntitySchema
>
