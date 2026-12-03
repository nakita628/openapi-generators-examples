import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AULocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 5,
      maxLength: 9,
      description: 'The bank account number, without separators or whitespace.',
    }),
    bsbCode: Type.String({
      minLength: 6,
      maxLength: 6,
      description:
        'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('auLocal', { description: '**auLocal**', default: 'auLocal' }),
    ),
  },
  { ref: 'AULocalAccountIdentification', additionalProperties: false },
)

export type AULocalAccountIdentification = Static<typeof AULocalAccountIdentificationSchema>

export const AdditionalBankIdentificationSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({ description: 'The value of the additional bank identification.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('auBsbCode'),
          Type.Literal('caRoutingNumber'),
          Type.Literal('gbSortCode'),
          Type.Literal('usRoutingNumber'),
        ],
        {
          description:
            'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
        },
      ),
    ),
  },
  { ref: 'AdditionalBankIdentification', additionalProperties: false },
)

export type AdditionalBankIdentification = Static<typeof AdditionalBankIdentificationSchema>

export const AddressSchema = Type.Object(
  {
    city: Type.Optional(
      Type.String({
        minLength: 3,
        description:
          'The name of the city.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
      }),
    ),
    country: Type.String({
      description:
        'The two-character ISO 3166-1 alpha-2 country code. For example, **US**, **NL**, or **GB**.',
    }),
    line1: Type.Optional(
      Type.String({
        description:
          'The first line of the street address.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
      }),
    ),
    line2: Type.Optional(
      Type.String({
        description:
          'The second line of the street address.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
      }),
    ),
    postalCode: Type.Optional(
      Type.String({
        minLength: 3,
        description:
          'The postal code.\nMaximum length:\n* 5 digits for an address in the US.\n* 10 characters for an address in all other countries.\n\nSupported characters: **[a-z] [A-Z] [0-9]** and Space.\n\n> Required for addresses in the US.\n',
      }),
    ),
    stateOrProvince: Type.Optional(
      Type.String({
        description:
          '   The two-letter ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n\n   > Required for the US and Canada.\n',
      }),
    ),
  },
  { ref: 'Address', additionalProperties: false },
)

export type Address = Static<typeof AddressSchema>

export const LegSchema = Type.Object(
  {
    arrivalAirportCode: Type.Optional(
      Type.String({
        description:
          'The IATA 3-letter airport code of the destination airport. This field is required if the airline data includes leg details.',
      }),
    ),
    basicFareCode: Type.Optional(Type.String({ description: 'The basic fare code for this leg.' })),
    carrierCode: Type.Optional(
      Type.String({ description: 'IATA code of the carrier operating the flight.' }),
    ),
    departureAirportCode: Type.Optional(
      Type.String({
        description:
          'The IATA three-letter airport code of the departure airport. This field is required if the airline data includes leg details',
      }),
    ),
    departureDate: Type.Optional(Type.String({ description: 'The flight departure date.' })),
    flightNumber: Type.Optional(Type.String({ description: 'The flight identifier.' })),
  },
  { ref: 'Leg', additionalProperties: false },
)

export type Leg = Static<typeof LegSchema>

export const AirlineSchema = Type.Object(
  {
    legs: Type.Optional(
      Type.Array(LegSchema, { description: 'Details about the flight legs for this ticket.' }),
    ),
    ticketNumber: Type.Optional(Type.String({ description: "The ticket's unique identifier" })),
  },
  { ref: 'Airline', additionalProperties: false },
)

export type Airline = Static<typeof AirlineSchema>

export const AmountSchema = Type.Object(
  {
    currency: Type.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: Type.Integer({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
  },
  { ref: 'Amount' },
)

export type Amount = Static<typeof AmountSchema>

export const AmountAdjustmentSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    amountAdjustmentType: Type.Optional(
      Type.Union(
        [
          Type.Literal('atmMarkup'),
          Type.Literal('authHoldReserve'),
          Type.Literal('exchange'),
          Type.Literal('forexMarkup'),
        ],
        {
          description:
            'The type of markup that is applied to an authorised payment.\n\nPossible values: **exchange**, **forexMarkup**, **authHoldReserve**, **atmMarkup**.',
        },
      ),
    ),
    basepoints: Type.Optional(
      Type.Integer({ description: 'The basepoints associated with the applied markup.' }),
    ),
  },
  { ref: 'AmountAdjustment', additionalProperties: false },
)

export type AmountAdjustment = Static<typeof AmountAdjustmentSchema>

export const ApproveTransfersRequestSchema = Type.Object(
  {
    transferIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Contains the unique identifiers of the transfers that you want to approve.',
      }),
    ),
  },
  { ref: 'ApproveTransfersRequest', additionalProperties: false },
)

export type ApproveTransfersRequest = Static<typeof ApproveTransfersRequestSchema>

export const BRLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 1,
      maxLength: 10,
      description: 'The bank account number, without separators or whitespace.',
    }),
    bankCode: Type.String({
      minLength: 3,
      maxLength: 3,
      description: 'The 3-digit bank code, with leading zeros.',
    }),
    branchNumber: Type.String({
      minLength: 1,
      maxLength: 4,
      description: 'The bank account branch number, without separators or whitespace.',
    }),
    ispb: Type.Optional(
      Type.String({
        minLength: 8,
        maxLength: 8,
        description: 'The 8-digit ISPB, with leading zeros.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('brLocal', { description: '**brLocal**', default: 'brLocal' }),
    ),
  },
  { ref: 'BRLocalAccountIdentification', additionalProperties: false },
)

export type BRLocalAccountIdentification = Static<typeof BRLocalAccountIdentificationSchema>

export const BalanceMutationSchema = Type.Object(
  {
    balance: Type.Optional(
      Type.Integer({
        description:
          "The amount in the payment's currency that is debited or credited on the balance accounting register.",
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    received: Type.Optional(
      Type.Integer({
        description:
          "The amount in the payment's currency that is debited or credited on the received accounting register.",
      }),
    ),
    reserved: Type.Optional(
      Type.Integer({
        description:
          "The amount in the payment's currency that is debited or credited on the reserved accounting register.",
      }),
    ),
  },
  { ref: 'BalanceMutation', additionalProperties: false },
)

export type BalanceMutation = Static<typeof BalanceMutationSchema>

export const PartyIdentificationSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    dateOfBirth: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date of birth of the individual in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format. For example, **YYYY-MM-DD**.\n\nAllowed only when `type` is **individual**.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        maxLength: 254,
        description:
          'The email address of the organization or individual. Maximum length: 254 characters.',
      }),
    ),
    firstName: Type.Optional(
      Type.String({
        description:
          'The first name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
      }),
    ),
    fullName: Type.Optional(
      Type.String({
        description:
          'The full name of the entity that owns the bank account or card.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.\n\nRequired when `category` is **bank**.',
      }),
    ),
    lastName: Type.Optional(
      Type.String({
        description:
          'The last name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
      }),
    ),
    reference: Type.Optional(
      Type.String({
        maxLength: 150,
        description:
          "A unique reference to identify the party or counterparty involved in the transfer. For example, your client's unique wallet or payee ID.\n\nRequired when you include `cardIdentification.storedPaymentMethodId`.",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('individual'), Type.Literal('organization'), Type.Literal('unknown')],
        {
          description:
            'The type of entity that owns the bank account or card.\n\nPossible values: **individual**, **organization**, or **unknown**.\n\nRequired when `category` is **card**. In this case, the value must be **individual**.',
          default: 'unknown',
        },
      ),
    ),
    url: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The URL of the organization or individual. Maximum length: 255 characters.',
      }),
    ),
  },
  { ref: 'PartyIdentification', additionalProperties: false },
)

export type PartyIdentification = Static<typeof PartyIdentificationSchema>

export const CALocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 5,
      maxLength: 12,
      description: 'The 5- to 12-digit bank account number, without separators or whitespace.',
    }),
    accountType: Type.Optional(
      Type.Union([Type.Literal('checking'), Type.Literal('savings')], {
        description:
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
        default: 'checking',
      }),
    ),
    institutionNumber: Type.String({
      minLength: 3,
      maxLength: 3,
      description: 'The 3-digit institution number, without separators or whitespace.',
    }),
    transitNumber: Type.String({
      minLength: 5,
      maxLength: 5,
      description: 'The 5-digit transit number, without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('caLocal', { description: '**caLocal**', default: 'caLocal' }),
    ),
  },
  { ref: 'CALocalAccountIdentification', additionalProperties: false },
)

export type CALocalAccountIdentification = Static<typeof CALocalAccountIdentificationSchema>

export const CZLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 2,
      maxLength: 17,
      description:
        'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
    }),
    bankCode: Type.String({
      minLength: 4,
      maxLength: 4,
      description: 'The 4-digit bank code (Kód banky), without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('czLocal', { description: '**czLocal**', default: 'czLocal' }),
    ),
  },
  { ref: 'CZLocalAccountIdentification', additionalProperties: false },
)

export type CZLocalAccountIdentification = Static<typeof CZLocalAccountIdentificationSchema>

export const DKLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 4,
      maxLength: 10,
      description:
        'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
    }),
    bankCode: Type.String({
      minLength: 4,
      maxLength: 4,
      description:
        'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
    }),
    type: Type.Optional(
      Type.Literal('dkLocal', { description: '**dkLocal**', default: 'dkLocal' }),
    ),
  },
  { ref: 'DKLocalAccountIdentification', additionalProperties: false },
)

export type DKLocalAccountIdentification = Static<typeof DKLocalAccountIdentificationSchema>

export const HKLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 9,
      maxLength: 17,
      description:
        'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
    }),
    clearingCode: Type.String({
      minLength: 3,
      maxLength: 3,
      description: 'The 3-digit clearing code, without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('hkLocal', { description: '**hkLocal**', default: 'hkLocal' }),
    ),
  },
  { ref: 'HKLocalAccountIdentification', additionalProperties: false },
)

export type HKLocalAccountIdentification = Static<typeof HKLocalAccountIdentificationSchema>

export const HULocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 24,
      maxLength: 24,
      description: 'The 24-digit bank account number, without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('huLocal', { description: '**huLocal**', default: 'huLocal' }),
    ),
  },
  { ref: 'HULocalAccountIdentification', additionalProperties: false },
)

export type HULocalAccountIdentification = Static<typeof HULocalAccountIdentificationSchema>

export const IbanAccountIdentificationSchema = Type.Object(
  {
    bic: Type.Optional(
      Type.String({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
    ),
    iban: Type.String({
      description:
        'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
    }),
    type: Type.Optional(Type.Literal('iban', { description: '**iban**', default: 'iban' })),
  },
  { ref: 'IbanAccountIdentification', additionalProperties: false },
)

export type IbanAccountIdentification = Static<typeof IbanAccountIdentificationSchema>

export const NOLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 11,
      maxLength: 11,
      description: 'The 11-digit bank account number, without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('noLocal', { description: '**noLocal**', default: 'noLocal' }),
    ),
  },
  { ref: 'NOLocalAccountIdentification', additionalProperties: false },
)

export type NOLocalAccountIdentification = Static<typeof NOLocalAccountIdentificationSchema>

export const NZLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 15,
      maxLength: 16,
      description:
        'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
    }),
    type: Type.Optional(
      Type.Literal('nzLocal', { description: '**nzLocal**', default: 'nzLocal' }),
    ),
  },
  { ref: 'NZLocalAccountIdentification', additionalProperties: false },
)

export type NZLocalAccountIdentification = Static<typeof NZLocalAccountIdentificationSchema>

export const NumberAndBicAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      maxLength: 34,
      description:
        'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
    }),
    additionalBankIdentification: Type.Optional(AdditionalBankIdentificationSchema),
    bic: Type.String({
      minLength: 8,
      maxLength: 11,
      description: "The bank's 8- or 11-character BIC or SWIFT code.",
    }),
    type: Type.Optional(
      Type.Literal('numberAndBic', { description: '**numberAndBic**', default: 'numberAndBic' }),
    ),
  },
  { ref: 'NumberAndBicAccountIdentification', additionalProperties: false },
)

export type NumberAndBicAccountIdentification = Static<
  typeof NumberAndBicAccountIdentificationSchema
>

export const PLLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 26,
      maxLength: 26,
      description:
        'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('plLocal', { description: '**plLocal**', default: 'plLocal' }),
    ),
  },
  { ref: 'PLLocalAccountIdentification', additionalProperties: false },
)

export type PLLocalAccountIdentification = Static<typeof PLLocalAccountIdentificationSchema>

export const SELocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 7,
      maxLength: 10,
      description:
        'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
    }),
    clearingNumber: Type.String({
      minLength: 4,
      maxLength: 5,
      description:
        'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('seLocal', { description: '**seLocal**', default: 'seLocal' }),
    ),
  },
  { ref: 'SELocalAccountIdentification', additionalProperties: false },
)

export type SELocalAccountIdentification = Static<typeof SELocalAccountIdentificationSchema>

export const SGLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 4,
      maxLength: 19,
      description: 'The 4- to 19-digit bank account number, without separators or whitespace.',
    }),
    bic: Type.String({
      minLength: 8,
      maxLength: 11,
      description: "The bank's 8- or 11-character BIC or SWIFT code.",
    }),
    type: Type.Optional(
      Type.Literal('sgLocal', { description: '**sgLocal**', default: 'sgLocal' }),
    ),
  },
  { ref: 'SGLocalAccountIdentification', additionalProperties: false },
)

export type SGLocalAccountIdentification = Static<typeof SGLocalAccountIdentificationSchema>

export const UKLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 8,
      maxLength: 8,
      description: 'The 8-digit bank account number, without separators or whitespace.',
    }),
    sortCode: Type.String({
      minLength: 6,
      maxLength: 6,
      description:
        'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('ukLocal', { description: '**ukLocal**', default: 'ukLocal' }),
    ),
  },
  { ref: 'UKLocalAccountIdentification', additionalProperties: false },
)

export type UKLocalAccountIdentification = Static<typeof UKLocalAccountIdentificationSchema>

export const USLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 2,
      maxLength: 18,
      description: 'The bank account number, without separators or whitespace.',
    }),
    accountType: Type.Optional(
      Type.Union([Type.Literal('checking'), Type.Literal('savings')], {
        description:
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
        default: 'checking',
      }),
    ),
    routingNumber: Type.String({
      minLength: 9,
      maxLength: 9,
      description:
        'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('usLocal', { description: '**usLocal**', default: 'usLocal' }),
    ),
  },
  { ref: 'USLocalAccountIdentification', additionalProperties: false },
)

export type USLocalAccountIdentification = Static<typeof USLocalAccountIdentificationSchema>

export const BankAccountV3Schema = Type.Object(
  {
    accountHolder: PartyIdentificationSchema,
    accountIdentification: Type.Union(
      [
        Type.Intersect([
          AULocalAccountIdentificationSchema,
          Type.Object({ type: Type.Literal('auLocal') }),
        ]),
        Type.Intersect([
          BRLocalAccountIdentificationSchema,
          Type.Object({ type: Type.Literal('brLocal') }),
        ]),
        Type.Intersect([
          CALocalAccountIdentificationSchema,
          Type.Object({ type: Type.Literal('caLocal') }),
        ]),
        Type.Intersect([
          CZLocalAccountIdentificationSchema,
          Type.Object({ type: Type.Literal('czLocal') }),
        ]),
        Type.Intersect([
          DKLocalAccountIdentificationSchema,
          Type.Object({ type: Type.Literal('dkLocal') }),
        ]),
        Type.Intersect([
          HKLocalAccountIdentificationSchema,
          Type.Object({ type: Type.Literal('hkLocal') }),
        ]),
        Type.Intersect([
          HULocalAccountIdentificationSchema,
          Type.Object({ type: Type.Literal('huLocal') }),
        ]),
        Type.Intersect([
          IbanAccountIdentificationSchema,
          Type.Object({ type: Type.Literal('iban') }),
        ]),
        Type.Intersect([
          NOLocalAccountIdentificationSchema,
          Type.Object({ type: Type.Literal('noLocal') }),
        ]),
        Type.Intersect([
          NZLocalAccountIdentificationSchema,
          Type.Object({ type: Type.Literal('nzLocal') }),
        ]),
        Type.Intersect([
          NumberAndBicAccountIdentificationSchema,
          Type.Object({ type: Type.Literal('numberAndBic') }),
        ]),
        Type.Intersect([
          PLLocalAccountIdentificationSchema,
          Type.Object({ type: Type.Literal('plLocal') }),
        ]),
        Type.Intersect([
          SELocalAccountIdentificationSchema,
          Type.Object({ type: Type.Literal('seLocal') }),
        ]),
        Type.Intersect([
          SGLocalAccountIdentificationSchema,
          Type.Object({ type: Type.Literal('sgLocal') }),
        ]),
        Type.Intersect([
          UKLocalAccountIdentificationSchema,
          Type.Object({ type: Type.Literal('ukLocal') }),
        ]),
        Type.Intersect([
          USLocalAccountIdentificationSchema,
          Type.Object({ type: Type.Literal('usLocal') }),
        ]),
      ],
      {
        description:
          'Contains the bank account details. The fields required in this object depend on the country of the bank account and the currency of the transfer.',
      },
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        description:
          'The unique token that identifies the stored bank account details of the counterparty for a payout.',
      }),
    ),
  },
  { ref: 'BankAccountV3', additionalProperties: false },
)

export type BankAccountV3 = Static<typeof BankAccountV3Schema>

