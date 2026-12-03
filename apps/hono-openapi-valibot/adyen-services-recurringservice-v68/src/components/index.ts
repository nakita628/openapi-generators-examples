import * as v from 'valibot'

export const AddressSchema = v.pipe(
  v.strictObject({
    city: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3000)),
      v.description('The name of the city. Maximum length: 3000 characters.'),
    ),
    country: v.pipe(
      v.string(),
      v.description(
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
      ),
    ),
    houseNumberOrName: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3000)),
      v.description('The number or name of the house. Maximum length: 3000 characters.'),
    ),
    postalCode: v.pipe(
      v.string(),
      v.description(
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
      ),
    ),
    stateOrProvince: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
        ),
      ),
    ),
    street: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3000)),
      v.description(
        'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
      ),
    ),
  }),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AmountSchema = v.pipe(
  v.strictObject({
    currency: v.pipe(
      v.pipe(v.string(), v.codePoints(3)),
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

export const BankAccountSchema = v.pipe(
  v.partial(
    v.strictObject({
      bankAccountNumber: v.pipe(
        v.string(),
        v.description('The bank account number (without separators).'),
      ),
      bankCity: v.pipe(v.string(), v.description('The bank city.')),
      bankLocationId: v.pipe(
        v.string(),
        v.description('The location id of the bank. The field value is `nil` in most cases.'),
      ),
      bankName: v.pipe(v.string(), v.description('The name of the bank.')),
      bic: v.pipe(
        v.string(),
        v.description(
          'The [Business Identifier Code](https://en.wikipedia.org/wiki/ISO_9362) (BIC) is the SWIFT address assigned to a bank. The field value is `nil` in most cases.',
        ),
      ),
      countryCode: v.pipe(
        v.string(),
        v.description(
          "Country code where the bank is located.\n\nA valid value is an ISO two-character country code (e.g. 'NL').",
        ),
      ),
      iban: v.pipe(
        v.string(),
        v.description(
          'The [International Bank Account Number](https://en.wikipedia.org/wiki/International_Bank_Account_Number) (IBAN).',
        ),
      ),
      ownerName: v.pipe(
        v.string(),
        v.description(
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
        ),
      ),
      taxId: v.pipe(v.string(), v.description("The bank account holder's tax ID.")),
    }),
  ),
  v.metadata({ ref: 'BankAccount' }),
)

export type BankAccount = v.InferOutput<typeof BankAccountSchema>

export const CardSchema = v.pipe(
  v.partial(
    v.strictObject({
      cvc: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
        v.description(
          'The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is known also as:\n* CVV2/CVC2 – length: 3 digits\n* CID – length: 4 digits\n> If you are using [Client-Side Encryption](https://docs.adyen.com/classic-integration/cse-integration-ecommerce), the CVC code is present in the encrypted data. You must never post the card details to the server.\n> This field must be always present in a [one-click payment request](https://docs.adyen.com/classic-integration/recurring-payments).\n> When this value is returned in a response, it is always empty because it is not stored.',
        ),
      ),
      expiryMonth: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
        v.description(
          'The card expiry month.\nFormat: 2 digits, zero-padded for single digits. For example:\n* 03 = March\n* 11 = November',
        ),
      ),
      expiryYear: v.pipe(
        v.pipe(v.string(), v.codePoints(4)),
        v.description('The card expiry year.\nFormat: 4 digits. For example: 2020'),
      ),
      holderName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('The name of the cardholder, as printed on the card.'),
      ),
      issueNumber: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
        v.description('The issue number of the card (for some UK debit cards only).'),
      ),
      number: v.pipe(
        v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(19)),
        v.description(
          'The card number (4-19 characters). Do not use any separators.\nWhen this value is returned in a response, only the last 4 digits of the card number are returned.',
        ),
      ),
      startMonth: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
        v.description('The month component of the start date (for some UK debit cards only).'),
      ),
      startYear: v.pipe(
        v.pipe(v.string(), v.codePoints(4)),
        v.description('The year component of the start date (for some UK debit cards only).'),
      ),
    }),
  ),
  v.metadata({ ref: 'Card' }),
)

