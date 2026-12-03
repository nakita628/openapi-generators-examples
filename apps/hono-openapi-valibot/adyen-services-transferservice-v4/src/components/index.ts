import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AULocalAccountIdentificationSchema = v.pipe(
  v.strictObject({
    accountNumber: v.pipe(
      v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(9)),
      v.description('The bank account number, without separators or whitespace.'),
    ),
    bsbCode: v.pipe(
      v.pipe(v.string(), v.codePoints(6)),
      v.description(
        'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
      ),
    ),
    type: v.pipe(v.optional(v.literal('auLocal'), 'auLocal'), v.description('**auLocal**')),
  }),
  v.metadata({ ref: 'AULocalAccountIdentification' }),
)

export type AULocalAccountIdentification = v.InferOutput<typeof AULocalAccountIdentificationSchema>

export const AdditionalBankIdentificationSchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.pipe(v.string(), v.description('The value of the additional bank identification.')),
      type: v.pipe(
        v.picklist(['auBsbCode', 'caRoutingNumber', 'gbSortCode', 'usRoutingNumber']),
        v.description(
          'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AdditionalBankIdentification' }),
)

export type AdditionalBankIdentification = v.InferOutput<typeof AdditionalBankIdentificationSchema>

export const AddressSchema = v.pipe(
  v.strictObject({
    city: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(3)),
        v.description(
          'The name of the city.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
        ),
      ),
    ),
    country: v.pipe(
      v.string(),
      v.description(
        'The two-character ISO 3166-1 alpha-2 country code. For example, **US**, **NL**, or **GB**.',
      ),
    ),
    line1: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The first line of the street address.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
        ),
      ),
    ),
    line2: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The second line of the street address.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
        ),
      ),
    ),
    postalCode: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(3)),
        v.description(
          'The postal code.\nMaximum length:\n* 5 digits for an address in the US.\n* 10 characters for an address in all other countries.\n\nSupported characters: **[a-z] [A-Z] [0-9]** and Space.\n\n> Required for addresses in the US.\n',
        ),
      ),
    ),
    stateOrProvince: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '   The two-letter ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n\n   > Required for the US and Canada.\n',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const LegSchema = v.pipe(
  v.partial(
    v.strictObject({
      arrivalAirportCode: v.pipe(
        v.string(),
        v.description(
          'The IATA 3-letter airport code of the destination airport. This field is required if the airline data includes leg details.',
        ),
      ),
      basicFareCode: v.pipe(v.string(), v.description('The basic fare code for this leg.')),
      carrierCode: v.pipe(
        v.string(),
        v.description('IATA code of the carrier operating the flight.'),
      ),
      departureAirportCode: v.pipe(
        v.string(),
        v.description(
          'The IATA three-letter airport code of the departure airport. This field is required if the airline data includes leg details',
        ),
      ),
      departureDate: v.pipe(v.string(), v.description('The flight departure date.')),
      flightNumber: v.pipe(v.string(), v.description('The flight identifier.')),
    }),
  ),
  v.metadata({ ref: 'Leg' }),
)

export type Leg = v.InferOutput<typeof LegSchema>

export const AirlineSchema = v.pipe(
  v.partial(
    v.strictObject({
      legs: v.pipe(
        v.array(LegSchema),
        v.description('Details about the flight legs for this ticket.'),
      ),
      ticketNumber: v.pipe(v.string(), v.description("The ticket's unique identifier")),
    }),
  ),
  v.metadata({ ref: 'Airline' }),
)

export type Airline = v.InferOutput<typeof AirlineSchema>

export const AmountSchema = v.pipe(
  v.object({
    currency: v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
      ),
    ),
    value: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
      ),
    ),
  }),
  v.metadata({ ref: 'Amount' }),
)

export type Amount = v.InferOutput<typeof AmountSchema>

export const AmountAdjustmentSchema = v.pipe(
  v.partial(
    v.strictObject({
      amount: v.pipe(AmountSchema, v.description('The adjustment amount.')),
      amountAdjustmentType: v.pipe(
        v.picklist(['atmMarkup', 'authHoldReserve', 'exchange', 'forexMarkup']),
        v.description(
          'The type of markup that is applied to an authorised payment.\n\nPossible values: **exchange**, **forexMarkup**, **authHoldReserve**, **atmMarkup**.',
        ),
      ),
      basepoints: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The basepoints associated with the applied markup.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AmountAdjustment' }),
)

export type AmountAdjustment = v.InferOutput<typeof AmountAdjustmentSchema>

export const ApproveTransfersRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      transferIds: v.pipe(
        v.array(v.string()),
        v.description('Contains the unique identifiers of the transfers that you want to approve.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ApproveTransfersRequest' }),
)

export type ApproveTransfersRequest = v.InferOutput<typeof ApproveTransfersRequestSchema>

export const BRLocalAccountIdentificationSchema = v.pipe(
  v.strictObject({
    accountNumber: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
      v.description('The bank account number, without separators or whitespace.'),
    ),
    bankCode: v.pipe(
      v.pipe(v.string(), v.codePoints(3)),
      v.description('The 3-digit bank code, with leading zeros.'),
    ),
    branchNumber: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
      v.description('The bank account branch number, without separators or whitespace.'),
    ),
    ispb: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(8)),
        v.description('The 8-digit ISPB, with leading zeros.'),
      ),
    ),
    type: v.pipe(v.optional(v.literal('brLocal'), 'brLocal'), v.description('**brLocal**')),
  }),
  v.metadata({ ref: 'BRLocalAccountIdentification' }),
)

export type BRLocalAccountIdentification = v.InferOutput<typeof BRLocalAccountIdentificationSchema>

export const BalanceMutationSchema = v.pipe(
  v.partial(
    v.strictObject({
      balance: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          "The amount in the payment's currency that is debited or credited on the balance accounting register.",
        ),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
        ),
      ),
      received: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          "The amount in the payment's currency that is debited or credited on the received accounting register.",
        ),
      ),
      reserved: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          "The amount in the payment's currency that is debited or credited on the reserved accounting register.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'BalanceMutation' }),
)

export type BalanceMutation = v.InferOutput<typeof BalanceMutationSchema>

export const PartyIdentificationSchema = v.pipe(
  v.strictObject({
    address: v.optional(
      v.pipe(AddressSchema, v.description('The address of the bank account or card owner.')),
    ),
    dateOfBirth: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date of birth of the individual in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format. For example, **YYYY-MM-DD**.\n\nAllowed only when `type` is **individual**.',
        ),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(254)),
        v.description(
          'The email address of the organization or individual. Maximum length: 254 characters.',
        ),
      ),
    ),
    firstName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The first name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
        ),
      ),
    ),
    fullName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The full name of the entity that owns the bank account or card.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.\n\nRequired when `category` is **bank**.',
        ),
      ),
    ),
    lastName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The last name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
        ),
      ),
    ),
    reference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(150)),
        v.description(
          "A unique reference to identify the party or counterparty involved in the transfer. For example, your client's unique wallet or payee ID.\n\nRequired when you include `cardIdentification.storedPaymentMethodId`.",
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.picklist(['individual', 'organization', 'unknown']), 'unknown'),
      v.description(
        'The type of entity that owns the bank account or card.\n\nPossible values: **individual**, **organization**, or **unknown**.\n\nRequired when `category` is **card**. In this case, the value must be **individual**.',
      ),
    ),
    url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The URL of the organization or individual. Maximum length: 255 characters.'),
      ),
    ),
  }),
  v.metadata({ ref: 'PartyIdentification' }),
)

export type PartyIdentification = v.InferOutput<typeof PartyIdentificationSchema>

export const CALocalAccountIdentificationSchema = v.pipe(
  v.strictObject({
    accountNumber: v.pipe(
      v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(12)),
      v.description('The 5- to 12-digit bank account number, without separators or whitespace.'),
    ),
    accountType: v.pipe(
      v.optional(v.picklist(['checking', 'savings']), 'checking'),
      v.description(
        'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
      ),
    ),
    institutionNumber: v.pipe(
      v.pipe(v.string(), v.codePoints(3)),
      v.description('The 3-digit institution number, without separators or whitespace.'),
    ),
    transitNumber: v.pipe(
      v.pipe(v.string(), v.codePoints(5)),
      v.description('The 5-digit transit number, without separators or whitespace.'),
    ),
    type: v.pipe(v.optional(v.literal('caLocal'), 'caLocal'), v.description('**caLocal**')),
  }),
  v.metadata({ ref: 'CALocalAccountIdentification' }),
)

export type CALocalAccountIdentification = v.InferOutput<typeof CALocalAccountIdentificationSchema>

export const CZLocalAccountIdentificationSchema = v.pipe(
  v.strictObject({
    accountNumber: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(17)),
      v.description(
        'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
      ),
    ),
    bankCode: v.pipe(
      v.pipe(v.string(), v.codePoints(4)),
      v.description('The 4-digit bank code (Kód banky), without separators or whitespace.'),
    ),
    type: v.pipe(v.optional(v.literal('czLocal'), 'czLocal'), v.description('**czLocal**')),
  }),
  v.metadata({ ref: 'CZLocalAccountIdentification' }),
)

export type CZLocalAccountIdentification = v.InferOutput<typeof CZLocalAccountIdentificationSchema>

export const DKLocalAccountIdentificationSchema = v.pipe(
  v.strictObject({
    accountNumber: v.pipe(
      v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(10)),
      v.description(
        'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
      ),
    ),
    bankCode: v.pipe(
      v.pipe(v.string(), v.codePoints(4)),
      v.description(
        'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
      ),
    ),
    type: v.pipe(v.optional(v.literal('dkLocal'), 'dkLocal'), v.description('**dkLocal**')),
  }),
  v.metadata({ ref: 'DKLocalAccountIdentification' }),
)

export type DKLocalAccountIdentification = v.InferOutput<typeof DKLocalAccountIdentificationSchema>

export const HKLocalAccountIdentificationSchema = v.pipe(
  v.strictObject({
    accountNumber: v.pipe(
      v.pipe(v.string(), v.minCodePoints(9), v.maxCodePoints(17)),
      v.description(
        'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
      ),
    ),
    clearingCode: v.pipe(
      v.pipe(v.string(), v.codePoints(3)),
      v.description('The 3-digit clearing code, without separators or whitespace.'),
    ),
    type: v.pipe(v.optional(v.literal('hkLocal'), 'hkLocal'), v.description('**hkLocal**')),
  }),
  v.metadata({ ref: 'HKLocalAccountIdentification' }),
)

export type HKLocalAccountIdentification = v.InferOutput<typeof HKLocalAccountIdentificationSchema>

export const HULocalAccountIdentificationSchema = v.pipe(
  v.strictObject({
    accountNumber: v.pipe(
      v.pipe(v.string(), v.codePoints(24)),
      v.description('The 24-digit bank account number, without separators or whitespace.'),
    ),
    type: v.pipe(v.optional(v.literal('huLocal'), 'huLocal'), v.description('**huLocal**')),
  }),
  v.metadata({ ref: 'HULocalAccountIdentification' }),
)

export type HULocalAccountIdentification = v.InferOutput<typeof HULocalAccountIdentificationSchema>