export const BankCategoryDataSchema = Type.Object(
  {
    priority: Type.Optional(
      Type.Union(
        [
          Type.Literal('crossBorder'),
          Type.Literal('fast'),
          Type.Literal('instant'),
          Type.Literal('internal'),
          Type.Literal('regular'),
          Type.Literal('wire'),
        ],
        {
          description:
            'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
        },
      ),
    ),
    type: Type.Optional(Type.Literal('bank', { description: '**bank**', default: 'bank' })),
  },
  { ref: 'BankCategoryData', additionalProperties: false },
)

export type BankCategoryData = Static<typeof BankCategoryDataSchema>

export const CancelTransfersRequestSchema = Type.Object(
  {
    transferIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Contains the unique identifiers of the transfers that you want to cancel.',
      }),
    ),
  },
  { ref: 'CancelTransfersRequest', additionalProperties: false },
)

export type CancelTransfersRequest = Static<typeof CancelTransfersRequestSchema>

export const CapitalBalanceSchema = Type.Object(
  {
    currency: Type.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
    fee: Type.Integer({ description: 'Fee amount.' }),
    principal: Type.Integer({ description: 'Principal amount.' }),
    total: Type.Integer({ description: 'Total amount. A sum of principal amount and fee amount.' }),
  },
  { ref: 'CapitalBalance', additionalProperties: false },
)

export type CapitalBalance = Static<typeof CapitalBalanceSchema>

export const GrantCounterpartySchema = Type.Object(
  {
    accountHolderId: Type.Optional(
      Type.String({ description: 'The identifier of the receiving account holder.' }),
    ),
    balanceAccountId: Type.Optional(
      Type.String({
        description:
          'The identifier of the balance account that belongs to the receiving account holder.',
      }),
    ),
    transferInstrumentId: Type.Optional(
      Type.String({
        description:
          'The identifier of the transfer instrument that belongs to the legal entity of the account holder.',
      }),
    ),
  },
  { ref: 'GrantCounterparty', additionalProperties: false },
)

export type GrantCounterparty = Static<typeof GrantCounterpartySchema>

export const FeeSchema = Type.Object({ amount: AmountSchema }, { ref: 'Fee' })

export type Fee = Static<typeof FeeSchema>

export const RepaymentTermSchema = Type.Object(
  {
    estimatedDays: Type.Integer({
      description: 'The estimated term for repaying the grant, in days.',
    }),
    maximumDays: Type.Optional(
      Type.Integer({
        description:
          'The maximum term for repaying the grant, in days. Only applies when `contractType` is **loan**.',
      }),
    ),
  },
  { ref: 'RepaymentTerm', additionalProperties: false },
)

export type RepaymentTerm = Static<typeof RepaymentTermSchema>

export const ThresholdRepaymentSchema = Type.Object(
  { amount: AmountSchema },
  { ref: 'ThresholdRepayment', additionalProperties: false },
)

export type ThresholdRepayment = Static<typeof ThresholdRepaymentSchema>

export const RepaymentSchema = Type.Object(
  {
    basisPoints: Type.Integer({
      description:
        'The repayment that is deducted daily from incoming net volume, in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).',
    }),
    term: Type.Optional(RepaymentTermSchema),
    threshold: Type.Optional(ThresholdRepaymentSchema),
  },
  { ref: 'Repayment', additionalProperties: false },
)

export type Repayment = Static<typeof RepaymentSchema>

export const CapitalGrantSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    balances: CapitalBalanceSchema,
    counterparty: Type.Optional(GrantCounterpartySchema),
    fee: Type.Optional(FeeSchema),
    grantAccountId: Type.String({
      description: 'The identifier of the grant account used for the grant.',
    }),
    grantOfferId: Type.String({
      description:
        'The identifier of the grant offer that has been selected and from which the grant details will be used.',
    }),
    id: Type.String({ description: 'The identifier of the grant reference.' }),
    repayment: Type.Optional(RepaymentSchema),
    status: Type.Union(
      [
        Type.Literal('Pending'),
        Type.Literal('Active'),
        Type.Literal('Repaid'),
        Type.Literal('Failed'),
        Type.Literal('WrittenOff'),
        Type.Literal('Revoked'),
      ],
      {
        description:
          'The current status of the grant. Possible values: **Pending**, **Active**, **Repaid**, **WrittenOff**, **Failed**, **Revoked**.',
      },
    ),
  },
  { ref: 'CapitalGrant', additionalProperties: false },
)

export type CapitalGrant = Static<typeof CapitalGrantSchema>

export const GrantInfoCounterpartySchema = Type.Object(
  {
    balanceAccountId: Type.Optional(
      Type.String({
        description:
          'The identifier of the balance account that belongs to the receiving account holder.',
      }),
    ),
    transferInstrumentId: Type.Optional(
      Type.String({
        description:
          'The identifier of the transfer instrument that belongs to the legal entity of the account holder.',
      }),
    ),
  },
  { ref: 'GrantInfoCounterparty', additionalProperties: false },
)

export type GrantInfoCounterparty = Static<typeof GrantInfoCounterpartySchema>

export const CapitalGrantInfoSchema = Type.Object(
  {
    counterparty: Type.Optional(GrantInfoCounterpartySchema),
    grantAccountId: Type.String({
      description: 'The identifier of the grant account used for the grant.',
    }),
    grantOfferId: Type.String({
      description:
        'The identifier of the grant offer that has been selected and from which the grant details will be used.',
    }),
  },
  { ref: 'CapitalGrantInfo', additionalProperties: false },
)

export type CapitalGrantInfo = Static<typeof CapitalGrantInfoSchema>

export const CapitalGrantsSchema = Type.Object(
  {
    grants: Type.Array(CapitalGrantSchema, { description: 'The unique identifier of the grant.' }),
  },
  { ref: 'CapitalGrants', additionalProperties: false },
)

export type CapitalGrants = Static<typeof CapitalGrantsSchema>

export const CardIdentificationSchema = Type.Object(
  {
    expiryMonth: Type.Optional(
      Type.String({
        minLength: 2,
        maxLength: 2,
        description:
          'The expiry month of the card.\n\nFormat: two digits. Add a leading zero for single-digit months. For example:\n* 03 = March\n* 11 = November',
      }),
    ),
    expiryYear: Type.Optional(
      Type.String({
        minLength: 4,
        maxLength: 4,
        description: 'The expiry year of the card.\n\nFormat: four digits. For example: 2020',
      }),
    ),
    issueNumber: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2,
        description: 'The issue number of the card. Applies only to some UK debit cards.',
      }),
    ),
    number: Type.Optional(
      Type.String({
        minLength: 4,
        maxLength: 19,
        description:
          'The card number without any separators.\n\nFor security, the response only includes the last four digits of the card number.',
      }),
    ),
    startMonth: Type.Optional(
      Type.String({
        minLength: 2,
        maxLength: 2,
        description:
          'The month when the card was issued. Applies only to some UK debit cards.\n\nFormat: two digits. Add a leading zero for single-digit months. For example:\n* 03 = March\n* 11 = November',
      }),
    ),
    startYear: Type.Optional(
      Type.String({
        minLength: 4,
        maxLength: 4,
        description:
          'The year when the card was issued. Applies only to some UK debit cards.\n\nFormat: four digits. For example: 2020',
      }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        description:
          'The unique [token](/payouts/payout-service/pay-out-to-cards/manage-card-information#save-card-details) created to identify the counterparty.\n\n',
      }),
    ),
  },
  { ref: 'CardIdentification', additionalProperties: false },
)

export type CardIdentification = Static<typeof CardIdentificationSchema>

export const CardSchema = Type.Object(
  { cardHolder: PartyIdentificationSchema, cardIdentification: CardIdentificationSchema },
  { ref: 'Card', additionalProperties: false },
)

export type Card = Static<typeof CardSchema>

export const ConfirmationTrackingDataSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('credited'), Type.Literal('accepted')], {
      description:
        "The status of the transfer.\n\nPossible values:\n\n - **credited**: the funds are credited to your user's transfer instrument or bank account.- **accepted**: the request is accepted by the integration.",
    }),
    type: Type.Optional(
      Type.Literal('confirmation', {
        description:
          "The type of the tracking event.\n\nPossible values:\n\n - **confirmation**: the transfer passed Adyen's internal review.",
        default: 'confirmation',
      }),
    ),
  },
  { ref: 'ConfirmationTrackingData', additionalProperties: false },
)

export type ConfirmationTrackingData = Static<typeof ConfirmationTrackingDataSchema>

export const CounterpartyInfoV3Schema = Type.Object(
  {
    balanceAccountId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
      }),
    ),
    bankAccount: Type.Optional(BankAccountV3Schema),
    card: Type.Optional(CardSchema),
    transferInstrumentId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
      }),
    ),
  },
  { ref: 'CounterpartyInfoV3', additionalProperties: false },
)

export type CounterpartyInfoV3 = Static<typeof CounterpartyInfoV3Schema>

export const NameLocationSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'The city where the merchant is located.' })),
    country: Type.Optional(
      Type.String({
        description:
          'The country where the merchant is located in [three-letter country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
      }),
    ),
    countryOfOrigin: Type.Optional(
      Type.String({
        description:
          'The home country in [three-digit country code](https://en.wikipedia.org/wiki/ISO_3166-1_numeric) format, used for government-controlled merchants such as embassies.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: "The name of the merchant's shop or service." }),
    ),
    rawData: Type.Optional(Type.String({ description: 'The raw data.' })),
    state: Type.Optional(Type.String({ description: 'The state where the merchant is located.' })),
  },
  { ref: 'NameLocation', additionalProperties: false },
)

export type NameLocation = Static<typeof NameLocationSchema>

export const MerchantDataSchema = Type.Object(
  {
    acquirerId: Type.Optional(
      Type.String({ description: "The unique identifier of the merchant's acquirer." }),
    ),
    mcc: Type.Optional(Type.String({ description: 'The merchant category code.' })),
    merchantId: Type.Optional(
      Type.String({ description: 'The unique identifier of the merchant.' }),
    ),
    nameLocation: Type.Optional(NameLocationSchema),
    postalCode: Type.Optional(Type.String({ description: 'The postal code of the merchant.' })),
  },
  { ref: 'MerchantData', additionalProperties: false },
)

export type MerchantData = Static<typeof MerchantDataSchema>

export const CounterpartyV3Schema = Type.Object(
  {
    balanceAccountId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
      }),
    ),
    bankAccount: Type.Optional(BankAccountV3Schema),
    card: Type.Optional(CardSchema),
    merchant: Type.Optional(MerchantDataSchema),
    transferInstrumentId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
      }),
    ),
  },
  { ref: 'CounterpartyV3', additionalProperties: false },
)

export type CounterpartyV3 = Static<typeof CounterpartyV3Schema>

export const DirectDebitInformationSchema = Type.Object(
  {
    dateOfSignature: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date when the direct debit mandate was accepted by your user, in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format.',
      }),
    ),
    dueDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "The date when the funds are deducted from your user's balance account.",
      }),
    ),
    mandateId: Type.Optional(
      Type.String({ description: 'Your unique identifier for the direct debit mandate.' }),
    ),
    sequenceType: Type.Optional(
      Type.String({
        description:
          "Identifies the direct debit transfer's type.\nPossible values: **OneOff**, **First**, **Recurring**, **Final**.",
      }),
    ),
  },
  { ref: 'DirectDebitInformation', additionalProperties: false },
)

export type DirectDebitInformation = Static<typeof DirectDebitInformationSchema>

export const EstimationTrackingDataSchema = Type.Object(
  {
    estimatedArrivalTime: Type.String({
      format: 'date-time',
      description: 'The estimated time the beneficiary should have access to the funds.',
    }),
    type: Type.Optional(
      Type.Literal('estimation', {
        description:
          'The type of tracking event. \n\nPossible values: \n\n- **estimation**: the estimated date and time of when the funds will be credited has been determined.',
        default: 'estimation',
      }),
    ),
  },
  { ref: 'EstimationTrackingData', additionalProperties: false },
)

export type EstimationTrackingData = Static<typeof EstimationTrackingDataSchema>

export const ExecutionDateSchema = Type.Object(
  {
    date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date when the transfer will be processed. This date must be:\n* Within 30 days of the current date.\n* In the [ISO 8601 format](https://www.iso.org/iso-8601-date-and-time-format.html) **YYYY-MM-DD**. For example: 2025-01-31',
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description:
          'The timezone that applies to the execution date. Use a timezone identifier from the [tz database](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).\n\nExample: **America/Los_Angeles**.\n Default value: **Europe/Amsterdam**.',
      }),
    ),
  },
  { ref: 'ExecutionDate', additionalProperties: false },
)

export type ExecutionDate = Static<typeof ExecutionDateSchema>

export const ExternalReasonSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'The reason code.' })),
    description: Type.Optional(Type.String({ description: 'The description of the reason code.' })),
    namespace: Type.Optional(Type.String({ description: 'The namespace for the reason code.' })),
  },
  { ref: 'ExternalReason', additionalProperties: false },
)

export type ExternalReason = Static<typeof ExternalReasonSchema>

export const LinkSchema = Type.Object(
  { href: Type.Optional(Type.String({ description: 'The link to the resource.' })) },
  { ref: 'Link', additionalProperties: false },
)

export type Link = Static<typeof LinkSchema>

export const LinksSchema = Type.Object(
  { next: Type.Optional(LinkSchema), prev: Type.Optional(LinkSchema) },
  { ref: 'Links', additionalProperties: false },
)

export type Links = Static<typeof LinksSchema>

export const ResourceReferenceSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the resource.' })),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the resource.' })),
    reference: Type.Optional(Type.String({ description: 'The reference for the resource.' })),
  },
  { ref: 'ResourceReference', additionalProperties: false },
)

export type ResourceReference = Static<typeof ResourceReferenceSchema>

export const InternalCategoryDataSchema = Type.Object(
  {
    modificationMerchantReference: Type.Optional(
      Type.String({ description: "The capture's merchant reference included in the transfer." }),
    ),
    modificationPspReference: Type.Optional(
      Type.String({ description: 'The capture reference included in the transfer.' }),
    ),
    type: Type.Optional(
      Type.Literal('internal', { description: '**internal**', default: 'internal' }),
    ),
  },
  { ref: 'InternalCategoryData', additionalProperties: false },
)

export type InternalCategoryData = Static<typeof InternalCategoryDataSchema>

export const RelayedAuthorisationDataSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Contains key-value pairs of your references and descriptions, for example, `customId`:`your-own-custom-field-12345`.',
      }),
    ),
    reference: Type.Optional(
      Type.String({ description: 'Your reference for the relayed authorisation data.' }),
    ),
  },
  { ref: 'RelayedAuthorisationData', additionalProperties: false },
)

export type RelayedAuthorisationData = Static<typeof RelayedAuthorisationDataSchema>

export const ThreeDSecureSchema = Type.Object(
  {
    acsTransactionId: Type.Optional(
      Type.String({ description: 'The transaction identifier for the Access Control Server' }),
    ),
  },
  { ref: 'ThreeDSecure', additionalProperties: false },
)

export type ThreeDSecure = Static<typeof ThreeDSecureSchema>

export const TransferNotificationValidationFactSchema = Type.Object(
  {
    result: Type.Optional(
      Type.String({ description: 'The evaluation result of the validation fact.' }),
    ),
    type: Type.Optional(Type.String({ description: 'The type of the validation fact.' })),
  },
  { ref: 'TransferNotificationValidationFact', additionalProperties: false },
)

export type TransferNotificationValidationFact = Static<
  typeof TransferNotificationValidationFactSchema
>

export const IssuedCardSchema = Type.Object(
  {
    authorisationType: Type.Optional(
      Type.String({
        description:
          'The authorisation type. For example, **defaultAuthorisation**, **preAuthorisation**, **finalAuthorisation**',
      }),
    ),
    networkVariant: Type.Optional(
      Type.Union([Type.Literal('maestro_us'), Type.Literal('mastercard'), Type.Literal('visa')], {
        description:
          'The card variant associated with the payment network used to route or process the transaction. For single-network cards, this matches the `brandVariant`. For US dual-network cards routed over an alternate network, this value reflects the specific tier or sub-type under that processing network.',
      }),
    ),
    panEntryMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('chip'),
          Type.Literal('cof'),
          Type.Literal('contactless'),
          Type.Literal('ecommerce'),
          Type.Literal('magstripe'),
          Type.Literal('manual'),
          Type.Literal('token'),
        ],
        {
          description:
            'Indicates the method used for entering the PAN to initiate a transaction.\n\nPossible values: **manual**, **chip**, **magstripe**, **contactless**, **cof**, **ecommerce**, **token**.',
        },
      ),
    ),
    processingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('atmWithdraw'),
          Type.Literal('balanceInquiry'),
          Type.Literal('ecommerce'),
          Type.Literal('moto'),
          Type.Literal('pos'),
          Type.Literal('purchaseWithCashback'),
          Type.Literal('recurring'),
          Type.Literal('token'),
        ],
        {
          description:
            'Contains information about how the payment was processed.\n\nPossible values: **atmWithdraw**, **balanceInquiry**, **ecommerce**, **moto**, **pos**, **purchaseWithCashback**, **recurring**, **token**.',
        },
      ),
    ),
    relayedAuthorisationData: Type.Optional(RelayedAuthorisationDataSchema),
    schemeTraceId: Type.Optional(
      Type.String({
        description:
          'The identifier of the original payment. This ID is provided by the scheme and can be alphanumeric or numeric, depending on the scheme. The `schemeTraceID` should refer to an original `schemeUniqueTransactionID` provided in an earlier payment (not necessarily processed by Adyen). A `schemeTraceId` is typically available for authorization adjustments or recurring payments.',
      }),
    ),
    schemeUniqueTransactionId: Type.Optional(
      Type.String({
        description:
          'The unique identifier created by the scheme. This ID can be alphanumeric or numeric depending on the scheme.',
      }),
    ),
    threeDSecure: Type.Optional(ThreeDSecureSchema),
    type: Type.Optional(
      Type.Literal('issuedCard', { description: '**issuedCard**', default: 'issuedCard' }),
    ),
    validationFacts: Type.Optional(
      Type.Array(TransferNotificationValidationFactSchema, {
        description:
          'The evaluation of the validation facts. See [validation checks](https://docs.adyen.com/issuing/validation-checks) for more information.',
      }),
    ),
  },
  { ref: 'IssuedCard', additionalProperties: false },
)

