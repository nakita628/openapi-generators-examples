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

export const AdditionalBankIdentificationSchema = t.Object({
  code: t.Optional(t.String({ description: 'The value of the additional bank identification.' })),
  type: t.Optional(
    t.UnionEnum(['gbSortCode', 'usRoutingNumber'], {
      description:
        'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
      default: undefined,
    }),
  ),
})

export const Address2Schema = t.Object({
  city: t.Optional(t.String({ description: 'The name of the city.' })),
  country: t.String({
    description:
      "The two-character ISO 3166-1 alpha-2 country code. For example, **US**.\n>If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
  }),
  line1: t.Optional(t.String({ description: 'First line of the street address.' })),
  line2: t.Optional(t.String({ description: 'Second line of the street address.' })),
  postalCode: t.Optional(
    t.String({
      description:
        'The postal code.\nMaximum length:\n* 5 digits for an address in the US.\n* 10 characters for an address in all other countries.',
    }),
  ),
  stateOrProvince: t.Optional(
    t.String({
      description:
        'The two-letter ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
    }),
  ),
})

export const AmountSchema = t.Object({
  currency: t.String({
    minLength: 3,
    maxLength: 3,
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  }),
  value: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  }),
})

export const AmountAdjustmentSchema = t.Object({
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
})

export const BRLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 1,
      maxLength: 10,
      description: 'The bank account number (without separators or whitespace).',
    }),
    bankCode: t.String({
      minLength: 3,
      maxLength: 3,
      description: 'The 3-digit Brazilian bank code (with leading zeros).',
    }),
    branchNumber: t.String({
      minLength: 1,
      maxLength: 4,
      description: 'The bank account branch number (without separators or whitespace).',
    }),
    type: t.Literal('brLocal', { description: '**brLocal**', default: 'brLocal' }),
  },
  { additionalProperties: false },
)

export const BalanceMutationSchema = t.Object({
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
})

export const BalancePlatformNotificationResponseSchema = t.Object({
  notificationResponse: t.Optional(
    t.String({
      description:
        'Respond with **HTTP 200 OK** and `[accepted]` in the response body to [accept the webhook](https://docs.adyen.com/development-resources/webhooks#accept-notifications).',
    }),
  ),
})

export const PartyIdentification2Schema = t.Object({
  address: t.Optional(Address2Schema),
  firstName: t.Optional(
    t.String({
      description: 'First name of the individual. Required when `type` is **individual**.',
    }),
  ),
  fullName: t.String({ description: 'The name of the entity.' }),
  lastName: t.Optional(
    t.String({
      description: 'Last name of the individual. Required when `type` is **individual**.',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['individual', 'organization', 'unknown'], {
      description:
        'The type of entity that owns the bank account.\n\n Possible values: **individual**, **organization**, or **unknown**.',
      default: 'unknown',
    }),
  ),
})

export const CALocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 5,
      maxLength: 12,
      description: 'The 5- to 12-digit bank account number, without separators or whitespace.',
    }),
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

export const BankAccountV3Schema = t.Object({
  accountHolder: PartyIdentification2Schema,
  accountIdentification: t.Union(
    [
      AULocalAccountIdentificationSchema,
      BRLocalAccountIdentificationSchema,
      CALocalAccountIdentificationSchema,
      CZLocalAccountIdentificationSchema,
      DKLocalAccountIdentificationSchema,
      HULocalAccountIdentificationSchema,
      IbanAccountIdentificationSchema,
      NOLocalAccountIdentificationSchema,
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
})

export const NameLocationSchema = t.Object({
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
})

export const MerchantDataSchema = t.Object({
  mcc: t.Optional(t.String({ description: 'The merchant category code.' })),
  merchantId: t.Optional(t.String({ description: 'The merchant identifier.' })),
  nameLocation: t.Optional(NameLocationSchema),
  postalCode: t.Optional(t.String({ description: 'The merchant postal code.' })),
})

export const CounterpartyV3Schema = t.Object({
  balanceAccountId: t.Optional(
    t.String({
      description:
        'Unique identifier of the [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id).',
    }),
  ),
  bankAccount: t.Optional(BankAccountV3Schema),
  merchant: t.Optional(MerchantDataSchema),
  transferInstrumentId: t.Optional(
    t.String({
      description:
        'Unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).',
    }),
  ),
})

export const PaymentInstrumentSchema = t.Object({
  description: t.Optional(t.String({ description: 'The description of the resource.' })),
  id: t.Optional(t.String({ description: 'The unique identifier of the resource.' })),
  reference: t.Optional(t.String({ description: 'The reference for the resource.' })),
  tokenType: t.Optional(
    t.String({ description: 'The type of wallet the network token is associated with.' }),
  ),
})

export const RelayedAuthorisationData2Schema = t.Object({
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'Contains key-value pairs of your references and descriptions, for example, `customId`:`your-own-custom-field-12345`.',
    }),
  ),
  reference: t.Optional(
    t.String({ description: 'Your reference for the relayed authorisation data.' }),
  ),
})