export const IbanAccountIdentificationSchema = v.pipe(
  v.strictObject({
    bic: v.optional(
      v.pipe(v.string(), v.description("The bank's 8- or 11-character BIC or SWIFT code.")),
    ),
    iban: v.pipe(
      v.string(),
      v.description(
        'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
      ),
    ),
    type: v.pipe(v.optional(v.literal('iban'), 'iban'), v.description('**iban**')),
  }),
  v.metadata({ ref: 'IbanAccountIdentification' }),
)

export type IbanAccountIdentification = v.InferOutput<typeof IbanAccountIdentificationSchema>

export const NOLocalAccountIdentificationSchema = v.pipe(
  v.strictObject({
    accountNumber: v.pipe(
      v.pipe(v.string(), v.codePoints(11)),
      v.description('The 11-digit bank account number, without separators or whitespace.'),
    ),
    type: v.pipe(v.optional(v.literal('noLocal'), 'noLocal'), v.description('**noLocal**')),
  }),
  v.metadata({ ref: 'NOLocalAccountIdentification' }),
)

export type NOLocalAccountIdentification = v.InferOutput<typeof NOLocalAccountIdentificationSchema>

export const NZLocalAccountIdentificationSchema = v.pipe(
  v.strictObject({
    accountNumber: v.pipe(
      v.pipe(v.string(), v.minCodePoints(15), v.maxCodePoints(16)),
      v.description(
        'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
      ),
    ),
    type: v.pipe(v.optional(v.literal('nzLocal'), 'nzLocal'), v.description('**nzLocal**')),
  }),
  v.metadata({ ref: 'NZLocalAccountIdentification' }),
)

export type NZLocalAccountIdentification = v.InferOutput<typeof NZLocalAccountIdentificationSchema>

export const NumberAndBicAccountIdentificationSchema = v.pipe(
  v.strictObject({
    accountNumber: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(34)),
      v.description(
        'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
      ),
    ),
    additionalBankIdentification: v.optional(
      v.pipe(
        AdditionalBankIdentificationSchema,
        v.description(
          'Additional identification codes of the bank. Some banks may require these identifiers for cross-border transfers.',
        ),
      ),
    ),
    bic: v.pipe(
      v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(11)),
      v.description("The bank's 8- or 11-character BIC or SWIFT code."),
    ),
    type: v.pipe(
      v.optional(v.literal('numberAndBic'), 'numberAndBic'),
      v.description('**numberAndBic**'),
    ),
  }),
  v.metadata({ ref: 'NumberAndBicAccountIdentification' }),
)

export type NumberAndBicAccountIdentification = v.InferOutput<
  typeof NumberAndBicAccountIdentificationSchema
>

export const PLLocalAccountIdentificationSchema = v.pipe(
  v.strictObject({
    accountNumber: v.pipe(
      v.pipe(v.string(), v.codePoints(26)),
      v.description(
        'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
      ),
    ),
    type: v.pipe(v.optional(v.literal('plLocal'), 'plLocal'), v.description('**plLocal**')),
  }),
  v.metadata({ ref: 'PLLocalAccountIdentification' }),
)

export type PLLocalAccountIdentification = v.InferOutput<typeof PLLocalAccountIdentificationSchema>

export const SELocalAccountIdentificationSchema = v.pipe(
  v.strictObject({
    accountNumber: v.pipe(
      v.pipe(v.string(), v.minCodePoints(7), v.maxCodePoints(10)),
      v.description(
        'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
      ),
    ),
    clearingNumber: v.pipe(
      v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(5)),
      v.description(
        'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
      ),
    ),
    type: v.pipe(v.optional(v.literal('seLocal'), 'seLocal'), v.description('**seLocal**')),
  }),
  v.metadata({ ref: 'SELocalAccountIdentification' }),
)

export type SELocalAccountIdentification = v.InferOutput<typeof SELocalAccountIdentificationSchema>

export const SGLocalAccountIdentificationSchema = v.pipe(
  v.strictObject({
    accountNumber: v.pipe(
      v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(19)),
      v.description('The 4- to 19-digit bank account number, without separators or whitespace.'),
    ),
    bic: v.pipe(
      v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(11)),
      v.description("The bank's 8- or 11-character BIC or SWIFT code."),
    ),
    type: v.pipe(v.optional(v.literal('sgLocal'), 'sgLocal'), v.description('**sgLocal**')),
  }),
  v.metadata({ ref: 'SGLocalAccountIdentification' }),
)

export type SGLocalAccountIdentification = v.InferOutput<typeof SGLocalAccountIdentificationSchema>

export const UKLocalAccountIdentificationSchema = v.pipe(
  v.strictObject({
    accountNumber: v.pipe(
      v.pipe(v.string(), v.codePoints(8)),
      v.description('The 8-digit bank account number, without separators or whitespace.'),
    ),
    sortCode: v.pipe(
      v.pipe(v.string(), v.codePoints(6)),
      v.description(
        'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
      ),
    ),
    type: v.pipe(v.optional(v.literal('ukLocal'), 'ukLocal'), v.description('**ukLocal**')),
  }),
  v.metadata({ ref: 'UKLocalAccountIdentification' }),
)

export type UKLocalAccountIdentification = v.InferOutput<typeof UKLocalAccountIdentificationSchema>

export const USLocalAccountIdentificationSchema = v.pipe(
  v.strictObject({
    accountNumber: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(18)),
      v.description('The bank account number, without separators or whitespace.'),
    ),
    accountType: v.pipe(
      v.optional(v.picklist(['checking', 'savings']), 'checking'),
      v.description(
        'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
      ),
    ),
    routingNumber: v.pipe(
      v.pipe(v.string(), v.codePoints(9)),
      v.description(
        'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
      ),
    ),
    type: v.pipe(v.optional(v.literal('usLocal'), 'usLocal'), v.description('**usLocal**')),
  }),
  v.metadata({ ref: 'USLocalAccountIdentification' }),
)

export type USLocalAccountIdentification = v.InferOutput<typeof USLocalAccountIdentificationSchema>

export const BankAccountV3Schema = v.pipe(
  v.strictObject({
    accountHolder: v.pipe(
      PartyIdentificationSchema,
      v.description('Information about the owner of the bank account.'),
    ),
    accountIdentification: v.pipe(
      v.union([
        v.intersect([AULocalAccountIdentificationSchema, v.object({ type: v.literal('auLocal') })]),
        v.intersect([BRLocalAccountIdentificationSchema, v.object({ type: v.literal('brLocal') })]),
        v.intersect([CALocalAccountIdentificationSchema, v.object({ type: v.literal('caLocal') })]),
        v.intersect([CZLocalAccountIdentificationSchema, v.object({ type: v.literal('czLocal') })]),
        v.intersect([DKLocalAccountIdentificationSchema, v.object({ type: v.literal('dkLocal') })]),
        v.intersect([HKLocalAccountIdentificationSchema, v.object({ type: v.literal('hkLocal') })]),
        v.intersect([HULocalAccountIdentificationSchema, v.object({ type: v.literal('huLocal') })]),
        v.intersect([IbanAccountIdentificationSchema, v.object({ type: v.literal('iban') })]),
        v.intersect([NOLocalAccountIdentificationSchema, v.object({ type: v.literal('noLocal') })]),
        v.intersect([NZLocalAccountIdentificationSchema, v.object({ type: v.literal('nzLocal') })]),
        v.intersect([
          NumberAndBicAccountIdentificationSchema,
          v.object({ type: v.literal('numberAndBic') }),
        ]),
        v.intersect([PLLocalAccountIdentificationSchema, v.object({ type: v.literal('plLocal') })]),
        v.intersect([SELocalAccountIdentificationSchema, v.object({ type: v.literal('seLocal') })]),
        v.intersect([SGLocalAccountIdentificationSchema, v.object({ type: v.literal('sgLocal') })]),
        v.intersect([UKLocalAccountIdentificationSchema, v.object({ type: v.literal('ukLocal') })]),
        v.intersect([USLocalAccountIdentificationSchema, v.object({ type: v.literal('usLocal') })]),
      ]),
      v.description(
        'Contains the bank account details. The fields required in this object depend on the country of the bank account and the currency of the transfer.',
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique token that identifies the stored bank account details of the counterparty for a payout.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'BankAccountV3' }),
)

export type BankAccountV3 = v.InferOutput<typeof BankAccountV3Schema>

export const BankCategoryDataSchema = v.pipe(
  v.strictObject({
    priority: v.optional(
      v.pipe(
        v.picklist(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']),
        v.description(
          'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
        ),
      ),
    ),
    type: v.pipe(v.optional(v.literal('bank'), 'bank'), v.description('**bank**')),
  }),
  v.metadata({ ref: 'BankCategoryData' }),
)

export type BankCategoryData = v.InferOutput<typeof BankCategoryDataSchema>

export const CancelTransfersRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      transferIds: v.pipe(
        v.array(v.string()),
        v.description('Contains the unique identifiers of the transfers that you want to cancel.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CancelTransfersRequest' }),
)

export type CancelTransfersRequest = v.InferOutput<typeof CancelTransfersRequestSchema>

export const CapitalBalanceSchema = v.pipe(
  v.strictObject({
    currency: v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
    fee: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Fee amount.'),
    ),
    principal: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Principal amount.'),
    ),
    total: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total amount. A sum of principal amount and fee amount.'),
    ),
  }),
  v.metadata({ ref: 'CapitalBalance' }),
)

export type CapitalBalance = v.InferOutput<typeof CapitalBalanceSchema>

export const GrantCounterpartySchema = v.pipe(
  v.partial(
    v.strictObject({
      accountHolderId: v.pipe(
        v.string(),
        v.description('The identifier of the receiving account holder.'),
      ),
      balanceAccountId: v.pipe(
        v.string(),
        v.description(
          'The identifier of the balance account that belongs to the receiving account holder.',
        ),
      ),
      transferInstrumentId: v.pipe(
        v.string(),
        v.description(
          'The identifier of the transfer instrument that belongs to the legal entity of the account holder.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GrantCounterparty' }),
)

export type GrantCounterparty = v.InferOutput<typeof GrantCounterpartySchema>

export const FeeSchema = v.pipe(
  v.object({ amount: v.pipe(AmountSchema, v.description('Contains the fee amount.')) }),
  v.metadata({ ref: 'Fee' }),
)

export type Fee = v.InferOutput<typeof FeeSchema>

export const RepaymentTermSchema = v.pipe(
  v.strictObject({
    estimatedDays: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The estimated term for repaying the grant, in days.'),
    ),
    maximumDays: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum term for repaying the grant, in days. Only applies when `contractType` is **loan**.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'RepaymentTerm' }),
)

export type RepaymentTerm = v.InferOutput<typeof RepaymentTermSchema>

export const ThresholdRepaymentSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(AmountSchema, v.description('The amount to be repaid on a 30-day basis.')),
  }),
  v.metadata({ ref: 'ThresholdRepayment' }),
)

export type ThresholdRepayment = v.InferOutput<typeof ThresholdRepaymentSchema>

