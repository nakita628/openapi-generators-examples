import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddressSchema = type({
  city: type('string')
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe('The name of the city. Maximum length: 3000 characters.'),
  country: type('string').describe(
    "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
  ),
  houseNumberOrName: type('string')
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe('The number or name of the house. Maximum length: 3000 characters.'),
  postalCode: type('string').describe(
    'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
  ),
  'stateOrProvince?': type('string').describe(
    'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
  ),
  street: type('string')
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe(
      'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    ),
  '+': 'reject',
})

export type Address = typeof AddressSchema.infer

export const AmountSchema = type({
  currency: type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    ),
  '+': 'reject',
})

export type Amount = typeof AmountSchema.infer

export const BankAccountSchema = type({
  'bankAccountNumber?': type('string').describe('The bank account number (without separators).'),
  'bankCity?': type('string').describe('The bank city.'),
  'bankLocationId?': type('string').describe(
    'The location id of the bank. The field value is `nil` in most cases.',
  ),
  'bankName?': type('string').describe('The name of the bank.'),
  'bic?': type('string').describe(
    'The [Business Identifier Code](https://en.wikipedia.org/wiki/ISO_9362) (BIC) is the SWIFT address assigned to a bank. The field value is `nil` in most cases.',
  ),
  'countryCode?': type('string').describe(
    "Country code where the bank is located.\n\nA valid value is an ISO two-character country code (e.g. 'NL').",
  ),
  'iban?': type('string').describe(
    'The [International Bank Account Number](https://en.wikipedia.org/wiki/International_Bank_Account_Number) (IBAN).',
  ),
  'ownerName?': type('string').describe(
    "The name of the bank account holder.\nIf you submit a name with non-Latin characters, we automatically replace some of them with corresponding Latin characters to meet the FATF recommendations. For example:\n* χ12 is converted to ch12.\n* üA is converted to euA.\n* Peter Møller is converted to Peter Mller, because banks don't accept 'ø'.\nAfter replacement, the ownerName must have at least three alphanumeric characters (A-Z, a-z, 0-9), and at least one of them must be a valid Latin character (A-Z, a-z). For example:\n* John17 - allowed.\n* J17 - allowed.\n* 171 - not allowed.\n* John-7 - allowed.\n> If provided details don't match the required format, the response returns the error message: 203 'Invalid bank account holder name'.",
  ),
  'taxId?': type('string').describe("The bank account holder's tax ID."),
  '+': 'reject',
})

export type BankAccount = typeof BankAccountSchema.infer

export const CardSchema = type({
  'cvc?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      'The [card verification code](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid) (1-20 characters). Depending on the card brand, it is known also as:\n* CVV2/CVC2 – length: 3 digits\n* CID – length: 4 digits\n> If you are using [Client-Side Encryption](https://docs.adyen.com/classic-integration/cse-integration-ecommerce), the CVC code is present in the encrypted data. You must never post the card details to the server.\n> This field must be always present in a [one-click payment request](https://docs.adyen.com/classic-integration/recurring-payments).\n> When this value is returned in a response, it is always empty because it is not stored.',
    ),
  'expiryMonth?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe(
      'The card expiry month.\nFormat: 2 digits, zero-padded for single digits. For example:\n* 03 = March\n* 11 = November',
    ),
  'expiryYear?': type('string')
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe('The card expiry year.\nFormat: 4 digits. For example: 2020'),
  'holderName?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the cardholder, as printed on the card.'),
  'issueNumber?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe('The issue number of the card (for some UK debit cards only).'),
  'number?': type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))
    .describe(
      'The card number (4-19 characters). Do not use any separators.\nWhen this value is returned in a response, only the last 4 digits of the card number are returned.',
    ),
  'startMonth?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe('The month component of the start date (for some UK debit cards only).'),
  'startYear?': type('string')
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe('The year component of the start date (for some UK debit cards only).'),
  '+': 'reject',
})

export type Card = typeof CardSchema.infer

export const PermitRestrictionSchema = type({
  'maxAmount?': AmountSchema.describe(
    'The total sum amount of one or more payments made using this permit may not exceed this amount if set.',
  ),
  'singleTransactionLimit?': AmountSchema.describe(
    'The amount of any single payment using this permit may not exceed this amount if set.',
  ),
  'singleUse?': type('boolean').describe(
    'Only a single payment can be made using this permit if set to true, otherwise multiple payments are allowed.',
  ),
  '+': 'reject',
})

export type PermitRestriction = typeof PermitRestrictionSchema.infer