export type IssuedCard = Static<typeof IssuedCardSchema>

export const PlatformPaymentSchema = Type.Object(
  {
    modificationMerchantReference: Type.Optional(
      Type.String({ description: "The capture's merchant reference included in the transfer." }),
    ),
    modificationPspReference: Type.Optional(
      Type.String({ description: 'The capture reference included in the transfer.' }),
    ),
    paymentMerchantReference: Type.Optional(
      Type.String({ description: "The payment's merchant reference included in the transfer." }),
    ),
    platformPaymentType: Type.Optional(
      Type.Union(
        [
          Type.Literal('AcquiringFees'),
          Type.Literal('AdyenCommission'),
          Type.Literal('AdyenFees'),
          Type.Literal('AdyenMarkup'),
          Type.Literal('BalanceAccount'),
          Type.Literal('ChargebackRemainder'),
          Type.Literal('Commission'),
          Type.Literal('DCCMarkup'),
          Type.Literal('DCCPlatformCommission'),
          Type.Literal('Default'),
          Type.Literal('Interchange'),
          Type.Literal('PaymentFee'),
          Type.Literal('Remainder'),
          Type.Literal('SchemeFee'),
          Type.Literal('Surcharge'),
          Type.Literal('Tip'),
          Type.Literal('TopUp'),
          Type.Literal('VAT'),
        ],
        {
          description:
            "Specifies the nature of the transfer. This parameter helps categorize transfers so you can reconcile transactions at a later time, using the Balance Platform Accounting Report for [marketplaces](https://docs.adyen.com/marketplaces/reports-and-fees/balance-platform-accounting-report/) or [platforms](https://docs.adyen.com/platforms/reports-and-fees/balance-platform-accounting-report/).\n\nPossible values:\n\n* **AcquiringFees**: The acquiring fee (the aggregated amount of interchange and scheme fee) incurred on a transaction.\n\n* **AdyenCommission**: The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing).\n\n* **AdyenFees**: All transaction fees due to Adyen. This is the aggregated amount of Adyen's commission and markup.\n\n* **AdyenMarkup**: The transaction fee due to Adyen under [Interchange++ pricing](https://www.adyen.com/pricing).\n\n* **BalanceAccount**: The amount booked to your user after the deduction of the relevant fees.\n\n* **Commission**: Your platform's or marketplace's commission on a transaction.\n\n* **DCCPlatformCommission**: **deprecated** The Dynamic Currency Conversion (DCC) fee on a transaction.\n\n* **DCCMarkup**: The Dynamic Currency Conversion (DCC) fee on a transaction.\n\n* **Interchange**: The interchange fee (fee paid to the issuer) incurred on a transaction.\n\n* **PaymentFee**: The aggregated amount of all transaction fees.\n\n* **Remainder**: The leftover amount after currency conversion.\n\n* **SchemeFee**: The scheme fee incurred on a transaction.\n\n* **Surcharge**: The surcharge paid by the customer on a transaction.\n\n* **Tip**: The tip paid by the customer.\n\n* **TopUp**: An incoming transfer to top up your user's balance account.\n\n* **VAT**: The value-added tax charged on the payment.",
        },
      ),
    ),
    pspPaymentReference: Type.Optional(
      Type.String({ description: 'The payment reference included in the transfer.' }),
    ),
    type: Type.Optional(
      Type.Literal('platformPayment', {
        description: '**platformPayment**',
        default: 'platformPayment',
      }),
    ),
  },
  { ref: 'PlatformPayment', additionalProperties: false },
)

export type PlatformPayment = Static<typeof PlatformPaymentSchema>

export const TransferNotificationMerchantDataSchema = Type.Object(
  {
    acquirerId: Type.Optional(
      Type.String({ description: "The unique identifier of the merchant's acquirer." }),
    ),
    city: Type.Optional(Type.String({ description: 'The city where the merchant is located.' })),
    country: Type.Optional(
      Type.String({ description: 'The country where the merchant is located.' }),
    ),
    countryCode: Type.Optional(
      Type.String({
        description:
          "The two-character country code of the merchant's location, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
      }),
    ),
    mcc: Type.Optional(Type.String({ description: 'The merchant category code.' })),
    merchantId: Type.Optional(
      Type.String({ description: 'The unique identifier of the merchant.' }),
    ),
    name: Type.Optional(
      Type.String({ description: "The name of the merchant's shop or service." }),
    ),
    postalCode: Type.Optional(Type.String({ description: 'The postal code of the merchant.' })),
  },
  { ref: 'TransferNotificationMerchantData', additionalProperties: false },
)

export type TransferNotificationMerchantData = Static<typeof TransferNotificationMerchantDataSchema>

export const TransferNotificationCounterPartySchema = Type.Object(
  {
    balanceAccountId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
      }),
    ),
    bankAccount: Type.Optional(BankAccountV3Schema),
    card: Type.Optional(CardSchema),
    merchant: Type.Optional(TransferNotificationMerchantDataSchema),
    transferInstrumentId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
      }),
    ),
  },
  { ref: 'TransferNotificationCounterParty', additionalProperties: false },
)

export type TransferNotificationCounterParty = Static<typeof TransferNotificationCounterPartySchema>

export const InterchangeDataSchema = Type.Object(
  {
    interchangeAmount: Type.Optional(AmountSchema),
    interchangeRateIndicator: Type.Optional(
      Type.String({
        description:
          'A 3-character alphanumeric code assigned by Visa that identifies the specific interchange reimbursement program a transaction qualified for. The code is assigned based on the card type, entry mode, and security data provided.',
      }),
    ),
    type: Type.Optional(
      Type.Literal('interchangeData', {
        description:
          'The type of events data. \n\nPossible values: \n\n - **interchangeData**: information about the interchange fee applied to a transaction.',
        default: 'interchangeData',
      }),
    ),
  },
  { ref: 'InterchangeData', additionalProperties: false },
)

export type InterchangeData = Static<typeof InterchangeDataSchema>

export const IssuingTransactionDataSchema = Type.Object(
  {
    captureCycleId: Type.Optional(
      Type.String({ description: 'captureCycleId associated with transfer event.' }),
    ),
    type: Type.Optional(
      Type.Literal('issuingTransactionData', {
        description:
          'The type of events data. \n\nPossible values: \n\n - **issuingTransactionData**: issuing transaction data',
        default: 'issuingTransactionData',
      }),
    ),
  },
  { ref: 'IssuingTransactionData', additionalProperties: false },
)

export type IssuingTransactionData = Static<typeof IssuingTransactionDataSchema>

export const LodgingSchema = Type.Object(
  {
    checkInDate: Type.Optional(Type.String({ description: 'The check-in date.' })),
    numberOfNights: Type.Optional(
      Type.Integer({ description: 'The total number of nights the room is booked for.' }),
    ),
  },
  { ref: 'Lodging', additionalProperties: false },
)

export type Lodging = Static<typeof LodgingSchema>

export const MerchantPurchaseDataSchema = Type.Object(
  {
    airline: Type.Optional(AirlineSchema),
    lodging: Type.Optional(Type.Array(LodgingSchema, { description: 'Lodging information.' })),
    type: Type.Optional(
      Type.Literal('merchantPurchaseData', {
        description:
          'The type of events data. \n\nPossible values: \n\n - **merchantPurchaseData**: merchant purchase data',
        default: 'merchantPurchaseData',
      }),
    ),
  },
  { ref: 'MerchantPurchaseData', additionalProperties: false },
)

export type MerchantPurchaseData = Static<typeof MerchantPurchaseDataSchema>

export const ModificationSchema = Type.Object(
  {
    direction: Type.Optional(Type.String({ description: 'The direction of the money movement.' })),
    id: Type.Optional(Type.String({ description: 'Our reference for the modification.' })),
    reference: Type.Optional(
      Type.String({
        description: 'Your reference for the modification, used internally within your platform.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('approvalPending'),
          Type.Literal('atmWithdrawal'),
          Type.Literal('atmWithdrawalReversalPending'),
          Type.Literal('atmWithdrawalReversed'),
          Type.Literal('authAdjustmentAuthorised'),
          Type.Literal('authAdjustmentError'),
          Type.Literal('authAdjustmentRefused'),
          Type.Literal('authorised'),
          Type.Literal('bankTransfer'),
          Type.Literal('bankTransferPending'),
          Type.Literal('booked'),
          Type.Literal('bookingPending'),
          Type.Literal('cancelled'),
          Type.Literal('capturePending'),
          Type.Literal('captureReversalPending'),
          Type.Literal('captureReversed'),
          Type.Literal('captured'),
          Type.Literal('capturedExternally'),
          Type.Literal('chargeback'),
          Type.Literal('chargebackExternally'),
          Type.Literal('chargebackPending'),
          Type.Literal('chargebackReversalPending'),
          Type.Literal('chargebackReversed'),
          Type.Literal('credited'),
          Type.Literal('depositCorrection'),
          Type.Literal('depositCorrectionPending'),
          Type.Literal('dispute'),
          Type.Literal('disputeClosed'),
          Type.Literal('disputeExpired'),
          Type.Literal('disputeNeedsReview'),
          Type.Literal('error'),
          Type.Literal('expired'),
          Type.Literal('failed'),
          Type.Literal('fee'),
          Type.Literal('feePending'),
          Type.Literal('interchangeAdjusted'),
          Type.Literal('internalTransfer'),
          Type.Literal('internalTransferPending'),
          Type.Literal('invoiceDeduction'),
          Type.Literal('invoiceDeductionPending'),
          Type.Literal('manualCorrectionPending'),
          Type.Literal('manuallyCorrected'),
          Type.Literal('matchedStatement'),
          Type.Literal('matchedStatementPending'),
          Type.Literal('merchantPayin'),
          Type.Literal('merchantPayinPending'),
          Type.Literal('merchantPayinReversed'),
          Type.Literal('merchantPayinReversedPending'),
          Type.Literal('miscCost'),
          Type.Literal('miscCostPending'),
          Type.Literal('paymentCost'),
          Type.Literal('paymentCostPending'),
          Type.Literal('pending'),
          Type.Literal('pendingApproval'),
          Type.Literal('pendingExecution'),
          Type.Literal('received'),
          Type.Literal('refundPending'),
          Type.Literal('refundReversalPending'),
          Type.Literal('refundReversed'),
          Type.Literal('refunded'),
          Type.Literal('refundedExternally'),
          Type.Literal('refused'),
          Type.Literal('rejected'),
          Type.Literal('reserveAdjustment'),
          Type.Literal('reserveAdjustmentPending'),
          Type.Literal('returned'),
          Type.Literal('reversalReceived'),
          Type.Literal('reversed'),
          Type.Literal('secondChargeback'),
          Type.Literal('secondChargebackPending'),
          Type.Literal('undefined'),
        ],
        { description: 'The status of the transfer event.' },
      ),
    ),
    type: Type.Optional(Type.String({ description: 'The type of transfer modification.' })),
  },
  { ref: 'Modification', additionalProperties: false },
)

export type Modification = Static<typeof ModificationSchema>

export const UKFpsTracingDataSchema = Type.Object(
  {
    fpid: Type.String({
      description:
        'The FPS trace number. This is a unique identifier assigned to transfers processed by [FPS](https://www.bankofengland.co.uk/payment-systems/services/faster-payments-service).',
    }),
    type: Type.Optional(Type.Literal('ukFps', { description: '**ukFps**', default: 'ukFps' })),
  },
  { ref: 'UKFpsTracingData', additionalProperties: false },
)

export type UKFpsTracingData = Static<typeof UKFpsTracingDataSchema>

export const USAchTracingDataSchema = Type.Object(
  {
    traceNumber: Type.String({
      description:
        'The ACH trace number. This is a unique 15-digit identifier assigned to transfers processed by [ACH](https://fiscal.treasury.gov/payments-from-government/automated-clearing-house-ach).',
    }),
    type: Type.Optional(Type.Literal('usAch', { description: '**usAch**', default: 'usAch' })),
  },
  { ref: 'USAchTracingData', additionalProperties: false },
)

export type USAchTracingData = Static<typeof USAchTracingDataSchema>

export const InternalReviewTrackingDataSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Literal('refusedForRegulatoryReasons', {
        description:
          "The reason why the transfer failed Adyen's internal review. \n\nPossible values:\n\n- **refusedForRegulatoryReasons**: the transfer does not comply with Adyen's risk policy. For more information, [contact the Support Team](https://www.adyen.help/hc/en-us/requests/new). ",
      }),
    ),
    status: Type.Union([Type.Literal('pending'), Type.Literal('failed')], {
      description:
        "The status of the transfer.\n\nPossible values:\n\n - **pending**: the transfer is under internal review by Adyen.\n\n- **failed**: the transfer failed Adyen's internal review. For details, see `reason`.\n\n",
    }),
    type: Type.Optional(
      Type.Literal('internalReview', {
        description:
          "The type of tracking event. \n\nPossible values: \n\n - **internalReview**: the transfer was flagged because it does not comply with Adyen's risk policy.",
        default: 'internalReview',
      }),
    ),
  },
  { ref: 'InternalReviewTrackingData', additionalProperties: false },
)

export type InternalReviewTrackingData = Static<typeof InternalReviewTrackingDataSchema>