export const RepaymentSchema = v.pipe(
  v.strictObject({
    basisPoints: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The repayment that is deducted daily from incoming net volume, in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).',
      ),
    ),
    term: v.optional(
      v.pipe(
        RepaymentTermSchema,
        v.description('An object containing the details of the configuration for repayment term.'),
      ),
    ),
    threshold: v.optional(
      v.pipe(
        ThresholdRepaymentSchema,
        v.description('An object containing the details of the 30-day repayment threshold.'),
      ),
    ),
  }),
  v.metadata({ ref: 'Repayment' }),
)

export type Repayment = v.InferOutput<typeof RepaymentSchema>

export const CapitalGrantSchema = v.pipe(
  v.strictObject({
    amount: v.optional(
      v.pipe(
        AmountSchema,
        v.description(
          'An object containing the amount of the grant, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
        ),
      ),
    ),
    balances: v.pipe(
      CapitalBalanceSchema,
      v.description('An object containing the details of the existing grant.'),
    ),
    counterparty: v.optional(
      v.pipe(
        GrantCounterpartySchema,
        v.description('An object containing the details of the receiving party of the grant.'),
      ),
    ),
    fee: v.optional(
      v.pipe(
        FeeSchema,
        v.description(
          'An object containing the fee currency and value, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
        ),
      ),
    ),
    grantAccountId: v.pipe(
      v.string(),
      v.description('The identifier of the grant account used for the grant.'),
    ),
    grantOfferId: v.pipe(
      v.string(),
      v.description(
        'The identifier of the grant offer that has been selected and from which the grant details will be used.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The identifier of the grant reference.')),
    repayment: v.optional(
      v.pipe(
        RepaymentSchema,
        v.description('An object containing the details of the 30-day repayment threshold.'),
      ),
    ),
    status: v.pipe(
      v.picklist(['Pending', 'Active', 'Repaid', 'Failed', 'WrittenOff', 'Revoked']),
      v.description(
        'The current status of the grant. Possible values: **Pending**, **Active**, **Repaid**, **WrittenOff**, **Failed**, **Revoked**.',
      ),
    ),
  }),
  v.metadata({ ref: 'CapitalGrant' }),
)

export type CapitalGrant = v.InferOutput<typeof CapitalGrantSchema>

export const GrantInfoCounterpartySchema = v.pipe(
  v.partial(
    v.strictObject({
      balanceAccountId: v.pipe(
        v.string(),
        v.description(
          'The identifier of the balance account that belongs to the receiving account holder.',
        ),
      ),
      transferInstrumentId: v.pipe(
        v.string(),
        v.description(
          'The identifier of the transfer instrument that belongs to the legal entity of the account holder.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GrantInfoCounterparty' }),
)

export type GrantInfoCounterparty = v.InferOutput<typeof GrantInfoCounterpartySchema>

export const CapitalGrantInfoSchema = v.pipe(
  v.strictObject({
    counterparty: v.optional(
      v.pipe(
        GrantInfoCounterpartySchema,
        v.description('An object containing the details of the receiving party of the grant.'),
      ),
    ),
    grantAccountId: v.pipe(
      v.string(),
      v.description('The identifier of the grant account used for the grant.'),
    ),
    grantOfferId: v.pipe(
      v.string(),
      v.description(
        'The identifier of the grant offer that has been selected and from which the grant details will be used.',
      ),
    ),
  }),
  v.metadata({ ref: 'CapitalGrantInfo' }),
)

export type CapitalGrantInfo = v.InferOutput<typeof CapitalGrantInfoSchema>

export const CapitalGrantsSchema = v.pipe(
  v.strictObject({
    grants: v.pipe(
      v.array(CapitalGrantSchema),
      v.description('The unique identifier of the grant.'),
    ),
  }),
  v.metadata({ ref: 'CapitalGrants' }),
)

export type CapitalGrants = v.InferOutput<typeof CapitalGrantsSchema>

export const CardIdentificationSchema = v.pipe(
  v.partial(
    v.strictObject({
      expiryMonth: v.pipe(
        v.pipe(v.string(), v.codePoints(2)),
        v.description(
          'The expiry month of the card.\n\nFormat: two digits. Add a leading zero for single-digit months. For example:\n* 03 = March\n* 11 = November',
        ),
      ),
      expiryYear: v.pipe(
        v.pipe(v.string(), v.codePoints(4)),
        v.description('The expiry year of the card.\n\nFormat: four digits. For example: 2020'),
      ),
      issueNumber: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
        v.description('The issue number of the card. Applies only to some UK debit cards.'),
      ),
      number: v.pipe(
        v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(19)),
        v.description(
          'The card number without any separators.\n\nFor security, the response only includes the last four digits of the card number.',
        ),
      ),
      startMonth: v.pipe(
        v.pipe(v.string(), v.codePoints(2)),
        v.description(
          'The month when the card was issued. Applies only to some UK debit cards.\n\nFormat: two digits. Add a leading zero for single-digit months. For example:\n* 03 = March\n* 11 = November',
        ),
      ),
      startYear: v.pipe(
        v.pipe(v.string(), v.codePoints(4)),
        v.description(
          'The year when the card was issued. Applies only to some UK debit cards.\n\nFormat: four digits. For example: 2020',
        ),
      ),
      storedPaymentMethodId: v.pipe(
        v.string(),
        v.description(
          'The unique [token](/payouts/payout-service/pay-out-to-cards/manage-card-information#save-card-details) created to identify the counterparty.\n\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CardIdentification' }),
)

export type CardIdentification = v.InferOutput<typeof CardIdentificationSchema>

export const CardSchema = v.pipe(
  v.strictObject({
    cardHolder: v.pipe(
      PartyIdentificationSchema,
      v.description('Contains information about the cardholder.'),
    ),
    cardIdentification: v.pipe(
      CardIdentificationSchema,
      v.description('Contains the identification details of the card.'),
    ),
  }),
  v.metadata({ ref: 'Card' }),
)

export type Card = v.InferOutput<typeof CardSchema>

export const ConfirmationTrackingDataSchema = v.pipe(
  v.strictObject({
    status: v.pipe(
      v.picklist(['credited', 'accepted']),
      v.description(
        "The status of the transfer.\n\nPossible values:\n\n - **credited**: the funds are credited to your user's transfer instrument or bank account.- **accepted**: the request is accepted by the integration.",
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('confirmation'), 'confirmation'),
      v.description(
        "The type of the tracking event.\n\nPossible values:\n\n - **confirmation**: the transfer passed Adyen's internal review.",
      ),
    ),
  }),
  v.metadata({ ref: 'ConfirmationTrackingData' }),
)

export type ConfirmationTrackingData = v.InferOutput<typeof ConfirmationTrackingDataSchema>

export const CounterpartyInfoV3Schema = v.pipe(
  v.partial(
    v.strictObject({
      balanceAccountId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
        ),
      ),
      bankAccount: v.pipe(
        BankAccountV3Schema,
        v.description('Contains information about the counterparty bank account.'),
      ),
      card: v.pipe(CardSchema, v.description('Contains information about the counterparty card.')),
      transferInstrumentId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CounterpartyInfoV3' }),
)

export type CounterpartyInfoV3 = v.InferOutput<typeof CounterpartyInfoV3Schema>

export const NameLocationSchema = v.pipe(
  v.partial(
    v.strictObject({
      city: v.pipe(v.string(), v.description('The city where the merchant is located.')),
      country: v.pipe(
        v.string(),
        v.description(
          'The country where the merchant is located in [three-letter country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
        ),
      ),
      countryOfOrigin: v.pipe(
        v.string(),
        v.description(
          'The home country in [three-digit country code](https://en.wikipedia.org/wiki/ISO_3166-1_numeric) format, used for government-controlled merchants such as embassies.',
        ),
      ),
      name: v.pipe(v.string(), v.description("The name of the merchant's shop or service.")),
      rawData: v.pipe(v.string(), v.description('The raw data.')),
      state: v.pipe(v.string(), v.description('The state where the merchant is located.')),
    }),
  ),
  v.metadata({ ref: 'NameLocation' }),
)

export type NameLocation = v.InferOutput<typeof NameLocationSchema>

export const MerchantDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      acquirerId: v.pipe(
        v.string(),
        v.description("The unique identifier of the merchant's acquirer."),
      ),
      mcc: v.pipe(v.string(), v.description('The merchant category code.')),
      merchantId: v.pipe(v.string(), v.description('The unique identifier of the merchant.')),
      nameLocation: v.pipe(
        NameLocationSchema,
        v.description('Contains the name and location of the merchant.'),
      ),
      postalCode: v.pipe(v.string(), v.description('The postal code of the merchant.')),
    }),
  ),
  v.metadata({ ref: 'MerchantData' }),
)

export type MerchantData = v.InferOutput<typeof MerchantDataSchema>

export const CounterpartyV3Schema = v.pipe(
  v.partial(
    v.strictObject({
      balanceAccountId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
        ),
      ),
      bankAccount: v.pipe(
        BankAccountV3Schema,
        v.description('Contains information about the counterparty bank account.'),
      ),
      card: v.pipe(CardSchema, v.description('Contains information about the counterparty card.')),
      merchant: v.pipe(
        MerchantDataSchema,
        v.description('Contains information about the merchant.'),
      ),
      transferInstrumentId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CounterpartyV3' }),
)

export type CounterpartyV3 = v.InferOutput<typeof CounterpartyV3Schema>

export const DirectDebitInformationSchema = v.pipe(
  v.partial(
    v.strictObject({
      dateOfSignature: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date when the direct debit mandate was accepted by your user, in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format.',
        ),
      ),
      dueDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("The date when the funds are deducted from your user's balance account."),
      ),
      mandateId: v.pipe(
        v.string(),
        v.description('Your unique identifier for the direct debit mandate.'),
      ),
      sequenceType: v.pipe(
        v.string(),
        v.description(
          "Identifies the direct debit transfer's type.\nPossible values: **OneOff**, **First**, **Recurring**, **Final**.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DirectDebitInformation' }),
)

export type DirectDebitInformation = v.InferOutput<typeof DirectDebitInformationSchema>

export const EstimationTrackingDataSchema = v.pipe(
  v.strictObject({
    estimatedArrivalTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The estimated time the beneficiary should have access to the funds.'),
    ),
    type: v.pipe(
      v.optional(v.literal('estimation'), 'estimation'),
      v.description(
        'The type of tracking event. \n\nPossible values: \n\n- **estimation**: the estimated date and time of when the funds will be credited has been determined.',
      ),
    ),
  }),
  v.metadata({ ref: 'EstimationTrackingData' }),
)

export type EstimationTrackingData = v.InferOutput<typeof EstimationTrackingDataSchema>

export const ExecutionDateSchema = v.pipe(
  v.partial(
    v.strictObject({
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date when the transfer will be processed. This date must be:\n* Within 30 days of the current date.\n* In the [ISO 8601 format](https://www.iso.org/iso-8601-date-and-time-format.html) **YYYY-MM-DD**. For example: 2025-01-31',
        ),
      ),
      timezone: v.pipe(
        v.string(),
        v.description(
          'The timezone that applies to the execution date. Use a timezone identifier from the [tz database](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).\n\nExample: **America/Los_Angeles**.\n Default value: **Europe/Amsterdam**.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ExecutionDate' }),
)

export type ExecutionDate = v.InferOutput<typeof ExecutionDateSchema>

export const ExternalReasonSchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.pipe(v.string(), v.description('The reason code.')),
      description: v.pipe(v.string(), v.description('The description of the reason code.')),
      namespace: v.pipe(v.string(), v.description('The namespace for the reason code.')),
    }),
  ),
  v.metadata({ ref: 'ExternalReason' }),
)

export type ExternalReason = v.InferOutput<typeof ExternalReasonSchema>

export const LinkSchema = v.pipe(
  v.partial(
    v.strictObject({ href: v.pipe(v.string(), v.description('The link to the resource.')) }),
  ),
  v.metadata({ ref: 'Link' }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const LinksSchema = v.pipe(
  v.partial(
    v.strictObject({
      next: v.pipe(LinkSchema, v.description('Contains a link to the next page.')),
      prev: v.pipe(LinkSchema, v.description('Contains a link to the previous page.')),
    }),
  ),
  v.metadata({ ref: 'Links' }),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const ResourceReferenceSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(v.string(), v.description('The description of the resource.')),
      id: v.pipe(v.string(), v.description('The unique identifier of the resource.')),
      reference: v.pipe(v.string(), v.description('The reference for the resource.')),
    }),
  ),
  v.metadata({ ref: 'ResourceReference' }),
)

