import { t } from 'elysia'

export const AULocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 5,
      maxLength: 9,
      description: 'The bank account number, without separators or whitespace.',
    }),
    bsbCode: t.String({
      minLength: 6,
      maxLength: 6,
      description:
        'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
    }),
    type: t.Literal('auLocal', { description: '**auLocal**', default: 'auLocal' }),
  },
  { additionalProperties: false },
)

export const AdditionalBankIdentificationSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'The value of the additional bank identification.' })),
    type: t.Optional(
      t.UnionEnum(['auBsbCode', 'caRoutingNumber', 'gbSortCode', 'usRoutingNumber'], {
        description:
          'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const AddressSchema = t.Object(
  {
    city: t.Optional(
      t.String({
        minLength: 3,
        description:
          'The name of the city.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
      }),
    ),
    country: t.String({
      description:
        'The two-character ISO 3166-1 alpha-2 country code. For example, **US**, **NL**, or **GB**.',
    }),
    line1: t.Optional(
      t.String({
        description:
          'The first line of the street address.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
      }),
    ),
    line2: t.Optional(
      t.String({
        description:
          'The second line of the street address.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
      }),
    ),
    postalCode: t.Optional(
      t.String({
        minLength: 3,
        description:
          'The postal code.\nMaximum length:\n* 5 digits for an address in the US.\n* 10 characters for an address in all other countries.\n\nSupported characters: **[a-z] [A-Z] [0-9]** and Space.\n\n> Required for addresses in the US.\n',
      }),
    ),
    stateOrProvince: t.Optional(
      t.String({
        description:
          '   The two-letter ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n\n   > Required for the US and Canada.\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const LegSchema = t.Object(
  {
    arrivalAirportCode: t.Optional(
      t.String({
        description:
          'The IATA 3-letter airport code of the destination airport. This field is required if the airline data includes leg details.',
      }),
    ),
    basicFareCode: t.Optional(t.String({ description: 'The basic fare code for this leg.' })),
    carrierCode: t.Optional(
      t.String({ description: 'IATA code of the carrier operating the flight.' }),
    ),
    departureAirportCode: t.Optional(
      t.String({
        description:
          'The IATA three-letter airport code of the departure airport. This field is required if the airline data includes leg details',
      }),
    ),
    departureDate: t.Optional(t.String({ description: 'The flight departure date.' })),
    flightNumber: t.Optional(t.String({ description: 'The flight identifier.' })),
  },
  { additionalProperties: false },
)

export const AirlineSchema = t.Object(
  {
    legs: t.Optional(
      t.Array(LegSchema, { description: 'Details about the flight legs for this ticket.' }),
    ),
    ticketNumber: t.Optional(t.String({ description: "The ticket's unique identifier" })),
  },
  { additionalProperties: false },
)

export const AmountSchema = t.Object(
  {
    currency: t.String({
      minLength: 3,
      maxLength: 3,
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
  },
  { additionalProperties: false },
)

export const AmountAdjustmentSchema = t.Object(
  {
    amount: t.Optional(AmountSchema),
    amountAdjustmentType: t.Optional(
      t.UnionEnum(['atmMarkup', 'authHoldReserve', 'exchange', 'forexMarkup'], {
        description:
          'The type of markup that is applied to an authorised payment.\n\nPossible values: **exchange**, **forexMarkup**, **authHoldReserve**, **atmMarkup**.',
        default: undefined,
      }),
    ),
    basepoints: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The basepoints associated with the applied markup.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BRLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 1,
      maxLength: 10,
      description: 'The bank account number, without separators or whitespace.',
    }),
    bankCode: t.String({
      minLength: 3,
      maxLength: 3,
      description: 'The 3-digit bank code, with leading zeros.',
    }),
    branchNumber: t.String({
      minLength: 1,
      maxLength: 4,
      description: 'The bank account branch number, without separators or whitespace.',
    }),
    ispb: t.Optional(
      t.String({
        minLength: 8,
        maxLength: 8,
        description: 'The 8-digit ISPB, with leading zeros.',
      }),
    ),
    type: t.Literal('brLocal', { description: '**brLocal**', default: 'brLocal' }),
  },
  { additionalProperties: false },
)

export const BalanceMutationSchema = t.Object(
  {
    balance: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "The amount in the payment's currency that is debited or credited on the balance accounting register.",
      }),
    ),
    currency: t.Optional(
      t.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    received: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "The amount in the payment's currency that is debited or credited on the received accounting register.",
      }),
    ),
    reserved: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "The amount in the payment's currency that is debited or credited on the reserved accounting register.",
      }),
    ),
  },
  { additionalProperties: false },
)