export const TransferEventSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    amountAdjustments: Type.Optional(
      Type.Array(AmountAdjustmentSchema, {
        description:
          'The amount adjustments in this transfer. Only applicable for [issuing](https://docs.adyen.com/issuing/) integrations.',
      }),
    ),
    arn: Type.Optional(
      Type.String({
        description:
          'Scheme unique arn identifier useful for tracing captures, chargebacks, refunds, etc.',
      }),
    ),
    bookingDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date when the transfer request was sent.',
      }),
    ),
    estimatedArrivalTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The estimated time when the beneficiary should have access to the funds.',
      }),
    ),
    eventsData: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Intersect([
            InterchangeDataSchema,
            Type.Object({ type: Type.Literal('interchangeData') }),
          ]),
          Type.Intersect([
            IssuingTransactionDataSchema,
            Type.Object({ type: Type.Literal('issuingTransactionData') }),
          ]),
          Type.Intersect([
            MerchantPurchaseDataSchema,
            Type.Object({ type: Type.Literal('merchantPurchaseData') }),
          ]),
        ]),
        { description: 'A list of event data.' },
      ),
    ),
    externalReason: Type.Optional(ExternalReasonSchema),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the transfer event.' })),
    modification: Type.Optional(ModificationSchema),
    mutations: Type.Optional(
      Type.Array(BalanceMutationSchema, {
        description: 'The list of balance mutations per event.',
      }),
    ),
    originalAmount: Type.Optional(AmountSchema),
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('accountHierarchyNotActive'),
          Type.Literal('amountLimitExceeded'),
          Type.Literal('approvalExpired'),
          Type.Literal('approved'),
          Type.Literal('avsDeclined'),
          Type.Literal('balanceAccountTemporarilyBlockedByTransactionRule'),
          Type.Literal('blockCard'),
          Type.Literal('callReferral'),
          Type.Literal('cancelled'),
          Type.Literal('captureCard'),
          Type.Literal('cardExpired'),
          Type.Literal('cardholderAuthenticationRequired'),
          Type.Literal('cashbackAmountExceedsLimit'),
          Type.Literal('cavvDeclined'),
          Type.Literal('contactlessFallback'),
          Type.Literal('contactlessLimitReached'),
          Type.Literal('counterpartyAccountBlocked'),
          Type.Literal('counterpartyAccountClosed'),
          Type.Literal('counterpartyAccountNotFound'),
          Type.Literal('counterpartyAddressRequired'),
          Type.Literal('counterpartyBankTimedOut'),
          Type.Literal('counterpartyBankUnavailable'),
          Type.Literal('cryptographicFailure'),
          Type.Literal('cvcDeclined'),
          Type.Literal('declined'),
          Type.Literal('declinedByBapValidation'),
          Type.Literal('declinedByTransactionRule'),
          Type.Literal('declinedNonGeneric'),
          Type.Literal('directDebitNotSupported'),
          Type.Literal('doNotHonor'),
          Type.Literal('domesticDebitTransactionNotAllowed'),
          Type.Literal('duplicateTransmissionDetected'),
          Type.Literal('error'),
          Type.Literal('formatError'),
          Type.Literal('fraud'),
          Type.Literal('fraudCancelled'),
          Type.Literal('honorWithId'),
          Type.Literal('internalTimeout'),
          Type.Literal('invalidAccount'),
          Type.Literal('invalidAmount'),
          Type.Literal('invalidAuthorizationLifeCycle'),
          Type.Literal('invalidCard'),
          Type.Literal('invalidExpiryDate'),
          Type.Literal('invalidFromAccount'),
          Type.Literal('invalidIssuer'),
          Type.Literal('invalidMerchant'),
          Type.Literal('invalidPin'),
          Type.Literal('invalidToAccount'),
          Type.Literal('invalidTransaction'),
          Type.Literal('issuerSuspectedFraud'),
          Type.Literal('lostCard'),
          Type.Literal('mobilePinRequired'),
          Type.Literal('noCheckingAccount'),
          Type.Literal('noSavingsAccount'),
          Type.Literal('not3dAuthenticated'),
          Type.Literal('notEnoughBalance'),
          Type.Literal('notSubmitted'),
          Type.Literal('notSupported'),
          Type.Literal('partiallyApproved'),
          Type.Literal('pending'),
          Type.Literal('pendingApproval'),
          Type.Literal('pendingExecution'),
          Type.Literal('pinNotChanged'),
          Type.Literal('pinRequired'),
          Type.Literal('pinTriesExceeded'),
          Type.Literal('pinValidationNotPossible'),
          Type.Literal('purchaseAmountOnlyNoCashBack'),
          Type.Literal('refusedByCounterpartyBank'),
          Type.Literal('refusedByCustomer'),
          Type.Literal('restrictedCard'),
          Type.Literal('revocationOfAuth'),
          Type.Literal('routeNotFound'),
          Type.Literal('scaAuthenticationRequired'),
          Type.Literal('scaFailed'),
          Type.Literal('schemeAdvice'),
          Type.Literal('securityViolation'),
          Type.Literal('shopperCancelled'),
          Type.Literal('stolenCard'),
          Type.Literal('threedsDynamicLinkingMismatch'),
          Type.Literal('transactionNotPermitted'),
          Type.Literal('transferInstrumentDoesNotExist'),
          Type.Literal('unableToRouteTransaction'),
          Type.Literal('unknown'),
          Type.Literal('withdrawalAmountExceeded'),
          Type.Literal('withdrawalCountExceeded'),
        ],
        { description: 'The reason for the transfer status.' },
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('approvalPending'),
          Type.Literal('atmWithdrawal'),
          Type.Literal('atmWithdrawalReversalPending'),
          Type.Literal('atmWithdrawalReversed'),
          Type.Literal('authAdjustmentAuthorised'),
          Type.Literal('authAdjustmentError'),
          Type.Literal('authAdjustmentRefused'),
          Type.Literal('authorised'),
          Type.Literal('bankTransfer'),
          Type.Literal('bankTransferPending'),
          Type.Literal('booked'),
          Type.Literal('bookingPending'),
          Type.Literal('cancelled'),
          Type.Literal('capturePending'),
          Type.Literal('captureReversalPending'),
          Type.Literal('captureReversed'),
          Type.Literal('captured'),
          Type.Literal('capturedExternally'),
          Type.Literal('chargeback'),
          Type.Literal('chargebackExternally'),
          Type.Literal('chargebackPending'),
          Type.Literal('chargebackReversalPending'),
          Type.Literal('chargebackReversed'),
          Type.Literal('credited'),
          Type.Literal('depositCorrection'),
          Type.Literal('depositCorrectionPending'),
          Type.Literal('dispute'),
          Type.Literal('disputeClosed'),
          Type.Literal('disputeExpired'),
          Type.Literal('disputeNeedsReview'),
          Type.Literal('error'),
          Type.Literal('expired'),
          Type.Literal('failed'),
          Type.Literal('fee'),
          Type.Literal('feePending'),
          Type.Literal('interchangeAdjusted'),
          Type.Literal('internalTransfer'),
          Type.Literal('internalTransferPending'),
          Type.Literal('invoiceDeduction'),
          Type.Literal('invoiceDeductionPending'),
          Type.Literal('manualCorrectionPending'),
          Type.Literal('manuallyCorrected'),
          Type.Literal('matchedStatement'),
          Type.Literal('matchedStatementPending'),
          Type.Literal('merchantPayin'),
          Type.Literal('merchantPayinPending'),
          Type.Literal('merchantPayinReversed'),
          Type.Literal('merchantPayinReversedPending'),
          Type.Literal('miscCost'),
          Type.Literal('miscCostPending'),
          Type.Literal('paymentCost'),
          Type.Literal('paymentCostPending'),
          Type.Literal('pending'),
          Type.Literal('pendingApproval'),
          Type.Literal('pendingExecution'),
          Type.Literal('received'),
          Type.Literal('refundPending'),
          Type.Literal('refundReversalPending'),
          Type.Literal('refundReversed'),
          Type.Literal('refunded'),
          Type.Literal('refundedExternally'),
          Type.Literal('refused'),
          Type.Literal('rejected'),
          Type.Literal('reserveAdjustment'),
          Type.Literal('reserveAdjustmentPending'),
          Type.Literal('returned'),
          Type.Literal('reversalReceived'),
          Type.Literal('reversed'),
          Type.Literal('secondChargeback'),
          Type.Literal('secondChargebackPending'),
          Type.Literal('undefined'),
        ],
        { description: 'The status of the transfer event.' },
      ),
    ),
    tracingData: Type.Optional(
      Type.Union(
        [
          Type.Intersect([UKFpsTracingDataSchema, Type.Object({ type: Type.Literal('ukFps') })]),
          Type.Intersect([USAchTracingDataSchema, Type.Object({ type: Type.Literal('usAch') })]),
        ],
        { description: 'Additional tracing information for the tracing event.' },
      ),
    ),
    trackingData: Type.Optional(
      Type.Union(
        [
          Type.Intersect([
            ConfirmationTrackingDataSchema,
            Type.Object({ type: Type.Literal('confirmation') }),
          ]),
          Type.Intersect([
            EstimationTrackingDataSchema,
            Type.Object({ type: Type.Literal('estimation') }),
          ]),
          Type.Intersect([
            InternalReviewTrackingDataSchema,
            Type.Object({ type: Type.Literal('internalReview') }),
          ]),
        ],
        { description: 'Additional information for the tracking event.' },
      ),
    ),
    transactionId: Type.Optional(
      Type.String({
        description:
          'The id of the transaction that is related to this accounting event. Only sent for events of type **accounting** where the balance changes.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('accounting'), Type.Literal('tracing'), Type.Literal('tracking')], {
        description:
          'The type of the transfer event. Possible values: **accounting**, **tracing**, **tracking**.',
      }),
    ),
    updateDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date when the tracking status was updated.',
      }),
    ),
    valueDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date when the funds are expected to be deducted from or credited to the balance account. This date can be in either the past or future.',
      }),
    ),
  },
  { ref: 'TransferEvent', additionalProperties: false },
)

export type TransferEvent = Static<typeof TransferEventSchema>

export const NetworkReasonSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The network-specific reason code. Use `namespace` to identify the code set.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A human-readable description of the reason code.' }),
    ),
    namespace: Type.Optional(
      Type.Union(
        [
          Type.Literal('iso8583ResponseCode'),
          Type.Literal('ukFpsRejectionCode'),
          Type.Literal('ukFpsReturnReasonCode'),
          Type.Literal('usAchCorrectionReasonCode'),
          Type.Literal('usAchReturnReasonCode'),
        ],
        {
          description:
            'The category of codes that `code` belongs to. The `namespace` identifies the payment network and the type of reason\n\nPossible values:\n*  **ukFpsRejectionCode** : Reason code for a rejected Faster Payments transfer.\n*  **ukFpsReturnReasonCode** : Reason code for a returned Faster Payments transfer.\n*  **usAchReturnReasonCode** : Reason code for a returned ACH transfer.\n*  **usAchCorrectionReasonCode** : Reason code for an ACH Notification of Change.\n*  **iso8583ResponseCode** : ISO 8583 response code for a card transfer.\n\n',
        },
      ),
    ),
  },
  { ref: 'NetworkReason', additionalProperties: false },
)

export type NetworkReason = Static<typeof NetworkReasonSchema>

export const PaymentInstrumentSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the resource.' })),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the resource.' })),
    reference: Type.Optional(Type.String({ description: 'The reference for the resource.' })),
    tokenType: Type.Optional(
      Type.String({ description: 'The type of wallet that the network token is associated with.' }),
    ),
  },
  { ref: 'PaymentInstrument', additionalProperties: false },
)

export type PaymentInstrument = Static<typeof PaymentInstrumentSchema>

export const TransferReviewSchema = Type.Object(
  {
    numberOfApprovalsRequired: Type.Optional(
      Type.Integer({
        description:
          'Shows the number of [approvals](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) required to process the transfer.',
      }),
    ),
    scaOnApproval: Type.Optional(
      Type.Union(
        [Type.Literal('completed'), Type.Literal('notApplicable'), Type.Literal('required')],
        {
          description:
            'Shows the status of the Strong Customer Authentication (SCA) process.\n\nPossible values: **required**, **notApplicable**.',
        },
      ),
    ),
  },
  { ref: 'TransferReview', additionalProperties: false },
)

export type TransferReview = Static<typeof TransferReviewSchema>

export const TransactionRuleReferenceSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the resource.' })),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the resource.' })),
    outcomeType: Type.Optional(Type.String({ description: 'The outcome type of the rule.' })),
    reference: Type.Optional(Type.String({ description: 'The reference for the resource.' })),
    score: Type.Optional(
      Type.Integer({
        description:
          'The transaction score determined by the rule. Returned only when `outcomeType` is **scoreBased**.',
      }),
    ),
  },
  { ref: 'TransactionRuleReference', additionalProperties: false },
)

export type TransactionRuleReference = Static<typeof TransactionRuleReferenceSchema>

export const TransactionRuleSourceSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'ID of the resource, when applicable.' })),
    type: Type.Optional(
      Type.String({
        description:
          'Indicates the type of resource for which the transaction rule is defined.\n\nPossible values:\n\n * **PaymentInstrumentGroup**\n\n* **PaymentInstrument**\n\n* **BalancePlatform**\n\n* **EntityUsageConfiguration**\n\n* **PlatformRule**: The transaction rule is a platform-wide rule imposed by Adyen.',
      }),
    ),
  },
  { ref: 'TransactionRuleSource', additionalProperties: false },
)

export type TransactionRuleSource = Static<typeof TransactionRuleSourceSchema>

export const TransactionEventViolationSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({ description: 'An explanation about why the transaction rule failed.' }),
    ),
    transactionRule: Type.Optional(TransactionRuleReferenceSchema),
    transactionRuleSource: Type.Optional(TransactionRuleSourceSchema),
  },
  { ref: 'TransactionEventViolation', additionalProperties: false },
)

export type TransactionEventViolation = Static<typeof TransactionEventViolationSchema>

export const TransactionRulesResultSchema = Type.Object(
  {
    advice: Type.Optional(Type.String({ description: 'The advice given by the Risk analysis.' })),
    allHardBlockRulesPassed: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the transaction passed the evaluation for all hardblock rules',
      }),
    ),
    score: Type.Optional(Type.Integer({ description: 'The score of the Risk analysis.' })),
    triggeredTransactionRules: Type.Optional(
      Type.Array(TransactionEventViolationSchema, {
        description: 'Array containing all the transaction rules that the transaction triggered.',
      }),
    ),
  },
  { ref: 'TransactionRulesResult', additionalProperties: false },
)

export type TransactionRulesResult = Static<typeof TransactionRulesResultSchema>

export const FundingInstrumentSchema = Type.Object(
  {
    cardIdentification: Type.Optional(CardIdentificationSchema),
    networkPaymentReference: Type.Optional(
      Type.String({
        description:
          'The unique reference assigned by the card network for the pay-in transaction.',
      }),
    ),
    reference: Type.Optional(
      Type.String({
        description:
          'Your internal reference that identifies this funding instrument. Required if `sourceOfFunds` is **DEPOSIT_ACCOUNT**.',
      }),
    ),
    sourceOfFunds: Type.Optional(
      Type.Union([Type.Literal('DEBIT'), Type.Literal('DEPOSIT_ACCOUNT')], {
        description:
          'Indicates where the funds used for the transfer originated. Possible values are:\n- **DEBIT** for card-to-card transfers.\n- **DEPOSIT_ACCOUNT** for wallet-to-card transfers.',
      }),
    ),
  },
  { ref: 'FundingInstrument', additionalProperties: false },
)

export type FundingInstrument = Static<typeof FundingInstrumentSchema>

export const UltimatePartyIdentificationSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    dateOfBirth: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date of birth of the individual in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format. For example, **YYYY-MM-DD**.\n\nAllowed only when `type` is **individual**.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        maxLength: 254,
        description:
          'The email address of the organization or individual. Maximum length: 254 characters.',
      }),
    ),
    firstName: Type.Optional(
      Type.String({
        description:
          'The first name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
      }),
    ),
    fullName: Type.Optional(
      Type.String({
        description:
          'The full name of the entity that owns the bank account or card.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.\n\nRequired when `category` is **bank**.',
      }),
    ),
    fundingInstrument: Type.Optional(FundingInstrumentSchema),
    lastName: Type.Optional(
      Type.String({
        description:
          'The last name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
      }),
    ),
    reference: Type.Optional(
      Type.String({
        maxLength: 150,
        description:
          "A unique reference to identify the party or counterparty involved in the transfer. For example, your client's unique wallet or payee ID.\n\nRequired when you include `cardIdentification.storedPaymentMethodId`.",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('individual'), Type.Literal('organization'), Type.Literal('unknown')],
        {
          description:
            'The type of entity that owns the bank account or card.\n\nPossible values: **individual**, **organization**, or **unknown**.\n\nRequired when `category` is **card**. In this case, the value must be **individual**.',
          default: 'unknown',
        },
      ),
    ),
    url: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The URL of the organization or individual. Maximum length: 255 characters.',
      }),
    ),
  },
  { ref: 'UltimatePartyIdentification', additionalProperties: false },
)

export type UltimatePartyIdentification = Static<typeof UltimatePartyIdentificationSchema>