export const ResourceSchema = t.Object({
  balancePlatform: t.Optional(
    t.String({ description: 'The unique identifier of the balance platform.' }),
  ),
  creationDate: t.Optional(
    t.Date({
      description:
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
    }),
  ),
  id: t.Optional(t.String({ description: 'The ID of the resource.' })),
})

export const ResourceReferenceSchema = t.Object({
  description: t.Optional(t.String({ description: 'The description of the resource.' })),
  id: t.Optional(t.String({ description: 'The unique identifier of the resource.' })),
  reference: t.Optional(t.String({ description: 'The reference for the resource.' })),
})

export const TransactionRuleReferenceSchema = t.Object({
  description: t.Optional(t.String({ description: 'The description of the resource.' })),
  id: t.Optional(t.String({ description: 'The unique identifier of the resource.' })),
  reference: t.Optional(t.String({ description: 'The reference for the resource.' })),
})

export const TransactionRuleSourceSchema = t.Object({
  id: t.Optional(t.String({ description: 'ID of the resource, when applicable.' })),
  type: t.Optional(
    t.String({
      description:
        'Indicates the type of resource for which the transaction rule is defined.\n\nPossible values:\n\n * **PaymentInstrumentGroup**\n\n* **PaymentInstrument**\n\n* **BalancePlatform**\n\n* **EntityUsageConfiguration**\n\n* **PlatformRule**: The transaction rule is a platform-wide rule imposed by Adyen.',
    }),
  ),
})

export const TransactionEventViolationSchema = t.Object({
  reason: t.Optional(
    t.String({ description: 'An explanation about why the transaction rule failed.' }),
  ),
  transactionRule: t.Optional(TransactionRuleReferenceSchema),
  transactionRuleSource: t.Optional(TransactionRuleSourceSchema),
})

