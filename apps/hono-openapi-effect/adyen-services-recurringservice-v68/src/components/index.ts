import { Schema, SchemaTransformation } from 'effect'

export const AddressSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({ description: 'The name of the city. Maximum length: 3000 characters.' }),
    country: Schema.String.annotate({
      description:
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    }),
    houseNumberOrName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({
      description: 'The number or name of the house. Maximum length: 3000 characters.',
    }),
    postalCode: Schema.String.annotate({
      description:
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    }),
    stateOrProvince: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
      }),
    ),
    street: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({
      description:
        'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'city',
          'country',
          'houseNumberOrName',
          'postalCode',
          'stateOrProvince',
          'street',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AmountSchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({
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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['currency', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Amount' })

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const BankAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    bankAccountNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The bank account number (without separators).' }),
    ),
    bankCity: Schema.optionalKey(Schema.String.annotate({ description: 'The bank city.' })),
    bankLocationId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The location id of the bank. The field value is `nil` in most cases.',
      }),
    ),
    bankName: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the bank.' })),
    bic: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [Business Identifier Code](https://en.wikipedia.org/wiki/ISO_9362) (BIC) is the SWIFT address assigned to a bank. The field value is `nil` in most cases.',
      }),
    ),
    countryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Country code where the bank is located.\n\nA valid value is an ISO two-character country code (e.g. 'NL').",
      }),
    ),
    iban: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [International Bank Account Number](https://en.wikipedia.org/wiki/International_Bank_Account_Number) (IBAN).',
      }),
    ),
    ownerName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
      }),
    ),
    taxId: Schema.optionalKey(
      Schema.String.annotate({ description: "The bank account holder's tax ID." }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'bankAccountNumber',
          'bankCity',
          'bankLocationId',
          'bankName',
          'bic',
          'countryCode',
          'iban',
          'ownerName',
          'taxId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BankAccount' })

export type BankAccount = Schema.Schema.Type<typeof BankAccountSchema>

export const CardSchema = Schema.StructWithRest(
  Schema.Struct({
    cvc: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 20, {
          expected: 'a string of at most 20 characters',
        }),
      ).annotate({
        description:
          'The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is known also as:\n* CVV2/CVC2 – length: 3 digits\n* CID – length: 4 digits\n> If you are using [Client-Side Encryption](https://docs.adyen.com/classic-integration/cse-integration-ecommerce), the CVC code is present in the encrypted data. You must never post the card details to the server.\n> This field must be always present in a [one-click payment request](https://docs.adyen.com/classic-integration/recurring-payments).\n> When this value is returned in a response, it is always empty because it is not stored.',
      }),
    ),
    expiryMonth: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ).annotate({
        description:
          'The card expiry month.\nFormat: 2 digits, zero-padded for single digits. For example:\n* 03 = March\n* 11 = November',
      }),
    ),
    expiryYear: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 4, {
          expected: 'a string of 4 characters',
        }),
      ).annotate({ description: 'The card expiry year.\nFormat: 4 digits. For example: 2020' }),
    ),
    holderName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'The name of the cardholder, as printed on the card.' }),
    ),
    issueNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ).annotate({ description: 'The issue number of the card (for some UK debit cards only).' }),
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
          'The card number (4-19 characters). Do not use any separators.\nWhen this value is returned in a response, only the last 4 digits of the card number are returned.',
      }),
    ),
    startMonth: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ).annotate({
        description: 'The month component of the start date (for some UK debit cards only).',
      }),
    ),
    startYear: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 4, {
          expected: 'a string of 4 characters',
        }),
      ).annotate({
        description: 'The year component of the start date (for some UK debit cards only).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'cvc',
          'expiryMonth',
          'expiryYear',
          'holderName',
          'issueNumber',
          'number',
          'startMonth',
          'startYear',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Card' })

export type Card = Schema.Schema.Type<typeof CardSchema>

export const PermitRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    maxAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The total sum amount of one or more payments made using this permit may not exceed this amount if set.',
      }),
    ),
    singleTransactionLimit: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The amount of any single payment using this permit may not exceed this amount if set.',
      }),
    ),
    singleUse: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Only a single payment can be made using this permit if set to true, otherwise multiple payments are allowed.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['maxAmount', 'singleTransactionLimit', 'singleUse'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PermitRestriction' })

export type PermitRestriction = Schema.Schema.Type<typeof PermitRestrictionSchema>

export const PermitSchema = Schema.StructWithRest(
  Schema.Struct({
    partnerId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Partner ID (when using the permit-per-partner token sharing model).',
      }),
    ),
    profileReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The profile to apply to this permit (when using the shared permits model).',
      }),
    ),
    restriction: Schema.optionalKey(
      PermitRestrictionSchema.annotate({ description: 'Permit level restriction overrides.' }),
    ),
    resultKey: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key to link permit requests to permit results.' }),
    ),
    validTillDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The expiry date for this permit.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['partnerId', 'profileReference', 'restriction', 'resultKey', 'validTillDate'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'Permit' })