export const PermitSchema = type({
  'partnerId?': type('string').describe(
    'Partner ID (when using the permit-per-partner token sharing model).',
  ),
  'profileReference?': type('string').describe(
    'The profile to apply to this permit (when using the shared permits model).',
  ),
  'restriction?': PermitRestrictionSchema.describe('Permit level restriction overrides.'),
  'resultKey?': type('string').describe('The key to link permit requests to permit results.'),
  'validTillDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The expiry date for this permit.'),
  '+': 'reject',
})

export type Permit = typeof PermitSchema.infer

export const CreatePermitRequestSchema = type({
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  permits: type(PermitSchema)
    .array()
    .describe('The permits to create for this recurring contract.'),
  recurringDetailReference: type('string').describe(
    'The recurring contract the new permits will use.',
  ),
  shopperReference: type('string').describe(
    "The shopper's reference to uniquely identify this shopper (e.g. user ID or account ID).",
  ),
  '+': 'reject',
})

export type CreatePermitRequest = typeof CreatePermitRequestSchema.infer

export const PermitResultSchema = type({
  'resultKey?': type('string').describe('The key to link permit requests to permit results.'),
  'token?': type('string').describe(
    'The permit token which is used to make payments by the partner company.',
  ),
  '+': 'reject',
})

export type PermitResult = typeof PermitResultSchema.infer

export const CreatePermitResultSchema = type({
  'permitResultList?': type(PermitResultSchema).array().describe('List of new permits.'),
  'pspReference?': type('string').describe(
    'A unique reference associated with the request. This value is globally unique; quote it when communicating with us about this request.',
  ),
  '+': 'reject',
})

export type CreatePermitResult = typeof CreatePermitResultSchema.infer

export const DisablePermitRequestSchema = type({
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  token: type('string').describe('The permit token to disable.'),
  '+': 'reject',
})

export type DisablePermitRequest = typeof DisablePermitRequestSchema.infer

export const DisablePermitResultSchema = type({
  'pspReference?': type('string').describe(
    'A unique reference associated with the request. This value is globally unique; quote it when communicating with us about this request.',
  ),
  'status?': type('string').describe('Status of the disable request.'),
  '+': 'reject',
})

export type DisablePermitResult = typeof DisablePermitResultSchema.infer

export const DisableRequestSchema = type({
  'contract?': type('string').describe(
    'Specify the contract if you only want to disable a specific use.\n\nThis field can be set to one of the following values, or to their combination (comma-separated):\n* ONECLICK\n* RECURRING\n* PAYOUT',
  ),
  merchantAccount: type('string').describe(
    'The merchant account identifier with which you want to process the transaction.',
  ),
  'recurringDetailReference?': type('string').describe(
    'The ID that uniquely identifies the recurring detail reference.\n\nIf it is not provided, the whole recurring contract of the `shopperReference` will be disabled, which includes all recurring details.',
  ),
  shopperReference: type('string').describe(
    'The ID that uniquely identifies the shopper.\n\nThis `shopperReference` must be the same as the `shopperReference` used in the initial payment.',
  ),
  '+': 'reject',
})

export type DisableRequest = typeof DisableRequestSchema.infer

export const DisableResultSchema = type({
  'response?': type('string').describe(
    'Depending on whether a specific recurring detail was in the request, result is either [detail-successfully-disabled] or [all-details-successfully-disabled].',
  ),
  '+': 'reject',
})

export type DisableResult = typeof DisableResultSchema.infer

export const NameSchema = type({
  firstName: type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The first name.'),
  lastName: type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The last name.'),
  '+': 'reject',
})

export type Name = typeof NameSchema.infer

export const NotifyShopperRequestSchema = type({
  amount: AmountSchema.describe('The amount of the upcoming payment.'),
  'billingDate?': type('string').describe(
    'Date on which the subscription amount will be debited from the shopper. In YYYY-MM-DD format',
  ),
  'billingSequenceNumber?': type('string').describe(
    'Sequence of the debit. Depends on Frequency and Billing Attempts Rule.',
  ),
  'displayedReference?': type('string').describe(
    'Reference of Pre-debit notification that is displayed to the shopper. Optional field. Maps to reference if missing',
  ),
  merchantAccount: type('string').describe(
    'The merchant account identifier with which you want to process the transaction.',
  ),
  'recurringDetailReference?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  reference: type('string').describe(
    'Pre-debit notification reference sent by the merchant. This is a mandatory field',
  ),
  shopperReference: type('string').describe(
    'The ID that uniquely identifies the shopper.\n\nThis `shopperReference` must be the same as the `shopperReference` used in the initial payment.',
  ),
  'storedPaymentMethodId?': type('string').describe(
    'This is the `recurringDetailReference` returned in the response when you created the token.',
  ),
  '+': 'reject',
})

export type NotifyShopperRequest = typeof NotifyShopperRequestSchema.infer

