import { Type, type Static } from 'typebox'

export const AddressSchema = Type.Object(
  {
    city: Type.String({
      maxLength: 3000,
      description: 'The name of the city. Maximum length: 3000 characters.',
    }),
    country: Type.String({
      description:
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    }),
    houseNumberOrName: Type.String({
      maxLength: 3000,
      description: 'The number or name of the house. Maximum length: 3000 characters.',
    }),
    postalCode: Type.String({
      description:
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    }),
    stateOrProvince: Type.Optional(
      Type.String({
        description:
          'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
      }),
    ),
    street: Type.String({
      maxLength: 3000,
      description:
        'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    }),
  },
  { ref: 'Address', additionalProperties: false },
)

export type Address = Static<typeof AddressSchema>

export const AmountSchema = Type.Object(
  {
    currency: Type.String({
      minLength: 3,
      maxLength: 3,
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: Type.Integer({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
  },
  { ref: 'Amount', additionalProperties: false },
)

export type Amount = Static<typeof AmountSchema>

export const BankAccountSchema = Type.Object(
  {
    bankAccountNumber: Type.Optional(
      Type.String({ description: 'The bank account number (without separators).' }),
    ),
    bankCity: Type.Optional(Type.String({ description: 'The bank city.' })),
    bankLocationId: Type.Optional(
      Type.String({
        description: 'The location id of the bank. The field value is `nil` in most cases.',
      }),
    ),
    bankName: Type.Optional(Type.String({ description: 'The name of the bank.' })),
    bic: Type.Optional(
      Type.String({
        description:
          'The [Business Identifier Code](https://en.wikipedia.org/wiki/ISO_9362) (BIC) is the SWIFT address assigned to a bank. The field value is `nil` in most cases.',
      }),
    ),
    countryCode: Type.Optional(
      Type.String({
        description:
          "Country code where the bank is located.\n\nA valid value is an ISO two-character country code (e.g. 'NL').",
      }),
    ),
    iban: Type.Optional(
      Type.String({
        description:
          'The [International Bank Account Number](https://en.wikipedia.org/wiki/International_Bank_Account_Number) (IBAN).',
      }),
    ),
    ownerName: Type.Optional(
      Type.String({
        description:
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
      }),
    ),
    taxId: Type.Optional(Type.String({ description: "The bank account holder's tax ID." })),
  },
  { ref: 'BankAccount', additionalProperties: false },
)

export type BankAccount = Static<typeof BankAccountSchema>

export const CardSchema = Type.Object(
  {
    cvc: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 20,
        description:
          'The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is known also as:\n* CVV2/CVC2 – length: 3 digits\n* CID – length: 4 digits\n> If you are using [Client-Side Encryption](https://docs.adyen.com/classic-integration/cse-integration-ecommerce), the CVC code is present in the encrypted data. You must never post the card details to the server.\n> This field must be always present in a [one-click payment request](https://docs.adyen.com/classic-integration/recurring-payments).\n> When this value is returned in a response, it is always empty because it is not stored.',
      }),
    ),
    expiryMonth: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2,
        description:
          'The card expiry month.\nFormat: 2 digits, zero-padded for single digits. For example:\n* 03 = March\n* 11 = November',
      }),
    ),
    expiryYear: Type.Optional(
      Type.String({
        minLength: 4,
        maxLength: 4,
        description: 'The card expiry year.\nFormat: 4 digits. For example: 2020',
      }),
    ),
    holderName: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'The name of the cardholder, as printed on the card.',
      }),
    ),
    issueNumber: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2,
        description: 'The issue number of the card (for some UK debit cards only).',
      }),
    ),
    number: Type.Optional(
      Type.String({
        minLength: 4,
        maxLength: 19,
        description:
          'The card number (4-19 characters). Do not use any separators.\nWhen this value is returned in a response, only the last 4 digits of the card number are returned.',
      }),
    ),
    startMonth: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2,
        description: 'The month component of the start date (for some UK debit cards only).',
      }),
    ),
    startYear: Type.Optional(
      Type.String({
        minLength: 4,
        maxLength: 4,
        description: 'The year component of the start date (for some UK debit cards only).',
      }),
    ),
  },
  { ref: 'Card', additionalProperties: false },
)

export type Card = Static<typeof CardSchema>