export type ResourceReference = v.InferOutput<typeof ResourceReferenceSchema>

export const InternalCategoryDataSchema = v.pipe(
  v.strictObject({
    modificationMerchantReference: v.optional(
      v.pipe(
        v.string(),
        v.description("The capture's merchant reference included in the transfer."),
      ),
    ),
    modificationPspReference: v.optional(
      v.pipe(v.string(), v.description('The capture reference included in the transfer.')),
    ),
    type: v.pipe(v.optional(v.literal('internal'), 'internal'), v.description('**internal**')),
  }),
  v.metadata({ ref: 'InternalCategoryData' }),
)

export type InternalCategoryData = v.InferOutput<typeof InternalCategoryDataSchema>

export const RelayedAuthorisationDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Contains key-value pairs of your references and descriptions, for example, `customId`:`your-own-custom-field-12345`.',
        ),
      ),
      reference: v.pipe(
        v.string(),
        v.description('Your reference for the relayed authorisation data.'),
      ),
    }),
  ),
  v.metadata({ ref: 'RelayedAuthorisationData' }),
)

export type RelayedAuthorisationData = v.InferOutput<typeof RelayedAuthorisationDataSchema>

export const ThreeDSecureSchema = v.pipe(
  v.partial(
    v.strictObject({
      acsTransactionId: v.pipe(
        v.string(),
        v.description('The transaction identifier for the Access Control Server'),
      ),
    }),
  ),
  v.metadata({ ref: 'ThreeDSecure' }),
)

export type ThreeDSecure = v.InferOutput<typeof ThreeDSecureSchema>

export const TransferNotificationValidationFactSchema = v.pipe(
  v.partial(
    v.strictObject({
      result: v.pipe(v.string(), v.description('The evaluation result of the validation fact.')),
      type: v.pipe(v.string(), v.description('The type of the validation fact.')),
    }),
  ),
  v.metadata({ ref: 'TransferNotificationValidationFact' }),
)

export type TransferNotificationValidationFact = v.InferOutput<
  typeof TransferNotificationValidationFactSchema
>

export const IssuedCardSchema = v.pipe(
  v.strictObject({
    authorisationType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The authorisation type. For example, **defaultAuthorisation**, **preAuthorisation**, **finalAuthorisation**',
        ),
      ),
    ),
    networkVariant: v.optional(
      v.pipe(
        v.picklist(['maestro_us', 'mastercard', 'visa']),
        v.description(
          'The card variant associated with the payment network used to route or process the transaction. For single-network cards, this matches the `brandVariant`. For US dual-network cards routed over an alternate network, this value reflects the specific tier or sub-type under that processing network.',
        ),
      ),
    ),
    panEntryMode: v.optional(
      v.pipe(
        v.picklist(['chip', 'cof', 'contactless', 'ecommerce', 'magstripe', 'manual', 'token']),
        v.description(
          'Indicates the method used for entering the PAN to initiate a transaction.\n\nPossible values: **manual**, **chip**, **magstripe**, **contactless**, **cof**, **ecommerce**, **token**.',
        ),
      ),
    ),
    processingType: v.optional(
      v.pipe(
        v.picklist([
          'atmWithdraw',
          'balanceInquiry',
          'ecommerce',
          'moto',
          'pos',
          'purchaseWithCashback',
          'recurring',
          'token',
        ]),
        v.description(
          'Contains information about how the payment was processed.\n\nPossible values: **atmWithdraw**, **balanceInquiry**, **ecommerce**, **moto**, **pos**, **purchaseWithCashback**, **recurring**, **token**.',
        ),
      ),
    ),
    relayedAuthorisationData: v.optional(
      v.pipe(
        RelayedAuthorisationDataSchema,
        v.description(
          'If you are using relayed authorisation, this object contains information from the relayed authorisation response from your server.',
        ),
      ),
    ),
    schemeTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The identifier of the original payment. This ID is provided by the scheme and can be alphanumeric or numeric, depending on the scheme. The `schemeTraceID` should refer to an original `schemeUniqueTransactionID` provided in an earlier payment (not necessarily processed by Adyen). A `schemeTraceId` is typically available for authorization adjustments or recurring payments.',
        ),
      ),
    ),
    schemeUniqueTransactionId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique identifier created by the scheme. This ID can be alphanumeric or numeric depending on the scheme.',
        ),
      ),
    ),
    threeDSecure: v.optional(
      v.pipe(
        ThreeDSecureSchema,
        v.description('The data of the result from the 3DS authentication.'),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('issuedCard'), 'issuedCard'),
      v.description('**issuedCard**'),
    ),
    validationFacts: v.optional(
      v.pipe(
        v.array(TransferNotificationValidationFactSchema),
        v.description(
          'The evaluation of the validation facts. See [validation checks](https://docs.adyen.com/issuing/validation-checks) for more information.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'IssuedCard' }),
)

export type IssuedCard = v.InferOutput<typeof IssuedCardSchema>

export const PlatformPaymentSchema = v.pipe(
  v.strictObject({
    modificationMerchantReference: v.optional(
      v.pipe(
        v.string(),
        v.description("The capture's merchant reference included in the transfer."),
      ),
    ),
    modificationPspReference: v.optional(
      v.pipe(v.string(), v.description('The capture reference included in the transfer.')),
    ),
    paymentMerchantReference: v.optional(
      v.pipe(
        v.string(),
        v.description("The payment's merchant reference included in the transfer."),
      ),
    ),
    platformPaymentType: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "Specifies the nature of the transfer. This parameter helps categorize transfers so you can reconcile transactions at a later time, using the Balance Platform Accounting Report for [marketplaces](https://docs.adyen.com/marketplaces/reports-and-fees/balance-platform-accounting-report/) or [platforms](https://docs.adyen.com/platforms/reports-and-fees/balance-platform-accounting-report/).\n\nPossible values:\n\n* **AcquiringFees**: The acquiring fee (the aggregated amount of interchange and scheme fee) incurred on a transaction.\n\n* **AdyenCommission**: The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing).\n\n* **AdyenFees**: All transaction fees due to Adyen. This is the aggregated amount of Adyen's commission and markup.\n\n* **AdyenMarkup**: The transaction fee due to Adyen under [Interchange++ pricing](https://www.adyen.com/pricing).\n\n* **BalanceAccount**: The amount booked to your user after the deduction of the relevant fees.\n\n* **Commission**: Your platform's or marketplace's commission on a transaction.\n\n* **DCCPlatformCommission**: **deprecated** The Dynamic Currency Conversion (DCC) fee on a transaction.\n\n* **DCCMarkup**: The Dynamic Currency Conversion (DCC) fee on a transaction.\n\n* **Interchange**: The interchange fee (fee paid to the issuer) incurred on a transaction.\n\n* **PaymentFee**: The aggregated amount of all transaction fees.\n\n* **Remainder**: The leftover amount after currency conversion.\n\n* **SchemeFee**: The scheme fee incurred on a transaction.\n\n* **Surcharge**: The surcharge paid by the customer on a transaction.\n\n* **Tip**: The tip paid by the customer.\n\n* **TopUp**: An incoming transfer to top up your user's balance account.\n\n* **VAT**: The value-added tax charged on the payment.",
        ),
      ),
    ),
    pspPaymentReference: v.optional(
      v.pipe(v.string(), v.description('The payment reference included in the transfer.')),
    ),
    type: v.pipe(
      v.optional(v.literal('platformPayment'), 'platformPayment'),
      v.description('**platformPayment**'),
    ),
  }),
  v.metadata({ ref: 'PlatformPayment' }),
)

export type PlatformPayment = v.InferOutput<typeof PlatformPaymentSchema>

export const TransferNotificationMerchantDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      acquirerId: v.pipe(
        v.string(),
        v.description("The unique identifier of the merchant's acquirer."),
      ),
      city: v.pipe(v.string(), v.description('The city where the merchant is located.')),
      country: v.pipe(v.string(), v.description('The country where the merchant is located.')),
      countryCode: v.pipe(
        v.string(),
        v.description(
          "The two-character country code of the merchant's location, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
        ),
      ),
      mcc: v.pipe(v.string(), v.description('The merchant category code.')),
      merchantId: v.pipe(v.string(), v.description('The unique identifier of the merchant.')),
      name: v.pipe(v.string(), v.description("The name of the merchant's shop or service.")),
      postalCode: v.pipe(v.string(), v.description('The postal code of the merchant.')),
    }),
  ),
  v.metadata({ ref: 'TransferNotificationMerchantData' }),
)

export type TransferNotificationMerchantData = v.InferOutput<
  typeof TransferNotificationMerchantDataSchema
>

export const TransferNotificationCounterPartySchema = v.pipe(
  v.partial(
    v.strictObject({
      balanceAccountId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
        ),
      ),
      bankAccount: v.pipe(
        BankAccountV3Schema,
        v.description('Contains information about the counterparty bank account.'),
      ),
      card: v.pipe(CardSchema, v.description('Contains information about the counterparty card.')),
      merchant: v.pipe(
        TransferNotificationMerchantDataSchema,
        v.description('Contains information about the merchant.'),
      ),
      transferInstrumentId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferNotificationCounterParty' }),
)

export type TransferNotificationCounterParty = v.InferOutput<
  typeof TransferNotificationCounterPartySchema
>

export const InterchangeDataSchema = v.pipe(
  v.strictObject({
    interchangeAmount: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The currency and value of the adjusted interchange fee.'),
      ),
    ),
    interchangeRateIndicator: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A 3-character alphanumeric code assigned by Visa that identifies the specific interchange reimbursement program a transaction qualified for. The code is assigned based on the card type, entry mode, and security data provided.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('interchangeData'), 'interchangeData'),
      v.description(
        'The type of events data. \n\nPossible values: \n\n - **interchangeData**: information about the interchange fee applied to a transaction.',
      ),
    ),
  }),
  v.metadata({ ref: 'InterchangeData' }),
)

export type InterchangeData = v.InferOutput<typeof InterchangeDataSchema>