export const NotifyShopperResultSchema = type({
  'displayedReference?': type('string').describe(
    'Reference of Pre-debit notification that is displayed to the shopper',
  ),
  'message?': type('string').describe('A simple description of the `resultCode`.'),
  'pspReference?': type('string').describe(
    'The unique reference that is associated with the request.',
  ),
  'reference?': type('string').describe(
    'Reference of Pre-debit notification sent in my the merchant',
  ),
  'resultCode?': type('string').describe('The code indicating the status of notification.'),
  'shopperNotificationReference?': type('string').describe(
    'The unique reference for the request sent downstream.',
  ),
  'storedPaymentMethodId?': type('string').describe(
    'This is the recurringDetailReference returned in the response when token was created',
  ),
  '+': 'reject',
})

export type NotifyShopperResult = typeof NotifyShopperResultSchema.infer

export const RecurringSchema = type({
  'contract?': type(
    "'ONECLICK' | 'ONECLICK,RECURRING' | 'RECURRING' | 'PAYOUT' | 'EXTERNAL'",
  ).describe(
    'The type of recurring contract to be used.\nPossible values:\n* `ONECLICK` – Payment details can be used to initiate a one-click payment, where the shopper enters the [card security code (CVC/CVV)](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-security-code-cvc-cvv-cid).\n* `RECURRING` – Payment details can be used without the card security code to initiate [card-not-present transactions](https://docs.adyen.com/payments-fundamentals/payment-glossary#card-not-present-cnp).\n* `ONECLICK,RECURRING` – Payment details can be used regardless of whether the shopper is on your site or not.\n* `PAYOUT` – Payment details can be used to [make a payout](https://docs.adyen.com/online-payments/online-payouts).\n* `EXTERNAL` - Use this when you store payment details and send the raw card number or network token directly in your API request.\n',
  ),
  'recurringDetailName?': type('string').describe('A descriptive name for this detail.'),
  'recurringExpiry?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date after which no further authorisations shall be performed. Only for 3D Secure 2.',
  ),
  'recurringFrequency?': type('string').describe(
    'Minimum number of days between authorisations. Only for 3D Secure 2.',
  ),
  'tokenService?': type(
    "'VISATOKENSERVICE' | 'MCTOKENSERVICE' | 'AMEXTOKENSERVICE' | 'TOKEN_SHARING'",
  ).describe('The name of the token service.'),
  '+': 'reject',
})

export type Recurring = typeof RecurringSchema.infer

export const TokenDetailsSchema = type({
  'tokenData?': type({ '[string]': 'string' }),
  'tokenDataType?': 'string',
  '+': 'reject',
})

export type TokenDetails = typeof TokenDetailsSchema.infer

export const RecurringDetailSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be returned in a particular response.\n\nThe additionalData object consists of entries, each of which includes the key and value.',
  ),
  'alias?': type('string').describe(
    'The alias of the credit card number.\n\nApplies only to recurring contracts storing credit card details',
  ),
  'aliasType?': type('string').describe(
    'The alias type of the credit card number.\n\nApplies only to recurring contracts storing credit card details.',
  ),
  'bank?': BankAccountSchema.describe('A container for bank account data.'),
  'billingAddress?': AddressSchema.describe('The billing address.'),
  'card?': CardSchema.describe('A container for card data.'),
  'contractTypes?': type('string[]').describe('Types of recurring contracts.'),
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the recurring details were created.'),
  'firstPspReference?': type('string').describe(
    'The `pspReference` of the first recurring payment that created the recurring detail.',
  ),
  'name?': type('string').describe('An optional descriptive name for this recurring detail.'),
  'networkTxReference?': type('string').describe(
    'Returned in the response if you are not tokenizing with Adyen and are using the Merchant-initiated transactions (MIT) framework from Mastercard or Visa.\n\nThis contains either the Mastercard Trace ID or the Visa Transaction ID.',
  ),
  'paymentMethodVariant?': type('string').describe(
    'The  type or sub-brand of a payment method used, e.g. Visa Debit, Visa Corporate, etc. For more information, refer to [PaymentMethodVariant](https://docs.adyen.com/development-resources/paymentmethodvariant).',
  ),
  recurringDetailReference: type('string').describe(
    'The reference that uniquely identifies the recurring detail.',
  ),
  'shopperName?': NameSchema.describe('The name of the shopper.'),
  'socialSecurityNumber?': type('string').describe(
    "A shopper's social security number (only in countries where it is legal to collect).",
  ),
  'tokenDetails?': TokenDetailsSchema,
  'transactionLinkId?': type('string').describe(
    'The unique identifier for the transaction link, used for Mastercard recurring transactions.',
  ),
  variant: type('string').describe('The payment method, such as “mc", "visa", "ideal", "paypal".'),
  '+': 'reject',
})