export const PermitRestrictionSchema = Type.Object(
  {
    maxAmount: Type.Optional(AmountSchema),
    singleTransactionLimit: Type.Optional(AmountSchema),
    singleUse: Type.Optional(
      Type.Boolean({
        description:
          'Only a single payment can be made using this permit if set to true, otherwise multiple payments are allowed.',
      }),
    ),
  },
  { ref: 'PermitRestriction', additionalProperties: false },
)

export type PermitRestriction = Static<typeof PermitRestrictionSchema>

export const PermitSchema = Type.Object(
  {
    partnerId: Type.Optional(
      Type.String({
        description: 'Partner ID (when using the permit-per-partner token sharing model).',
      }),
    ),
    profileReference: Type.Optional(
      Type.String({
        description: 'The profile to apply to this permit (when using the shared permits model).',
      }),
    ),
    restriction: Type.Optional(PermitRestrictionSchema),
    resultKey: Type.Optional(
      Type.String({ description: 'The key to link permit requests to permit results.' }),
    ),
    validTillDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The expiry date for this permit.' }),
    ),
  },
  { ref: 'Permit', additionalProperties: false },
)

export type Permit = Static<typeof PermitSchema>

export const CreatePermitRequestSchema = Type.Object(
  {
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    permits: Type.Array(PermitSchema, {
      description: 'The permits to create for this recurring contract.',
    }),
    recurringDetailReference: Type.String({
      description: 'The recurring contract the new permits will use.',
    }),
    shopperReference: Type.String({
      description:
        "The shopper's reference to uniquely identify this shopper (e.g. user ID or account ID).",
    }),
  },
  { ref: 'CreatePermitRequest', additionalProperties: false },
)

export type CreatePermitRequest = Static<typeof CreatePermitRequestSchema>

export const PermitResultSchema = Type.Object(
  {
    resultKey: Type.Optional(
      Type.String({ description: 'The key to link permit requests to permit results.' }),
    ),
    token: Type.Optional(
      Type.String({
        description: 'The permit token which is used to make payments by the partner company.',
      }),
    ),
  },
  { ref: 'PermitResult', additionalProperties: false },
)

export type PermitResult = Static<typeof PermitResultSchema>

export const CreatePermitResultSchema = Type.Object(
  {
    permitResultList: Type.Optional(
      Type.Array(PermitResultSchema, { description: 'List of new permits.' }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description:
          'A unique reference associated with the request. This value is globally unique; quote it when communicating with us about this request.',
      }),
    ),
  },
  { ref: 'CreatePermitResult', additionalProperties: false },
)

export type CreatePermitResult = Static<typeof CreatePermitResultSchema>

export const DisablePermitRequestSchema = Type.Object(
  {
    merchantAccount: Type.String({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    token: Type.String({ description: 'The permit token to disable.' }),
  },
  { ref: 'DisablePermitRequest', additionalProperties: false },
)

export type DisablePermitRequest = Static<typeof DisablePermitRequestSchema>

export const DisablePermitResultSchema = Type.Object(
  {
    pspReference: Type.Optional(
      Type.String({
        description:
          'A unique reference associated with the request. This value is globally unique; quote it when communicating with us about this request.',
      }),
    ),
    status: Type.Optional(Type.String({ description: 'Status of the disable request.' })),
  },
  { ref: 'DisablePermitResult', additionalProperties: false },
)

export type DisablePermitResult = Static<typeof DisablePermitResultSchema>

export const DisableRequestSchema = Type.Object(
  {
    contract: Type.Optional(
      Type.String({
        description:
          'Specify the contract if you only want to disable a specific use.\n\nThis field can be set to one of the following values, or to their combination (comma-separated):\n* ONECLICK\n* RECURRING\n* PAYOUT',
      }),
    ),
    merchantAccount: Type.String({
      description:
        'The merchant account identifier with which you want to process the transaction.',
    }),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'The ID that uniquely identifies the recurring detail reference.\n\nIf it is not provided, the whole recurring contract of the `shopperReference` will be disabled, which includes all recurring details.',
      }),
    ),
    shopperReference: Type.String({
      description:
        'The ID that uniquely identifies the shopper.\n\nThis `shopperReference` must be the same as the `shopperReference` used in the initial payment.',
    }),
  },
  { ref: 'DisableRequest', additionalProperties: false },
)

export type DisableRequest = Static<typeof DisableRequestSchema>