export const IssuingTransactionDataSchema = v.pipe(
  v.strictObject({
    captureCycleId: v.optional(
      v.pipe(v.string(), v.description('captureCycleId associated with transfer event.')),
    ),
    type: v.pipe(
      v.optional(v.literal('issuingTransactionData'), 'issuingTransactionData'),
      v.description(
        'The type of events data. \n\nPossible values: \n\n - **issuingTransactionData**: issuing transaction data',
      ),
    ),
  }),
  v.metadata({ ref: 'IssuingTransactionData' }),
)

export type IssuingTransactionData = v.InferOutput<typeof IssuingTransactionDataSchema>

export const LodgingSchema = v.pipe(
  v.partial(
    v.strictObject({
      checkInDate: v.pipe(v.string(), v.description('The check-in date.')),
      numberOfNights: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of nights the room is booked for.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Lodging' }),
)

export type Lodging = v.InferOutput<typeof LodgingSchema>

export const MerchantPurchaseDataSchema = v.pipe(
  v.strictObject({
    airline: v.optional(v.pipe(AirlineSchema, v.description('Airline information.'))),
    lodging: v.optional(v.pipe(v.array(LodgingSchema), v.description('Lodging information.'))),
    type: v.pipe(
      v.optional(v.literal('merchantPurchaseData'), 'merchantPurchaseData'),
      v.description(
        'The type of events data. \n\nPossible values: \n\n - **merchantPurchaseData**: merchant purchase data',
      ),
    ),
  }),
  v.metadata({ ref: 'MerchantPurchaseData' }),
)

export type MerchantPurchaseData = v.InferOutput<typeof MerchantPurchaseDataSchema>

export const ModificationSchema = v.pipe(
  v.partial(
    v.strictObject({
      direction: v.pipe(v.string(), v.description('The direction of the money movement.')),
      id: v.pipe(v.string(), v.description('Our reference for the modification.')),
      reference: v.pipe(
        v.string(),
        v.description('Your reference for the modification, used internally within your platform.'),
      ),
      status: v.pipe(
        v.picklist([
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
        ]),
        v.description('The status of the transfer event.'),
      ),
      type: v.pipe(v.string(), v.description('The type of transfer modification.')),
    }),
  ),
  v.metadata({ ref: 'Modification' }),
)

export type Modification = v.InferOutput<typeof ModificationSchema>

export const UKFpsTracingDataSchema = v.pipe(
  v.strictObject({
    fpid: v.pipe(
      v.string(),
      v.description(
        'The FPS trace number. This is a unique identifier assigned to transfers processed by [FPS](https://www.bankofengland.co.uk/payment-systems/services/faster-payments-service).',
      ),
    ),
    type: v.pipe(v.optional(v.literal('ukFps'), 'ukFps'), v.description('**ukFps**')),
  }),
  v.metadata({ ref: 'UKFpsTracingData' }),
)

export type UKFpsTracingData = v.InferOutput<typeof UKFpsTracingDataSchema>

export const USAchTracingDataSchema = v.pipe(
  v.strictObject({
    traceNumber: v.pipe(
      v.string(),
      v.description(
        'The ACH trace number. This is a unique 15-digit identifier assigned to transfers processed by [ACH](https://fiscal.treasury.gov/payments-from-government/automated-clearing-house-ach).',
      ),
    ),
    type: v.pipe(v.optional(v.literal('usAch'), 'usAch'), v.description('**usAch**')),
  }),
  v.metadata({ ref: 'USAchTracingData' }),
)

export type USAchTracingData = v.InferOutput<typeof USAchTracingDataSchema>

export const InternalReviewTrackingDataSchema = v.pipe(
  v.strictObject({
    reason: v.optional(
      v.pipe(
        v.literal('refusedForRegulatoryReasons'),
        v.description(
          "The reason why the transfer failed Adyen's internal review. \n\nPossible values:\n\n- **refusedForRegulatoryReasons**: the transfer does not comply with Adyen's risk policy. For more information, [contact the Support Team](https://www.adyen.help/hc/en-us/requests/new). ",
        ),
      ),
    ),
    status: v.pipe(
      v.picklist(['pending', 'failed']),
      v.description(
        "The status of the transfer.\n\nPossible values:\n\n - **pending**: the transfer is under internal review by Adyen.\n\n- **failed**: the transfer failed Adyen's internal review. For details, see `reason`.\n\n",
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('internalReview'), 'internalReview'),
      v.description(
        "The type of tracking event. \n\nPossible values: \n\n - **internalReview**: the transfer was flagged because it does not comply with Adyen's risk policy.",
      ),
    ),
  }),
  v.metadata({ ref: 'InternalReviewTrackingData' }),
)

export type InternalReviewTrackingData = v.InferOutput<typeof InternalReviewTrackingDataSchema>

export const TransferEventSchema = v.pipe(
  v.partial(
    v.strictObject({
      amount: v.pipe(
        AmountSchema,
        v.description(
          'The original journal amount. Only applicable for [issuing](https://docs.adyen.com/issuing/) integrations.',
        ),
      ),
      amountAdjustments: v.pipe(
        v.array(AmountAdjustmentSchema),
        v.description(
          'The amount adjustments in this transfer. Only applicable for [issuing](https://docs.adyen.com/issuing/) integrations.',
        ),
      ),
      arn: v.pipe(
        v.string(),
        v.description(
          'Scheme unique arn identifier useful for tracing captures, chargebacks, refunds, etc.',
        ),
      ),
      bookingDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the transfer request was sent.'),
      ),
      estimatedArrivalTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The estimated time when the beneficiary should have access to the funds.'),
      ),
      eventsData: v.pipe(
        v.array(
          v.union([
            v.intersect([InterchangeDataSchema, v.object({ type: v.literal('interchangeData') })]),
            v.intersect([
              IssuingTransactionDataSchema,
              v.object({ type: v.literal('issuingTransactionData') }),
            ]),
            v.intersect([
              MerchantPurchaseDataSchema,
              v.object({ type: v.literal('merchantPurchaseData') }),
            ]),
          ]),
        ),
        v.description('A list of event data.'),
      ),
      externalReason: v.pipe(
        ExternalReasonSchema,
        v.description('The external reason for the transfer status.'),
      ),
      id: v.pipe(v.string(), v.description('The unique identifier of the transfer event.')),
      modification: v.pipe(
        ModificationSchema,
        v.description(
          'The payment modification. Only applicable for [returned internal transfers](https://docs.adyen.com/platforms/internal-fund-transfers/internal-transfer-webhooks/#returned-internal-transfer).',
        ),
      ),
      mutations: v.pipe(
        v.array(BalanceMutationSchema),
        v.description('The list of balance mutations per event.'),
      ),
      originalAmount: v.pipe(
        AmountSchema,
        v.description(
          'The amount in the original currency. Only applicable for [issuing](https://docs.adyen.com/issuing/) integrations. ',
        ),
      ),
      reason: v.pipe(
        v.picklist([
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
        ]),
        v.description('The reason for the transfer status.'),
      ),
      status: v.pipe(
        v.picklist([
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
        ]),
        v.description('The status of the transfer event.'),
      ),
      tracingData: v.pipe(
        v.union([
          v.intersect([UKFpsTracingDataSchema, v.object({ type: v.literal('ukFps') })]),
          v.intersect([USAchTracingDataSchema, v.object({ type: v.literal('usAch') })]),
        ]),
        v.description('Additional tracing information for the tracing event.'),
      ),
      trackingData: v.pipe(
        v.union([
          v.intersect([
            ConfirmationTrackingDataSchema,
            v.object({ type: v.literal('confirmation') }),
          ]),
          v.intersect([EstimationTrackingDataSchema, v.object({ type: v.literal('estimation') })]),
          v.intersect([
            InternalReviewTrackingDataSchema,
            v.object({ type: v.literal('internalReview') }),
          ]),
        ]),
        v.description('Additional information for the tracking event.'),
      ),
      transactionId: v.pipe(
        v.string(),
        v.description(
          'The id of the transaction that is related to this accounting event. Only sent for events of type **accounting** where the balance changes.',
        ),
      ),
      type: v.pipe(
        v.picklist(['accounting', 'tracing', 'tracking']),
        v.description(
          'The type of the transfer event. Possible values: **accounting**, **tracing**, **tracking**.',
        ),
      ),
      updateDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the tracking status was updated.'),
      ),
      valueDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date when the funds are expected to be deducted from or credited to the balance account. This date can be in either the past or future.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferEvent' }),
)

export type TransferEvent = v.InferOutput<typeof TransferEventSchema>

export const NetworkReasonSchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.pipe(
        v.string(),
        v.description(
          'The network-specific reason code. Use `namespace` to identify the code set.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('A human-readable description of the reason code.'),
      ),
      namespace: v.pipe(
        v.picklist([
          'iso8583ResponseCode',
          'ukFpsRejectionCode',
          'ukFpsReturnReasonCode',
          'usAchCorrectionReasonCode',
          'usAchReturnReasonCode',
        ]),
        v.description(
          'The category of codes that `code` belongs to. The `namespace` identifies the payment network and the type of reason\n\nPossible values:\n*  **ukFpsRejectionCode** : Reason code for a rejected Faster Payments transfer.\n*  **ukFpsReturnReasonCode** : Reason code for a returned Faster Payments transfer.\n*  **usAchReturnReasonCode** : Reason code for a returned ACH transfer.\n*  **usAchCorrectionReasonCode** : Reason code for an ACH Notification of Change.\n*  **iso8583ResponseCode** : ISO 8583 response code for a card transfer.\n\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'NetworkReason' }),
)

export type NetworkReason = v.InferOutput<typeof NetworkReasonSchema>

export const PaymentInstrumentSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(v.string(), v.description('The description of the resource.')),
      id: v.pipe(v.string(), v.description('The unique identifier of the resource.')),
      reference: v.pipe(v.string(), v.description('The reference for the resource.')),
      tokenType: v.pipe(
        v.string(),
        v.description('The type of wallet that the network token is associated with.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentInstrument' }),
)

export type PaymentInstrument = v.InferOutput<typeof PaymentInstrumentSchema>

export const TransferReviewSchema = v.pipe(
  v.partial(
    v.strictObject({
      numberOfApprovalsRequired: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Shows the number of [approvals](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) required to process the transfer.',
        ),
      ),
      scaOnApproval: v.pipe(
        v.picklist(['completed', 'notApplicable', 'required']),
        v.description(
          'Shows the status of the Strong Customer Authentication (SCA) process.\n\nPossible values: **required**, **notApplicable**.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferReview' }),
)

export type TransferReview = v.InferOutput<typeof TransferReviewSchema>

export const TransactionRuleReferenceSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(v.string(), v.description('The description of the resource.')),
      id: v.pipe(v.string(), v.description('The unique identifier of the resource.')),
      outcomeType: v.pipe(v.string(), v.description('The outcome type of the rule.')),
      reference: v.pipe(v.string(), v.description('The reference for the resource.')),
      score: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The transaction score determined by the rule. Returned only when `outcomeType` is **scoreBased**.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TransactionRuleReference' }),
)

export type TransactionRuleReference = v.InferOutput<typeof TransactionRuleReferenceSchema>

export const TransactionRuleSourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.string(), v.description('ID of the resource, when applicable.')),
      type: v.pipe(
        v.string(),
        v.description(
          'Indicates the type of resource for which the transaction rule is defined.\n\nPossible values:\n\n * **PaymentInstrumentGroup**\n\n* **PaymentInstrument**\n\n* **BalancePlatform**\n\n* **EntityUsageConfiguration**\n\n* **PlatformRule**: The transaction rule is a platform-wide rule imposed by Adyen.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TransactionRuleSource' }),
)

export type TransactionRuleSource = v.InferOutput<typeof TransactionRuleSourceSchema>

export const TransactionEventViolationSchema = v.pipe(
  v.partial(
    v.strictObject({
      reason: v.pipe(
        v.string(),
        v.description('An explanation about why the transaction rule failed.'),
      ),
      transactionRule: v.pipe(
        TransactionRuleReferenceSchema,
        v.description('Contains information about the transaction rule.'),
      ),
      transactionRuleSource: v.pipe(
        TransactionRuleSourceSchema,
        v.description(
          'Contains information about the resource to which the transaction rule applies.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TransactionEventViolation' }),
)

export type TransactionEventViolation = v.InferOutput<typeof TransactionEventViolationSchema>

export const TransactionRulesResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      advice: v.pipe(v.string(), v.description('The advice given by the Risk analysis.')),
      allHardBlockRulesPassed: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the transaction passed the evaluation for all hardblock rules',
        ),
      ),
      score: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The score of the Risk analysis.'),
      ),
      triggeredTransactionRules: v.pipe(
        v.array(TransactionEventViolationSchema),
        v.description('Array containing all the transaction rules that the transaction triggered.'),
      ),
    }),
  ),
  v.metadata({ ref: 'TransactionRulesResult' }),
)