export type RecurringDetail = typeof RecurringDetailSchema.infer

export const RecurringDetailWrapperSchema = type({ 'RecurringDetail?': RecurringDetailSchema })

export type RecurringDetailWrapper = typeof RecurringDetailWrapperSchema.infer

export const RecurringDetailsRequestSchema = type({
  merchantAccount: type('string').describe(
    'The merchant account identifier you want to process the (transaction) request with.',
  ),
  'recurring?': RecurringSchema.describe(
    "A container for the type of a recurring contract to be retrieved.\n\nThe contract value needs to match the contract value submitted in the payment transaction used to create a recurring contract.\nHowever, if `ONECLICK,RECURRING` is the original contract definition in the initial payment, then `contract` should take either `ONECLICK` or `RECURRING`, depending on whether or not you want the shopper to enter their card's security code when they finalize their purchase.",
  ),
  shopperReference: type('string').describe(
    'The reference you use to uniquely identify the shopper (e.g. user ID or account ID).',
  ),
  '+': 'reject',
})

export type RecurringDetailsRequest = typeof RecurringDetailsRequestSchema.infer

export const RecurringDetailsResultSchema = type({
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the recurring details were created.'),
  'details?': type(RecurringDetailWrapperSchema)
    .array()
    .describe('Payment details stored for recurring payments.'),
  'lastKnownShopperEmail?': type('string').describe(
    'The most recent email for this shopper (if available).',
  ),
  'shopperReference?': type('string').describe(
    'The reference you use to uniquely identify the shopper (e.g. user ID or account ID).',
  ),
  '+': 'reject',
})

export type RecurringDetailsResult = typeof RecurringDetailsResultSchema.infer

export const ScheduleAccountUpdaterRequestSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'This field contains additional data, which may be required for a particular request.',
  ),
  'card?': CardSchema.describe(
    'Credit card data.\n\nOptional if `shopperReference` and `selectedRecurringDetailReference` are provided.',
  ),
  merchantAccount: type('string').describe('Account of the merchant.'),
  reference: type('string').describe('A reference that merchants can apply for the call.'),
  'selectedRecurringDetailReference?': type('string').describe(
    'The selected detail recurring reference.\n\nOptional if `card` is provided.',
  ),
  'shopperReference?': type('string').describe(
    'The reference of the shopper that owns the recurring contract.\n\nOptional if `card` is provided.',
  ),
  '+': 'reject',
})

export type ScheduleAccountUpdaterRequest = typeof ScheduleAccountUpdaterRequestSchema.infer

export const ScheduleAccountUpdaterResultSchema = type({
  pspReference: type('string').describe(
    "Adyen's 16-character unique reference associated with the transaction. This value is globally unique; quote it when communicating with us about this request.",
  ),
  result: type('string').describe(
    'The result of scheduling an Account Updater. If scheduling was successful, this field returns **Success**; otherwise it contains the error message.',
  ),
  '+': 'reject',
})

export type ScheduleAccountUpdaterResult = typeof ScheduleAccountUpdaterResultSchema.infer

export const ServiceErrorSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
  ),
  'errorCode?': type('string').describe('The error code mapped to the error message.'),
  'errorType?': type('string').describe('The category of the error.'),
  'message?': type('string').describe('A short explanation of the issue.'),
  'pspReference?': type('string').describe('The PSP reference of the payment.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP response status.',
  ),
  '+': 'reject',
})

export type ServiceError = typeof ServiceErrorSchema.infer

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

export const postCreatePermitHandler = defineHandler({
  json: { '~standard': CreatePermitRequestSchema['~standard'] },
  response: { '~standard': CreatePermitResultSchema['~standard'] },
})

export const postDisableHandler = defineHandler({
  json: { '~standard': DisableRequestSchema['~standard'] },
  response: { '~standard': DisableResultSchema['~standard'] },
})

export const postDisablePermitHandler = defineHandler({
  json: { '~standard': DisablePermitRequestSchema['~standard'] },
  response: { '~standard': DisablePermitResultSchema['~standard'] },
})

export const postListRecurringDetailsHandler = defineHandler({
  json: { '~standard': RecurringDetailsRequestSchema['~standard'] },
  response: { '~standard': RecurringDetailsResultSchema['~standard'] },
})

export const postNotifyShopperHandler = defineHandler({
  json: { '~standard': NotifyShopperRequestSchema['~standard'] },
  response: { '~standard': NotifyShopperResultSchema['~standard'] },
})

export const postScheduleAccountUpdaterHandler = defineHandler({
  json: { '~standard': ScheduleAccountUpdaterRequestSchema['~standard'] },
  response: { '~standard': ScheduleAccountUpdaterResultSchema['~standard'] },
})