export type Permit = Schema.Schema.Type<typeof PermitSchema>

export const CreatePermitRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    permits: Schema.Array(PermitSchema).annotate({
      description: 'The permits to create for this recurring contract.',
    }),
    recurringDetailReference: Schema.String.annotate({
      description: 'The recurring contract the new permits will use.',
    }),
    shopperReference: Schema.String.annotate({
      description:
        "The shopper's reference to uniquely identify this shopper (e.g. user ID or account ID).",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['merchantAccount', 'permits', 'recurringDetailReference', 'shopperReference'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'CreatePermitRequest' })

export type CreatePermitRequest = Schema.Schema.Type<typeof CreatePermitRequestSchema>

export const PermitResultSchema = Schema.StructWithRest(
  Schema.Struct({
    resultKey: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key to link permit requests to permit results.' }),
    ),
    token: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The permit token which is used to make payments by the partner company.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['resultKey', 'token'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PermitResult' })

export type PermitResult = Schema.Schema.Type<typeof PermitResultSchema>

export const CreatePermitResultSchema = Schema.StructWithRest(
  Schema.Struct({
    permitResultList: Schema.optionalKey(
      Schema.Array(PermitResultSchema).annotate({ description: 'List of new permits.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A unique reference associated with the request. This value is globally unique; quote it when communicating with us about this request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['permitResultList', 'pspReference'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreatePermitResult' })

export type CreatePermitResult = Schema.Schema.Type<typeof CreatePermitResultSchema>

export const DisablePermitRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier, with which you want to process the transaction.',
    }),
    token: Schema.String.annotate({ description: 'The permit token to disable.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['merchantAccount', 'token'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DisablePermitRequest' })

export type DisablePermitRequest = Schema.Schema.Type<typeof DisablePermitRequestSchema>

export const DisablePermitResultSchema = Schema.StructWithRest(
  Schema.Struct({
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A unique reference associated with the request. This value is globally unique; quote it when communicating with us about this request.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.String.annotate({ description: 'Status of the disable request.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['pspReference', 'status'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DisablePermitResult' })

export type DisablePermitResult = Schema.Schema.Type<typeof DisablePermitResultSchema>

export const DisableRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    contract: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specify the contract if you only want to disable a specific use.\n\nThis field can be set to one of the following values, or to their combination (comma-separated):\n* ONECLICK\n* RECURRING\n* PAYOUT',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier with which you want to process the transaction.',
    }),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ID that uniquely identifies the recurring detail reference.\n\nIf it is not provided, the whole recurring contract of the `shopperReference` will be disabled, which includes all recurring details.',
      }),
    ),
    shopperReference: Schema.String.annotate({
      description:
        'The ID that uniquely identifies the shopper.\n\nThis `shopperReference` must be the same as the `shopperReference` used in the initial payment.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['contract', 'merchantAccount', 'recurringDetailReference', 'shopperReference'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'DisableRequest' })

export type DisableRequest = Schema.Schema.Type<typeof DisableRequestSchema>

export const DisableResultSchema = Schema.StructWithRest(
  Schema.Struct({
    response: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Depending on whether a specific recurring detail was in the request, result is either [detail-successfully-disabled] or [all-details-successfully-disabled].',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['response'].includes(key))),
  )
  .annotate({ identifier: 'DisableResult' })

export type DisableResult = Schema.Schema.Type<typeof DisableResultSchema>

export const NameSchema = Schema.StructWithRest(
  Schema.Struct({
    firstName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({ description: 'The first name.' }),
    lastName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({ description: 'The last name.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['firstName', 'lastName'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Name' })

export type Name = Schema.Schema.Type<typeof NameSchema>

export const NotifyShopperRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: AmountSchema.annotate({ description: 'The amount of the upcoming payment.' }),
    billingDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Date on which the subscription amount will be debited from the shopper. In YYYY-MM-DD format',
      }),
    ),
    billingSequenceNumber: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Sequence of the debit. Depends on Frequency and Billing Attempts Rule.',
      }),
    ),
    displayedReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Reference of Pre-debit notification that is displayed to the shopper. Optional field. Maps to reference if missing',
      }),
    ),
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier with which you want to process the transaction.',
    }),
    recurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
    reference: Schema.String.annotate({
      description:
        'Pre-debit notification reference sent by the merchant. This is a mandatory field',
    }),
    shopperReference: Schema.String.annotate({
      description:
        'The ID that uniquely identifies the shopper.\n\nThis `shopperReference` must be the same as the `shopperReference` used in the initial payment.',
    }),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the `recurringDetailReference` returned in the response when you created the token.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'amount',
          'billingDate',
          'billingSequenceNumber',
          'displayedReference',
          'merchantAccount',
          'recurringDetailReference',
          'reference',
          'shopperReference',
          'storedPaymentMethodId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'NotifyShopperRequest' })