export type Card = v.InferOutput<typeof CardSchema>

export const PermitRestrictionSchema = v.pipe(
  v.partial(
    v.strictObject({
      maxAmount: v.pipe(
        AmountSchema,
        v.description(
          'The total sum amount of one or more payments made using this permit may not exceed this amount if set.',
        ),
      ),
      singleTransactionLimit: v.pipe(
        AmountSchema,
        v.description(
          'The amount of any single payment using this permit may not exceed this amount if set.',
        ),
      ),
      singleUse: v.pipe(
        v.boolean(),
        v.description(
          'Only a single payment can be made using this permit if set to true, otherwise multiple payments are allowed.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PermitRestriction' }),
)

export type PermitRestriction = v.InferOutput<typeof PermitRestrictionSchema>

export const PermitSchema = v.pipe(
  v.partial(
    v.strictObject({
      partnerId: v.pipe(
        v.string(),
        v.description('Partner ID (when using the permit-per-partner token sharing model).'),
      ),
      profileReference: v.pipe(
        v.string(),
        v.description('The profile to apply to this permit (when using the shared permits model).'),
      ),
      restriction: v.pipe(
        PermitRestrictionSchema,
        v.description('Permit level restriction overrides.'),
      ),
      resultKey: v.pipe(
        v.string(),
        v.description('The key to link permit requests to permit results.'),
      ),
      validTillDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The expiry date for this permit.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Permit' }),
)

export type Permit = v.InferOutput<typeof PermitSchema>

export const CreatePermitRequestSchema = v.pipe(
  v.strictObject({
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    permits: v.pipe(
      v.array(PermitSchema),
      v.description('The permits to create for this recurring contract.'),
    ),
    recurringDetailReference: v.pipe(
      v.string(),
      v.description('The recurring contract the new permits will use.'),
    ),
    shopperReference: v.pipe(
      v.string(),
      v.description(
        "The shopper's reference to uniquely identify this shopper (e.g. user ID or account ID).",
      ),
    ),
  }),
  v.metadata({ ref: 'CreatePermitRequest' }),
)

export type CreatePermitRequest = v.InferOutput<typeof CreatePermitRequestSchema>

export const PermitResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      resultKey: v.pipe(
        v.string(),
        v.description('The key to link permit requests to permit results.'),
      ),
      token: v.pipe(
        v.string(),
        v.description('The permit token which is used to make payments by the partner company.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PermitResult' }),
)

export type PermitResult = v.InferOutput<typeof PermitResultSchema>

export const CreatePermitResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      permitResultList: v.pipe(v.array(PermitResultSchema), v.description('List of new permits.')),
      pspReference: v.pipe(
        v.string(),
        v.description(
          'A unique reference associated with the request. This value is globally unique; quote it when communicating with us about this request.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CreatePermitResult' }),
)

export type CreatePermitResult = v.InferOutput<typeof CreatePermitResultSchema>

export const DisablePermitRequestSchema = v.pipe(
  v.strictObject({
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier, with which you want to process the transaction.',
      ),
    ),
    token: v.pipe(v.string(), v.description('The permit token to disable.')),
  }),
  v.metadata({ ref: 'DisablePermitRequest' }),
)

export type DisablePermitRequest = v.InferOutput<typeof DisablePermitRequestSchema>

export const DisablePermitResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      pspReference: v.pipe(
        v.string(),
        v.description(
          'A unique reference associated with the request. This value is globally unique; quote it when communicating with us about this request.',
        ),
      ),
      status: v.pipe(v.string(), v.description('Status of the disable request.')),
    }),
  ),
  v.metadata({ ref: 'DisablePermitResult' }),
)

export type DisablePermitResult = v.InferOutput<typeof DisablePermitResultSchema>