export const BalancePlatformNotificationResponseSchema = t.Object(
  {
    notificationResponse: t.Optional(
      t.String({
        description:
          'Respond with any **2xx** HTTP status code to [accept the webhook](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PartyIdentificationSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    dateOfBirth: t.Optional(
      t.Date({
        description:
          'The date of birth of the individual in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format. For example, **YYYY-MM-DD**.\n\nAllowed only when `type` is **individual**.',
      }),
    ),
    email: t.Optional(
      t.String({
        maxLength: 254,
        description:
          'The email address of the organization or individual. Maximum length: 254 characters.',
      }),
    ),
    firstName: t.Optional(
      t.String({
        description:
          'The first name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
      }),
    ),
    fullName: t.Optional(
      t.String({
        description:
          'The full name of the entity that owns the bank account or card.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.\n\nRequired when `category` is **bank**.',
      }),
    ),
    lastName: t.Optional(
      t.String({
        description:
          'The last name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
      }),
    ),
    reference: t.Optional(
      t.String({
        maxLength: 150,
        description:
          "A unique reference to identify the party or counterparty involved in the transfer. For example, your client's unique wallet or payee ID.\n\nRequired when you include `cardIdentification.storedPaymentMethodId`.",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['individual', 'organization', 'unknown'], {
        description:
          'The type of entity that owns the bank account or card.\n\nPossible values: **individual**, **organization**, or **unknown**.\n\nRequired when `category` is **card**. In this case, the value must be **individual**.',
        default: 'unknown',
      }),
    ),
    url: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The URL of the organization or individual. Maximum length: 255 characters.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CALocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 5,
      maxLength: 12,
      description: 'The 5- to 12-digit bank account number, without separators or whitespace.',
    }),
    accountType: t.Optional(
      t.UnionEnum(['checking', 'savings'], {
        description:
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
        default: 'checking',
      }),
    ),
    institutionNumber: t.String({
      minLength: 3,
      maxLength: 3,
      description: 'The 3-digit institution number, without separators or whitespace.',
    }),
    transitNumber: t.String({
      minLength: 5,
      maxLength: 5,
      description: 'The 5-digit transit number, without separators or whitespace.',
    }),
    type: t.Literal('caLocal', { description: '**caLocal**', default: 'caLocal' }),
  },
  { additionalProperties: false },
)

export const CZLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 2,
      maxLength: 17,
      description:
        'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
    }),
    bankCode: t.String({
      minLength: 4,
      maxLength: 4,
      description: 'The 4-digit bank code (Kód banky), without separators or whitespace.',
    }),
    type: t.Literal('czLocal', { description: '**czLocal**', default: 'czLocal' }),
  },
  { additionalProperties: false },
)

export const DKLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 4,
      maxLength: 10,
      description:
        'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
    }),
    bankCode: t.String({
      minLength: 4,
      maxLength: 4,
      description:
        'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
    }),
    type: t.Literal('dkLocal', { description: '**dkLocal**', default: 'dkLocal' }),
  },
  { additionalProperties: false },
)

export const HKLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 9,
      maxLength: 17,
      description:
        'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
    }),
    clearingCode: t.String({
      minLength: 3,
      maxLength: 3,
      description: 'The 3-digit clearing code, without separators or whitespace.',
    }),
    type: t.Literal('hkLocal', { description: '**hkLocal**', default: 'hkLocal' }),
  },
  { additionalProperties: false },
)

export const HULocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 24,
      maxLength: 24,
      description: 'The 24-digit bank account number, without separators or whitespace.',
    }),
    type: t.Literal('huLocal', { description: '**huLocal**', default: 'huLocal' }),
  },
  { additionalProperties: false },
)

export const IbanAccountIdentificationSchema = t.Object(
  {
    bic: t.Optional(t.String({ description: "The bank's 8- or 11-character BIC or SWIFT code." })),
    iban: t.String({
      description:
        'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
    }),
    type: t.Literal('iban', { description: '**iban**', default: 'iban' }),
  },
  { additionalProperties: false },
)

export const NOLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 11,
      maxLength: 11,
      description: 'The 11-digit bank account number, without separators or whitespace.',
    }),
    type: t.Literal('noLocal', { description: '**noLocal**', default: 'noLocal' }),
  },
  { additionalProperties: false },
)

export const NZLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 15,
      maxLength: 16,
      description:
        'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
    }),
    type: t.Literal('nzLocal', { description: '**nzLocal**', default: 'nzLocal' }),
  },
  { additionalProperties: false },
)

export const NumberAndBicAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      maxLength: 34,
      description:
        'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
    }),
    additionalBankIdentification: t.Optional(AdditionalBankIdentificationSchema),
    bic: t.String({
      minLength: 8,
      maxLength: 11,
      description: "The bank's 8- or 11-character BIC or SWIFT code.",
    }),
    type: t.Literal('numberAndBic', { description: '**numberAndBic**', default: 'numberAndBic' }),
  },
  { additionalProperties: false },
)

export const PLLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 26,
      maxLength: 26,
      description:
        'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
    }),
    type: t.Literal('plLocal', { description: '**plLocal**', default: 'plLocal' }),
  },
  { additionalProperties: false },
)

export const SELocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 7,
      maxLength: 10,
      description:
        'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
    }),
    clearingNumber: t.String({
      minLength: 4,
      maxLength: 5,
      description:
        'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
    }),
    type: t.Literal('seLocal', { description: '**seLocal**', default: 'seLocal' }),
  },
  { additionalProperties: false },
)

export const SGLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 4,
      maxLength: 19,
      description: 'The 4- to 19-digit bank account number, without separators or whitespace.',
    }),
    bic: t.String({
      minLength: 8,
      maxLength: 11,
      description: "The bank's 8- or 11-character BIC or SWIFT code.",
    }),
    type: t.Optional(t.Literal('sgLocal', { description: '**sgLocal**', default: 'sgLocal' })),
  },
  { additionalProperties: false },
)

export const UKLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 8,
      maxLength: 8,
      description: 'The 8-digit bank account number, without separators or whitespace.',
    }),
    sortCode: t.String({
      minLength: 6,
      maxLength: 6,
      description:
        'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
    }),
    type: t.Literal('ukLocal', { description: '**ukLocal**', default: 'ukLocal' }),
  },
  { additionalProperties: false },
)