export const TransactionRulesResultSchema = t.Object({
  advice: t.Optional(t.String({ description: 'The advice given by the Risk analysis.' })),
  allRulesPassed: t.Optional(
    t.Boolean({
      description:
        'Indicates whether the transaction passed the evaluation for all transaction rules.',
    }),
  ),
  failedTransactionRules: t.Optional(
    t.Array(TransactionEventViolationSchema, {
      description:
        'Array containing all the transaction rules that the transaction violated. This list is only sent when `allRulesPassed` is **false**.',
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
})

export const TransferEventSchema = t.Object({
  amountAdjustments: t.Optional(
    t.Array(AmountAdjustmentSchema, { description: 'The amount adjustments in this transfer.' }),
  ),
  bookingDate: t.Optional(t.Date({ description: 'The date when the transfer request was sent.' })),
  id: t.Optional(t.String({ description: 'The unique identifier of the transfer event.' })),
  mutations: t.Optional(
    t.Array(BalanceMutationSchema, { description: 'The list of the balance mutation per event.' }),
  ),
  originalAmount: t.Optional(AmountSchema),
  reason: t.Optional(
    t.UnionEnum(
      [
        'amountLimitExceded',
        'approved',
        'counterpartyAccountBlocked',
        'counterpartyAccountClosed',
        'counterpartyAccountNotFound',
        'counterpartyAddressRequired',
        'counterpartyBankTimedOut',
        'counterpartyBankUnavailable',
        'error',
        'notEnoughBalance',
        'refusedByCounterpartyBank',
        'routeNotFound',
        'unknown',
      ],
      { description: 'The reason for the transfer status.', default: undefined },
    ),
  ),
  status: t.Optional(
    t.UnionEnum(
      [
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
        'chargeback',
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
        'received',
        'refundPending',
        'refundReversalPending',
        'refundReversed',
        'refunded',
        'refused',
        'reserveAdjustment',
        'reserveAdjustmentPending',
        'returned',
        'secondChargeback',
        'secondChargebackPending',
        'undefined',
      ],
      { description: 'The status of the transfer event.', default: undefined },
    ),
  ),
  transactionId: t.Optional(
    t.String({
      description:
        'The id of the transaction that is related to this accounting event. Only sent for events of type **accounting** where the balance changes.',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['accounting', 'tracking'], {
      description: 'The type of the transfer event. Possible values: **accounting**, **tracking**.',
      default: undefined,
    }),
  ),
  updateDate: t.Optional(t.Date({ description: 'The date when the tracking status was updated.' })),
  valueDate: t.Optional(
    t.Date({
      description:
        'A future date, when the funds are expected to be deducted from or credited to the balance account.',
    }),
  ),
})

export const TransferNotificationTransferTrackingSchema = t.Object({
  status: t.Optional(
    t.Literal('credited', { description: 'The tracking status of the transfer.' }),
  ),
})

export const TransferNotificationValidationFactSchema = t.Object({
  result: t.Optional(t.String({ description: 'The evaluation result of the validation fact.' })),
  type: t.Optional(t.String({ description: 'The type of the validation fact.' })),
})

export const TransferNotificationDataSchema = t.Object({
  accountHolder: t.Optional(ResourceReferenceSchema),
  amount: AmountSchema,
  balanceAccount: t.Optional(ResourceReferenceSchema),
  balanceAccountId: t.Optional(
    t.String({
      description:
        'The unique identifier of the source [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id).',
      deprecated: true,
    }),
  ),
  balances: t.Optional(
    t.Array(BalanceMutationSchema, {
      description: 'The list of the latest balance statuses in the transfer.',
    }),
  ),
  category: t.UnionEnum(['bank', 'internal', 'issuedCard', 'platformPayment'], {
    description:
      'The type of transfer.\n\nPossible values:\n\n - **bank**: Transfer to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id) or a bank account.\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\n- **issuedCard**: Transfer initiated by a Adyen-issued card.\n\n- **platformPayment**: Fund movements related to payments that are acquired for your users.',
    default: undefined,
  }),
  counterparty: CounterpartyV3Schema,
  description: t.Optional(
    t.String({
      description:
        'A human-readable description for the transfer. You can use alphanumeric characters and hyphens. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.',
    }),
  ),
  direction: t.Optional(
    t.UnionEnum(['incoming', 'outgoing'], {
      description: 'The direction of the transfer.\n\nPossible values: **incoming**, **outgoing**.',
      default: undefined,
    }),
  ),
  events: t.Optional(
    t.Array(TransferEventSchema, {
      description: 'The list of events leading up to the current status of the transfer.',
    }),
  ),
  id: t.Optional(t.String({ description: 'The ID of the resource.' })),
  modificationMerchantReference: t.Optional(
    t.String({ description: "The capture's merchant reference included in the transfer." }),
  ),
  modificationPspReference: t.Optional(
    t.String({ description: 'The capture reference included in the transfer.' }),
  ),
  panEntryMode: t.Optional(
    t.UnionEnum(['chip', 'cof', 'contactless', 'ecommerce', 'magstripe', 'manual', 'token'], {
      description:
        'Indicates the method used for entering the PAN to initiate a transaction.\n\nPossible values: **manual**, **chip**, **magstripe**, **contactless**, **cof**, **ecommerce**, **token**.',
      default: undefined,
    }),
  ),
  paymentInstrument: t.Optional(PaymentInstrumentSchema),
  paymentInstrumentId: t.Optional(
    t.String({
      description:
        'The unique identifier of the source [payment instrument](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/paymentInstruments__resParam_id).',
    }),
  ),
  paymentMerchantReference: t.Optional(
    t.String({ description: "The payment's merchant reference included in the transfer." }),
  ),
  priority: t.Optional(
    t.UnionEnum(['crossBorder', 'directDebit', 'fast', 'instant', 'regular', 'wire'], {
      description:
        'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: Faster way to transfer funds but has higher fees. Recommended for high-priority, low-value transactions.\n\n* **wire**: Fastest way to transfer funds but has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: Instant way to transfer funds in [SEPA countries](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html)\n\n.* **crossBorder**: High value transfer to receipt in a different country. ',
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
          'Contains information about how the payment was processed. For example, **ecommerce** for online or **pos** for in-person payments.',
        default: undefined,
      },
    ),
  ),
  pspPaymentReference: t.Optional(
    t.String({ description: 'The payment reference included in the transfer.' }),
  ),
  reason: t.Optional(
    t.UnionEnum(
      [
        'amountLimitExceded',
        'approved',
        'counterpartyAccountBlocked',
        'counterpartyAccountClosed',
        'counterpartyAccountNotFound',
        'counterpartyAddressRequired',
        'counterpartyBankTimedOut',
        'counterpartyBankUnavailable',
        'error',
        'notEnoughBalance',
        'refusedByCounterpartyBank',
        'routeNotFound',
        'unknown',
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
      maxLength: 80,
      description:
        ' A reference that is sent to the recipient. This reference is also sent in all notification webhooks related to the transfer, so you can use it to track statuses for both the source and recipient of funds.\n\n Supported characters: **a-z**, **A-Z**, **0-9**. The maximum length depends on the `category`.\n\n- **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
    }),
  ),
  relayedAuthorisationData: t.Optional(RelayedAuthorisationData2Schema),
  sequenceNumber: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The sequence number of the transfer notification. The numbers start from 1 and increase with each new notification for a specific transfer.\n\nIt can help you restore the correct sequence of events even if they arrive out of order.',
    }),
  ),
  status: t.UnionEnum(
    [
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
      'chargeback',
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
      'received',
      'refundPending',
      'refundReversalPending',
      'refundReversed',
      'refunded',
      'refused',
      'reserveAdjustment',
      'reserveAdjustmentPending',
      'returned',
      'secondChargeback',
      'secondChargebackPending',
      'undefined',
    ],
    {
      description:
        'The result of the transfer.\n\n For example, **authorised**, **refused**, or **error**.',
      default: undefined,
    },
  ),
  tracking: t.Optional(TransferNotificationTransferTrackingSchema),
  transactionId: t.Optional(
    t.String({
      description: 'The ID of the transaction that is created based on the transfer.',
      deprecated: true,
    }),
  ),
  transactionRulesResult: t.Optional(TransactionRulesResultSchema),
  type: t.Optional(
    t.UnionEnum(
      [
        'atmWithdrawal',
        'atmWithdrawalReversal',
        'balanceAdjustment',
        'balanceRollover',
        'bankTransfer',
        'capture',
        'captureReversal',
        'chargeback',
        'chargebackReversal',
        'depositCorrection',
        'fee',
        'grant',
        'installment',
        'installmentReversal',
        'internalTransfer',
        'invoiceDeduction',
        'leftover',
        'manualCorrection',
        'miscCost',
        'payment',
        'paymentCost',
        'refund',
        'refundReversal',
        'repayment',
        'reserveAdjustment',
        'secondChargeback',
      ],
      {
        description:
          'The type of transfer or transaction. For example, **refund**, **payment**, **internalTransfer**, **bankTransfer**.',
        default: undefined,
      },
    ),
  ),
  validationFacts: t.Optional(
    t.Array(TransferNotificationValidationFactSchema, {
      description:
        'The evaluation of the validation facts. See [validation checks](https://docs.adyen.com/issuing/validation-checks) for more information.',
    }),
  ),
})

export const TransferNotificationRequestSchema = t.Object({
  data: TransferNotificationDataSchema,
  environment: t.String({
    description:
      'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
  }),
  type: t.Optional(
    t.UnionEnum(['balancePlatform.transfer.created', 'balancePlatform.transfer.updated'], {
      description: 'The type of the notification.',
      default: undefined,
    }),
  ),
})