export const DisableResultSchema = Type.Object(
  {
    response: Type.Optional(
      Type.String({
        description:
          'Depending on whether a specific recurring detail was in the request, result is either [detail-successfully-disabled] or [all-details-successfully-disabled].',
      }),
    ),
  },
  { ref: 'DisableResult', additionalProperties: false },
)

export type DisableResult = Static<typeof DisableResultSchema>

export const NameSchema = Type.Object(
  {
    firstName: Type.String({ maxLength: 80, description: 'The first name.' }),
    lastName: Type.String({ maxLength: 80, description: 'The last name.' }),
  },
  { ref: 'Name', additionalProperties: false },
)

export type Name = Static<typeof NameSchema>

export const NotifyShopperRequestSchema = Type.Object(
  {
    amount: AmountSchema,
    billingDate: Type.Optional(
      Type.String({
        description:
          'Date on which the subscription amount will be debited from the shopper. In YYYY-MM-DD format',
      }),
    ),
    billingSequenceNumber: Type.Optional(
      Type.String({
        description: 'Sequence of the debit. Depends on Frequency and Billing Attempts Rule.',
      }),
    ),
    displayedReference: Type.Optional(
      Type.String({
        description:
          'Reference of Pre-debit notification that is displayed to the shopper. Optional field. Maps to reference if missing',
      }),
    ),
    merchantAccount: Type.String({
      description:
        'The merchant account identifier with which you want to process the transaction.',
    }),
    recurringDetailReference: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    reference: Type.String({
      description:
        'Pre-debit notification reference sent by the merchant. This is a mandatory field',
    }),
    shopperReference: Type.String({
      description:
        'The ID that uniquely identifies the shopper.\n\nThis `shopperReference` must be the same as the `shopperReference` used in the initial payment.',
    }),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
  },
  { ref: 'NotifyShopperRequest', additionalProperties: false },
)

export type NotifyShopperRequest = Static<typeof NotifyShopperRequestSchema>

export const NotifyShopperResultSchema = Type.Object(
  {
    displayedReference: Type.Optional(
      Type.String({
        description: 'Reference of Pre-debit notification that is displayed to the shopper',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'A simple description of the `resultCode`.' }),
    ),
    pspReference: Type.Optional(
      Type.String({ description: 'The unique reference that is associated with the request.' }),
    ),
    reference: Type.Optional(
      Type.String({ description: 'Reference of Pre-debit notification sent in my the merchant' }),
    ),
    resultCode: Type.Optional(
      Type.String({ description: 'The code indicating the status of notification.' }),
    ),
    shopperNotificationReference: Type.Optional(
      Type.String({ description: 'The unique reference for the request sent downstream.' }),
    ),
    storedPaymentMethodId: Type.Optional(
      Type.String({
        description:
          'This is the recurringDetailReference returned in the response when token was created',
      }),
    ),
  },
  { ref: 'NotifyShopperResult', additionalProperties: false },
)

export type NotifyShopperResult = Static<typeof NotifyShopperResultSchema>

export const RecurringSchema = Type.Object(
  {
    contract: Type.Optional(
      Type.Union(
        [
          Type.Literal('ONECLICK'),
          Type.Literal('ONECLICK,RECURRING'),
          Type.Literal('RECURRING'),
          Type.Literal('PAYOUT'),
          Type.Literal('EXTERNAL'),
        ],
        {
          description:
            'The type of recurring contract to be used.\nPossible values:\n* `ONECLICK` – Payment details can be used to initiate a one-click payment, where the shopper enters the [card security code (CVC/CVV)](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid).\n* `RECURRING` – Payment details can be used without the card security code to initiate [card-not-present transactions](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-not-present-cnp).\n* `ONECLICK,RECURRING` – Payment details can be used regardless of whether the shopper is on your site or not.\n* `PAYOUT` – Payment details can be used to [make a payout](https://docs.adyen.com/online-payments/online-payouts).\n* `EXTERNAL` - Use this when you store payment details and send the raw card number or network token directly in your API request.\n',
        },
      ),
    ),
    recurringDetailName: Type.Optional(
      Type.String({ description: 'A descriptive name for this detail.' }),
    ),
    recurringExpiry: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      }),
    ),
    recurringFrequency: Type.Optional(
      Type.String({
        description: 'Minimum number of days between authorisations. Only for 3D Secure 2.',
      }),
    ),
    tokenService: Type.Optional(
      Type.Union(
        [
          Type.Literal('VISATOKENSERVICE'),
          Type.Literal('MCTOKENSERVICE'),
          Type.Literal('AMEXTOKENSERVICE'),
          Type.Literal('TOKEN_SHARING'),
        ],
        { description: 'The name of the token service.' },
      ),
    ),
  },
  { ref: 'Recurring', additionalProperties: false },
)