export const DisableRequestSchema = v.pipe(
  v.strictObject({
    contract: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specify the contract if you only want to disable a specific use.\n\nThis field can be set to one of the following values, or to their combination (comma-separated):\n* ONECLICK\n* RECURRING\n* PAYOUT',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier with which you want to process the transaction.',
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID that uniquely identifies the recurring detail reference.\n\nIf it is not provided, the whole recurring contract of the `shopperReference` will be disabled, which includes all recurring details.',
        ),
      ),
    ),
    shopperReference: v.pipe(
      v.string(),
      v.description(
        'The ID that uniquely identifies the shopper.\n\nThis `shopperReference` must be the same as the `shopperReference` used in the initial payment.',
      ),
    ),
  }),
  v.metadata({ ref: 'DisableRequest' }),
)

export type DisableRequest = v.InferOutput<typeof DisableRequestSchema>

export const DisableResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      response: v.pipe(
        v.string(),
        v.description(
          'Depending on whether a specific recurring detail was in the request, result is either [detail-successfully-disabled] or [all-details-successfully-disabled].',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DisableResult' }),
)

export type DisableResult = v.InferOutput<typeof DisableResultSchema>

export const NameSchema = v.pipe(
  v.strictObject({
    firstName: v.pipe(v.pipe(v.string(), v.maxCodePoints(80)), v.description('The first name.')),
    lastName: v.pipe(v.pipe(v.string(), v.maxCodePoints(80)), v.description('The last name.')),
  }),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const NotifyShopperRequestSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(AmountSchema, v.description('The amount of the upcoming payment.')),
    billingDate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Date on which the subscription amount will be debited from the shopper. In YYYY-MM-DD format',
        ),
      ),
    ),
    billingSequenceNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('Sequence of the debit. Depends on Frequency and Billing Attempts Rule.'),
      ),
    ),
    displayedReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Reference of Pre-debit notification that is displayed to the shopper. Optional field. Maps to reference if missing',
        ),
      ),
    ),
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier with which you want to process the transaction.',
      ),
    ),
    recurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
    reference: v.pipe(
      v.string(),
      v.description(
        'Pre-debit notification reference sent by the merchant. This is a mandatory field',
      ),
    ),
    shopperReference: v.pipe(
      v.string(),
      v.description(
        'The ID that uniquely identifies the shopper.\n\nThis `shopperReference` must be the same as the `shopperReference` used in the initial payment.',
      ),
    ),
    storedPaymentMethodId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the `recurringDetailReference` returned in the response when you created the token.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'NotifyShopperRequest' }),
)

export type NotifyShopperRequest = v.InferOutput<typeof NotifyShopperRequestSchema>

export const NotifyShopperResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      displayedReference: v.pipe(
        v.string(),
        v.description('Reference of Pre-debit notification that is displayed to the shopper'),
      ),
      message: v.pipe(v.string(), v.description('A simple description of the `resultCode`.')),
      pspReference: v.pipe(
        v.string(),
        v.description('The unique reference that is associated with the request.'),
      ),
      reference: v.pipe(
        v.string(),
        v.description('Reference of Pre-debit notification sent in my the merchant'),
      ),
      resultCode: v.pipe(
        v.string(),
        v.description('The code indicating the status of notification.'),
      ),
      shopperNotificationReference: v.pipe(
        v.string(),
        v.description('The unique reference for the request sent downstream.'),
      ),
      storedPaymentMethodId: v.pipe(
        v.string(),
        v.description(
          'This is the recurringDetailReference returned in the response when token was created',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'NotifyShopperResult' }),
)

export type NotifyShopperResult = v.InferOutput<typeof NotifyShopperResultSchema>