export const TransferDataSchema = Type.Object(
  {
    accountHolder: Type.Optional(ResourceReferenceSchema),
    amount: AmountSchema,
    balanceAccount: Type.Optional(ResourceReferenceSchema),
    balancePlatform: Type.Optional(
      Type.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    balances: Type.Optional(
      Type.Array(BalanceMutationSchema, {
        description: 'The list of the latest balance statuses in the transfer.',
      }),
    ),
    category: Type.Union(
      [
        Type.Literal('bank'),
        Type.Literal('card'),
        Type.Literal('grants'),
        Type.Literal('interest'),
        Type.Literal('internal'),
        Type.Literal('issuedCard'),
        Type.Literal('platformPayment'),
        Type.Literal('topUp'),
      ],
      {
        description:
          'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **grants**: A transfer related to a capital grant, such as a disbursement or a repayment.\n\n- **interest**: A transfer that settles accrued [interest](https://docs.adyen.com/business-accounts/earn-returns) on a business account.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
      },
    ),
    categoryData: Type.Optional(
      Type.Union(
        [
          Type.Intersect([BankCategoryDataSchema, Type.Object({ type: Type.Literal('bank') })]),
          Type.Intersect([
            InternalCategoryDataSchema,
            Type.Object({ type: Type.Literal('internal') }),
          ]),
          Type.Intersect([IssuedCardSchema, Type.Object({ type: Type.Literal('issuedCard') })]),
          Type.Intersect([
            PlatformPaymentSchema,
            Type.Object({ type: Type.Literal('platformPayment') }),
          ]),
        ],
        { description: 'The relevant data according to the transfer category.' },
      ),
    ),
    counterparty: Type.Optional(TransferNotificationCounterPartySchema),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the transfer was created, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    creationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
        deprecated: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
      }),
    ),
    directDebitInformation: Type.Optional(DirectDebitInformationSchema),
    direction: Type.Optional(
      Type.Union([Type.Literal('incoming'), Type.Literal('outgoing')], {
        description:
          'The direction of the transfer.\n\nPossible values: **incoming**, **outgoing**.',
      }),
    ),
    eventId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the latest transfer event. Included only when the `category` is **issuedCard**.',
      }),
    ),
    events: Type.Optional(
      Type.Array(TransferEventSchema, {
        description: 'The list of events leading up to the current status of the transfer.',
      }),
    ),
    executionDate: Type.Optional(ExecutionDateSchema),
    externalReason: Type.Optional(ExternalReasonSchema),
    id: Type.Optional(Type.String({ description: 'The ID of the resource.' })),
    networkReason: Type.Optional(NetworkReasonSchema),
    paymentInstrument: Type.Optional(PaymentInstrumentSchema),
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('accountHierarchyNotActive'),
          Type.Literal('amountLimitExceeded'),
          Type.Literal('approvalExpired'),
          Type.Literal('approved'),
          Type.Literal('avsDeclined'),
          Type.Literal('balanceAccountTemporarilyBlockedByTransactionRule'),
          Type.Literal('blockCard'),
          Type.Literal('callReferral'),
          Type.Literal('cancelled'),
          Type.Literal('captureCard'),
          Type.Literal('cardExpired'),
          Type.Literal('cardholderAuthenticationRequired'),
          Type.Literal('cashbackAmountExceedsLimit'),
          Type.Literal('cavvDeclined'),
          Type.Literal('contactlessFallback'),
          Type.Literal('contactlessLimitReached'),
          Type.Literal('counterpartyAccountBlocked'),
          Type.Literal('counterpartyAccountClosed'),
          Type.Literal('counterpartyAccountNotFound'),
          Type.Literal('counterpartyAddressRequired'),
          Type.Literal('counterpartyBankTimedOut'),
          Type.Literal('counterpartyBankUnavailable'),
          Type.Literal('cryptographicFailure'),
          Type.Literal('cvcDeclined'),
          Type.Literal('declined'),
          Type.Literal('declinedByBapValidation'),
          Type.Literal('declinedByTransactionRule'),
          Type.Literal('declinedNonGeneric'),
          Type.Literal('directDebitNotSupported'),
          Type.Literal('doNotHonor'),
          Type.Literal('domesticDebitTransactionNotAllowed'),
          Type.Literal('duplicateTransmissionDetected'),
          Type.Literal('error'),
          Type.Literal('formatError'),
          Type.Literal('fraud'),
          Type.Literal('fraudCancelled'),
          Type.Literal('honorWithId'),
          Type.Literal('internalTimeout'),
          Type.Literal('invalidAccount'),
          Type.Literal('invalidAmount'),
          Type.Literal('invalidAuthorizationLifeCycle'),
          Type.Literal('invalidCard'),
          Type.Literal('invalidExpiryDate'),
          Type.Literal('invalidFromAccount'),
          Type.Literal('invalidIssuer'),
          Type.Literal('invalidMerchant'),
          Type.Literal('invalidPin'),
          Type.Literal('invalidToAccount'),
          Type.Literal('invalidTransaction'),
          Type.Literal('issuerSuspectedFraud'),
          Type.Literal('lostCard'),
          Type.Literal('mobilePinRequired'),
          Type.Literal('noCheckingAccount'),
          Type.Literal('noSavingsAccount'),
          Type.Literal('not3dAuthenticated'),
          Type.Literal('notEnoughBalance'),
          Type.Literal('notSubmitted'),
          Type.Literal('notSupported'),
          Type.Literal('partiallyApproved'),
          Type.Literal('pending'),
          Type.Literal('pendingApproval'),
          Type.Literal('pendingExecution'),
          Type.Literal('pinNotChanged'),
          Type.Literal('pinRequired'),
          Type.Literal('pinTriesExceeded'),
          Type.Literal('pinValidationNotPossible'),
          Type.Literal('purchaseAmountOnlyNoCashBack'),
          Type.Literal('refusedByCounterpartyBank'),
          Type.Literal('refusedByCustomer'),
          Type.Literal('restrictedCard'),
          Type.Literal('revocationOfAuth'),
          Type.Literal('routeNotFound'),
          Type.Literal('scaAuthenticationRequired'),
          Type.Literal('scaFailed'),
          Type.Literal('schemeAdvice'),
          Type.Literal('securityViolation'),
          Type.Literal('shopperCancelled'),
          Type.Literal('stolenCard'),
          Type.Literal('threedsDynamicLinkingMismatch'),
          Type.Literal('transactionNotPermitted'),
          Type.Literal('transferInstrumentDoesNotExist'),
          Type.Literal('unableToRouteTransaction'),
          Type.Literal('unknown'),
          Type.Literal('withdrawalAmountExceeded'),
          Type.Literal('withdrawalCountExceeded'),
        ],
        { description: 'Additional information about the status of the transfer.' },
      ),
    ),
    reference: Type.Optional(
      Type.String({
        maxLength: 80,
        description:
          "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
      }),
    ),
    referenceForBeneficiary: Type.Optional(
      Type.String({
        description:
          ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both the source and recipient of funds.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.The maximum length depends on the `category`.\n\n - **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
      }),
    ),
    review: Type.Optional(TransferReviewSchema),
    sequenceNumber: Type.Optional(
      Type.Integer({
        description:
          'The sequence number of the transfer webhook. The numbers start from 1 and increase with each new webhook for a specific transfer.\n\nThe sequence number can help you restore the correct sequence of events even if they arrive out of order.',
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('approvalPending'),
        Type.Literal('atmWithdrawal'),
        Type.Literal('atmWithdrawalReversalPending'),
        Type.Literal('atmWithdrawalReversed'),
        Type.Literal('authAdjustmentAuthorised'),
        Type.Literal('authAdjustmentError'),
        Type.Literal('authAdjustmentRefused'),
        Type.Literal('authorised'),
        Type.Literal('bankTransfer'),
        Type.Literal('bankTransferPending'),
        Type.Literal('booked'),
        Type.Literal('bookingPending'),
        Type.Literal('cancelled'),
        Type.Literal('capturePending'),
        Type.Literal('captureReversalPending'),
        Type.Literal('captureReversed'),
        Type.Literal('captured'),
        Type.Literal('capturedExternally'),
        Type.Literal('chargeback'),
        Type.Literal('chargebackExternally'),
        Type.Literal('chargebackPending'),
        Type.Literal('chargebackReversalPending'),
        Type.Literal('chargebackReversed'),
        Type.Literal('credited'),
        Type.Literal('depositCorrection'),
        Type.Literal('depositCorrectionPending'),
        Type.Literal('dispute'),
        Type.Literal('disputeClosed'),
        Type.Literal('disputeExpired'),
        Type.Literal('disputeNeedsReview'),
        Type.Literal('error'),
        Type.Literal('expired'),
        Type.Literal('failed'),
        Type.Literal('fee'),
        Type.Literal('feePending'),
        Type.Literal('interchangeAdjusted'),
        Type.Literal('internalTransfer'),
        Type.Literal('internalTransferPending'),
        Type.Literal('invoiceDeduction'),
        Type.Literal('invoiceDeductionPending'),
        Type.Literal('manualCorrectionPending'),
        Type.Literal('manuallyCorrected'),
        Type.Literal('matchedStatement'),
        Type.Literal('matchedStatementPending'),
        Type.Literal('merchantPayin'),
        Type.Literal('merchantPayinPending'),
        Type.Literal('merchantPayinReversed'),
        Type.Literal('merchantPayinReversedPending'),
        Type.Literal('miscCost'),
        Type.Literal('miscCostPending'),
        Type.Literal('paymentCost'),
        Type.Literal('paymentCostPending'),
        Type.Literal('pending'),
        Type.Literal('pendingApproval'),
        Type.Literal('pendingExecution'),
        Type.Literal('received'),
        Type.Literal('refundPending'),
        Type.Literal('refundReversalPending'),
        Type.Literal('refundReversed'),
        Type.Literal('refunded'),
        Type.Literal('refundedExternally'),
        Type.Literal('refused'),
        Type.Literal('rejected'),
        Type.Literal('reserveAdjustment'),
        Type.Literal('reserveAdjustmentPending'),
        Type.Literal('returned'),
        Type.Literal('reversalReceived'),
        Type.Literal('reversed'),
        Type.Literal('secondChargeback'),
        Type.Literal('secondChargebackPending'),
        Type.Literal('undefined'),
      ],
      {
        description:
          "The result of the transfer.\n\nFor example:\n\n- **received**: an outgoing transfer request is created.\n- **refused**: the transfer request is rejected by Adyen for one of the following reasons:\n  - Transfer limit exceeded.\n  - Transaction rule requirements violated.\n- **authorised**: the transfer request is authorized and the funds are reserved.\n- **booked**: the funds are deducted from your user's balance account.\n - **failed**: the transfer is rejected by the counterparty's bank.\n- **returned**: the transfer is returned by the counterparty's bank.",
      },
    ),
    tracing: Type.Optional(
      Type.Union(
        [
          Type.Intersect([UKFpsTracingDataSchema, Type.Object({ type: Type.Literal('ukFps') })]),
          Type.Intersect([USAchTracingDataSchema, Type.Object({ type: Type.Literal('usAch') })]),
        ],
        {
          description:
            'Contains information for tracing the transfer after Adyen forwards it to the network.',
        },
      ),
    ),
    tracking: Type.Optional(
      Type.Union(
        [
          Type.Intersect([
            ConfirmationTrackingDataSchema,
            Type.Object({ type: Type.Literal('confirmation') }),
          ]),
          Type.Intersect([
            EstimationTrackingDataSchema,
            Type.Object({ type: Type.Literal('estimation') }),
          ]),
          Type.Intersect([
            InternalReviewTrackingDataSchema,
            Type.Object({ type: Type.Literal('internalReview') }),
          ]),
        ],
        { description: 'The latest tracking information of the transfer.' },
      ),
    ),
    transactionRulesResult: Type.Optional(TransactionRulesResultSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('payment'),
          Type.Literal('capture'),
          Type.Literal('captureReversal'),
          Type.Literal('refund'),
          Type.Literal('refundReversal'),
          Type.Literal('chargeback'),
          Type.Literal('chargebackCorrection'),
          Type.Literal('chargebackReversal'),
          Type.Literal('chargebackReversalCorrection'),
          Type.Literal('secondChargeback'),
          Type.Literal('secondChargebackCorrection'),
          Type.Literal('atmWithdrawal'),
          Type.Literal('atmWithdrawalReversal'),
          Type.Literal('internalTransfer'),
          Type.Literal('internalDirectDebit'),
          Type.Literal('manualCorrection'),
          Type.Literal('invoiceDeduction'),
          Type.Literal('depositCorrection'),
          Type.Literal('reserveAdjustment'),
          Type.Literal('bankTransfer'),
          Type.Literal('bankDirectDebit'),
          Type.Literal('cardTransfer'),
          Type.Literal('miscCost'),
          Type.Literal('paymentCost'),
          Type.Literal('fee'),
          Type.Literal('leftover'),
          Type.Literal('grant'),
          Type.Literal('capitalFundsCollection'),
          Type.Literal('cashOutInstruction'),
          Type.Literal('cashoutFee'),
          Type.Literal('cashoutRepayment'),
          Type.Literal('cashoutFunding'),
          Type.Literal('repayment'),
          Type.Literal('installment'),
          Type.Literal('installmentReversal'),
          Type.Literal('balanceAdjustment'),
          Type.Literal('balanceRollover'),
          Type.Literal('balanceMigration'),
          Type.Literal('interestPayout'),
          Type.Literal('fxSell'),
          Type.Literal('fxBuy'),
        ],
        {
          description:
            'The type of transfer or transaction. For example, **refund**, **payment**, **internalTransfer**, **bankTransfer**.',
        },
      ),
    ),
    ultimateParty: Type.Optional(UltimatePartyIdentificationSchema),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
  },
  { ref: 'TransferData', additionalProperties: false },
)

export type TransferData = Static<typeof TransferDataSchema>

export const FindTransfersResponseSchema = Type.Object(
  {
    _links: Type.Optional(LinksSchema),
    data: Type.Optional(
      Type.Array(TransferDataSchema, {
        description: 'Contains the transfers that match the query parameters.',
      }),
    ),
  },
  { ref: 'FindTransfersResponse', additionalProperties: false },
)

export type FindTransfersResponse = Static<typeof FindTransfersResponseSchema>

export const InvalidFieldSchema = Type.Object(
  {
    message: Type.String({ description: 'Description of the validation error.' }),
    name: Type.String({ description: 'The field that has an invalid value.' }),
    value: Type.String({ description: 'The invalid value.' }),
  },
  { ref: 'InvalidField' },
)

export type InvalidField = Static<typeof InvalidFieldSchema>

export const JSONObjectSchema = Type.Object({}, { ref: 'JSONObject' })

export type JSONObject = Static<typeof JSONObjectSchema>

export const RestServiceErrorSchema = Type.Object(
  {
    detail: Type.String({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
    errorCode: Type.String({ description: 'A code that identifies the problem type.' }),
    instance: Type.Optional(
      Type.String({
        description: 'A unique URI that identifies the specific occurrence of the problem.',
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(InvalidFieldSchema, {
        description: 'Detailed explanation of each validation error, when applicable.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description: 'A unique reference for the request, essentially the same as `pspReference`.',
      }),
    ),
    response: Type.Optional(JSONObjectSchema),
    status: Type.Integer({ description: 'The HTTP status code.' }),
    title: Type.String({ description: 'A short, human-readable summary of the problem type.' }),
    type: Type.String({
      description:
        'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
    }),
  },
  { ref: 'RestServiceError', additionalProperties: false },
)

export type RestServiceError = Static<typeof RestServiceErrorSchema>

export const ReturnTransferRequestSchema = Type.Object(
  {
    amount: AmountSchema,
    reference: Type.Optional(
      Type.String({
        maxLength: 80,
        description:
          'Your internal reference for the return. If you don\'t provide this in the request, Adyen generates a unique reference. This reference is used in all communication with you about the instruction status.\n\nWe recommend using a unique value per instruction.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\n',
      }),
    ),
  },
  { ref: 'ReturnTransferRequest', additionalProperties: false },
)

export type ReturnTransferRequest = Static<typeof ReturnTransferRequestSchema>

export const ReturnTransferResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The unique identifier of the return.' })),
    reference: Type.Optional(
      Type.String({ description: 'Your internal reference for the return.' }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('Authorised'), Type.Literal('Declined')], {
        description:
          'The resulting status of the return.\n\nPossible values: **Authorised**, **Declined**.',
      }),
    ),
    transferId: Type.Optional(
      Type.String({ description: 'The unique identifier of the original transfer.' }),
    ),
  },
  { ref: 'ReturnTransferResponse', additionalProperties: false },
)

export type ReturnTransferResponse = Static<typeof ReturnTransferResponseSchema>

export const RoutingDetailsSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    errorCode: Type.Optional(
      Type.String({ description: 'A code that identifies the problem type.' }),
    ),
    priority: Type.Optional(
      Type.Union(
        [
          Type.Literal('crossBorder'),
          Type.Literal('fast'),
          Type.Literal('instant'),
          Type.Literal('internal'),
          Type.Literal('regular'),
          Type.Literal('wire'),
        ],
        {
          description:
            'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
        },
      ),
    ),
    title: Type.Optional(
      Type.String({ description: 'A short, human-readable summary of the problem type.' }),
    ),
  },
  { ref: 'RoutingDetails', additionalProperties: false },
)

export type RoutingDetails = Static<typeof RoutingDetailsSchema>

export const ServiceErrorSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.String({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Type.Optional(Type.String({ description: 'The category of the error.' })),
    message: Type.Optional(Type.String({ description: 'A short explanation of the issue.' })),
    pspReference: Type.Optional(Type.String({ description: 'The PSP reference of the payment.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP response status.' })),
  },
  { ref: 'ServiceError', additionalProperties: false },
)

export type ServiceError = Static<typeof ServiceErrorSchema>

export const TransferViewSchema = Type.Object(
  {
    categoryData: Type.Optional(
      Type.Union(
        [
          Type.Intersect([BankCategoryDataSchema, Type.Object({ type: Type.Literal('bank') })]),
          Type.Intersect([
            InternalCategoryDataSchema,
            Type.Object({ type: Type.Literal('internal') }),
          ]),
          Type.Intersect([IssuedCardSchema, Type.Object({ type: Type.Literal('issuedCard') })]),
          Type.Intersect([
            PlatformPaymentSchema,
            Type.Object({ type: Type.Literal('platformPayment') }),
          ]),
        ],
        { description: 'The relevant data according to the transfer category.' },
      ),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the resource.' })),
    reference: Type.String({
      description:
        "The [`reference`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__reqParam_reference) from the `/transfers` request. If you haven't provided any, Adyen generates a unique reference.",
    }),
  },
  { ref: 'TransferView', additionalProperties: false },
)

export type TransferView = Static<typeof TransferViewSchema>

export const TransactionSchema = Type.Object(
  {
    accountHolder: ResourceReferenceSchema,
    amount: AmountSchema,
    balanceAccount: ResourceReferenceSchema,
    balancePlatform: Type.String({ description: 'The unique identifier of the balance platform.' }),
    bookingDate: Type.String({
      format: 'date-time',
      description: 'The date the transaction was booked into the balance account.',
    }),
    creationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The `description` from the `/transfers` request.' }),
    ),
    id: Type.String({ description: 'The unique identifier of the transaction.' }),
    paymentInstrument: Type.Optional(PaymentInstrumentSchema),
    referenceForBeneficiary: Type.Optional(
      Type.String({
        description:
          'The reference sent to or received from the counterparty.\n\n* For outgoing funds, this is the [`referenceForBeneficiary`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__resParam_referenceForBeneficiary) from the  [`/transfers`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__reqParam_referenceForBeneficiary) request.\n\n * For incoming funds, this is the reference from the sender.',
      }),
    ),
    status: Type.Union([Type.Literal('booked'), Type.Literal('pending')], {
      description:
        'The status of the transaction.\n\n Possible values:\n\n* **pending**: The transaction is still pending.\n\n* **booked**: The transaction has been booked to the balance account.\n\n',
    }),
    transfer: Type.Optional(TransferViewSchema),
    valueDate: Type.String({
      format: 'date-time',
      description: 'The date the transfer amount becomes available in the balance account.',
    }),
  },
  { ref: 'Transaction', additionalProperties: false },
)

export type Transaction = Static<typeof TransactionSchema>

export const TransactionSearchResponseSchema = Type.Object(
  {
    _links: Type.Optional(LinksSchema),
    data: Type.Optional(
      Type.Array(TransactionSchema, {
        description: 'Contains the transactions that match the query parameters.',
      }),
    ),
  },
  { ref: 'TransactionSearchResponse', additionalProperties: false },
)

export type TransactionSearchResponse = Static<typeof TransactionSearchResponseSchema>