export const USLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 2,
      maxLength: 18,
      description: 'The bank account number, without separators or whitespace.',
    }),
    accountType: t.Optional(
      t.UnionEnum(['checking', 'savings'], {
        description:
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
        default: 'checking',
      }),
    ),
    routingNumber: t.String({
      minLength: 9,
      maxLength: 9,
      description:
        'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
    }),
    type: t.Literal('usLocal', { description: '**usLocal**', default: 'usLocal' }),
  },
  { additionalProperties: false },
)

export const BankAccountV3Schema = t.Object(
  {
    accountHolder: PartyIdentificationSchema,
    accountIdentification: t.Union(
      [
        AULocalAccountIdentificationSchema,
        BRLocalAccountIdentificationSchema,
        CALocalAccountIdentificationSchema,
        CZLocalAccountIdentificationSchema,
        DKLocalAccountIdentificationSchema,
        HKLocalAccountIdentificationSchema,
        HULocalAccountIdentificationSchema,
        IbanAccountIdentificationSchema,
        NOLocalAccountIdentificationSchema,
        NZLocalAccountIdentificationSchema,
        NumberAndBicAccountIdentificationSchema,
        PLLocalAccountIdentificationSchema,
        SELocalAccountIdentificationSchema,
        SGLocalAccountIdentificationSchema,
        UKLocalAccountIdentificationSchema,
        USLocalAccountIdentificationSchema,
      ],
      {
        description:
          'Contains the bank account details. The fields required in this object depend on the country of the bank account and the currency of the transfer.',
      },
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        description:
          'The unique token that identifies the stored bank account details of the counterparty for a payout.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BankCategoryDataSchema = t.Object(
  {
    priority: t.Optional(
      t.UnionEnum(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire'], {
        description:
          'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
        default: undefined,
      }),
    ),
    type: t.Optional(t.Literal('bank', { description: '**bank**', default: 'bank' })),
  },
  { additionalProperties: false },
)

export const CardIdentificationSchema = t.Object(
  {
    expiryMonth: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 2,
        description:
          'The expiry month of the card.\n\nFormat: two digits. Add a leading zero for single-digit months. For example:\n* 03 = March\n* 11 = November',
      }),
    ),
    expiryYear: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 4,
        description: 'The expiry year of the card.\n\nFormat: four digits. For example: 2020',
      }),
    ),
    issueNumber: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2,
        description: 'The issue number of the card. Applies only to some UK debit cards.',
      }),
    ),
    number: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 19,
        description:
          'The card number without any separators.\n\nFor security, the response only includes the last four digits of the card number.',
      }),
    ),
    startMonth: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 2,
        description:
          'The month when the card was issued. Applies only to some UK debit cards.\n\nFormat: two digits. Add a leading zero for single-digit months. For example:\n* 03 = March\n* 11 = November',
      }),
    ),
    startYear: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 4,
        description:
          'The year when the card was issued. Applies only to some UK debit cards.\n\nFormat: four digits. For example: 2020',
      }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        description:
          'The unique [token](/payouts/payout-service/pay-out-to-cards/manage-card-information#save-card-details) created to identify the counterparty.\n\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CardSchema = t.Object(
  { cardHolder: PartyIdentificationSchema, cardIdentification: CardIdentificationSchema },
  { additionalProperties: false },
)

export const ConfirmationTrackingDataSchema = t.Object(
  {
    status: t.UnionEnum(['credited', 'accepted'], {
      description:
        "The status of the transfer.\n\nPossible values:\n\n - **credited**: the funds are credited to your user's transfer instrument or bank account.- **accepted**: the request is accepted by the integration.",
      default: undefined,
    }),
    type: t.Literal('confirmation', {
      description:
        "The type of the tracking event.\n\nPossible values:\n\n - **confirmation**: the transfer passed Adyen's internal review.",
      default: 'confirmation',
    }),
  },
  { additionalProperties: false },
)

export const NameLocationSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'The city where the merchant is located.' })),
    country: t.Optional(
      t.String({
        description:
          'The country where the merchant is located in [three-letter country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
      }),
    ),
    countryOfOrigin: t.Optional(
      t.String({
        description:
          'The home country in [three-digit country code](https://en.wikipedia.org/wiki/ISO_3166-1_numeric) format, used for government-controlled merchants such as embassies.',
      }),
    ),
    name: t.Optional(t.String({ description: "The name of the merchant's shop or service." })),
    rawData: t.Optional(t.String({ description: 'The raw data.' })),
    state: t.Optional(t.String({ description: 'The state where the merchant is located.' })),
  },
  { additionalProperties: false },
)

export const MerchantDataSchema = t.Object(
  {
    acquirerId: t.Optional(
      t.String({ description: "The unique identifier of the merchant's acquirer." }),
    ),
    mcc: t.Optional(t.String({ description: 'The merchant category code.' })),
    merchantId: t.Optional(t.String({ description: 'The unique identifier of the merchant.' })),
    nameLocation: t.Optional(NameLocationSchema),
    postalCode: t.Optional(t.String({ description: 'The postal code of the merchant.' })),
  },
  { additionalProperties: false },
)