export const RecurringSchema = v.pipe(
  v.partial(
    v.strictObject({
      contract: v.pipe(
        v.picklist(['ONECLICK', 'ONECLICK,RECURRING', 'RECURRING', 'PAYOUT', 'EXTERNAL']),
        v.description(
          'The type of recurring contract to be used.\nPossible values:\n* `ONECLICK` – Payment details can be used to initiate a one-click payment, where the shopper enters the [card security code (CVC/CVV)](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid).\n* `RECURRING` – Payment details can be used without the card security code to initiate [card-not-present transactions](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-not-present-cnp).\n* `ONECLICK,RECURRING` – Payment details can be used regardless of whether the shopper is on your site or not.\n* `PAYOUT` – Payment details can be used to [make a payout](https://docs.adyen.com/online-payments/online-payouts).\n* `EXTERNAL` - Use this when you store payment details and send the raw card number or network token directly in your API request.\n',
        ),
      ),
      recurringDetailName: v.pipe(v.string(), v.description('A descriptive name for this detail.')),
      recurringExpiry: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
        ),
      ),
      recurringFrequency: v.pipe(
        v.string(),
        v.description('Minimum number of days between authorisations. Only for 3D Secure 2.'),
      ),
      tokenService: v.pipe(
        v.picklist(['VISATOKENSERVICE', 'MCTOKENSERVICE', 'AMEXTOKENSERVICE', 'TOKEN_SHARING']),
        v.description('The name of the token service.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Recurring' }),
)

export type Recurring = v.InferOutput<typeof RecurringSchema>

export const TokenDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({ tokenData: v.record(v.string(), v.string()), tokenDataType: v.string() }),
  ),
  v.metadata({ ref: 'TokenDetails' }),
)

export type TokenDetails = v.InferOutput<typeof TokenDetailsSchema>

export const RecurringDetailSchema = v.pipe(
  v.strictObject({
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'This field contains additional data, which may be returned in a particular response.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
        ),
      ),
    ),
    alias: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The alias of the credit card number.\n\nApplies only to recurring contracts storing credit card details',
        ),
      ),
    ),
    aliasType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The alias type of the credit card number.\n\nApplies only to recurring contracts storing credit card details.',
        ),
      ),
    ),
    bank: v.optional(
      v.pipe(BankAccountSchema, v.description('A container for bank account data.')),
    ),
    billingAddress: v.optional(v.pipe(AddressSchema, v.description('The billing address.'))),
    card: v.optional(v.pipe(CardSchema, v.description('A container for card data.'))),
    contractTypes: v.optional(
      v.pipe(v.array(v.string()), v.description('Types of recurring contracts.')),
    ),
    creationDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the recurring details were created.'),
      ),
    ),
    firstPspReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `pspReference` of the first recurring payment that created the recurring detail.',
        ),
      ),
    ),
    name: v.optional(
      v.pipe(v.string(), v.description('An optional descriptive name for this recurring detail.')),
    ),
    networkTxReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
        ),
      ),
    ),
    paymentMethodVariant: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The  type or sub-brand of a payment method used, e.g. Visa Debit, Visa Corporate, etc. For more information, refer to [PaymentMethodVariant](https://docs.adyen.com/development-resources/paymentmethodvariant).',
        ),
      ),
    ),
    recurringDetailReference: v.pipe(
      v.string(),
      v.description('The reference that uniquely identifies the recurring detail.'),
    ),
    shopperName: v.optional(v.pipe(NameSchema, v.description('The name of the shopper.'))),
    socialSecurityNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "A shopper's social security number (only in countries where it is legal to collect).",
        ),
      ),
    ),
    tokenDetails: v.optional(TokenDetailsSchema),
    transactionLinkId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the transaction link, used for Mastercard recurring transactions.',
        ),
      ),
    ),
    variant: v.pipe(
      v.string(),
      v.description('The payment method, such as “mc", "visa", "ideal", "paypal".'),
    ),
  }),
  v.metadata({ ref: 'RecurringDetail' }),
)

export type RecurringDetail = v.InferOutput<typeof RecurringDetailSchema>