export const TransferSchema = Type.Object(
  {
    accountHolder: Type.Optional(ResourceReferenceSchema),
    amount: AmountSchema,
    balanceAccount: Type.Optional(ResourceReferenceSchema),
    category: Type.Union(
      [
        Type.Literal('bank'),
        Type.Literal('card'),
        Type.Literal('grants'),
        Type.Literal('interest'),
        Type.Literal('internal'),
        Type.Literal('issuedCard'),
        Type.Literal('platformPayment'),
        Type.Literal('topUp'),
      ],
      {
        description:
          'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **grants**: A transfer related to a capital grant, such as a disbursement or a repayment.\n\n- **interest**: A transfer that settles accrued [interest](https://docs.adyen.com/business-accounts/earn-returns) on a business account.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
      },
    ),
    categoryData: Type.Optional(
      Type.Union(
        [
          Type.Intersect([BankCategoryDataSchema, Type.Object({ type: Type.Literal('bank') })]),
          Type.Intersect([
            InternalCategoryDataSchema,
            Type.Object({ type: Type.Literal('internal') }),
          ]),
          Type.Intersect([IssuedCardSchema, Type.Object({ type: Type.Literal('issuedCard') })]),
          Type.Intersect([
            PlatformPaymentSchema,
            Type.Object({ type: Type.Literal('platformPayment') }),
          ]),
        ],
        { description: 'The relevant data according to the transfer category.' },
      ),
    ),
    counterparty: CounterpartyV3Schema,
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the transfer was created, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    creationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
        deprecated: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
      }),
    ),
    directDebitInformation: Type.Optional(DirectDebitInformationSchema),
    direction: Type.Optional(
      Type.Union([Type.Literal('incoming'), Type.Literal('outgoing')], {
        description:
          'The direction of the transfer.\n\nPossible values: **incoming**, **outgoing**.',
      }),
    ),
    executionDate: Type.Optional(ExecutionDateSchema),
    id: Type.Optional(Type.String({ description: 'The ID of the resource.' })),
    paymentInstrument: Type.Optional(PaymentInstrumentSchema),
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('accountHierarchyNotActive'),
          Type.Literal('amountLimitExceeded'),
          Type.Literal('approvalExpired'),
          Type.Literal('approved'),
          Type.Literal('avsDeclined'),
          Type.Literal('balanceAccountTemporarilyBlockedByTransactionRule'),
          Type.Literal('blockCard'),
          Type.Literal('callReferral'),
          Type.Literal('cancelled'),
          Type.Literal('captureCard'),
          Type.Literal('cardExpired'),
          Type.Literal('cardholderAuthenticationRequired'),
          Type.Literal('cashbackAmountExceedsLimit'),
          Type.Literal('cavvDeclined'),
          Type.Literal('contactlessFallback'),
          Type.Literal('contactlessLimitReached'),
          Type.Literal('counterpartyAccountBlocked'),
          Type.Literal('counterpartyAccountClosed'),
          Type.Literal('counterpartyAccountNotFound'),
          Type.Literal('counterpartyAddressRequired'),
          Type.Literal('counterpartyBankTimedOut'),
          Type.Literal('counterpartyBankUnavailable'),
          Type.Literal('cryptographicFailure'),
          Type.Literal('cvcDeclined'),
          Type.Literal('declined'),
          Type.Literal('declinedByBapValidation'),
          Type.Literal('declinedByTransactionRule'),
          Type.Literal('declinedNonGeneric'),
          Type.Literal('directDebitNotSupported'),
          Type.Literal('doNotHonor'),
          Type.Literal('domesticDebitTransactionNotAllowed'),
          Type.Literal('duplicateTransmissionDetected'),
          Type.Literal('error'),
          Type.Literal('formatError'),
          Type.Literal('fraud'),
          Type.Literal('fraudCancelled'),
          Type.Literal('honorWithId'),
          Type.Literal('internalTimeout'),
          Type.Literal('invalidAccount'),
          Type.Literal('invalidAmount'),
          Type.Literal('invalidAuthorizationLifeCycle'),
          Type.Literal('invalidCard'),
          Type.Literal('invalidExpiryDate'),
          Type.Literal('invalidFromAccount'),
          Type.Literal('invalidIssuer'),
          Type.Literal('invalidMerchant'),
          Type.Literal('invalidPin'),
          Type.Literal('invalidToAccount'),
          Type.Literal('invalidTransaction'),
          Type.Literal('issuerSuspectedFraud'),
          Type.Literal('lostCard'),
          Type.Literal('mobilePinRequired'),
          Type.Literal('noCheckingAccount'),
          Type.Literal('noSavingsAccount'),
          Type.Literal('not3dAuthenticated'),
          Type.Literal('notEnoughBalance'),
          Type.Literal('notSubmitted'),
          Type.Literal('notSupported'),
          Type.Literal('partiallyApproved'),
          Type.Literal('pending'),
          Type.Literal('pendingApproval'),
          Type.Literal('pendingExecution'),
          Type.Literal('pinNotChanged'),
          Type.Literal('pinRequired'),
          Type.Literal('pinTriesExceeded'),
          Type.Literal('pinValidationNotPossible'),
          Type.Literal('purchaseAmountOnlyNoCashBack'),
          Type.Literal('refusedByCounterpartyBank'),
          Type.Literal('refusedByCustomer'),
          Type.Literal('restrictedCard'),
          Type.Literal('revocationOfAuth'),
          Type.Literal('routeNotFound'),
          Type.Literal('scaAuthenticationRequired'),
          Type.Literal('scaFailed'),
          Type.Literal('schemeAdvice'),
          Type.Literal('securityViolation'),
          Type.Literal('shopperCancelled'),
          Type.Literal('stolenCard'),
          Type.Literal('threedsDynamicLinkingMismatch'),
          Type.Literal('transactionNotPermitted'),
          Type.Literal('transferInstrumentDoesNotExist'),
          Type.Literal('unableToRouteTransaction'),
          Type.Literal('unknown'),
          Type.Literal('withdrawalAmountExceeded'),
          Type.Literal('withdrawalCountExceeded'),
        ],
        { description: 'Additional information about the status of the transfer.' },
      ),
    ),
    reference: Type.Optional(
      Type.String({
        maxLength: 80,
        description:
          "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
      }),
    ),
    referenceForBeneficiary: Type.Optional(
      Type.String({
        description:
          ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both the source and recipient of funds.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.The maximum length depends on the `category`.\n\n - **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
      }),
    ),
    review: Type.Optional(TransferReviewSchema),
    status: Type.Union(
      [
        Type.Literal('approvalPending'),
        Type.Literal('atmWithdrawal'),
        Type.Literal('atmWithdrawalReversalPending'),
        Type.Literal('atmWithdrawalReversed'),
        Type.Literal('authAdjustmentAuthorised'),
        Type.Literal('authAdjustmentError'),
        Type.Literal('authAdjustmentRefused'),
        Type.Literal('authorised'),
        Type.Literal('bankTransfer'),
        Type.Literal('bankTransferPending'),
        Type.Literal('booked'),
        Type.Literal('bookingPending'),
        Type.Literal('cancelled'),
        Type.Literal('capturePending'),
        Type.Literal('captureReversalPending'),
        Type.Literal('captureReversed'),
        Type.Literal('captured'),
        Type.Literal('capturedExternally'),
        Type.Literal('chargeback'),
        Type.Literal('chargebackExternally'),
        Type.Literal('chargebackPending'),
        Type.Literal('chargebackReversalPending'),
        Type.Literal('chargebackReversed'),
        Type.Literal('credited'),
        Type.Literal('depositCorrection'),
        Type.Literal('depositCorrectionPending'),
        Type.Literal('dispute'),
        Type.Literal('disputeClosed'),
        Type.Literal('disputeExpired'),
        Type.Literal('disputeNeedsReview'),
        Type.Literal('error'),
        Type.Literal('expired'),
        Type.Literal('failed'),
        Type.Literal('fee'),
        Type.Literal('feePending'),
        Type.Literal('interchangeAdjusted'),
        Type.Literal('internalTransfer'),
        Type.Literal('internalTransferPending'),
        Type.Literal('invoiceDeduction'),
        Type.Literal('invoiceDeductionPending'),
        Type.Literal('manualCorrectionPending'),
        Type.Literal('manuallyCorrected'),
        Type.Literal('matchedStatement'),
        Type.Literal('matchedStatementPending'),
        Type.Literal('merchantPayin'),
        Type.Literal('merchantPayinPending'),
        Type.Literal('merchantPayinReversed'),
        Type.Literal('merchantPayinReversedPending'),
        Type.Literal('miscCost'),
        Type.Literal('miscCostPending'),
        Type.Literal('paymentCost'),
        Type.Literal('paymentCostPending'),
        Type.Literal('pending'),
        Type.Literal('pendingApproval'),
        Type.Literal('pendingExecution'),
        Type.Literal('received'),
        Type.Literal('refundPending'),
        Type.Literal('refundReversalPending'),
        Type.Literal('refundReversed'),
        Type.Literal('refunded'),
        Type.Literal('refundedExternally'),
        Type.Literal('refused'),
        Type.Literal('rejected'),
        Type.Literal('reserveAdjustment'),
        Type.Literal('reserveAdjustmentPending'),
        Type.Literal('returned'),
        Type.Literal('reversalReceived'),
        Type.Literal('reversed'),
        Type.Literal('secondChargeback'),
        Type.Literal('secondChargebackPending'),
        Type.Literal('undefined'),
      ],
      {
        description:
          "The result of the transfer.\n\nFor example:\n\n- **received**: an outgoing transfer request is created.\n- **refused**: the transfer request is rejected by Adyen for one of the following reasons:\n  - Transfer limit exceeded.\n  - Transaction rule requirements violated.\n- **authorised**: the transfer request is authorized and the funds are reserved.\n- **booked**: the funds are deducted from your user's balance account.\n - **failed**: the transfer is rejected by the counterparty's bank.\n- **returned**: the transfer is returned by the counterparty's bank.",
      },
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('payment'),
          Type.Literal('capture'),
          Type.Literal('captureReversal'),
          Type.Literal('refund'),
          Type.Literal('refundReversal'),
          Type.Literal('chargeback'),
          Type.Literal('chargebackCorrection'),
          Type.Literal('chargebackReversal'),
          Type.Literal('chargebackReversalCorrection'),
          Type.Literal('secondChargeback'),
          Type.Literal('secondChargebackCorrection'),
          Type.Literal('atmWithdrawal'),
          Type.Literal('atmWithdrawalReversal'),
          Type.Literal('internalTransfer'),
          Type.Literal('internalDirectDebit'),
          Type.Literal('manualCorrection'),
          Type.Literal('invoiceDeduction'),
          Type.Literal('depositCorrection'),
          Type.Literal('reserveAdjustment'),
          Type.Literal('bankTransfer'),
          Type.Literal('bankDirectDebit'),
          Type.Literal('cardTransfer'),
          Type.Literal('miscCost'),
          Type.Literal('paymentCost'),
          Type.Literal('fee'),
          Type.Literal('leftover'),
          Type.Literal('grant'),
          Type.Literal('capitalFundsCollection'),
          Type.Literal('cashOutInstruction'),
          Type.Literal('cashoutFee'),
          Type.Literal('cashoutRepayment'),
          Type.Literal('cashoutFunding'),
          Type.Literal('repayment'),
          Type.Literal('installment'),
          Type.Literal('installmentReversal'),
          Type.Literal('balanceAdjustment'),
          Type.Literal('balanceRollover'),
          Type.Literal('balanceMigration'),
          Type.Literal('interestPayout'),
          Type.Literal('fxSell'),
          Type.Literal('fxBuy'),
        ],
        {
          description:
            'The type of transfer or transaction. For example, **refund**, **payment**, **internalTransfer**, **bankTransfer**.',
        },
      ),
    ),
    ultimateParty: Type.Optional(UltimatePartyIdentificationSchema),
  },
  { ref: 'Transfer', additionalProperties: false },
)

export type Transfer = Static<typeof TransferSchema>

export const TransferRequestReviewSchema = Type.Object(
  {
    numberOfApprovalsRequired: Type.Optional(
      Type.Integer({
        description:
          'Specifies the number of [approvals](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) required to process the transfer.',
      }),
    ),
    scaOnApproval: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether you will initiate Strong Customer Authentication (SCA) in thePOST [/transfers/approve](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) request.\n\nOnly applies to transfers made with an Adyen [business account](https://docs.adyen.com/platforms/business-accounts).',
      }),
    ),
  },
  { ref: 'TransferRequestReview', additionalProperties: false },
)

export type TransferRequestReview = Static<typeof TransferRequestReviewSchema>

export const TransferInfoSchema = Type.Object(
  {
    amount: AmountSchema,
    balanceAccountId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the source [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).\n\nIf you want to make a transfer using a **virtual** **bankAccount** assigned to the balance account, you must specify the [payment instrument ID](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/paymentInstruments#responses-200-id) of the **virtual** **bankAccount**. If you only specify a balance account ID, Adyen uses the default **physical** **bankAccount** payment instrument assigned to the balance account.',
      }),
    ),
    category: Type.Union(
      [
        Type.Literal('bank'),
        Type.Literal('card'),
        Type.Literal('internal'),
        Type.Literal('issuedCard'),
        Type.Literal('platformPayment'),
        Type.Literal('topUp'),
      ],
      {
        description:
          'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
      },
    ),
    counterparty: CounterpartyInfoV3Schema,
    description: Type.Optional(
      Type.String({
        maxLength: 140,
        description:
          "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
      }),
    ),
    executionDate: Type.Optional(ExecutionDateSchema),
    paymentInstrumentId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the source [payment instrument](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/paymentInstruments#responses-200-id).\n\nIf you want to make a transfer using a **virtual** **bankAccount**, you must specify the payment instrument ID of the **virtual** **bankAccount**. If you only specify a balance account ID, Adyen uses the default **physical** **bankAccount** payment instrument assigned to the balance account.',
      }),
    ),
    priorities: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('crossBorder'),
          Type.Literal('fast'),
          Type.Literal('instant'),
          Type.Literal('internal'),
          Type.Literal('regular'),
          Type.Literal('wire'),
        ]),
        {
          description:
            " The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities. Adyen will try to pay out using the priority you list first. If that's not possible, it moves on to the next option in the order of your provided priorities. \n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nRequired for transfers with `category` **bank**. For more details, see [fallback priorities](https://docs.adyen.com/payouts/payout-service/payout-to-users/#fallback-priorities).",
        },
      ),
    ),
    priority: Type.Optional(
      Type.Union(
        [
          Type.Literal('crossBorder'),
          Type.Literal('fast'),
          Type.Literal('instant'),
          Type.Literal('internal'),
          Type.Literal('regular'),
          Type.Literal('wire'),
        ],
        {
          description:
            'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
        },
      ),
    ),
    reference: Type.Optional(
      Type.String({
        maxLength: 80,
        description:
          "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
      }),
    ),
    referenceForBeneficiary: Type.Optional(
      Type.String({
        description:
          ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**. The maximum length depends on the `category`.\n\n- **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
      }),
    ),
    review: Type.Optional(TransferRequestReviewSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('bankTransfer'),
          Type.Literal('internalTransfer'),
          Type.Literal('internalDirectDebit'),
        ],
        {
          description:
            'The type of transfer.\n\nPossible values:\n\n - **bankTransfer**: for push transfers to a transfer instrument or a bank account. The `category` must be **bank**.\n- **internalTransfer**: for push transfers between balance accounts. The `category` must be **internal**.\n- **internalDirectDebit**: for pull transfers (direct debits) between balance accounts. The `category` must be **internal**. \n\n',
        },
      ),
    ),
    ultimateParty: Type.Optional(UltimatePartyIdentificationSchema),
  },
  { ref: 'TransferInfo', additionalProperties: false },
)

export type TransferInfo = Static<typeof TransferInfoSchema>