export type Recurring = Static<typeof RecurringSchema>

export const TokenDetailsSchema = Type.Object(
  {
    tokenData: Type.Optional(Type.Record(Type.String(), Type.String())),
    tokenDataType: Type.Optional(Type.String()),
  },
  { ref: 'TokenDetails', additionalProperties: false },
)

export type TokenDetails = Static<typeof TokenDetailsSchema>

export const RecurringDetailSchema = Type.Object(
  {
    additionalData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'This field contains additional data, which may be returned in a particular response.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      }),
    ),
    alias: Type.Optional(
      Type.String({
        description:
          'The alias of the credit card number.\n\nApplies only to recurring contracts storing credit card details',
      }),
    ),
    aliasType: Type.Optional(
      Type.String({
        description:
          'The alias type of the credit card number.\n\nApplies only to recurring contracts storing credit card details.',
      }),
    ),
    bank: Type.Optional(BankAccountSchema),
    billingAddress: Type.Optional(AddressSchema),
    card: Type.Optional(CardSchema),
    contractTypes: Type.Optional(
      Type.Array(Type.String(), { description: 'Types of recurring contracts.' }),
    ),
    creationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date when the recurring details were created.',
      }),
    ),
    firstPspReference: Type.Optional(
      Type.String({
        description:
          'The `pspReference` of the first recurring payment that created the recurring detail.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'An optional descriptive name for this recurring detail.' }),
    ),
    networkTxReference: Type.Optional(
      Type.String({
        description:
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
      }),
    ),
    paymentMethodVariant: Type.Optional(
      Type.String({
        description:
          'The  type or sub-brand of a payment method used, e.g. Visa Debit, Visa Corporate, etc. For more information, refer to [PaymentMethodVariant](https://docs.adyen.com/development-resources/paymentmethodvariant).',
      }),
    ),
    recurringDetailReference: Type.String({
      description: 'The reference that uniquely identifies the recurring detail.',
    }),
    shopperName: Type.Optional(NameSchema),
    socialSecurityNumber: Type.Optional(
      Type.String({
        description:
          "A shopper's social security number (only in countries where it is legal to collect).",
      }),
    ),
    tokenDetails: Type.Optional(TokenDetailsSchema),
    transactionLinkId: Type.Optional(
      Type.String({
        description:
          'The unique identifier for the transaction link, used for Mastercard recurring transactions.',
      }),
    ),
    variant: Type.String({
      description: 'The payment method, such as “mc", "visa", "ideal", "paypal".',
    }),
  },
  { ref: 'RecurringDetail', additionalProperties: false },
)

export type RecurringDetail = Static<typeof RecurringDetailSchema>

export const RecurringDetailWrapperSchema = Type.Object(
  { RecurringDetail: Type.Optional(RecurringDetailSchema) },
  { ref: 'RecurringDetailWrapper' },
)

export type RecurringDetailWrapper = Static<typeof RecurringDetailWrapperSchema>

export const RecurringDetailsRequestSchema = Type.Object(
  {
    merchantAccount: Type.String({
      description:
        'The merchant account identifier you want to process the (transaction) request with.',
    }),
    recurring: Type.Optional(RecurringSchema),
    shopperReference: Type.String({
      description:
        'The reference you use to uniquely identify the shopper (e.g. user ID or account ID).',
    }),
  },
  { ref: 'RecurringDetailsRequest', additionalProperties: false },
)

export type RecurringDetailsRequest = Static<typeof RecurringDetailsRequestSchema>

export const RecurringDetailsResultSchema = Type.Object(
  {
    creationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date when the recurring details were created.',
      }),
    ),
    details: Type.Optional(
      Type.Array(RecurringDetailWrapperSchema, {
        description: 'Payment details stored for recurring payments.',
      }),
    ),
    lastKnownShopperEmail: Type.Optional(
      Type.String({ description: 'The most recent email for this shopper (if available).' }),
    ),
    shopperReference: Type.Optional(
      Type.String({
        description:
          'The reference you use to uniquely identify the shopper (e.g. user ID or account ID).',
      }),
    ),
  },
  { ref: 'RecurringDetailsResult', additionalProperties: false },
)