export const RecurringDetailWrapperSchema = v.pipe(
  v.partial(v.object({ RecurringDetail: RecurringDetailSchema })),
  v.metadata({ ref: 'RecurringDetailWrapper' }),
)

export type RecurringDetailWrapper = v.InferOutput<typeof RecurringDetailWrapperSchema>

export const RecurringDetailsRequestSchema = v.pipe(
  v.strictObject({
    merchantAccount: v.pipe(
      v.string(),
      v.description(
        'The merchant account identifier you want to process the (transaction) request with.',
      ),
    ),
    recurring: v.optional(
      v.pipe(
        RecurringSchema,
        v.description(
          "A container for the type of a recurring contract to be retrieved.\n\nThe contract value needs to match the contract value submitted in the payment transaction used to create a recurring contract.\nHowever, if `ONECLICK,RECURRING` is the original contract definition in the initial payment, then `contract` should take either `ONECLICK` or `RECURRING`, depending on whether or not you want the shopper to enter their card's security code when they finalize their purchase.",
        ),
      ),
    ),
    shopperReference: v.pipe(
      v.string(),
      v.description(
        'The reference you use to uniquely identify the shopper (e.g. user ID or account ID).',
      ),
    ),
  }),
  v.metadata({ ref: 'RecurringDetailsRequest' }),
)

export type RecurringDetailsRequest = v.InferOutput<typeof RecurringDetailsRequestSchema>

export const RecurringDetailsResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      creationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the recurring details were created.'),
      ),
      details: v.pipe(
        v.array(RecurringDetailWrapperSchema),
        v.description('Payment details stored for recurring payments.'),
      ),
      lastKnownShopperEmail: v.pipe(
        v.string(),
        v.description('The most recent email for this shopper (if available).'),
      ),
      shopperReference: v.pipe(
        v.string(),
        v.description(
          'The reference you use to uniquely identify the shopper (e.g. user ID or account ID).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'RecurringDetailsResult' }),
)

export type RecurringDetailsResult = v.InferOutput<typeof RecurringDetailsResultSchema>

export const ScheduleAccountUpdaterRequestSchema = v.pipe(
  v.strictObject({
    additionalData: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'This field contains additional data, which may be required for a particular request.',
        ),
      ),
    ),
    card: v.optional(
      v.pipe(
        CardSchema,
        v.description(
          'Credit card data.\n\nOptional if `shopperReference` and `selectedRecurringDetailReference` are provided.',
        ),
      ),
    ),
    merchantAccount: v.pipe(v.string(), v.description('Account of the merchant.')),
    reference: v.pipe(
      v.string(),
      v.description('A reference that merchants can apply for the call.'),
    ),
    selectedRecurringDetailReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The selected detail recurring reference.\n\nOptional if `card` is provided.',
        ),
      ),
    ),
    shopperReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The reference of the shopper that owns the recurring contract.\n\nOptional if `card` is provided.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ScheduleAccountUpdaterRequest' }),
)

export type ScheduleAccountUpdaterRequest = v.InferOutput<
  typeof ScheduleAccountUpdaterRequestSchema
>

export const ScheduleAccountUpdaterResultSchema = v.pipe(
  v.strictObject({
    pspReference: v.pipe(
      v.string(),
      v.description(
        "Adyen's 16-character unique reference associated with the transaction. This value is globally unique; quote it when communicating with us about this request.",
      ),
    ),
    result: v.pipe(
      v.string(),
      v.description(
        'The result of scheduling an Account Updater. If scheduling was successful, this field returns **Success**; otherwise it contains the error message.',
      ),
    ),
  }),
  v.metadata({ ref: 'ScheduleAccountUpdaterResult' }),
)

export type ScheduleAccountUpdaterResult = v.InferOutput<typeof ScheduleAccountUpdaterResultSchema>

export const ServiceErrorSchema = v.pipe(
  v.partial(
    v.strictObject({
      additionalData: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
        ),
      ),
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