export const TransferServiceRestServiceErrorSchema = Type.Object(
  {
    detail: Type.String({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
    errorCode: Type.String({ description: 'A code that identifies the problem type.' }),
    instance: Type.Optional(
      Type.String({
        description: 'A unique URI that identifies the specific occurrence of the problem.',
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(InvalidFieldSchema, {
        description: 'Detailed explanation of each validation error, when applicable.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description: 'A unique reference for the request, essentially the same as `pspReference`.',
      }),
    ),
    response: Type.Optional(JSONObjectSchema),
    routingDetails: Type.Optional(
      Type.Array(RoutingDetailsSchema, {
        description:
          'Detailed explanation of each attempt to route the transfer with the priorities from the request.',
      }),
    ),
    status: Type.Integer({ description: 'The HTTP status code.' }),
    title: Type.String({ description: 'A short, human-readable summary of the problem type.' }),
    type: Type.String({
      description:
        'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
    }),
  },
  { ref: 'TransferServiceRestServiceError', additionalProperties: false },
)

export type TransferServiceRestServiceError = Static<typeof TransferServiceRestServiceErrorSchema>

export const CashOutInfoCounterpartySchema = Type.Object(
  {
    transferInstrumentId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the counterparty transfer instrument.\n\nIf you do not provide this field, the cashout funds remain in the instructing balance account after the cashout transfer is settled.',
      }),
    ),
  },
  { ref: 'CashOutInfoCounterparty' },
)

export type CashOutInfoCounterparty = Static<typeof CashOutInfoCounterpartySchema>

export const CashOutTransferSchema = Type.Object(
  {
    amount: AmountSchema,
    id: Type.String({ description: 'The reference of the cashout transfer.' }),
    type: Type.Union([Type.Literal('cashoutRepayment'), Type.Literal('cashoutFee')], {
      description:
        "The type of the cashout transfer.\n\nPossible values: \n- **cashoutRepayment**: Corresponds to the transfer created to deduct the cashout amount after settlement.\n- **cashoutFee**: Corresponds to the transfer created to debit the cashout fee form the user's balance account.",
    }),
  },
  { ref: 'CashOutTransfer' },
)

export type CashOutTransfer = Static<typeof CashOutTransferSchema>

export const CashOutSchema = Type.Object(
  {
    amount: AmountSchema,
    counterparty: Type.Optional(CashOutInfoCounterpartySchema),
    description: Type.Optional(
      Type.String({
        description:
          "Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nYour description of the cashout transfer. This description is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nIf you do not provide a description, Adyen generates a description automatically. This generated description is not returned in the response.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ? : ( ) . , ' + Space**.",
      }),
    ),
    fee: Type.Optional(FeeSchema),
    id: Type.String({ description: 'The unique identifier of the cashout reference.' }),
    instructingBalanceAccountId: Type.String({
      description:
        'The unique identifier of the balance account that initiates the cashout request.',
    }),
    referenceForBeneficiary: Type.Optional(
      Type.String({
        description:
          'Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nThe reference that is sent to the recipient of a cashout transfer. This reference is also sent in all webhooks related to the cashout transfer, so you can use it to track the status of the transfer.\n\nIf you do not provide a reference for the beneficiary, Adyen generates one automatically. This generated reference for the beneficiary is not returned in the response.\n\nSupported characters: **a-z**, **A-Z**, **0-9**.',
      }),
    ),
    transferInstrumentId: Type.Optional(
      Type.String({
        description:
          '**Use `counterparty.transferInstrumentId` instead.**\n\nThe unique identifier of the counterparty transfer instrument.',
        deprecated: true,
      }),
    ),
    transfers: Type.Array(CashOutTransferSchema, {
      description: 'The list of transfers related to cashout.',
    }),
  },
  { ref: 'CashOut' },
)

export type CashOut = Static<typeof CashOutSchema>

export const CashOutInfoSchema = Type.Object(
  {
    amount: AmountSchema,
    counterparty: Type.Optional(CashOutInfoCounterpartySchema),
    description: Type.Optional(
      Type.String({
        description:
          "Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nYour description of the cashout transfer. This description is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nIf you do not provide a description, Adyen generates a description automatically. This generated description is not returned in the response.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ? : ( ) . , ' + Space**.",
      }),
    ),
    fee: Type.Optional(FeeSchema),
    id: Type.Optional(Type.String({ description: 'The ID of the resource.', readOnly: true })),
    instructingBalanceAccountId: Type.String({
      description:
        'The unique identifier of the balance account that initiates the cashout request.',
    }),
    referenceForBeneficiary: Type.Optional(
      Type.String({
        description:
          'Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nThe reference that is sent to the recipient of a cashout transfer. This reference is also sent in all webhooks related to the cashout transfer, so you can use it to track the status of the transfer.\n\nIf you do not provide a reference for the beneficiary, Adyen generates one automatically. This generated reference for the beneficiary is not returned in the response.\n\nSupported characters: **a-z**, **A-Z**, **0-9**.',
      }),
    ),
    transferInstrumentId: Type.Optional(
      Type.String({
        description:
          '**Use `counterparty.transferInstrumentId` instead.**\n\nThe unique identifier of the counterparty transfer instrument.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'CashOutInfo' },
)

export type CashOutInfo = Static<typeof CashOutInfoSchema>

export const DefaultErrorResponseEntitySchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    errorCode: Type.Optional(Type.String({ description: 'Unique business error code.' })),
    instance: Type.Optional(
      Type.String({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(InvalidFieldSchema, {
        description: 'Array of fields with validation errors when applicable.',
      }),
    ),
    requestId: Type.Optional(Type.String({ description: 'The unique reference for the request.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP status code.' })),
    title: Type.Optional(
      Type.String({ description: 'A short, human-readable summary of the problem type.' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      }),
    ),
  },
  {
    ref: 'DefaultErrorResponseEntity',
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  },
)

export type DefaultErrorResponseEntity = Static<typeof DefaultErrorResponseEntitySchema>

export const IdempotencyKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const IdempotencyKeyHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const AuthParam1HeaderSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const ClientKeySecurityScheme = { type: 'apiKey', name: 'clientKey', in: 'query' }

export const GetTransactionsIdSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response for a transaction',
  value: {
    id: 'EVJN4227C224222B5JBDHPTD672M52EUR',
    amount: { value: -10000, currency: 'EUR' },
    status: 'booked',
    transfer: { id: '48TYZO5ZVURJ2FCW', reference: 'Your internal reference for the transfer' },
    valueDate: '2023-08-11T16:19:35+02:00',
    bookingDate: '2023-08-11T16:19:39+02:00',
    creationDate: '2023-08-11T16:19:35+02:00',
    accountHolder: {
      id: 'AH00000000000000000000001',
      description: 'Your description of the account holder',
    },
    balanceAccount: {
      id: 'BA00000000000000000000001',
      description: 'Your description of the balance account',
    },
    balancePlatform: 'YOUR_BALANCE_PLATFORM',
  },
}
export const GetTransactionsSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response for a list of transactions',
  value: {
    data: [
      {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        creationDate: '2023-08-10T14:51:20+02:00',
        id: 'EVJN42272224222B5JB8BRC84N686ZEUR',
        accountHolder: {
          description: 'Your description for the account holder',
          id: 'AH00000000000000000000001',
        },
        amount: { currency: 'USD', value: -1000 },
        balanceAccount: {
          description: 'Your description for the account holder',
          id: 'BA00000000000000000000001',
        },
        bookingDate: '2023-08-10T14:51:33+02:00',
        status: 'booked',
        transfer: { id: '3JNC3O5ZVFLLGV4B', reference: 'Your internal reference for the transfer' },
        valueDate: '2023-08-10T14:51:20+02:00',
      },
      {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        creationDate: '2023-08-10T15:34:31+02:00',
        id: 'EVJN4227C224222B5JB8G3Q89N2NB6EUR',
        accountHolder: {
          description: 'Your description for the account holder',
          id: 'AH00000000000000000000001',
        },
        amount: { currency: 'USD', value: 123 },
        balanceAccount: {
          description: 'Your description for the account holder',
          id: 'BA00000000000000000000001',
        },
        bookingDate: '2023-08-10T15:34:40+02:00',
        status: 'booked',
        transfer: { id: '48POO45ZVG11166J', reference: 'Your internal reference for the transfer' },
        valueDate: '2023-08-10T15:34:31+02:00',
      },
      {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        creationDate: '2023-08-11T13:45:46+02:00',
        id: 'EVJN4227C224222B5JBD3XHF8P3L8GUSD',
        accountHolder: {
          description: 'Your description for the account holder',
          id: 'AH00000000000000000000001',
        },
        amount: { currency: 'USD', value: -10000 },
        balanceAccount: {
          description: 'Your description for the account holder',
          id: 'BA00000000000000000000001',
        },
        bookingDate: '2023-08-11T13:45:57+02:00',
        status: 'booked',
        transfer: { id: '48RTTW5ZVT8KU9DV', reference: 'my-reference' },
        valueDate: '2023-08-11T13:45:46+02:00',
      },
      {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        creationDate: '2023-08-11T13:45:51+02:00',
        id: 'EVJN42272224222B5JBD3XJGHF4J26USD',
        accountHolder: {
          description: 'Your description for the account holder',
          id: 'AH00000000000000000000001',
        },
        amount: { currency: 'USD', value: 1000 },
        balanceAccount: {
          description: 'Your description for the account holder',
          id: 'BA00000000000000000000001',
        },
        bookingDate: '2023-08-11T13:45:58+02:00',
        status: 'booked',
        transfer: { id: '48TYZO5ZVT8M1K47', reference: 'my-reference' },
        valueDate: '2023-08-11T13:45:51+02:00',
      },
    ],
    _links: {
      next: {
        href: 'https://balanceplatform-api-test.adyen.com/btl/v4/transactions?balancePlatform=TestBalancePlatform&createdUntil=2023-08-20T13%3A07%3A40Z&createdSince=2023-08-10T10%3A50%3A40Z&cursor=S2B-c0p1N0tdN0l6RGhYK1YpM0lgOTUyMDlLXElyKE9LMCtyaFEuMj1NMHgidCsrJi1ZNnhqXCtqVi5JPGpRK1F2fCFqWzU33JTojSVNJc1J1VXhncS10QDd6JX9FQFl5Zn0uNyUvSXJNQTo',
      },
    },
  },
}
export const GetTransfersIdSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response for a transfer',
  value: {
    balancePlatform: 'YOUR_BALANCE_PLATFORM',
    creationDate: '2021-05-03T15:20:06+02:00',
    id: '1W1UG35QQEBJLHZ8',
    accountHolder: { description: 'S. Eller - Staff 123', id: 'AH32272223222B5CZW6QZ2V34' },
    amount: { currency: 'EUR', value: 5400 },
    balanceAccount: { description: 'My Balance Account', id: 'BA3227C223222B5B9SCR82TMV' },
    category: 'internal',
    categoryData: { type: 'internal' },
    counterparty: { balanceAccountId: 'BA00000000000000000000001' },
    description: 'Your description',
    direction: 'outgoing',
    reason: 'approved',
    reference: '312M2060T6S4UOIF',
    status: 'booked',
    balances: [{ balance: -5400, currency: 'EUR', received: 0, reserved: 0 }],
    events: [
      {
        bookingDate: '2021-05-03T14:53:39+01:00',
        id: 'EVJN4233Q22322375JQ72V55G92ZXF',
        mutations: [{ currency: 'EUR', received: -5400 }],
        status: 'received',
        type: 'accounting',
        valueDate: '2021-05-03T14:53:39+01:00',
      },
      {
        bookingDate: '2021-05-03T14:53:39+01:00',
        id: 'EVJN4233Q22322375JQ72V55GB4TPV',
        mutations: [{ currency: 'EUR', received: 5400, reserved: -5400 }],
        status: 'authorised',
        type: 'accounting',
        valueDate: '2021-05-03T14:53:39+01:00',
      },
      {
        bookingDate: '2021-05-03T14:53:39+01:00',
        id: 'EVJN4233Q22322375JQ72V55GD53HZ',
        mutations: [{ balance: -5400, currency: 'EUR', received: 0, reserved: 5400 }],
        status: 'booked',
        transactionId: 'EVJN4233Q22322375JQ72V55GD53HZEUR',
        type: 'accounting',
        valueDate: '2021-05-03T14:53:39+01:00',
      },
    ],
    sequenceNumber: 3,
    type: 'internalTransfer',
  },
}
export const GetTransfersSuccess200Example = {
  summary: 'Response code - 200 OK',
  description: 'Example response for a list of transfers',
  value: {
    data: [
      {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        creationDate: '2021-05-03T15:20:06+02:00',
        id: '1W1UG35QQEBJLHZ8',
        accountHolder: { description: 'S. Eller - Staff 123', id: 'AH32272223222B5CZW6QZ2V34' },
        amount: { currency: 'EUR', value: 5400 },
        balanceAccount: { description: 'My Balance Account', id: 'BA3227C223222B5B9SCR82TMV' },
        category: 'internal',
        categoryData: { type: 'internal' },
        counterparty: { balanceAccountId: 'BA00000000000000000000001' },
        description: 'Your description',
        direction: 'outgoing',
        reason: 'approved',
        reference: '312M2060T6S4UOIF',
        status: 'booked',
        balances: [{ balance: -5400, currency: 'EUR', received: 0, reserved: 0 }],
        events: [
          {
            bookingDate: '2021-05-03T14:53:39+01:00',
            id: 'EVJN4233Q22322375JQ72V55G92ZXF',
            mutations: [{ currency: 'EUR', received: -5400 }],
            status: 'received',
            type: 'accounting',
            valueDate: '2021-05-03T14:53:39+01:00',
          },
          {
            bookingDate: '2021-05-03T14:53:39+01:00',
            id: 'EVJN4233Q22322375JQ72V55GB4TPV',
            mutations: [{ currency: 'EUR', received: 5400, reserved: -5400 }],
            status: 'authorised',
            type: 'accounting',
            valueDate: '2021-05-03T14:53:39+01:00',
          },
          {
            bookingDate: '2021-05-03T14:53:39+01:00',
            id: 'EVJN4233Q22322375JQ72V55GD53HZ',
            mutations: [{ balance: -5400, currency: 'EUR', received: 0, reserved: 5400 }],
            status: 'booked',
            transactionId: 'EVJN4233Q22322375JQ72V55GD53HZEUR',
            type: 'accounting',
            valueDate: '2021-05-03T14:53:39+01:00',
          },
        ],
        sequenceNumber: 3,
        type: 'internalTransfer',
      },
      {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        creationDate: '2021-08-02T15:20:06+02:00',
        id: '312M2060T5Z3YWYQ',
        accountHolder: { description: 'S. Doe - Staff 124', id: 'AH443397232222B5CZW6QZ2V34' },
        amount: { currency: 'EUR', value: 15000 },
        balanceAccount: { description: 'My Balance Account', id: 'BA3227C2582222B5B9SCR82VHM' },
        category: 'internal',
        categoryData: { type: 'internal' },
        counterparty: { balanceAccountId: 'BA00000000000000000000001' },
        description: 'Your description',
        direction: 'outgoing',
        reason: 'approved',
        reference: '312M2060T6S4UOIF',
        status: 'booked',
        balances: [{ balance: -15000, currency: 'EUR', received: 0, reserved: 0 }],
        events: [
          {
            bookingDate: '2021-08-02T14:53:39+01:00',
            id: 'EVJN4233Q22322375JQ72V55G92ZXF',
            mutations: [{ currency: 'EUR', received: -15000 }],
            status: 'received',
            type: 'accounting',
            valueDate: '2021-08-02T14:53:39+01:00',
          },
          {
            bookingDate: '2021-08-02T14:53:39+01:00',
            id: 'EVJN4233Q22322375JQ72V55GB4TPV',
            mutations: [{ currency: 'EUR', received: 15000, reserved: -15000 }],
            status: 'authorised',
            type: 'accounting',
            valueDate: '2021-08-02T14:53:39+01:00',
          },
          {
            bookingDate: '2021-08-02T14:53:39+01:00',
            id: 'EVASDFOUPASFDHSADFA6SN65FG6TD53HZ',
            mutations: [{ balance: -15000, currency: 'EUR', received: 0, reserved: 15000 }],
            status: 'booked',
            transactionId: 'EVJN4233Q22322375JQ6SN65FG6TFTEUR',
            type: 'accounting',
            valueDate: '2021-08-02T14:53:39+01:00',
          },
        ],
        sequenceNumber: 3,
        type: 'internalTransfer',
      },
    ],
    _links: {
      next: {
        href: 'https://balanceplatform-api-test.adyen.com/btl/v4/transfers?balancePlatform=YOUR_BALANCE_PLATFORM&createdUntil=2021-12-21T00%3A00%3A00Z&createdSince=2021-03-21T00%3A00%3A00Z&limit=2&cursor=S2B-TSAjOkIrYlIlbjdqe0RreHRyM32lKRSxubXBHRkhHL2E32XitQQz5SfzpucD5HbHwpM1p6NDR1eXVQLFF6MmY33J32sobDxQYT90MHIud1hwLnd6JitcX32xJ',
      },
    },
  },
}
export const PostGrantsRequestGrantExample = {
  summary: 'Request grant payout to a balance account',
  description: 'Example request for grant payout',
  value: {
    grantAccountId: 'CG00000000000000000000001',
    grantOfferId: '0000000000000001',
    counterparty: { balanceAccountId: 'BA00000000000000000000001' },
  },
}
export const PostGrantsRequestGrant200Example = {
  summary: 'Grant payout requested',
  description: 'Example response for requesting grant payout',
  value: {
    id: 'GR00000000000000000000001',
    grantAccountId: 'CG00000000000000000000001',
    grantOfferId: '0000000000000001',
    counterparty: {
      accountHolderId: 'AH00000000000000000000001',
      balanceAccountId: 'BA00000000000000000000001',
    },
    amount: { currency: 'EUR', value: 1000000 },
    fee: { amount: { value: 120000, currency: 'EUR' } },
    balances: { currency: 'EUR', fee: 120000, principal: 1000000, total: 1120000 },
    repayment: { basisPoints: 1400 },
    status: 'Pending',
  },
}
export const PostTransfersApproveTransfersApproveExample = {
  summary: 'Approve transfers',
  description: 'Example request for approving transfers',
  value: { transferIds: ['APUFHASUDF4AS', '407ASFPUAHSFA'] },
}
export const PostTransfersApproveTransfersApprove200Example = {
  summary: 'Successfully approved transfers (No content)',
  description: 'Example response for approving transfers (No content)',
  value: {},
}
export const PostTransfersCancelTransfersCancelExample = {
  summary: 'Cancel transfers',
  description: 'Example request for canceling transfers',
  value: { transferIds: ['APUFHASUDF4AS', '407ASFPUAHSFA'] },
}
export const PostTransfersCancelTransfersCancel200Example = {
  summary: 'Successfully canceled transfers (No content)',
  description: 'Example response for cancelling transfers (No content)',
  value: {},
}
export const PostTransfersPayoutCrossBorderExample = {
  summary: 'Make a third-party cross-border transfer',
  description: 'Example request to make a third-party cross-border transfer',
  value: {
    amount: { value: 110000, currency: 'EUR' },
    balanceAccountId: 'BAB8B2C3D4E5F6G7H8D9J6GD4',
    category: 'bank',
    counterparty: {
      bankAccount: {
        accountHolder: {
          fullName: 'A. Klaassen',
          address: {
            city: 'San Francisco',
            country: 'US',
            postalCode: '94678',
            stateOrProvince: 'CA',
            line1: '274',
            line2: 'Brannan Street',
          },
        },
        accountIdentification: {
          type: 'numberAndBic',
          accountNumber: '123456789',
          bic: 'BOFAUS3NXXX',
        },
      },
    },
    priority: 'crossBorder',
    referenceForBeneficiary: 'Your-reference-sent-to-the-beneficiary',
    reference: 'Your internal reference for the transfer',
    description: 'Your description for the transfer',
  },
}
export const PostTransfersPayoutCrossBorder202Example = {
  summary: 'Response code - 202 Accepted',
  description: 'Example response for a transfers request',
  value: {
    id: '1W1UG35U8A9J5ZLG',
    accountHolder: {
      description: 'Your account holder description',
      id: 'AH3227C223222C5GXQXF658WB',
      reference: 'Your account holder reference',
    },
    amount: { value: 110000, currency: 'EUR' },
    balanceAccount: {
      description: 'Your balance account description',
      id: 'BAB8B2C3D4E5F6G7H8D9J6GD4',
      reference: 'Your balance account reference',
    },
    category: 'bank',
    categoryData: { priority: 'crossBorder', type: 'bank' },
    counterparty: {
      bankAccount: {
        accountHolder: {
          fullName: 'A. Klaassen',
          address: {
            city: 'San Francisco',
            country: 'US',
            postalCode: '94678',
            stateOrProvince: 'CA',
            line1: '274',
            line2: 'Brannan Street',
          },
        },
        accountIdentification: {
          type: 'numberAndBic',
          accountNumber: '123456789',
          bic: 'BOFAUS3NXXX',
        },
      },
    },
    paymentInstrument: {
      description: 'Your payment instrument description',
      id: 'PI3222G223222G59347DAA265',
      reference: 'Your payment instrument reference',
    },
    referenceForBeneficiary: 'Your-reference-sent-to-the-beneficiary',
    reference: 'Your internal reference for the transfer',
    description: 'Your description for the transfer',
    direction: 'outgoing',
    reason: 'pending',
    status: 'received',
  },
}
export const PostTransfersPayoutCrossBorderPlatformsExample = {
  summary: 'Make a cross-border transfer',
  description: 'Example request to make a cross-border transfer',
  value: {
    amount: { value: 110000, currency: 'EUR' },
    balanceAccountId: 'BAB8B2C3D4E5F6G7H8D9J6GD4',
    category: 'bank',
    counterparty: { transferInstrumentId: 'SE1234567890ABC1234567890' },
    priority: 'crossBorder',
    referenceForBeneficiary: 'Your-reference-sent-to-the-beneficiary',
    reference: 'Your internal reference for the transfer',
    description: 'Your description for the transfer',
  },
}
export const PostTransfersPayoutCrossBorderPlatforms202Example = {
  summary: 'Response code - 202 Accepted',
  description: 'Example response for a transfers request',
  value: {
    id: '1W1UG35U8A9J5ZLG',
    accountHolder: {
      description: 'Your account holder description',
      id: 'AH3227C223222C5GXQXF658WB',
      reference: 'Your account holder reference',
    },
    amount: { value: 110000, currency: 'EUR' },
    balanceAccount: {
      description: 'Your balance account description',
      id: 'BAB8B2C3D4E5F6G7H8D9J6GD4',
      reference: 'Your balance account reference',
    },
    category: 'bank',
    counterparty: { transferInstrumentId: 'SE1234567890ABC1234567890' },
    paymentInstrument: {
      description: 'Your payment instrument description',
      id: 'PI3222G223222G59347DAA265',
      reference: 'Your payment instrument reference',
    },
    referenceForBeneficiary: 'Your-reference-sent-to-the-beneficiary',
    reference: 'Your internal reference for the transfer',
    description: 'Your description for the transfer',
    direction: 'outgoing',
    reason: 'pending',
    status: 'received',
  },
}
export const PostTransfersPayoutCrossBorderRefused202Example = {
  summary: 'Refused transfer due to insufficient balance',
  description:
    'Example response for a transfer refused because the balance account does not have enough funds',
  value: {
    creationDate: '2024-01-01T00:00:00Z',
    id: '4VXO00000000000001',
    accountHolder: {
      description: 'Your account holder description',
      id: 'AH00000000000000000000001',
      reference: 'Your account holder reference',
    },
    amount: { currency: 'EUR', value: 10000 },
    balanceAccount: {
      description: 'Your balance account description',
      id: 'BA00000000000000000000001',
    },
    category: 'bank',
    categoryData: { priority: 'crossBorder', type: 'bank' },
    counterparty: {
      bankAccount: {
        accountHolder: {
          address: {
            city: 'Paris',
            country: 'FR',
            line1: '6-8 Boulevard Haussmann',
            postalCode: '75009',
          },
          fullName: 'Jean Dupont',
          type: 'unknown',
        },
        accountIdentification: { type: 'iban', iban: 'FR0000000000000000000000117' },
      },
    },
    description: 'Your description for the transfer',
    direction: 'outgoing',
    reason: 'notEnoughBalance',
    reference: 'Your internal reference for the transfer',
    referenceForBeneficiary: 'Your reference for the beneficiary',
    status: 'refused',
    type: 'bankTransfer',
  },
}
export const PostTransfersPayoutLocalTransferSepaExample = {
  summary: 'Make a SEPA funds transfer',
  description: 'Example request to make a SEPA funds transfer',
  value: {
    amount: { value: 110000, currency: 'EUR' },
    balanceAccountId: 'BAB8B2C3D4E5F6G7H8D9J6GD4',
    category: 'bank',
    counterparty: {
      bankAccount: {
        accountHolder: { fullName: 'A. Klaassen' },
        accountIdentification: { type: 'iban', iban: 'NL91ABNA0417164300' },
      },
    },
    priority: 'regular',
    referenceForBeneficiary: 'Your-reference-sent-to-the-beneficiary',
    reference: 'Your internal reference for the transfer',
    description: 'Your description for the transfer',
  },
}
export const PostTransfersPayoutLocalTransferSepa202Example = {
  summary: 'Response code - 202 Accepted',
  description: 'Example response for a transfers request',
  value: {
    id: '1W1UG35U8A9J5ZLG',
    accountHolder: {
      description: 'Your account holder description',
      id: 'AH3227C223222C5GXQXF658WB',
      reference: 'Your account holder reference',
    },
    amount: { value: 110000, currency: 'EUR' },
    balanceAccount: {
      description: 'Your balance account description',
      id: 'BAB8B2C3D4E5F6G7H8D9J6GD4',
      reference: 'Your balance account reference',
    },
    category: 'bank',
    categoryData: { priority: 'regular', type: 'bank' },
    counterparty: {
      bankAccount: {
        accountHolder: { fullName: 'A. Klaassen' },
        accountIdentification: { type: 'iban', iban: 'NL91ABNA0417164300' },
      },
    },
    paymentInstrument: {
      description: 'Your payment instrument description',
      id: 'PI3222G223222G59347DAA265',
      reference: 'Your payment instrument reference',
    },
    referenceForBeneficiary: 'Your-reference-sent-to-the-beneficiary',
    reference: 'Your internal reference for the transfer',
    description: 'Your description for the transfer',
    direction: 'outgoing',
    reason: 'pending',
    status: 'received',
  },
}
export const PostTransfersPayoutLocalTransferUsExample = {
  summary: 'Make a US local funds transfer',
  description: 'Example request to make a US local funds transfer',
  value: {
    amount: { value: 110000, currency: 'USD' },
    balanceAccountId: 'BAB8B2C3D4E5F6G7H8D9J6GD4',
    category: 'bank',
    counterparty: {
      bankAccount: {
        accountHolder: { fullName: 'A. Klaassen' },
        accountIdentification: {
          type: 'usLocal',
          accountNumber: '123456789',
          routingNumber: '011000138',
        },
      },
    },
    priority: 'regular',
    referenceForBeneficiary: 'Your-reference-sent-to-the-beneficiary',
    reference: 'Your internal reference for the transfer',
    description: 'Your description for the transfer',
  },
}
export const PostTransfersPayoutLocalTransferUs202Example = {
  summary: 'Response code - 202 Accepted',
  description: 'Example response for a transfers request',
  value: {
    id: '1W1UG35U8A9J5ZLG',
    accountHolder: {
      description: 'Your account holder description',
      id: 'AH3227C223222C5GXQXF658WB',
      reference: 'Your account holder reference',
    },
    amount: { value: 110000, currency: 'USD' },
    balanceAccount: {
      description: 'Your balance account description',
      id: 'BAB8B2C3D4E5F6G7H8D9J6GD4',
      reference: 'Your balance account reference',
    },
    category: 'bank',
    categoryData: { priority: 'regular', type: 'bank' },
    counterparty: {
      bankAccount: {
        accountHolder: { fullName: 'A. Klaassen' },
        accountIdentification: {
          type: 'usLocal',
          accountNumber: '123456789',
          routingNumber: '011000138',
        },
      },
    },
    paymentInstrument: {
      description: 'Your payment instrument description',
      id: 'PI3222G223222G59347DAA265',
      reference: 'Your payment instrument reference',
    },
    referenceForBeneficiary: 'Your-reference-sent-to-the-beneficiary',
    reference: 'Your internal reference for the transfer',
    description: 'Your description for the transfer',
    direction: 'outgoing',
    reason: 'pending',
    status: 'received',
  },
}
export const PostTransfersPayoutToBalanceAccountExample = {
  summary: 'Transfer funds to another balance account',
  description: 'Example request to transfer funds to another balance account',
  value: {
    amount: { value: 10000, currency: 'EUR' },
    balanceAccountId: 'BAB8B2C3D4E5F6G7H8D9J6GD4',
    category: 'internal',
    counterparty: { balanceAccountId: 'BA32272223222B5LPRFDW7J9G' },
    referenceForBeneficiary: 'Your-reference-sent-to-the-beneficiary',
    reference: 'Your internal reference for the transfer',
    description: 'Your description for the transfer',
  },
}
export const PostTransfersPayoutToBalanceAccount202Example = {
  summary: 'Response code - 202 Accepted',
  description: 'Example response for a transfers request',
  value: {
    id: '1W1UG35U8A9J5ZLG',
    accountHolder: {
      description: 'Your account holder description',
      id: 'AH3227C223222C5GXQXF658WB',
      reference: 'Your account holder reference',
    },
    amount: { currency: 'EUR', value: 10000 },
    balanceAccount: {
      description: 'Your balance account description',
      id: 'BAB8B2C3D4E5F6G7H8D9J6GD4',
      reference: 'Your balance account reference',
    },
    category: 'internal',
    counterparty: { balanceAccountId: 'BA32272223222B5LPRFDW7J9G' },
    referenceForBeneficiary: 'Your-reference-sent-to-the-beneficiary',
    reference: 'Your internal reference for the transfer',
    description: 'Your description for the transfer',
    direction: 'outgoing',
    reason: 'pending',
    status: 'received',
  },
}
export const PostTransfersPayoutToCardRawExample = {
  summary: 'Pay out to a third-party card (raw card details)',
  description: 'Example request to pay out to a third-party card using raw card details',
  value: {
    amount: { value: 10000, currency: 'USD' },
    balanceAccountId: 'BA00000000000000000000001',
    category: 'card',
    counterparty: {
      card: {
        cardHolder: {
          type: 'individual',
          firstName: 'Albert',
          lastName: 'Klaassen',
          address: {
            city: 'San Francisco',
            country: 'US',
            line1: '274',
            line2: 'Brannan St',
            postalCode: '94107',
            stateOrProvince: 'CA',
          },
        },
        cardIdentification: { number: '4321123456788765', expiryMonth: '03', expiryYear: '2030' },
      },
    },
    reference: 'Your internal reference for the transfer',
    description: 'Your internal description for the transfer',
  },
}
export const PostTransfersPayoutToCardRaw202Example = {
  summary: 'Response code - 202 Accepted',
  description: 'Example response for a request for a card payout (raw details)',
  value: {
    creationDate: '2023-12-28T15:26:06+01:00',
    id: '48POP561F0ZWWLNW',
    accountHolder: {
      description: 'Your description for the account holder',
      id: 'AH00000000000000000000001',
    },
    amount: { currency: 'USD', value: 10000 },
    balanceAccount: {
      description: 'Your description for the balance account',
      id: 'BA00000000000000000000001',
    },
    category: 'card',
    counterparty: {
      card: {
        cardHolder: {
          address: {
            city: 'San Francisco',
            country: 'US',
            postalCode: '94107',
            stateOrProvince: 'CA',
            line1: '274',
            line2: 'Brannan St',
          },
          firstName: 'Albert',
          lastName: 'Klaassen',
          type: 'individual',
        },
        cardIdentification: { expiryMonth: '03', expiryYear: '2030', number: '432112******8765' },
      },
    },
    description: 'Your internal description of the transfer',
    direction: 'outgoing',
    reason: 'pending',
    reference: 'Your internal reference for the transfer',
    status: 'received',
    type: 'cardTransfer',
  },
}
export const PostTransfersPayoutToCardTokenizedExample = {
  summary: 'Pay out to a third-party card (tokenized card details)',
  description: 'Example request to pay out to a third-party card using tokenized card details',
  value: {
    amount: { value: 10000, currency: 'USD' },
    balanceAccountId: 'BA00000000000000000000001',
    category: 'card',
    counterparty: {
      card: {
        cardHolder: {
          firstName: 'Albert',
          lastName: 'Klaassen',
          reference: 'Your reference for the cardholder',
          type: 'individual',
          address: {
            city: 'San Francisco',
            country: 'US',
            line1: '274',
            line2: 'Brannan St',
            postalCode: '94107',
            stateOrProvince: 'CA',
          },
        },
        cardIdentification: { storedPaymentMethodId: 'ZMV627QSCQVDKG66' },
      },
    },
    reference: 'Your internal reference for the transfer',
    description: 'Your internal description for the transfer',
  },
}
export const PostTransfersPayoutToCardTokenized202Example = {
  summary: 'Response code - 202 Accepted',
  description: 'Example response for a request for a card payout (tokenized details)',
  value: {
    creationDate: '2024-06-11T16:12:32+02:00',
    id: '4VXLNQ638WU0IAN3',
    accountHolder: {
      description: 'Your description for the account holder',
      id: 'AH00000000000000000000001',
    },
    amount: { currency: 'USD', value: 10000 },
    balanceAccount: {
      description: 'Your description for the balance account',
      id: 'BA00000000000000000000001',
    },
    category: 'card',
    counterparty: {
      card: {
        cardHolder: {
          firstName: 'Albert',
          lastName: 'Klaassen',
          reference: 'Your reference for the cardholder',
          type: 'individual',
          address: {
            city: 'San Francisco',
            country: 'US',
            line1: '274',
            line2: 'Brannan St',
            postalCode: '94107',
            stateOrProvince: 'CA',
          },
        },
        cardIdentification: { storedPaymentMethodId: 'ZMV627QSCQVDKG66' },
      },
    },
    description: 'Your internal description of the transfer',
    direction: 'outgoing',
    reason: 'pending',
    reference: 'Your internal reference for the transfer',
    status: 'received',
    type: 'cardTransfer',
  },
}
export const PostTransfersPayoutToTransferInstrumentExample = {
  summary: 'Pay out to a transfer instrument',
  description: 'Example request to pay out to a transfer instrument',
  value: {
    amount: { value: 80000, currency: 'EUR' },
    balanceAccountId: 'BAB8B2C3D4E5F6G7H8D9J6GD4',
    category: 'bank',
    counterparty: { transferInstrumentId: 'SE1234567890ABC1234567890' },
    priority: 'regular',
    referenceForBeneficiary: 'Your-reference-sent-to-the-beneficiary',
    reference: 'Your internal reference for the transfer',
    description: 'Your description for the transfer',
  },
}
export const PostTransfersPayoutToTransferInstrument202Example = {
  summary: 'Response code - 202 Accepted',
  description: 'Example response for a transfers request',
  value: {
    id: '1W1UG35U8A9J5ZLG',
    accountHolder: {
      description: 'Your account holder description',
      id: 'AH3227C223222C5GXQXF658WB',
      reference: 'Your account holder reference',
    },
    amount: { value: 80000, currency: 'EUR' },
    balanceAccount: {
      description: 'Your balance account description',
      id: 'BAB8B2C3D4E5F6G7H8D9J6GD4',
      reference: 'Your balance account reference',
    },
    category: 'bank',
    categoryData: { priority: 'regular', type: 'bank' },
    counterparty: { transferInstrumentId: 'SE1234567890ABC1234567890' },
    paymentInstrument: {
      description: 'Your payment instrument description',
      id: 'PI3222G223222G59347DAA265',
      reference: 'Your payment instrument reference',
    },
    referenceForBeneficiary: 'Your-reference-sent-to-the-beneficiary',
    reference: 'Your internal reference for the transfer',
    description: 'Your description for the transfer',
    direction: 'outgoing',
    reason: 'pending',
    status: 'received',
  },
}
export const PostTransfersTransferIdReturnsTransfersReturnExample = {
  summary: 'Return an incoming internal transfer',
  description: 'Example request to return an incoming internal transfer',
  value: {
    amount: { value: 189, currency: 'EUR' },
    reference: 'Your internal reference for the return',
  },
}
export const PostTransfersTransferIdReturnsTransfersReturn200Example = {
  summary: 'Successful return of an incoming internal transfer',
  description: 'Example response for the return of an incoming internal transfer',
  value: {
    id: '1W1UG35QQEBJLHZ8',
    reference: 'Your internal reference for the return',
    status: 'Authorised',
    transferId: '1W1UG35U8A9J5ZLG',
  },
}