export type TransactionRulesResult = v.InferOutput<typeof TransactionRulesResultSchema>

export const FundingInstrumentSchema = v.pipe(
  v.partial(
    v.strictObject({
      cardIdentification: v.pipe(
        CardIdentificationSchema,
        v.description(
          'Card details used for the transfer, such as the Primary Account Number (PAN) or stored payment method ID. Required if `sourceOfFunds` is **DEBIT**. Provide either:\n - `storedPaymentMethodId` or \n - `expiryMonth`, `expiryYear`, and `number`.',
        ),
      ),
      networkPaymentReference: v.pipe(
        v.string(),
        v.description(
          'The unique reference assigned by the card network for the pay-in transaction.',
        ),
      ),
      reference: v.pipe(
        v.string(),
        v.description(
          'Your internal reference that identifies this funding instrument. Required if `sourceOfFunds` is **DEPOSIT_ACCOUNT**.',
        ),
      ),
      sourceOfFunds: v.pipe(
        v.picklist(['DEBIT', 'DEPOSIT_ACCOUNT']),
        v.description(
          'Indicates where the funds used for the transfer originated. Possible values are:\n- **DEBIT** for card-to-card transfers.\n- **DEPOSIT_ACCOUNT** for wallet-to-card transfers.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'FundingInstrument' }),
)

export type FundingInstrument = v.InferOutput<typeof FundingInstrumentSchema>

export const UltimatePartyIdentificationSchema = v.pipe(
  v.strictObject({
    address: v.optional(
      v.pipe(AddressSchema, v.description('The address of the bank account or card owner.')),
    ),
    dateOfBirth: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date of birth of the individual in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format. For example, **YYYY-MM-DD**.\n\nAllowed only when `type` is **individual**.',
        ),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(254)),
        v.description(
          'The email address of the organization or individual. Maximum length: 254 characters.',
        ),
      ),
    ),
    firstName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The first name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
        ),
      ),
    ),
    fullName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The full name of the entity that owns the bank account or card.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.\n\nRequired when `category` is **bank**.',
        ),
      ),
    ),
    fundingInstrument: v.optional(
      v.pipe(
        FundingInstrumentSchema,
        v.description('Details of the card or token used to fund the pay-in transaction.'),
      ),
    ),
    lastName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The last name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
        ),
      ),
    ),
    reference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(150)),
        v.description(
          "A unique reference to identify the party or counterparty involved in the transfer. For example, your client's unique wallet or payee ID.\n\nRequired when you include `cardIdentification.storedPaymentMethodId`.",
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.picklist(['individual', 'organization', 'unknown']), 'unknown'),
      v.description(
        'The type of entity that owns the bank account or card.\n\nPossible values: **individual**, **organization**, or **unknown**.\n\nRequired when `category` is **card**. In this case, the value must be **individual**.',
      ),
    ),
    url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The URL of the organization or individual. Maximum length: 255 characters.'),
      ),
    ),
  }),
  v.metadata({ ref: 'UltimatePartyIdentification' }),
)

export type UltimatePartyIdentification = v.InferOutput<typeof UltimatePartyIdentificationSchema>

export const TransferDataSchema = v.pipe(
  v.strictObject({
    accountHolder: v.optional(
      v.pipe(
        ResourceReferenceSchema,
        v.description(
          'The account holder associated with the balance account involved in the transfer.',
        ),
      ),
    ),
    amount: v.pipe(AmountSchema, v.description('The amount of the transfer.')),
    balanceAccount: v.optional(
      v.pipe(
        ResourceReferenceSchema,
        v.description('Contains information about the balance account involved in the transfer.'),
      ),
    ),
    balancePlatform: v.optional(
      v.pipe(v.string(), v.description('The unique identifier of the balance platform.')),
    ),
    balances: v.optional(
      v.pipe(
        v.array(BalanceMutationSchema),
        v.description('The list of the latest balance statuses in the transfer.'),
      ),
    ),
    category: v.pipe(
      v.picklist([
        'bank',
        'card',
        'grants',
        'interest',
        'internal',
        'issuedCard',
        'platformPayment',
        'topUp',
      ]),
      v.description(
        'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **grants**: A transfer related to a capital grant, such as a disbursement or a repayment.\n\n- **interest**: A transfer that settles accrued [interest](https://docs.adyen.com/business-accounts/earn-returns) on a business account.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
      ),
    ),
    categoryData: v.optional(
      v.pipe(
        v.union([
          v.intersect([BankCategoryDataSchema, v.object({ type: v.literal('bank') })]),
          v.intersect([InternalCategoryDataSchema, v.object({ type: v.literal('internal') })]),
          v.intersect([IssuedCardSchema, v.object({ type: v.literal('issuedCard') })]),
          v.intersect([PlatformPaymentSchema, v.object({ type: v.literal('platformPayment') })]),
        ]),
        v.description('The relevant data according to the transfer category.'),
      ),
    ),
    counterparty: v.optional(
      v.pipe(
        TransferNotificationCounterPartySchema,
        v.description('The other party in the transfer.'),
      ),
    ),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the transfer was created, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
        ),
      ),
    ),
    creationDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
        ),
      ),
    ),
    directDebitInformation: v.optional(
      v.pipe(DirectDebitInformationSchema, v.description('The details of the direct debit.')),
    ),
    direction: v.optional(
      v.pipe(
        v.picklist(['incoming', 'outgoing']),
        v.description(
          'The direction of the transfer.\n\nPossible values: **incoming**, **outgoing**.',
        ),
      ),
    ),
    eventId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the latest transfer event. Included only when the `category` is **issuedCard**.',
        ),
      ),
    ),
    events: v.optional(
      v.pipe(
        v.array(TransferEventSchema),
        v.description('The list of events leading up to the current status of the transfer.'),
      ),
    ),
    executionDate: v.optional(
      v.pipe(
        ExecutionDateSchema,
        v.description(
          'Contains information about the date when the transfer will be processed. The execution date must be within 30 days of the current date.\n\nUntil the execution date:\n- The `status` of the transfer remains as **received**.\n- The `reason` of the transfer remains as **pending**.\n\n',
        ),
      ),
    ),
    externalReason: v.optional(
      v.pipe(ExternalReasonSchema, v.description('The external reason of this transfer.')),
    ),
    id: v.optional(v.pipe(v.string(), v.description('The ID of the resource.'))),
    networkReason: v.optional(
      v.pipe(
        NetworkReasonSchema,
        v.description(
          'Contains information that explains why the transfer was rejected or returned by the network.',
        ),
      ),
    ),
    paymentInstrument: v.optional(
      v.pipe(
        PaymentInstrumentSchema,
        v.description('Contains information about the payment instrument used in the transfer.'),
      ),
    ),
    reason: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description('Additional information about the status of the transfer.'),
      ),
    ),
    reference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(80)),
        v.description(
          "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
        ),
      ),
    ),
    referenceForBeneficiary: v.optional(
      v.pipe(
        v.string(),
        v.description(
          ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both the source and recipient of funds.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.The maximum length depends on the `category`.\n\n - **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
        ),
      ),
    ),
    review: v.optional(
      v.pipe(
        TransferReviewSchema,
        v.description('Contains status updates related to additional reviews.'),
      ),
    ),
    sequenceNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The sequence number of the transfer webhook. The numbers start from 1 and increase with each new webhook for a specific transfer.\n\nThe sequence number can help you restore the correct sequence of events even if they arrive out of order.',
        ),
      ),
    ),
    status: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The result of the transfer.\n\nFor example:\n\n- **received**: an outgoing transfer request is created.\n- **refused**: the transfer request is rejected by Adyen for one of the following reasons:\n  - Transfer limit exceeded.\n  - Transaction rule requirements violated.\n- **authorised**: the transfer request is authorized and the funds are reserved.\n- **booked**: the funds are deducted from your user's balance account.\n - **failed**: the transfer is rejected by the counterparty's bank.\n- **returned**: the transfer is returned by the counterparty's bank.",
      ),
    ),
    tracing: v.optional(
      v.pipe(
        v.union([
          v.intersect([UKFpsTracingDataSchema, v.object({ type: v.literal('ukFps') })]),
          v.intersect([USAchTracingDataSchema, v.object({ type: v.literal('usAch') })]),
        ]),
        v.description(
          'Contains information for tracing the transfer after Adyen forwards it to the network.',
        ),
      ),
    ),
    tracking: v.optional(
      v.pipe(
        v.union([
          v.intersect([
            ConfirmationTrackingDataSchema,
            v.object({ type: v.literal('confirmation') }),
          ]),
          v.intersect([EstimationTrackingDataSchema, v.object({ type: v.literal('estimation') })]),
          v.intersect([
            InternalReviewTrackingDataSchema,
            v.object({ type: v.literal('internalReview') }),
          ]),
        ]),
        v.description('The latest tracking information of the transfer.'),
      ),
    ),
    transactionRulesResult: v.optional(
      v.pipe(
        TransactionRulesResultSchema,
        v.description('Contains the results of the evaluation of the transaction rules.'),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The type of transfer or transaction. For example, **refund**, **payment**, **internalTransfer**, **bankTransfer**.',
        ),
      ),
    ),
    ultimateParty: v.optional(
      v.pipe(
        UltimatePartyIdentificationSchema,
        v.description('The ultimate sender of the funds of the transfer (ultimate debtor).'),
      ),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'TransferData' }),
)

export type TransferData = v.InferOutput<typeof TransferDataSchema>