export const CounterpartyV3Schema = t.Object(
  {
    balanceAccountId: t.Optional(
      t.String({
        description:
          'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
      }),
    ),
    bankAccount: t.Optional(BankAccountV3Schema),
    card: t.Optional(CardSchema),
    merchant: t.Optional(MerchantDataSchema),
    transferInstrumentId: t.Optional(
      t.String({
        description:
          'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DirectDebitInformationSchema = t.Object(
  {
    dateOfSignature: t.Optional(
      t.Date({
        description:
          'The date when the direct debit mandate was accepted by your user, in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format.',
      }),
    ),
    dueDate: t.Optional(
      t.Date({
        description: "The date when the funds are deducted from your user's balance account.",
      }),
    ),
    mandateId: t.Optional(
      t.String({ description: 'Your unique identifier for the direct debit mandate.' }),
    ),
    sequenceType: t.Optional(
      t.String({
        description:
          "Identifies the direct debit transfer's type.\nPossible values: **OneOff**, **First**, **Recurring**, **Final**.",
      }),
    ),
  },
  { additionalProperties: false },
)

export const EstimationTrackingDataSchema = t.Object(
  {
    estimatedArrivalTime: t.Date({
      description: 'The estimated time the beneficiary should have access to the funds.',
    }),
    type: t.Literal('estimation', {
      description:
        'The type of tracking event. \n\nPossible values: \n\n- **estimation**: the estimated date and time of when the funds will be credited has been determined.',
      default: 'estimation',
    }),
  },
  { additionalProperties: false },
)

export const ExecutionDateSchema = t.Object(
  {
    date: t.Optional(
      t.Date({
        description:
          'The date when the transfer will be processed. This date must be:\n* Within 30 days of the current date.\n* In the [ISO 8601 format](https://www.iso.org/iso-8601-date-and-time-format.html) **YYYY-MM-DD**. For example: 2025-01-31',
      }),
    ),
    timezone: t.Optional(
      t.String({
        description:
          'The timezone that applies to the execution date. Use a timezone identifier from the [tz database](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).\n\nExample: **America/Los_Angeles**.\n Default value: **Europe/Amsterdam**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ExternalReasonSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'The reason code.' })),
    description: t.Optional(t.String({ description: 'The description of the reason code.' })),
    namespace: t.Optional(t.String({ description: 'The namespace for the reason code.' })),
  },
  { additionalProperties: false },
)

export const FundingInstrumentSchema = t.Object(
  {
    cardIdentification: t.Optional(CardIdentificationSchema),
    networkPaymentReference: t.Optional(
      t.String({
        description:
          'The unique reference assigned by the card network for the pay-in transaction.',
      }),
    ),
    reference: t.Optional(
      t.String({
        description:
          'Your internal reference that identifies this funding instrument. Required if `sourceOfFunds` is **DEPOSIT_ACCOUNT**.',
      }),
    ),
    sourceOfFunds: t.Optional(
      t.UnionEnum(['DEBIT', 'DEPOSIT_ACCOUNT'], {
        description:
          'Indicates where the funds used for the transfer originated. Possible values are:\n- **DEBIT** for card-to-card transfers.\n- **DEPOSIT_ACCOUNT** for wallet-to-card transfers.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const InterchangeDataSchema = t.Object(
  {
    interchangeAmount: t.Optional(AmountSchema),
    interchangeRateIndicator: t.Optional(
      t.String({
        description:
          'A 3-character alphanumeric code assigned by Visa that identifies the specific interchange reimbursement program a transaction qualified for. The code is assigned based on the card type, entry mode, and security data provided.',
      }),
    ),
    type: t.Literal('interchangeData', {
      description:
        'The type of events data. \n\nPossible values: \n\n - **interchangeData**: information about the interchange fee applied to a transaction.',
      default: 'interchangeData',
    }),
  },
  { additionalProperties: false },
)

export const InternalCategoryDataSchema = t.Object(
  {
    modificationMerchantReference: t.Optional(
      t.String({ description: "The capture's merchant reference included in the transfer." }),
    ),
    modificationPspReference: t.Optional(
      t.String({ description: 'The capture reference included in the transfer.' }),
    ),
    type: t.Optional(t.Literal('internal', { description: '**internal**', default: 'internal' })),
  },
  { additionalProperties: false },
)

export const InternalReviewTrackingDataSchema = t.Object(
  {
    reason: t.Optional(
      t.Literal('refusedForRegulatoryReasons', {
        description:
          "The reason why the transfer failed Adyen's internal review. \n\nPossible values:\n\n- **refusedForRegulatoryReasons**: the transfer does not comply with Adyen's risk policy. For more information, [contact the Support Team](https://www.adyen.help/hc/en-us/requests/new). ",
      }),
    ),
    status: t.UnionEnum(['pending', 'failed'], {
      description:
        "The status of the transfer.\n\nPossible values:\n\n - **pending**: the transfer is under internal review by Adyen.\n\n- **failed**: the transfer failed Adyen's internal review. For details, see `reason`.\n\n",
      default: undefined,
    }),
    type: t.Literal('internalReview', {
      description:
        "The type of tracking event. \n\nPossible values: \n\n - **internalReview**: the transfer was flagged because it does not comply with Adyen's risk policy.",
      default: 'internalReview',
    }),
  },
  { additionalProperties: false },
)

export const RelayedAuthorisationDataSchema = t.Object(
  {
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Contains key-value pairs of your references and descriptions, for example, `customId`:`your-own-custom-field-12345`.',
      }),
    ),
    reference: t.Optional(
      t.String({ description: 'Your reference for the relayed authorisation data.' }),
    ),
  },
  { additionalProperties: false },
)

export const ThreeDSecureSchema = t.Object(
  {
    acsTransactionId: t.Optional(
      t.String({ description: 'The transaction identifier for the Access Control Server' }),
    ),
  },
  { additionalProperties: false },
)

export const TransferNotificationValidationFactSchema = t.Object(
  {
    result: t.Optional(t.String({ description: 'The evaluation result of the validation fact.' })),
    type: t.Optional(t.String({ description: 'The type of the validation fact.' })),
  },
  { additionalProperties: false },
)

export const IssuedCardSchema = t.Object(
  {
    authorisationType: t.Optional(
      t.String({
        description:
          'The authorisation type. For example, **defaultAuthorisation**, **preAuthorisation**, **finalAuthorisation**',
      }),
    ),
    networkVariant: t.Optional(
      t.UnionEnum(['maestro_us', 'mastercard', 'visa'], {
        description:
          'The card variant associated with the payment network used to route or process the transaction. For single-network cards, this matches the `brandVariant`. For US dual-network cards routed over an alternate network, this value reflects the specific tier or sub-type under that processing network.',
        default: undefined,
      }),
    ),
    panEntryMode: t.Optional(
      t.UnionEnum(['chip', 'cof', 'contactless', 'ecommerce', 'magstripe', 'manual', 'token'], {
        description:
          'Indicates the method used for entering the PAN to initiate a transaction.\n\nPossible values: **manual**, **chip**, **magstripe**, **contactless**, **cof**, **ecommerce**, **token**.',
        default: undefined,
      }),
    ),
    processingType: t.Optional(
      t.UnionEnum(
        [
          'atmWithdraw',
          'balanceInquiry',
          'ecommerce',
          'moto',
          'pos',
          'purchaseWithCashback',
          'recurring',
          'token',
        ],
        {
          description:
            'Contains information about how the payment was processed.\n\nPossible values: **atmWithdraw**, **balanceInquiry**, **ecommerce**, **moto**, **pos**, **purchaseWithCashback**, **recurring**, **token**.',
          default: undefined,
        },
      ),
    ),
    relayedAuthorisationData: t.Optional(RelayedAuthorisationDataSchema),
    schemeTraceId: t.Optional(
      t.String({
        description:
          'The identifier of the original payment. This ID is provided by the scheme and can be alphanumeric or numeric, depending on the scheme. The `schemeTraceID` should refer to an original `schemeUniqueTransactionID` provided in an earlier payment (not necessarily processed by Adyen). A `schemeTraceId` is typically available for authorization adjustments or recurring payments.',
      }),
    ),
    schemeUniqueTransactionId: t.Optional(
      t.String({
        description:
          'The unique identifier created by the scheme. This ID can be alphanumeric or numeric depending on the scheme.',
      }),
    ),
    threeDSecure: t.Optional(ThreeDSecureSchema),
    type: t.Optional(
      t.Literal('issuedCard', { description: '**issuedCard**', default: 'issuedCard' }),
    ),
    validationFacts: t.Optional(
      t.Array(TransferNotificationValidationFactSchema, {
        description:
          'The evaluation of the validation facts. See [validation checks](https://docs.adyen.com/issuing/validation-checks) for more information.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const IssuingTransactionDataSchema = t.Object(
  {
    captureCycleId: t.Optional(
      t.String({ description: 'captureCycleId associated with transfer event.' }),
    ),
    type: t.Literal('issuingTransactionData', {
      description:
        'The type of events data. \n\nPossible values: \n\n - **issuingTransactionData**: issuing transaction data',
      default: 'issuingTransactionData',
    }),
  },
  { additionalProperties: false },
)

export const LodgingSchema = t.Object(
  {
    checkInDate: t.Optional(t.String({ description: 'The check-in date.' })),
    numberOfNights: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of nights the room is booked for.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MerchantPurchaseDataSchema = t.Object(
  {
    airline: t.Optional(AirlineSchema),
    lodging: t.Optional(t.Array(LodgingSchema, { description: 'Lodging information.' })),
    type: t.Literal('merchantPurchaseData', {
      description:
        'The type of events data. \n\nPossible values: \n\n - **merchantPurchaseData**: merchant purchase data',
      default: 'merchantPurchaseData',
    }),
  },
  { additionalProperties: false },
)

export const ModificationSchema = t.Object(
  {
    direction: t.Optional(t.String({ description: 'The direction of the money movement.' })),
    id: t.Optional(t.String({ description: 'Our reference for the modification.' })),
    reference: t.Optional(
      t.String({
        description: 'Your reference for the modification, used internally within your platform.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The status of the transfer event.', default: undefined },
      ),
    ),
    type: t.Optional(t.String({ description: 'The type of transfer modification.' })),
  },
  { additionalProperties: false },
)

export const NetworkReasonSchema = t.Object(
  {
    code: t.Optional(
      t.String({
        description: 'The network-specific reason code. Use `namespace` to identify the code set.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'A human-readable description of the reason code.' }),
    ),
    namespace: t.Optional(
      t.UnionEnum(
        [
          'iso8583ResponseCode',
          'ukFpsRejectionCode',
          'ukFpsReturnReasonCode',
          'usAchCorrectionReasonCode',
          'usAchReturnReasonCode',
        ],
        {
          description:
            'The category of codes that `code` belongs to. The `namespace` identifies the payment network and the type of reason\n\nPossible values:\n*  **ukFpsRejectionCode** : Reason code for a rejected Faster Payments transfer.\n*  **ukFpsReturnReasonCode** : Reason code for a returned Faster Payments transfer.\n*  **usAchReturnReasonCode** : Reason code for a returned ACH transfer.\n*  **usAchCorrectionReasonCode** : Reason code for an ACH Notification of Change.\n*  **iso8583ResponseCode** : ISO 8583 response code for a card transfer.\n\n',
          default: undefined,
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const PaymentInstrumentSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the resource.' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the resource.' })),
    reference: t.Optional(t.String({ description: 'The reference for the resource.' })),
    tokenType: t.Optional(
      t.String({ description: 'The type of wallet that the network token is associated with.' }),
    ),
  },
  { additionalProperties: false },
)

export const PlatformPaymentSchema = t.Object(
  {
    modificationMerchantReference: t.Optional(
      t.String({ description: "The capture's merchant reference included in the transfer." }),
    ),
    modificationPspReference: t.Optional(
      t.String({ description: 'The capture reference included in the transfer.' }),
    ),
    paymentMerchantReference: t.Optional(
      t.String({ description: "The payment's merchant reference included in the transfer." }),
    ),
    platformPaymentType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            "Specifies the nature of the transfer. This parameter helps categorize transfers so you can reconcile transactions at a later time, using the Balance Platform Accounting Report for [marketplaces](https://docs.adyen.com/marketplaces/reports-and-fees/balance-platform-accounting-report/) or [platforms](https://docs.adyen.com/platforms/reports-and-fees/balance-platform-accounting-report/).\n\nPossible values:\n\n* **AcquiringFees**: The acquiring fee (the aggregated amount of interchange and scheme fee) incurred on a transaction.\n\n* **AdyenCommission**: The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing).\n\n* **AdyenFees**: All transaction fees due to Adyen. This is the aggregated amount of Adyen's commission and markup.\n\n* **AdyenMarkup**: The transaction fee due to Adyen under [Interchange++ pricing](https://www.adyen.com/pricing).\n\n* **BalanceAccount**: The amount booked to your user after the deduction of the relevant fees.\n\n* **Commission**: Your platform's or marketplace's commission on a transaction.\n\n* **DCCPlatformCommission**: **deprecated** The Dynamic Currency Conversion (DCC) fee on a transaction.\n\n* **DCCMarkup**: The Dynamic Currency Conversion (DCC) fee on a transaction.\n\n* **Interchange**: The interchange fee (fee paid to the issuer) incurred on a transaction.\n\n* **PaymentFee**: The aggregated amount of all transaction fees.\n\n* **Remainder**: The leftover amount after currency conversion.\n\n* **SchemeFee**: The scheme fee incurred on a transaction.\n\n* **Surcharge**: The surcharge paid by the customer on a transaction.\n\n* **Tip**: The tip paid by the customer.\n\n* **TopUp**: An incoming transfer to top up your user's balance account.\n\n* **VAT**: The value-added tax charged on the payment.",
          default: undefined,
        },
      ),
    ),
    pspPaymentReference: t.Optional(
      t.String({ description: 'The payment reference included in the transfer.' }),
    ),
    type: t.Optional(
      t.Literal('platformPayment', {
        description: '**platformPayment**',
        default: 'platformPayment',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ResourceSchema = t.Object(
  {
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    creationDate: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
  },
  { additionalProperties: false },
)

export const ResourceReferenceSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the resource.' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the resource.' })),
    reference: t.Optional(t.String({ description: 'The reference for the resource.' })),
  },
  { additionalProperties: false },
)

export const TransactionRuleReferenceSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the resource.' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the resource.' })),
    outcomeType: t.Optional(t.String({ description: 'The outcome type of the rule.' })),
    reference: t.Optional(t.String({ description: 'The reference for the resource.' })),
    score: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The transaction score determined by the rule. Returned only when `outcomeType` is **scoreBased**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TransactionRuleSourceSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'ID of the resource, when applicable.' })),
    type: t.Optional(
      t.String({
        description:
          'Indicates the type of resource for which the transaction rule is defined.\n\nPossible values:\n\n * **PaymentInstrumentGroup**\n\n* **PaymentInstrument**\n\n* **BalancePlatform**\n\n* **EntityUsageConfiguration**\n\n* **PlatformRule**: The transaction rule is a platform-wide rule imposed by Adyen.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TransactionEventViolationSchema = t.Object(
  {
    reason: t.Optional(
      t.String({ description: 'An explanation about why the transaction rule failed.' }),
    ),
    transactionRule: t.Optional(TransactionRuleReferenceSchema),
    transactionRuleSource: t.Optional(TransactionRuleSourceSchema),
  },
  { additionalProperties: false },
)

export const TransactionRulesResultSchema = t.Object(
  {
    advice: t.Optional(t.String({ description: 'The advice given by the Risk analysis.' })),
    allHardBlockRulesPassed: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the transaction passed the evaluation for all hardblock rules',
      }),
    ),
    score: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The score of the Risk analysis.',
      }),
    ),
    triggeredTransactionRules: t.Optional(
      t.Array(TransactionEventViolationSchema, {
        description: 'Array containing all the transaction rules that the transaction triggered.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TransferNotificationMerchantDataSchema = t.Object(
  {
    acquirerId: t.Optional(
      t.String({ description: "The unique identifier of the merchant's acquirer." }),
    ),
    city: t.Optional(t.String({ description: 'The city where the merchant is located.' })),
    country: t.Optional(t.String({ description: 'The country where the merchant is located.' })),
    countryCode: t.Optional(
      t.String({
        description:
          "The two-character country code of the merchant's location, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
      }),
    ),
    mcc: t.Optional(t.String({ description: 'The merchant category code.' })),
    merchantId: t.Optional(t.String({ description: 'The unique identifier of the merchant.' })),
    name: t.Optional(t.String({ description: "The name of the merchant's shop or service." })),
    postalCode: t.Optional(t.String({ description: 'The postal code of the merchant.' })),
  },
  { additionalProperties: false },
)

export const TransferNotificationCounterPartySchema = t.Object(
  {
    balanceAccountId: t.Optional(
      t.String({
        description:
          'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
      }),
    ),
    bankAccount: t.Optional(BankAccountV3Schema),
    card: t.Optional(CardSchema),
    merchant: t.Optional(TransferNotificationMerchantDataSchema),
    transferInstrumentId: t.Optional(
      t.String({
        description:
          'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UKFpsTracingDataSchema = t.Object(
  {
    fpid: t.String({
      description:
        'The FPS trace number. This is a unique identifier assigned to transfers processed by [FPS](https://www.bankofengland.co.uk/payment-systems/services/faster-payments-service).',
    }),
    type: t.Literal('ukFps', { description: '**ukFps**', default: 'ukFps' }),
  },
  { additionalProperties: false },
)

export const USAchTracingDataSchema = t.Object(
  {
    traceNumber: t.String({
      description:
        'The ACH trace number. This is a unique 15-digit identifier assigned to transfers processed by [ACH](https://fiscal.treasury.gov/payments-from-government/automated-clearing-house-ach).',
    }),
    type: t.Literal('usAch', { description: '**usAch**', default: 'usAch' }),
  },
  { additionalProperties: false },
)

export const TransferEventSchema = t.Object(
  {
    amount: t.Optional(AmountSchema),
    amountAdjustments: t.Optional(
      t.Array(AmountAdjustmentSchema, {
        description:
          'The amount adjustments in this transfer. Only applicable for [issuing](https://docs.adyen.com/issuing/) integrations.',
      }),
    ),
    arn: t.Optional(
      t.String({
        description:
          'Scheme unique arn identifier useful for tracing captures, chargebacks, refunds, etc.',
      }),
    ),
    bookingDate: t.Optional(
      t.Date({ description: 'The date when the transfer request was sent.' }),
    ),
    estimatedArrivalTime: t.Optional(
      t.Date({
        description: 'The estimated time when the beneficiary should have access to the funds.',
      }),
    ),
    eventsData: t.Optional(
      t.Array(
        t.Union([InterchangeDataSchema, IssuingTransactionDataSchema, MerchantPurchaseDataSchema]),
        { description: 'A list of event data.' },
      ),
    ),
    externalReason: t.Optional(ExternalReasonSchema),
    id: t.Optional(t.String({ description: 'The unique identifier of the transfer event.' })),
    modification: t.Optional(ModificationSchema),
    mutations: t.Optional(
      t.Array(BalanceMutationSchema, { description: 'The list of balance mutations per event.' }),
    ),
    originalAmount: t.Optional(AmountSchema),
    reason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The reason for the transfer status.', default: undefined },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The status of the transfer event.', default: undefined },
      ),
    ),
    tracingData: t.Optional(
      t.Union([UKFpsTracingDataSchema, USAchTracingDataSchema], {
        description: 'Additional tracing information for the tracing event.',
      }),
    ),
    trackingData: t.Optional(
      t.Union(
        [
          ConfirmationTrackingDataSchema,
          EstimationTrackingDataSchema,
          InternalReviewTrackingDataSchema,
        ],
        { description: 'Additional information for the tracking event.' },
      ),
    ),
    transactionId: t.Optional(
      t.String({
        description:
          'The id of the transaction that is related to this accounting event. Only sent for events of type **accounting** where the balance changes.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['accounting', 'tracing', 'tracking'], {
        description:
          'The type of the transfer event. Possible values: **accounting**, **tracing**, **tracking**.',
        default: undefined,
      }),
    ),
    updateDate: t.Optional(
      t.Date({ description: 'The date when the tracking status was updated.' }),
    ),
    valueDate: t.Optional(
      t.Date({
        description:
          'The date when the funds are expected to be deducted from or credited to the balance account. This date can be in either the past or future.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TransferReviewSchema = t.Object(
  {
    numberOfApprovalsRequired: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Shows the number of [approvals](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) required to process the transfer.',
      }),
    ),
    scaOnApproval: t.Optional(
      t.UnionEnum(['completed', 'notApplicable', 'required'], {
        description:
          'Shows the status of the Strong Customer Authentication (SCA) process.\n\nPossible values: **required**, **notApplicable**.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const UltimatePartyIdentificationSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    dateOfBirth: t.Optional(
      t.Date({
        description:
          'The date of birth of the individual in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format. For example, **YYYY-MM-DD**.\n\nAllowed only when `type` is **individual**.',
      }),
    ),
    email: t.Optional(
      t.String({
        maxLength: 254,
        description:
          'The email address of the organization or individual. Maximum length: 254 characters.',
      }),
    ),
    firstName: t.Optional(
      t.String({
        description:
          'The first name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
      }),
    ),
    fullName: t.Optional(
      t.String({
        description:
          'The full name of the entity that owns the bank account or card.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.\n\nRequired when `category` is **bank**.',
      }),
    ),
    fundingInstrument: t.Optional(FundingInstrumentSchema),
    lastName: t.Optional(
      t.String({
        description:
          'The last name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
      }),
    ),
    reference: t.Optional(
      t.String({
        maxLength: 150,
        description:
          "A unique reference to identify the party or counterparty involved in the transfer. For example, your client's unique wallet or payee ID.\n\nRequired when you include `cardIdentification.storedPaymentMethodId`.",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['individual', 'organization', 'unknown'], {
        description:
          'The type of entity that owns the bank account or card.\n\nPossible values: **individual**, **organization**, or **unknown**.\n\nRequired when `category` is **card**. In this case, the value must be **individual**.',
        default: 'unknown',
      }),
    ),
    url: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The URL of the organization or individual. Maximum length: 255 characters.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TransferDataSchema = t.Object(
  {
    accountHolder: t.Optional(ResourceReferenceSchema),
    amount: AmountSchema,
    balanceAccount: t.Optional(ResourceReferenceSchema),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    balances: t.Optional(
      t.Array(BalanceMutationSchema, {
        description: 'The list of the latest balance statuses in the transfer.',
      }),
    ),
    category: t.UnionEnum(
      ['bank', 'card', 'grants', 'interest', 'internal', 'issuedCard', 'platformPayment', 'topUp'],
      {
        description:
          'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **grants**: A transfer related to a capital grant, such as a disbursement or a repayment.\n\n- **interest**: A transfer that settles accrued [interest](https://docs.adyen.com/business-accounts/earn-returns) on a business account.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
        default: undefined,
      },
    ),
    categoryData: t.Optional(
      t.Union(
        [
          BankCategoryDataSchema,
          InternalCategoryDataSchema,
          IssuedCardSchema,
          PlatformPaymentSchema,
        ],
        { description: 'The relevant data according to the transfer category.' },
      ),
    ),
    counterparty: t.Optional(TransferNotificationCounterPartySchema),
    createdAt: t.Optional(
      t.Date({
        description:
          'The date and time when the transfer was created, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    creationDate: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
        deprecated: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
      }),
    ),
    directDebitInformation: t.Optional(DirectDebitInformationSchema),
    direction: t.Optional(
      t.UnionEnum(['incoming', 'outgoing'], {
        description:
          'The direction of the transfer.\n\nPossible values: **incoming**, **outgoing**.',
        default: undefined,
      }),
    ),
    eventId: t.Optional(
      t.String({
        description:
          'The unique identifier of the latest transfer event. Included only when the `category` is **issuedCard**.',
      }),
    ),
    events: t.Optional(
      t.Array(TransferEventSchema, {
        description: 'The list of events leading up to the current status of the transfer.',
      }),
    ),
    executionDate: t.Optional(ExecutionDateSchema),
    externalReason: t.Optional(ExternalReasonSchema),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
    networkReason: t.Optional(NetworkReasonSchema),
    paymentInstrument: t.Optional(PaymentInstrumentSchema),
    reason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Additional information about the status of the transfer.',
          default: undefined,
        },
      ),
    ),
    reference: t.Optional(
      t.String({
        maxLength: 80,
        description:
          "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
      }),
    ),
    referenceForBeneficiary: t.Optional(
      t.String({
        description:
          ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both the source and recipient of funds.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.The maximum length depends on the `category`.\n\n - **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
      }),
    ),
    review: t.Optional(TransferReviewSchema),
    sequenceNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The sequence number of the transfer webhook. The numbers start from 1 and increase with each new webhook for a specific transfer.\n\nThe sequence number can help you restore the correct sequence of events even if they arrive out of order.',
      }),
    ),
    status: t.UnionEnum(
      [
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
      ],
      {
        description:
          "The result of the transfer.\n\nFor example:\n\n- **received**: an outgoing transfer request is created.\n- **refused**: the transfer request is rejected by Adyen for one of the following reasons:\n  - Transfer limit exceeded.\n  - Transaction rule requirements violated.\n- **authorised**: the transfer request is authorized and the funds are reserved.\n- **booked**: the funds are deducted from your user's balance account.\n - **failed**: the transfer is rejected by the counterparty's bank.\n- **returned**: the transfer is returned by the counterparty's bank.",
        default: undefined,
      },
    ),
    tracing: t.Optional(
      t.Union([UKFpsTracingDataSchema, USAchTracingDataSchema], {
        description:
          'Contains information for tracing the transfer after Adyen forwards it to the network.',
      }),
    ),
    tracking: t.Optional(
      t.Union(
        [
          ConfirmationTrackingDataSchema,
          EstimationTrackingDataSchema,
          InternalReviewTrackingDataSchema,
        ],
        { description: 'The latest tracking information of the transfer.' },
      ),
    ),
    transactionRulesResult: t.Optional(TransactionRulesResultSchema),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The type of transfer or transaction. For example, **refund**, **payment**, **internalTransfer**, **bankTransfer**.',
          default: undefined,
        },
      ),
    ),
    ultimateParty: t.Optional(UltimatePartyIdentificationSchema),
    updatedAt: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TransferNotificationRequestSchema = t.Object(
  {
    data: TransferDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.Optional(
      t.UnionEnum(['balancePlatform.transfer.created', 'balancePlatform.transfer.updated'], {
        description: 'The type of webhook.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)