export type RecurringDetailsResult = Static<typeof RecurringDetailsResultSchema>

export const ScheduleAccountUpdaterRequestSchema = Type.Object(
  {
    additionalData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'This field contains additional data, which may be required for a particular request.',
      }),
    ),
    card: Type.Optional(CardSchema),
    merchantAccount: Type.String({ description: 'Account of the merchant.' }),
    reference: Type.String({ description: 'A reference that merchants can apply for the call.' }),
    selectedRecurringDetailReference: Type.Optional(
      Type.String({
        description: 'The selected detail recurring reference.\n\nOptional if `card` is provided.',
      }),
    ),
    shopperReference: Type.Optional(
      Type.String({
        description:
          'The reference of the shopper that owns the recurring contract.\n\nOptional if `card` is provided.',
      }),
    ),
  },
  { ref: 'ScheduleAccountUpdaterRequest', additionalProperties: false },
)

export type ScheduleAccountUpdaterRequest = Static<typeof ScheduleAccountUpdaterRequestSchema>

export const ScheduleAccountUpdaterResultSchema = Type.Object(
  {
    pspReference: Type.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction. This value is globally unique; quote it when communicating with us about this request.",
    }),
    result: Type.String({
      description:
        'The result of scheduling an Account Updater. If scheduling was successful, this field returns **Success**; otherwise it contains the error message.',
    }),
  },
  { ref: 'ScheduleAccountUpdaterResult', additionalProperties: false },
)

export type ScheduleAccountUpdaterResult = Static<typeof ScheduleAccountUpdaterResultSchema>

export const ServiceErrorSchema = Type.Object(
  {
    additionalData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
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

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const PostDisableDisableARecurringContractExample = {
  summary: 'Disable a recurring contract',
  value: {
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    recurringDetailReference: '8314442372419167',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostListRecurringDetailsListAllRecurringDetailsExample = {
  summary: 'List recurring details of the specified contract value',
  value: {
    recurring: { contract: 'RECURRING' },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostNotifyShopperNotifyShopperOfUpcomingRecurringPaymentExample = {
  summary: 'Request issuer to notify shopper of upcoming recurring payment',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    storedPaymentMethodId: '8415995487234100',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    amount: { currency: 'INR', value: 1000 },
    billingDate: '2021-03-16',
    reference: 'Example reference',
    displayedReference: 'exampleDisplayedReference',
  },
}
export const PostNotifyShopperNotifyShopperOfUpcomingRecurringPayment200Example = {
  summary: "Example response for request 'notifyShopper'",
  value: {
    message: 'Request Processed Successfully',
    resultCode: 'Success',
    shopperNotificationReference: '9915003646742627',
    storedPaymentMethodId: '8415995487234100',
    pspReference: 'M5N7TQ4TG5PFWR50',
    reference: 'Example reference',
    displayedReference: 'exampleDisplayedReference',
  },
}
export const PostScheduleAccountUpdaterScheduleAccountUpdaterWithCardDataExample = {
  summary: 'Schedule AccountUpdater with card data',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_REFERENCE',
    card: {
      expiryMonth: '03',
      expiryYear: '2030',
      holderName: 'Adyen Test',
      number: '4111111111111111',
    },
  },
}
export const PostScheduleAccountUpdaterScheduleAccountUpdaterWithCardData200Example = {
  summary: 'Scheduled Account Updater with card data',
  value: { pspReference: 'QFQTPCQ8HXSKGK82', result: 'Success' },
}
export const PostScheduleAccountUpdaterScheduleAccountUpdaterWithTokenDataExample = {
  summary: 'Schedule AccountUpdater with token data',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_REFERENCE',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    selectedRecurringDetailReference: '8814232895168272',
  },
}
export const PostScheduleAccountUpdaterScheduleAccountUpdaterWithTokenData200Example = {
  summary: 'Scheduled Account Updater with token data',
  value: { pspReference: 'JLCMPCQ8HXSKGK82', result: 'Success' },
}
export const PostScheduleAccountUpdaterScheduleAccountUpdaterWithTokenData422Example = {
  summary: 'Error response for RecurringShopper not found',
  value: {
    status: 422,
    errorCode: '000',
    message: 'RecurringShopper not found',
    errorType: 'validation',
  },
}