export const FindTransfersResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      _links: v.pipe(
        LinksSchema,
        v.description('Contains links to the next and previous page whenever applicable.'),
      ),
      data: v.pipe(
        v.array(TransferDataSchema),
        v.description('Contains the transfers that match the query parameters.'),
      ),
    }),
  ),
  v.metadata({ ref: 'FindTransfersResponse' }),
)

export type FindTransfersResponse = v.InferOutput<typeof FindTransfersResponseSchema>

export const InvalidFieldSchema = v.pipe(
  v.object({
    message: v.pipe(v.string(), v.description('Description of the validation error.')),
    name: v.pipe(v.string(), v.description('The field that has an invalid value.')),
    value: v.pipe(v.string(), v.description('The invalid value.')),
  }),
  v.metadata({ ref: 'InvalidField' }),
)

export type InvalidField = v.InferOutput<typeof InvalidFieldSchema>

export const JSONObjectSchema = v.pipe(v.object({}), v.metadata({ ref: 'JSONObject' }))

export type JSONObject = v.InferOutput<typeof JSONObjectSchema>

export const RestServiceErrorSchema = v.pipe(
  v.strictObject({
    detail: v.pipe(
      v.string(),
      v.description('A human-readable explanation specific to this occurrence of the problem.'),
    ),
    errorCode: v.pipe(v.string(), v.description('A code that identifies the problem type.')),
    instance: v.optional(
      v.pipe(
        v.string(),
        v.description('A unique URI that identifies the specific occurrence of the problem.'),
      ),
    ),
    invalidFields: v.optional(
      v.pipe(
        v.array(InvalidFieldSchema),
        v.description('Detailed explanation of each validation error, when applicable.'),
      ),
    ),
    requestId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A unique reference for the request, essentially the same as `pspReference`.',
        ),
      ),
    ),
    response: v.optional(v.pipe(JSONObjectSchema, v.description('JSON response payload.'))),
    status: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The HTTP status code.'),
    ),
    title: v.pipe(
      v.string(),
      v.description('A short, human-readable summary of the problem type.'),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
      ),
    ),
  }),
  v.metadata({ ref: 'RestServiceError' }),
)

export type RestServiceError = v.InferOutput<typeof RestServiceErrorSchema>

export const ReturnTransferRequestSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(
      AmountSchema,
      v.description('Contains information about the amount to be returned.'),
    ),
    reference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(80)),
        v.description(
          'Your internal reference for the return. If you don\'t provide this in the request, Adyen generates a unique reference. This reference is used in all communication with you about the instruction status.\n\nWe recommend using a unique value per instruction.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\n',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ReturnTransferRequest' }),
)

export type ReturnTransferRequest = v.InferOutput<typeof ReturnTransferRequestSchema>

export const ReturnTransferResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.string(), v.description('The unique identifier of the return.')),
      reference: v.pipe(v.string(), v.description('Your internal reference for the return.')),
      status: v.pipe(
        v.picklist(['Authorised', 'Declined']),
        v.description(
          'The resulting status of the return.\n\nPossible values: **Authorised**, **Declined**.',
        ),
      ),
      transferId: v.pipe(
        v.string(),
        v.description('The unique identifier of the original transfer.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ReturnTransferResponse' }),
)

export type ReturnTransferResponse = v.InferOutput<typeof ReturnTransferResponseSchema>

export const RoutingDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      detail: v.pipe(
        v.string(),
        v.description('A human-readable explanation specific to this occurrence of the problem.'),
      ),
      errorCode: v.pipe(v.string(), v.description('A code that identifies the problem type.')),
      priority: v.pipe(
        v.picklist(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']),
        v.description(
          'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description('A short, human-readable summary of the problem type.'),
      ),
    }),
  ),
  v.metadata({ ref: 'RoutingDetails' }),
)

export type RoutingDetails = v.InferOutput<typeof RoutingDetailsSchema>

export const ServiceErrorSchema = v.pipe(
  v.partial(
    v.strictObject({
      errorCode: v.pipe(v.string(), v.description('The error code mapped to the error message.')),
      errorType: v.pipe(v.string(), v.description('The category of the error.')),
      message: v.pipe(v.string(), v.description('A short explanation of the issue.')),
      pspReference: v.pipe(v.string(), v.description('The PSP reference of the payment.')),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP response status.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceError' }),
)

export type ServiceError = v.InferOutput<typeof ServiceErrorSchema>

export const TransferViewSchema = v.pipe(
  v.strictObject({
    categoryData: v.optional(
      v.pipe(
        v.union([
          v.intersect([BankCategoryDataSchema, v.object({ type: v.literal('bank') })]),
          v.intersect([InternalCategoryDataSchema, v.object({ type: v.literal('internal') })]),
          v.intersect([IssuedCardSchema, v.object({ type: v.literal('issuedCard') })]),
          v.intersect([PlatformPaymentSchema, v.object({ type: v.literal('platformPayment') })]),
        ]),
        v.description('The relevant data according to the transfer category.'),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('The ID of the resource.'))),
    reference: v.pipe(
      v.string(),
      v.description(
        "The [`reference`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__reqParam_reference) from the `/transfers` request. If you haven't provided any, Adyen generates a unique reference.",
      ),
    ),
  }),
  v.metadata({ ref: 'TransferView' }),
)

export type TransferView = v.InferOutput<typeof TransferViewSchema>

export const TransactionSchema = v.pipe(
  v.strictObject({
    accountHolder: v.pipe(
      ResourceReferenceSchema,
      v.description(
        'Contains information about the account holder associated with the `balanceAccount`.',
      ),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description('Contains information about the amount of the transaction.'),
    ),
    balanceAccount: v.pipe(
      ResourceReferenceSchema,
      v.description('Contains information about the balance account involved in the transaction.'),
    ),
    balancePlatform: v.pipe(
      v.string(),
      v.description('The unique identifier of the balance platform.'),
    ),
    bookingDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the transaction was booked into the balance account.'),
    ),
    creationDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('The `description` from the `/transfers` request.')),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the transaction.')),
    paymentInstrument: v.optional(
      v.pipe(
        PaymentInstrumentSchema,
        v.description(
          'Contains information about the payment instrument that was used for the transaction.',
        ),
      ),
    ),
    referenceForBeneficiary: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The reference sent to or received from the counterparty.\n\n* For outgoing funds, this is the [`referenceForBeneficiary`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__resParam_referenceForBeneficiary) from the  [`/transfers`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__reqParam_referenceForBeneficiary) request.\n\n * For incoming funds, this is the reference from the sender.',
        ),
      ),
    ),
    status: v.pipe(
      v.picklist(['booked', 'pending']),
      v.description(
        'The status of the transaction.\n\n Possible values:\n\n* **pending**: The transaction is still pending.\n\n* **booked**: The transaction has been booked to the balance account.\n\n',
      ),
    ),
    transfer: v.optional(
      v.pipe(
        TransferViewSchema,
        v.description('Contains information about the transfer related to the transaction.'),
      ),
    ),
    valueDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the transfer amount becomes available in the balance account.'),
    ),
  }),
  v.metadata({ ref: 'Transaction' }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const TransactionSearchResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      _links: v.pipe(
        LinksSchema,
        v.description('Contains links to the next and previous page whenever applicable.'),
      ),
      data: v.pipe(
        v.array(TransactionSchema),
        v.description('Contains the transactions that match the query parameters.'),
      ),
    }),
  ),
  v.metadata({ ref: 'TransactionSearchResponse' }),
)

export type TransactionSearchResponse = v.InferOutput<typeof TransactionSearchResponseSchema>

export const TransferSchema = v.pipe(
  v.strictObject({
    accountHolder: v.optional(
      v.pipe(
        ResourceReferenceSchema,
        v.description(
          'The account holder associated with the balance account involved in the transfer.',
        ),
      ),
    ),
    amount: v.pipe(AmountSchema, v.description('The amount of the transfer.')),
    balanceAccount: v.optional(
      v.pipe(
        ResourceReferenceSchema,
        v.description('Contains information about the balance account involved in the transfer.'),
      ),
    ),
    category: v.pipe(
      v.picklist([
        'bank',
        'card',
        'grants',
        'interest',
        'internal',
        'issuedCard',
        'platformPayment',
        'topUp',
      ]),
      v.description(
        'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **grants**: A transfer related to a capital grant, such as a disbursement or a repayment.\n\n- **interest**: A transfer that settles accrued [interest](https://docs.adyen.com/business-accounts/earn-returns) on a business account.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
      ),
    ),
    categoryData: v.optional(
      v.pipe(
        v.union([
          v.intersect([BankCategoryDataSchema, v.object({ type: v.literal('bank') })]),
          v.intersect([InternalCategoryDataSchema, v.object({ type: v.literal('internal') })]),
          v.intersect([IssuedCardSchema, v.object({ type: v.literal('issuedCard') })]),
          v.intersect([PlatformPaymentSchema, v.object({ type: v.literal('platformPayment') })]),
        ]),
        v.description('The relevant data according to the transfer category.'),
      ),
    ),
    counterparty: v.pipe(CounterpartyV3Schema, v.description('The other party in the transfer.')),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the transfer was created, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
        ),
      ),
    ),
    creationDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
        ),
      ),
    ),
    directDebitInformation: v.optional(
      v.pipe(DirectDebitInformationSchema, v.description('The details of the direct debit.')),
    ),
    direction: v.optional(
      v.pipe(
        v.picklist(['incoming', 'outgoing']),
        v.description(
          'The direction of the transfer.\n\nPossible values: **incoming**, **outgoing**.',
        ),
      ),
    ),
    executionDate: v.optional(
      v.pipe(
        ExecutionDateSchema,
        v.description(
          'Contains information about the date when the transfer will be processed. The execution date must be within 30 days of the current date.\n\nUntil the execution date:\n- The `status` of the transfer remains as **received**.\n- The `reason` of the transfer remains as **pending**.\n\n',
        ),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('The ID of the resource.'))),
    paymentInstrument: v.optional(
      v.pipe(
        PaymentInstrumentSchema,
        v.description('Contains information about the payment instrument used in the transfer.'),
      ),
    ),
    reason: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description('Additional information about the status of the transfer.'),
      ),
    ),
    reference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(80)),
        v.description(
          "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
        ),
      ),
    ),
    referenceForBeneficiary: v.optional(
      v.pipe(
        v.string(),
        v.description(
          ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both the source and recipient of funds.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.The maximum length depends on the `category`.\n\n - **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
        ),
      ),
    ),
    review: v.optional(
      v.pipe(
        TransferReviewSchema,
        v.description('Contains status updates related to additional reviews.'),
      ),
    ),
    status: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The result of the transfer.\n\nFor example:\n\n- **received**: an outgoing transfer request is created.\n- **refused**: the transfer request is rejected by Adyen for one of the following reasons:\n  - Transfer limit exceeded.\n  - Transaction rule requirements violated.\n- **authorised**: the transfer request is authorized and the funds are reserved.\n- **booked**: the funds are deducted from your user's balance account.\n - **failed**: the transfer is rejected by the counterparty's bank.\n- **returned**: the transfer is returned by the counterparty's bank.",
      ),
    ),
    type: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The type of transfer or transaction. For example, **refund**, **payment**, **internalTransfer**, **bankTransfer**.',
        ),
      ),
    ),
    ultimateParty: v.optional(
      v.pipe(
        UltimatePartyIdentificationSchema,
        v.description('The ultimate sender of the funds of the transfer (ultimate debtor).'),
      ),
    ),
  }),
  v.metadata({ ref: 'Transfer' }),
)

