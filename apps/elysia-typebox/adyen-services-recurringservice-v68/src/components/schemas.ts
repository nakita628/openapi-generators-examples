import { t } from 'elysia'

export const AddressSchema = t.Object(
  {
    city: t.String({
      maxLength: 3000,
      description: 'The name of the city. Maximum length: 3000 characters.',
    }),
    country: t.String({
      description:
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    }),
    houseNumberOrName: t.String({
      maxLength: 3000,
      description: 'The number or name of the house. Maximum length: 3000 characters.',
    }),
    postalCode: t.String({
      description:
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    }),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
      }),
    ),
    street: t.String({
      maxLength: 3000,
      description:
        'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    }),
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

export const BankAccountSchema = t.Object(
  {
    bankAccountNumber: t.Optional(
      t.String({ description: 'The bank account number (without separators).' }),
    ),
    bankCity: t.Optional(t.String({ description: 'The bank city.' })),
    bankLocationId: t.Optional(
      t.String({
        description: 'The location id of the bank. The field value is `nil` in most cases.',
      }),
    ),
    bankName: t.Optional(t.String({ description: 'The name of the bank.' })),
    bic: t.Optional(
      t.String({
        description:
          'The [Business Identifier Code](https://en.wikipedia.org/wiki/ISO_9362) (BIC) is the SWIFT address assigned to a bank. The field value is `nil` in most cases.',
      }),
    ),
    countryCode: t.Optional(
      t.String({
        description:
          "Country code where the bank is located.\n\nA valid value is an ISO two-character country code (e.g. 'NL').",
      }),
    ),
    iban: t.Optional(
      t.String({
        description:
          'The [International Bank Account Number](https://en.wikipedia.org/wiki/International_Bank_Account_Number) (IBAN).',
      }),
    ),
    ownerName: t.Optional(
      t.String({
        description:
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
      }),
    ),
    taxId: t.Optional(t.String({ description: "The bank account holder's tax ID." })),
  },
  { additionalProperties: false },
)

export const CardSchema = t.Object(
  {
    cvc: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 20,
        description:
          'The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is known also as:\n* CVV2/CVC2 – length: 3 digits\n* CID – length: 4 digits\n> If you are using [Client-Side Encryption](https://docs.adyen.com/classic-integration/cse-integration-ecommerce), the CVC code is present in the encrypted data. You must never post the card details to the server.\n> This field must be always present in a [one-click payment request](https://docs.adyen.com/classic-integration/recurring-payments).\n> When this value is returned in a response, it is always empty because it is not stored.',
      }),
    ),
    expiryMonth: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2,
        description:
          'The card expiry month.\nFormat: 2 digits, zero-padded for single digits. For example:\n* 03 = March\n* 11 = November',
      }),
    ),
    expiryYear: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 4,
        description: 'The card expiry year.\nFormat: 4 digits. For example: 2020',
      }),
    ),
    holderName: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description: 'The name of the cardholder, as printed on the card.',
      }),
    ),
    issueNumber: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2,
        description: 'The issue number of the card (for some UK debit cards only).',
      }),
    ),
    number: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 19,
        description:
          'The card number (4-19 characters). Do not use any separators.\nWhen this value is returned in a response, only the last 4 digits of the card number are returned.',
      }),
    ),
    startMonth: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2,
        description: 'The month component of the start date (for some UK debit cards only).',
      }),
    ),
    startYear: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 4,
        description: 'The year component of the start date (for some UK debit cards only).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PermitRestrictionSchema = t.Object(
  {
    maxAmount: t.Optional(AmountSchema),
    singleTransactionLimit: t.Optional(AmountSchema),
    singleUse: t.Optional(
      t.Boolean({
        description:
          'Only a single payment can be made using this permit if set to true, otherwise multiple payments are allowed.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PermitSchema = t.Object(
  {
    partnerId: t.Optional(
      t.String({
        description: 'Partner ID (when using the permit-per-partner token sharing model).',
      }),
    ),
    profileReference: t.Optional(
      t.String({
        description: 'The profile to apply to this permit (when using the shared permits model).',
      }),
    ),
    restriction: t.Optional(PermitRestrictionSchema),
    resultKey: t.Optional(
      t.String({ description: 'The key to link permit requests to permit results.' }),
    ),
    validTillDate: t.Optional(t.Date({ description: 'The expiry date for this permit.' })),
  },
  { additionalProperties: false },
)

export const CreatePermitRequestSchema = t.Object(
  {
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    permits: t.Array(PermitSchema, {
      description: 'The permits to create for this recurring contract.',
    }),
    recurringDetailReference: t.String({
      description: 'The recurring contract the new permits will use.',
    }),
    shopperReference: t.String({
      description:
        "The shopper's reference to uniquely identify this shopper (e.g. user ID or account ID).",
    }),
  },
  { additionalProperties: false },
)

export const PermitResultSchema = t.Object(
  {
    resultKey: t.Optional(
      t.String({ description: 'The key to link permit requests to permit results.' }),
    ),
    token: t.Optional(
      t.String({
        description: 'The permit token which is used to make payments by the partner company.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreatePermitResultSchema = t.Object(
  {
    permitResultList: t.Optional(
      t.Array(PermitResultSchema, { description: 'List of new permits.' }),
    ),
    pspReference: t.Optional(
      t.String({
        description:
          'A unique reference associated with the request. This value is globally unique; quote it when communicating with us about this request.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DisablePermitRequestSchema = t.Object(
  {
    merchantAccount: t.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    token: t.String({ description: 'The permit token to disable.' }),
  },
  { additionalProperties: false },
)

export const DisablePermitResultSchema = t.Object(
  {
    pspReference: t.Optional(
      t.String({
        description:
          'A unique reference associated with the request. This value is globally unique; quote it when communicating with us about this request.',
      }),
    ),
    status: t.Optional(t.String({ description: 'Status of the disable request.' })),
  },
  { additionalProperties: false },
)

export const DisableRequestSchema = t.Object(
  {
    contract: t.Optional(
      t.String({
        description:
          'Specify the contract if you only want to disable a specific use.\n\nThis field can be set to one of the following values, or to their combination (comma-separated):\n* ONECLICK\n* RECURRING\n* PAYOUT',
      }),
    ),
    merchantAccount: t.String({
      description:
        'The merchant account identifier with which you want to process the transaction.',
    }),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'The ID that uniquely identifies the recurring detail reference.\n\nIf it is not provided, the whole recurring contract of the `shopperReference` will be disabled, which includes all recurring details.',
      }),
    ),
    shopperReference: t.String({
      description:
        'The ID that uniquely identifies the shopper.\n\nThis `shopperReference` must be the same as the `shopperReference` used in the initial payment.',
    }),
  },
  { additionalProperties: false },
)

export const DisableResultSchema = t.Object(
  {
    response: t.Optional(
      t.String({
        description:
          'Depending on whether a specific recurring detail was in the request, result is either [detail-successfully-disabled] or [all-details-successfully-disabled].',
      }),
    ),
  },
  { additionalProperties: false },
)

export const NameSchema = t.Object(
  {
    firstName: t.String({ maxLength: 80, description: 'The first name.' }),
    lastName: t.String({ maxLength: 80, description: 'The last name.' }),
  },
  { additionalProperties: false },
)

export const NotifyShopperRequestSchema = t.Object(
  {
    amount: AmountSchema,
    billingDate: t.Optional(
      t.String({
        description:
          'Date on which the subscription amount will be debited from the shopper. In YYYY-MM-DD format',
      }),
    ),
    billingSequenceNumber: t.Optional(
      t.String({
        description: 'Sequence of the debit. Depends on Frequency and Billing Attempts Rule.',
      }),
    ),
    displayedReference: t.Optional(
      t.String({
        description:
          'Reference of Pre-debit notification that is displayed to the shopper. Optional field. Maps to reference if missing',
      }),
    ),
    merchantAccount: t.String({
      description:
        'The merchant account identifier with which you want to process the transaction.',
    }),
    recurringDetailReference: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    reference: t.String({
      description:
        'Pre-debit notification reference sent by the merchant. This is a mandatory field',
    }),
    shopperReference: t.String({
      description:
        'The ID that uniquely identifies the shopper.\n\nThis `shopperReference` must be the same as the `shopperReference` used in the initial payment.',
    }),
    storedPaymentMethodId: t.Optional(
      t.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const NotifyShopperResultSchema = t.Object(
  {
    displayedReference: t.Optional(
      t.String({
        description: 'Reference of Pre-debit notification that is displayed to the shopper',
      }),
    ),
    message: t.Optional(t.String({ description: 'A simple description of the `resultCode`.' })),
    pspReference: t.Optional(
      t.String({ description: 'The unique reference that is associated with the request.' }),
    ),
    reference: t.Optional(
      t.String({ description: 'Reference of Pre-debit notification sent in my the merchant' }),
    ),
    resultCode: t.Optional(
      t.String({ description: 'The code indicating the status of notification.' }),
    ),
    shopperNotificationReference: t.Optional(
      t.String({ description: 'The unique reference for the request sent downstream.' }),
    ),
    storedPaymentMethodId: t.Optional(
      t.String({
        description:
          'This is the recurringDetailReference returned in the response when token was created',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RecurringSchema = t.Object(
  {
    contract: t.Optional(
      t.UnionEnum(['ONECLICK', 'ONECLICK,RECURRING', 'RECURRING', 'PAYOUT', 'EXTERNAL'], {
        description:
          'The type of recurring contract to be used.\nPossible values:\n* `ONECLICK` – Payment details can be used to initiate a one-click payment, where the shopper enters the [card security code (CVC/CVV)](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid).\n* `RECURRING` – Payment details can be used without the card security code to initiate [card-not-present transactions](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-not-present-cnp).\n* `ONECLICK,RECURRING` – Payment details can be used regardless of whether the shopper is on your site or not.\n* `PAYOUT` – Payment details can be used to [make a payout](https://docs.adyen.com/online-payments/online-payouts).\n* `EXTERNAL` - Use this when you store payment details and send the raw card number or network token directly in your API request.\n',
        default: undefined,
      }),
    ),
    recurringDetailName: t.Optional(
      t.String({ description: 'A descriptive name for this detail.' }),
    ),
    recurringExpiry: t.Optional(
      t.Date({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      }),
    ),
    recurringFrequency: t.Optional(
      t.String({
        description: 'Minimum number of days between authorisations. Only for 3D Secure 2.',
      }),
    ),
    tokenService: t.Optional(
      t.UnionEnum(['VISATOKENSERVICE', 'MCTOKENSERVICE', 'AMEXTOKENSERVICE', 'TOKEN_SHARING'], {
        description: 'The name of the token service.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const TokenDetailsSchema = t.Object(
  {
    tokenData: t.Optional(t.Record(t.String(), t.String())),
    tokenDataType: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const RecurringDetailSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field contains additional data, which may be returned in a particular response.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      }),
    ),
    alias: t.Optional(
      t.String({
        description:
          'The alias of the credit card number.\n\nApplies only to recurring contracts storing credit card details',
      }),
    ),
    aliasType: t.Optional(
      t.String({
        description:
          'The alias type of the credit card number.\n\nApplies only to recurring contracts storing credit card details.',
      }),
    ),
    bank: t.Optional(BankAccountSchema),
    billingAddress: t.Optional(AddressSchema),
    card: t.Optional(CardSchema),
    contractTypes: t.Optional(
      t.Array(t.String(), { description: 'Types of recurring contracts.' }),
    ),
    creationDate: t.Optional(
      t.Date({ description: 'The date when the recurring details were created.' }),
    ),
    firstPspReference: t.Optional(
      t.String({
        description:
          'The `pspReference` of the first recurring payment that created the recurring detail.',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'An optional descriptive name for this recurring detail.' }),
    ),
    networkTxReference: t.Optional(
      t.String({
        description:
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
      }),
    ),
    paymentMethodVariant: t.Optional(
      t.String({
        description:
          'The  type or sub-brand of a payment method used, e.g. Visa Debit, Visa Corporate, etc. For more information, refer to [PaymentMethodVariant](https://docs.adyen.com/development-resources/paymentmethodvariant).',
      }),
    ),
    recurringDetailReference: t.String({
      description: 'The reference that uniquely identifies the recurring detail.',
    }),
    shopperName: t.Optional(NameSchema),
    socialSecurityNumber: t.Optional(
      t.String({
        description:
          "A shopper's social security number (only in countries where it is legal to collect).",
      }),
    ),
    tokenDetails: t.Optional(TokenDetailsSchema),
    transactionLinkId: t.Optional(
      t.String({
        description:
          'The unique identifier for the transaction link, used for Mastercard recurring transactions.',
      }),
    ),
    variant: t.String({
      description: 'The payment method, such as “mc", "visa", "ideal", "paypal".',
    }),
  },
  { additionalProperties: false },
)

export const RecurringDetailWrapperSchema = t.Object({
  RecurringDetail: t.Optional(RecurringDetailSchema),
})

export const RecurringDetailsRequestSchema = t.Object(
  {
    merchantAccount: t.String({
      description:
        'The merchant account identifier you want to process the (transaction) request with.',
    }),
    recurring: t.Optional(RecurringSchema),
    shopperReference: t.String({
      description:
        'The reference you use to uniquely identify the shopper (e.g. user ID or account ID).',
    }),
  },
  { additionalProperties: false },
)

export const RecurringDetailsResultSchema = t.Object(
  {
    creationDate: t.Optional(
      t.Date({ description: 'The date when the recurring details were created.' }),
    ),
    details: t.Optional(
      t.Array(RecurringDetailWrapperSchema, {
        description: 'Payment details stored for recurring payments.',
      }),
    ),
    lastKnownShopperEmail: t.Optional(
      t.String({ description: 'The most recent email for this shopper (if available).' }),
    ),
    shopperReference: t.Optional(
      t.String({
        description:
          'The reference you use to uniquely identify the shopper (e.g. user ID or account ID).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ScheduleAccountUpdaterRequestSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This field contains additional data, which may be required for a particular request.',
      }),
    ),
    card: t.Optional(CardSchema),
    merchantAccount: t.String({ description: 'Account of the merchant.' }),
    reference: t.String({ description: 'A reference that merchants can apply for the call.' }),
    selectedRecurringDetailReference: t.Optional(
      t.String({
        description: 'The selected detail recurring reference.\n\nOptional if `card` is provided.',
      }),
    ),
    shopperReference: t.Optional(
      t.String({
        description:
          'The reference of the shopper that owns the recurring contract.\n\nOptional if `card` is provided.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ScheduleAccountUpdaterResultSchema = t.Object(
  {
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction. This value is globally unique; quote it when communicating with us about this request.",
    }),
    result: t.String({
      description:
        'The result of scheduling an Account Updater. If scheduling was successful, this field returns **Success**; otherwise it contains the error message.',
    }),
  },
  { additionalProperties: false },
)

export const ServiceErrorSchema = t.Object(
  {
    additionalData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
    errorCode: t.Optional(t.String({ description: 'The error code mapped to the error message.' })),
    errorType: t.Optional(t.String({ description: 'The category of the error.' })),
    message: t.Optional(t.String({ description: 'A short explanation of the issue.' })),
    pspReference: t.Optional(t.String({ description: 'The PSP reference of the payment.' })),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP response status.',
      }),
    ),
  },
  { additionalProperties: false },
)