export type NotifyShopperRequest = Schema.Schema.Type<typeof NotifyShopperRequestSchema>

export const NotifyShopperResultSchema = Schema.StructWithRest(
  Schema.Struct({
    displayedReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Reference of Pre-debit notification that is displayed to the shopper',
      }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'A simple description of the `resultCode`.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique reference that is associated with the request.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Reference of Pre-debit notification sent in my the merchant',
      }),
    ),
    resultCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The code indicating the status of notification.' }),
    ),
    shopperNotificationReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique reference for the request sent downstream.',
      }),
    ),
    storedPaymentMethodId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the recurringDetailReference returned in the response when token was created',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'displayedReference',
          'message',
          'pspReference',
          'reference',
          'resultCode',
          'shopperNotificationReference',
          'storedPaymentMethodId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'NotifyShopperResult' })

export type NotifyShopperResult = Schema.Schema.Type<typeof NotifyShopperResultSchema>

export const RecurringSchema = Schema.StructWithRest(
  Schema.Struct({
    contract: Schema.optionalKey(
      Schema.Literals([
        'ONECLICK',
        'ONECLICK,RECURRING',
        'RECURRING',
        'PAYOUT',
        'EXTERNAL',
      ]).annotate({
        description:
          'The type of recurring contract to be used.\nPossible values:\n* `ONECLICK` – Payment details can be used to initiate a one-click payment, where the shopper enters the [card security code (CVC/CVV)](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid).\n* `RECURRING` – Payment details can be used without the card security code to initiate [card-not-present transactions](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-not-present-cnp).\n* `ONECLICK,RECURRING` – Payment details can be used regardless of whether the shopper is on your site or not.\n* `PAYOUT` – Payment details can be used to [make a payout](https://docs.adyen.com/online-payments/online-payouts).\n* `EXTERNAL` - Use this when you store payment details and send the raw card number or network token directly in your API request.\n',
      }),
    ),
    recurringDetailName: Schema.optionalKey(
      Schema.String.annotate({ description: 'A descriptive name for this detail.' }),
    ),
    recurringExpiry: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
      }),
    ),
    recurringFrequency: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Minimum number of days between authorisations. Only for 3D Secure 2.',
      }),
    ),
    tokenService: Schema.optionalKey(
      Schema.Literals([
        'VISATOKENSERVICE',
        'MCTOKENSERVICE',
        'AMEXTOKENSERVICE',
        'TOKEN_SHARING',
      ]).annotate({ description: 'The name of the token service.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'contract',
          'recurringDetailName',
          'recurringExpiry',
          'recurringFrequency',
          'tokenService',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Recurring' })

export type Recurring = Schema.Schema.Type<typeof RecurringSchema>

export const TokenDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    tokenData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    tokenDataType: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['tokenData', 'tokenDataType'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TokenDetails' })

export type TokenDetails = Schema.Schema.Type<typeof TokenDetailsSchema>

export const RecurringDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'This field contains additional data, which may be returned in a particular response.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
      }),
    ),
    alias: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The alias of the credit card number.\n\nApplies only to recurring contracts storing credit card details',
      }),
    ),
    aliasType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The alias type of the credit card number.\n\nApplies only to recurring contracts storing credit card details.',
      }),
    ),
    bank: Schema.optionalKey(
      BankAccountSchema.annotate({ description: 'A container for bank account data.' }),
    ),
    billingAddress: Schema.optionalKey(
      AddressSchema.annotate({ description: 'The billing address.' }),
    ),
    card: Schema.optionalKey(CardSchema.annotate({ description: 'A container for card data.' })),
    contractTypes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Types of recurring contracts.' }),
    ),
    creationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date when the recurring details were created.' }),
    ),
    firstPspReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `pspReference` of the first recurring payment that created the recurring detail.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An optional descriptive name for this recurring detail.',
      }),
    ),
    networkTxReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
      }),
    ),
    paymentMethodVariant: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The  type or sub-brand of a payment method used, e.g. Visa Debit, Visa Corporate, etc. For more information, refer to [PaymentMethodVariant](https://docs.adyen.com/development-resources/paymentmethodvariant).',
      }),
    ),
    recurringDetailReference: Schema.String.annotate({
      description: 'The reference that uniquely identifies the recurring detail.',
    }),
    shopperName: Schema.optionalKey(
      NameSchema.annotate({ description: 'The name of the shopper.' }),
    ),
    socialSecurityNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A shopper's social security number (only in countries where it is legal to collect).",
      }),
    ),
    tokenDetails: Schema.optionalKey(TokenDetailsSchema),
    transactionLinkId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier for the transaction link, used for Mastercard recurring transactions.',
      }),
    ),
    variant: Schema.String.annotate({
      description: 'The payment method, such as “mc", "visa", "ideal", "paypal".',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalData',
          'alias',
          'aliasType',
          'bank',
          'billingAddress',
          'card',
          'contractTypes',
          'creationDate',
          'firstPspReference',
          'name',
          'networkTxReference',
          'paymentMethodVariant',
          'recurringDetailReference',
          'shopperName',
          'socialSecurityNumber',
          'tokenDetails',
          'transactionLinkId',
          'variant',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RecurringDetail' })

export type RecurringDetail = Schema.Schema.Type<typeof RecurringDetailSchema>

export const RecurringDetailWrapperSchema = Schema.Struct({
  RecurringDetail: Schema.optionalKey(RecurringDetailSchema),
}).annotate({ identifier: 'RecurringDetailWrapper' })

export type RecurringDetailWrapper = Schema.Schema.Type<typeof RecurringDetailWrapperSchema>

export const RecurringDetailsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantAccount: Schema.String.annotate({
      description:
        'The merchant account identifier you want to process the (transaction) request with.',
    }),
    recurring: Schema.optionalKey(
      RecurringSchema.annotate({
        description:
          "A container for the type of a recurring contract to be retrieved.\n\nThe contract value needs to match the contract value submitted in the payment transaction used to create a recurring contract.\nHowever, if `ONECLICK,RECURRING` is the original contract definition in the initial payment, then `contract` should take either `ONECLICK` or `RECURRING`, depending on whether or not you want the shopper to enter their card's security code when they finalize their purchase.",
      }),
    ),
    shopperReference: Schema.String.annotate({
      description:
        'The reference you use to uniquely identify the shopper (e.g. user ID or account ID).',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['merchantAccount', 'recurring', 'shopperReference'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RecurringDetailsRequest' })

export type RecurringDetailsRequest = Schema.Schema.Type<typeof RecurringDetailsRequestSchema>

export const RecurringDetailsResultSchema = Schema.StructWithRest(
  Schema.Struct({
    creationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date when the recurring details were created.' }),
    ),
    details: Schema.optionalKey(
      Schema.Array(RecurringDetailWrapperSchema).annotate({
        description: 'Payment details stored for recurring payments.',
      }),
    ),
    lastKnownShopperEmail: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The most recent email for this shopper (if available).',
      }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reference you use to uniquely identify the shopper (e.g. user ID or account ID).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['creationDate', 'details', 'lastKnownShopperEmail', 'shopperReference'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RecurringDetailsResult' })

export type RecurringDetailsResult = Schema.Schema.Type<typeof RecurringDetailsResultSchema>

export const ScheduleAccountUpdaterRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'This field contains additional data, which may be required for a particular request.',
      }),
    ),
    card: Schema.optionalKey(
      CardSchema.annotate({
        description:
          'Credit card data.\n\nOptional if `shopperReference` and `selectedRecurringDetailReference` are provided.',
      }),
    ),
    merchantAccount: Schema.String.annotate({ description: 'Account of the merchant.' }),
    reference: Schema.String.annotate({
      description: 'A reference that merchants can apply for the call.',
    }),
    selectedRecurringDetailReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The selected detail recurring reference.\n\nOptional if `card` is provided.',
      }),
    ),
    shopperReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reference of the shopper that owns the recurring contract.\n\nOptional if `card` is provided.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additionalData',
          'card',
          'merchantAccount',
          'reference',
          'selectedRecurringDetailReference',
          'shopperReference',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ScheduleAccountUpdaterRequest' })

export type ScheduleAccountUpdaterRequest = Schema.Schema.Type<
  typeof ScheduleAccountUpdaterRequestSchema
>

export const ScheduleAccountUpdaterResultSchema = Schema.StructWithRest(
  Schema.Struct({
    pspReference: Schema.String.annotate({
      description:
        "Adyen's 16-character unique reference associated with the transaction. This value is globally unique; quote it when communicating with us about this request.",
    }),
    result: Schema.String.annotate({
      description:
        'The result of scheduling an Account Updater. If scheduling was successful, this field returns **Success**; otherwise it contains the error message.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['pspReference', 'result'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ScheduleAccountUpdaterResult' })

export type ScheduleAccountUpdaterResult = Schema.Schema.Type<
  typeof ScheduleAccountUpdaterResultSchema
>

export const ServiceErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalData: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
      }),
    ),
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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['additionalData', 'errorCode', 'errorType', 'message', 'pspReference', 'status'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceError' })

export type ServiceError = Schema.Schema.Type<typeof ServiceErrorSchema>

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