export type Transfer = v.InferOutput<typeof TransferSchema>

export const TransferRequestReviewSchema = v.pipe(
  v.partial(
    v.strictObject({
      numberOfApprovalsRequired: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the number of [approvals](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) required to process the transfer.',
        ),
      ),
      scaOnApproval: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether you will initiate Strong Customer Authentication (SCA) in thePOST [/transfers/approve](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) request.\n\nOnly applies to transfers made with an Adyen [business account](https://docs.adyen.com/platforms/business-accounts).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferRequestReview' }),
)

export type TransferRequestReview = v.InferOutput<typeof TransferRequestReviewSchema>

export const TransferInfoSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(AmountSchema, v.description('The amount of the transfer.')),
    balanceAccountId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the source [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).\n\nIf you want to make a transfer using a **virtual** **bankAccount** assigned to the balance account, you must specify the [payment instrument ID](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/paymentInstruments#responses-200-id) of the **virtual** **bankAccount**. If you only specify a balance account ID, Adyen uses the default **physical** **bankAccount** payment instrument assigned to the balance account.',
        ),
      ),
    ),
    category: v.pipe(
      v.picklist(['bank', 'card', 'internal', 'issuedCard', 'platformPayment', 'topUp']),
      v.description(
        'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
      ),
    ),
    counterparty: v.pipe(
      CounterpartyInfoV3Schema,
      v.description(
        'The other party involved in the funds transfer. A bank account, a balance account, a card, or a transfer instrument is required.',
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(140)),
        v.description(
          "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
        ),
      ),
    ),
    executionDate: v.optional(
      v.pipe(
        ExecutionDateSchema,
        v.description(
          'The date when the transfer will be processed. This date must be within 30 days of the current date.\n\nUntil the `executionDate`:\n- The `status` of the transfer remains as **received**.\n- The `reason` of the transfer remains as **pending**.\n\n',
        ),
      ),
    ),
    paymentInstrumentId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the source [payment instrument](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/paymentInstruments#responses-200-id).\n\nIf you want to make a transfer using a **virtual** **bankAccount**, you must specify the payment instrument ID of the **virtual** **bankAccount**. If you only specify a balance account ID, Adyen uses the default **physical** **bankAccount** payment instrument assigned to the balance account.',
        ),
      ),
    ),
    priorities: v.optional(
      v.pipe(
        v.array(v.picklist(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire'])),
        v.description(
          " The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities. Adyen will try to pay out using the priority you list first. If that's not possible, it moves on to the next option in the order of your provided priorities. \n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nRequired for transfers with `category` **bank**. For more details, see [fallback priorities](https://docs.adyen.com/payouts/payout-service/payout-to-users/#fallback-priorities).",
        ),
      ),
    ),
    priority: v.optional(
      v.pipe(
        v.picklist(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']),
        v.description(
          'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
        ),
      ),
    ),
    reference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(80)),
        v.description(
          "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
        ),
      ),
    ),
    referenceForBeneficiary: v.optional(
      v.pipe(
        v.string(),
        v.description(
          ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**. The maximum length depends on the `category`.\n\n- **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
        ),
      ),
    ),
    review: v.optional(
      v.pipe(
        TransferRequestReviewSchema,
        v.description('Contains information required for triggering transfer reviews. '),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['bankTransfer', 'internalTransfer', 'internalDirectDebit']),
        v.description(
          'The type of transfer.\n\nPossible values:\n\n - **bankTransfer**: for push transfers to a transfer instrument or a bank account. The `category` must be **bank**.\n- **internalTransfer**: for push transfers between balance accounts. The `category` must be **internal**.\n- **internalDirectDebit**: for pull transfers (direct debits) between balance accounts. The `category` must be **internal**. \n\n',
        ),
      ),
    ),
    ultimateParty: v.optional(
      v.pipe(
        UltimatePartyIdentificationSchema,
        v.description('The ultimate sender of the funds of the transfer (ultimate debtor).'),
      ),
    ),
  }),
  v.metadata({ ref: 'TransferInfo' }),
)

export type TransferInfo = v.InferOutput<typeof TransferInfoSchema>

export const TransferServiceRestServiceErrorSchema = v.pipe(
  v.strictObject({
    detail: v.pipe(
      v.string(),
      v.description('A human-readable explanation specific to this occurrence of the problem.'),
    ),
    errorCode: v.pipe(v.string(), v.description('A code that identifies the problem type.')),
    instance: v.optional(
      v.pipe(
        v.string(),
        v.description('A unique URI that identifies the specific occurrence of the problem.'),
      ),
    ),
    invalidFields: v.optional(
      v.pipe(
        v.array(InvalidFieldSchema),
        v.description('Detailed explanation of each validation error, when applicable.'),
      ),
    ),
    requestId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A unique reference for the request, essentially the same as `pspReference`.',
        ),
      ),
    ),
    response: v.optional(v.pipe(JSONObjectSchema, v.description('JSON response payload.'))),
    routingDetails: v.optional(
      v.pipe(
        v.array(RoutingDetailsSchema),
        v.description(
          'Detailed explanation of each attempt to route the transfer with the priorities from the request.',
        ),
      ),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The HTTP status code.'),
    ),
    title: v.pipe(
      v.string(),
      v.description('A short, human-readable summary of the problem type.'),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
      ),
    ),
  }),
  v.metadata({ ref: 'TransferServiceRestServiceError' }),
)

export type TransferServiceRestServiceError = v.InferOutput<
  typeof TransferServiceRestServiceErrorSchema
>

export const CashOutInfoCounterpartySchema = v.pipe(
  v.partial(
    v.object({
      transferInstrumentId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the counterparty transfer instrument.\n\nIf you do not provide this field, the cashout funds remain in the instructing balance account after the cashout transfer is settled.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CashOutInfoCounterparty' }),
)

export type CashOutInfoCounterparty = v.InferOutput<typeof CashOutInfoCounterpartySchema>

export const CashOutTransferSchema = v.pipe(
  v.object({
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount of the cashout instruction transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
    id: v.pipe(v.string(), v.description('The reference of the cashout transfer.')),
    type: v.pipe(
      v.picklist(['cashoutRepayment', 'cashoutFee']),
      v.description(
        "The type of the cashout transfer.\n\nPossible values: \n- **cashoutRepayment**: Corresponds to the transfer created to deduct the cashout amount after settlement.\n- **cashoutFee**: Corresponds to the transfer created to debit the cashout fee form the user's balance account.",
      ),
    ),
  }),
  v.metadata({ ref: 'CashOutTransfer' }),
)

export type CashOutTransfer = v.InferOutput<typeof CashOutTransferSchema>

export const CashOutSchema = v.pipe(
  v.object({
    amount: v.pipe(
      AmountSchema,
      v.description(
        'Contains the amount of the cashout, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
    counterparty: v.optional(
      v.pipe(
        CashOutInfoCounterpartySchema,
        v.description('Contains information about the counterparty of the cashout transfer.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nYour description of the cashout transfer. This description is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nIf you do not provide a description, Adyen generates a description automatically. This generated description is not returned in the response.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ? : ( ) . , ' + Space**.",
        ),
      ),
    ),
    fee: v.optional(
      v.pipe(
        FeeSchema,
        v.description(
          'Contains the currency and value of the cashout fee, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
        ),
      ),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the cashout reference.')),
    instructingBalanceAccountId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the balance account that initiates the cashout request.',
      ),
    ),
    referenceForBeneficiary: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nThe reference that is sent to the recipient of a cashout transfer. This reference is also sent in all webhooks related to the cashout transfer, so you can use it to track the status of the transfer.\n\nIf you do not provide a reference for the beneficiary, Adyen generates one automatically. This generated reference for the beneficiary is not returned in the response.\n\nSupported characters: **a-z**, **A-Z**, **0-9**.',
        ),
      ),
    ),
    transferInstrumentId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '**Use `counterparty.transferInstrumentId` instead.**\n\nThe unique identifier of the counterparty transfer instrument.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    transfers: v.pipe(
      v.array(CashOutTransferSchema),
      v.description('The list of transfers related to cashout.'),
    ),
  }),
  v.metadata({ ref: 'CashOut' }),
)

export type CashOut = v.InferOutput<typeof CashOutSchema>

export const CashOutInfoSchema = v.pipe(
  v.object({
    amount: v.pipe(
      AmountSchema,
      v.description(
        'Contains the amount of the cashout, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
    counterparty: v.optional(
      v.pipe(
        CashOutInfoCounterpartySchema,
        v.description('Contains information about the counterparty of the cashout transfer.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nYour description of the cashout transfer. This description is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nIf you do not provide a description, Adyen generates a description automatically. This generated description is not returned in the response.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ? : ( ) . , ' + Space**.",
        ),
      ),
    ),
    fee: v.optional(
      v.pipe(
        FeeSchema,
        v.description(
          'Contains the currency and value of the cashout fee, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(v.string(), v.description('The ID of the resource.'), v.metadata({ readOnly: true })),
    ),
    instructingBalanceAccountId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the balance account that initiates the cashout request.',
      ),
    ),
    referenceForBeneficiary: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nThe reference that is sent to the recipient of a cashout transfer. This reference is also sent in all webhooks related to the cashout transfer, so you can use it to track the status of the transfer.\n\nIf you do not provide a reference for the beneficiary, Adyen generates one automatically. This generated reference for the beneficiary is not returned in the response.\n\nSupported characters: **a-z**, **A-Z**, **0-9**.',
        ),
      ),
    ),
    transferInstrumentId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '**Use `counterparty.transferInstrumentId` instead.**\n\nThe unique identifier of the counterparty transfer instrument.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'CashOutInfo' }),
)

export type CashOutInfo = v.InferOutput<typeof CashOutInfoSchema>

export const DefaultErrorResponseEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detail: v.pipe(
          v.string(),
          v.description('A human-readable explanation specific to this occurrence of the problem.'),
        ),
        errorCode: v.pipe(v.string(), v.description('Unique business error code.')),
        instance: v.pipe(
          v.string(),
          v.description(
            'A URI that identifies the specific occurrence of the problem if applicable.',
          ),
        ),
        invalidFields: v.pipe(
          v.array(InvalidFieldSchema),
          v.description('Array of fields with validation errors when applicable.'),
        ),
        requestId: v.pipe(v.string(), v.description('The unique reference for the request.')),
        status: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The HTTP status code.'),
        ),
        title: v.pipe(
          v.string(),
          v.description('A short, human-readable summary of the problem type.'),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
          ),
        ),
      }),
    ),
    v.description('Standardized error response following RFC-7807 format'),
    v.metadata({ externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' } }),
  ),
  v.metadata({ ref: 'DefaultErrorResponseEntity' }),
)

export type DefaultErrorResponseEntity = v.InferOutput<typeof DefaultErrorResponseEntitySchema>

export const IdempotencyKeyParamsSchema = resolver(v.string())

export const IdempotencyKeyHeaderSchema = resolver(v.string())
export const AuthParam1HeaderSchema = resolver(v.string())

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
