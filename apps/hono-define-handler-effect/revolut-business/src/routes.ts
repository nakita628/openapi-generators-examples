import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountingCategoryResponseSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique ID of the accounting category.',
    jsonSchemaExamples: ['8d831292-f950-4c5a-83f9-030df8cacd3f'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the accounting category.',
    jsonSchemaExamples: ['Transportation'],
  }),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The code of the accounting category.',
      jsonSchemaExamples: ['305'],
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the accounting category was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    jsonSchemaExamples: ['2025-10-20T15:09:24Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the accounting category was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    jsonSchemaExamples: ['2025-10-20T15:09:24Z'],
  }),
  default_tax_rate_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ID of the default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) applied to items in this accounting category unless overridden for a specific item.',
      jsonSchemaExamples: ['2a3520af-e6f7-416c-821e-0e83ffac1dfa'],
    }),
  ),
})

export type AccountingCategoryResponse = Schema.Schema.Type<typeof AccountingCategoryResponseSchema>

export const AccountingTaxRateSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 20, {
      expected: 'a string of at most 20 characters',
    }),
  ).annotate({ description: 'The name of the tax.' }),
  percentage: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)).annotate(
      {
        description:
          'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.',
      },
    ),
  ),
}).annotate({
  description: 'The tax rate that can be applied to financial records, such as expenses.',
})

export type AccountingTaxRate = Schema.Schema.Type<typeof AccountingTaxRateSchema>

export const AccountCurrencySchema = Schema.String.check(Schema.isPattern(/^[A-Z]{3}$/)).annotate({
  description: '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.',
})

export type AccountCurrency = Schema.Schema.Type<typeof AccountCurrencySchema>

export const AccountSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The account ID.' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The account name.' })),
  balance: Schema.Number.annotate({ description: 'The current balance on the account.' }),
  currency: AccountCurrencySchema,
  state: Schema.Literals(['active', 'inactive']).annotate({
    description: 'Indicates the state of the account.',
  }),
  public: Schema.Boolean.annotate({
    description: 'Indicates whether the account is visible to other businesses on Revolut.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the account was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the account was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  account_type: Schema.Literals([
    'current',
    'merchant',
    'savings',
    'credit',
    'debt',
    'blocking',
    'other',
  ]).annotate({
    description:
      "The type of the account.\n\n| Value | Description |\n| --- | --- |\n| **`current`** | Standard account for everyday spending and transfers. |\n| **`merchant`** | Account for receiving payments as a [merchant](https://developer.revolut.com/docs/guides/merchant/introduction), for example from sales, invoices, and payment requests. |\n| **`savings`** | Savings account, such as a vault or cashback account. |\n| **`credit`** | Account associated with a credit card. |\n| **`debt`** | Account holding funds blocked or collected on behalf of a government authority. The account holder can't use these funds, and they contribute to the total negative balance. |\n| **`blocking`** | Account holding funds temporarily blocked during a compliance review. |\n| **`other`** | Any account type not covered by the above categories. |",
  }),
}).annotate({ description: '' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountsSchema = Schema.Array(AccountSchema)

export type Accounts = Schema.Schema.Type<typeof AccountsSchema>

export const BeneficiaryAddressSchema = Schema.Struct({
  street_line1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Street line 1 information.',
      jsonSchemaExamples: ['Revolut LTD'],
    }),
  ),
  street_line2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Street line 2 information.',
      jsonSchemaExamples: ['1 Canada Square'],
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the region (state or province), for example, Ontario for Canada.',
      jsonSchemaExamples: ['Ontario'],
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the city.',
      jsonSchemaExamples: ['London'],
    }),
  ),
  country: Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
    description:
      'The country of the counterparty, as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
    jsonSchemaExamples: ['GB'],
  }),
  postcode: Schema.String.annotate({
    description: 'The postcode of the counterparty address.',
    jsonSchemaExamples: ['E14 5AB'],
  }),
}).annotate({ description: 'The address of the counterparty.' })

export type BeneficiaryAddress = Schema.Schema.Type<typeof BeneficiaryAddressSchema>

export const BankCountryCodeSchema = Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
  description:
    'The country of the bank, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
  jsonSchemaExamples: ['GB'],
})

export type BankCountryCode = Schema.Schema.Type<typeof BankCountryCodeSchema>

export const PaymentSystemSchema = Schema.Literals([
  'chaps',
  'bacs',
  'faster_payments',
  'sepa',
  'swift',
  'ach',
  'elixir',
  'sorbnet',
  'nics',
  'rix',
  'sumclearing',
]).annotate({
  description: 'Indicates the payment scheme used to execute transactions.',
  jsonSchemaExamples: ['swift'],
})

export type PaymentSystem = Schema.Schema.Type<typeof PaymentSystemSchema>

export const EstimatedTimeSchema = Schema.Struct({
  unit: Schema.Literals(['days', 'hours']).annotate({
    description: 'The estimated time unit of the inbound transfer of the funds.',
    jsonSchemaExamples: ['days'],
  }),
  min: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The minimum time estimate.',
      jsonSchemaExamples: [1],
    }),
  ),
  max: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum time estimate.',
      jsonSchemaExamples: [3],
    }),
  ),
}).annotate({
  description:
    'The estimated time of the inbound transfer of the funds, i.e. when we expect the recipient to receive the transfer.',
})

export type EstimatedTime = Schema.Schema.Type<typeof EstimatedTimeSchema>

export const AccountBankDetailsItemSchema = Schema.Struct({
  iban: Schema.optionalKey(Schema.String.annotate({ description: 'The IBAN number.' })),
  bic: Schema.optionalKey(
    Schema.String.annotate({ description: 'The BIC number, also known as SWIFT code.' }),
  ),
  account_no: Schema.optionalKey(Schema.String.annotate({ description: 'The account number.' })),
  sort_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The sort code of the account.' }),
  ),
  routing_number: Schema.optionalKey(
    Schema.String.annotate({ description: 'The routing number of the account.' }),
  ),
  beneficiary: Schema.String.annotate({ description: 'The name of the counterparty.' }),
  beneficiary_address: BeneficiaryAddressSchema,
  bank_country: Schema.optionalKey(BankCountryCodeSchema),
  pooled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the account address is pooled or unique.',
    }),
  ),
  unique_reference: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reference of the pooled account.' }),
  ),
  schemes: Schema.Array(PaymentSystemSchema).annotate({
    description: 'The schemes that are available for this currency account.',
  }),
  estimated_time: EstimatedTimeSchema,
}).annotate({ description: '' })

export type AccountBankDetailsItem = Schema.Schema.Type<typeof AccountBankDetailsItemSchema>

export const AccountBankDetailsItemsSchema = Schema.Array(AccountBankDetailsItemSchema).annotate({
  description: 'Indicates the payment scheme used to execute transactions.',
})

export type AccountBankDetailsItems = Schema.Schema.Type<typeof AccountBankDetailsItemsSchema>

export const AccountNameValidationReasonUKSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['uk_cop', 'eu_cop', 'ro_cop', 'au_cop']).annotate({
      description:
        'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor UK, the values is: `uk_cop`.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.Literals([
      'close_match',
      'individual_account_name_matched',
      'company_account_name_matched',
      'individual_account_close_match',
      'company_account_close_match',
      'not_matched',
      'account_does_not_exist',
      'account_switched',
      'cannot_be_checked',
    ]).annotate({
      description:
        "The reason code.\nPossible values for UK:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** | The provided name is similar to the account name, the account type is correct. The actual name is returned. |\n| **`individual_account_name_matched`** | The names match but the counterparty is an individual, not a business. |\n| **`company_account_name_matched`** | The names match but the counterparty is a business, not an individual. |\n| **`individual_account_close_match`** | The provided name is similar to the account name, and the account type is incorrect – the counterparty is an individual, not a business. The actual name is returned. |\n| **`company_account_close_match`** | The provided name is similar to the account name, and the account type is incorrect - the counterparty is a business, not an individual. The actual name is returned. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
    }),
  ),
}).annotate({
  description:
    'A code which explains why a given result was returned, and the service that returned it.\nFor example, it might happen that the details you provided match the account details, but you specified the counterparty as an individual, and the account type is business.',
})

export type AccountNameValidationReasonUK = Schema.Schema.Type<
  typeof AccountNameValidationReasonUKSchema
>

export const AccountNameValidationReasonAUSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['uk_cop', 'eu_cop', 'ro_cop', 'au_cop']).annotate({
      description:
        'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor AU, the value is: `au_cop`.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.Literals([
      'close_match',
      'individual_account_name_matched',
      'company_account_name_matched',
      'individual_account_close_match',
      'company_account_close_match',
      'not_matched',
      'account_does_not_exist',
      'account_switched',
      'cannot_be_checked',
    ]).annotate({
      description:
        "The reason code.\nPossible values for AU:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** (business accounts): | The provided name is similar to the account name. The actual name is returned. Mismatched account type is corrected. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
    }),
  ),
}).annotate({
  description:
    'A code which explains why a given result was returned, and the service that returned it.\nIn some cases, it may provide more details about the result.',
})

export type AccountNameValidationReasonAU = Schema.Schema.Type<
  typeof AccountNameValidationReasonAUSchema
>

export const AccountNameValidationReasonROSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['uk_cop', 'eu_cop', 'ro_cop', 'au_cop']).annotate({
      description:
        'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor RO, the value is: `ro_cop`.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.Literals([
      'close_match',
      'individual_account_name_matched',
      'company_account_name_matched',
      'individual_account_close_match',
      'company_account_close_match',
      'not_matched',
      'account_does_not_exist',
      'account_switched',
      'cannot_be_checked',
    ]).annotate({
      description:
        'The reason code.\nPossible values for RO:\n\n| Value | Description |\n| --- | --- |\n| **`cannot_be_checked`** | The account cannot be checked. |',
    }),
  ),
}).annotate({
  description:
    'A code which explains why a given result was returned, and the service that returned it.',
})

export type AccountNameValidationReasonRO = Schema.Schema.Type<
  typeof AccountNameValidationReasonROSchema
>

export const AccountNameValidationReasonEURSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['uk_cop', 'eu_cop', 'ro_cop', 'au_cop']).annotate({
      description:
        'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor EUR, the value is: `eu_cop`.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.Literals([
      'close_match',
      'individual_account_name_matched',
      'company_account_name_matched',
      'individual_account_close_match',
      'company_account_close_match',
      'not_matched',
      'account_does_not_exist',
      'account_switched',
      'cannot_be_checked',
    ]).annotate({
      description:
        "The reason code.\nPossible values for EUR:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** | The provided name is similar to the account name. The actual name is returned. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
    }),
  ),
}).annotate({
  description:
    'A code which explains why a given result was returned, and the service that returned it.\nFor example, it might happen that the details you provided match the account details, but you specified the counterparty as an individual, and the account type is business.',
})

export type AccountNameValidationReasonEUR = Schema.Schema.Type<
  typeof AccountNameValidationReasonEURSchema
>

export const AmountSchema = Schema.Number.annotate({ description: 'The amount of money.' })

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const CurrencySchema = Schema.String.check(Schema.isPattern(/^[A-Z]{3}$/)).annotate({
  description: '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.',
})

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const AmountWithCurrencySchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of the transaction.' }),
  ),
  currency: Schema.optionalKey(CurrencySchema),
}).annotate({ description: '' })

export type AmountWithCurrency = Schema.Schema.Type<typeof AmountWithCurrencySchema>

export const UpdateCounterpartyPaymentMethodAddressSchema = Schema.Struct({
  street_line1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description: 'Street line 1 information.',
    jsonSchemaExamples: ['7 Revolut Street'],
  }),
  street_line2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Street line 2 information.', jsonSchemaExamples: ['Floor 3'] }),
  ),
  region: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'The name of the region (state or province), for example, Ontario for Canada.',
      jsonSchemaExamples: ['Greater London'],
    }),
  ),
  city: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ description: 'The name of the city.', jsonSchemaExamples: ['London'] }),
  country: Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
    description:
      'The country of the counterparty, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
    jsonSchemaExamples: ['GB'],
  }),
  postcode: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 15, {
      expected: 'a string of at most 15 characters',
    }),
  ).annotate({
    description: 'The postcode of the counterparty address.',
    jsonSchemaExamples: ['EC2V 8PH'],
  }),
}).annotate({
  description:
    "The updated address for the counterparty's payment method. All required fields must be provided.",
})

export type UpdateCounterpartyPaymentMethodAddress = Schema.Schema.Type<
  typeof UpdateCounterpartyPaymentMethodAddressSchema
>

export const UpdateCounterpartyPaymentMethodRequestSchema = Schema.Struct({
  address: UpdateCounterpartyPaymentMethodAddressSchema,
}).annotate({
  description: "The request body for updating a counterparty's payment method address.",
})

export type UpdateCounterpartyPaymentMethodRequest = Schema.Schema.Type<
  typeof UpdateCounterpartyPaymentMethodRequestSchema
>

export const BusinessMerchantCategorySchema = Schema.Literals([
  'health',
  'general',
  'services',
  'airlines',
  'transport',
  'accommodation',
  'utilities',
  'shopping',
  'financial',
  'furniture',
  'hardware',
  'groceries',
  'fuel',
  'entertainment',
  'software',
  'restaurants',
  'advertising',
  'cash',
  'education',
  'government',
])

export type BusinessMerchantCategory = Schema.Schema.Type<typeof BusinessMerchantCategorySchema>

export const CardInvitationIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The ID of the card invitation.',
})

export type CardInvitationId = Schema.Schema.Type<typeof CardInvitationIdSchema>

export const CardInvitationStateSchema = Schema.Literals([
  'created',
  'expired',
  'failed',
  'redeemed',
]).annotate({
  description:
    'The current state of the card invitation:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | Invitation has been created but not yet claimed. |\n| **`expired`** | Invitation has expired due to expiry date being reached or manual cancellation. |\n| **`failed`** | Invitation claim attempt failed. |\n| **`redeemed`** | Invitation has been successfully claimed. |\n\nTo learn more about card invitation lifecycle, see the guide: [Manage card invitations → Card invitation state](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#card-invitation-state).',
})

export type CardInvitationState = Schema.Schema.Type<typeof CardInvitationStateSchema>

export const CardInvitationCreatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date and time the card invitation was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type CardInvitationCreatedAt = Schema.Schema.Type<typeof CardInvitationCreatedAtSchema>

export const CardInvitationUpdatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date and time the card invitation was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type CardInvitationUpdatedAt = Schema.Schema.Type<typeof CardInvitationUpdatedAtSchema>

export const CardInvitationExpiryDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date and time after which this card invitation expires if not claimed or cancelled before then.\nSpecified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n:::note\nOnly returned for invitations in state `created`.\n:::tip\nFor other states, to find out when a card invitation transitioned to its [final state](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#card-invitation-state), check the `updated_at` value. \n:::',
  jsonSchemaExamples: ['2025-10-20T15:09:24Z'],
})

export type CardInvitationExpiryDate = Schema.Schema.Type<typeof CardInvitationExpiryDateSchema>

export const CardInvitationCardIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description:
    'The ID of the card issued after this invitation was claimed. \n:::note\nOnly returned for invitations in state `redeemed`.\n:::\n',
})

export type CardInvitationCardId = Schema.Schema.Type<typeof CardInvitationCardIdSchema>

export const CardInvitationCreatedHolderIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description:
    'The ID of the team member to be assigned as the holder of the card after the invitation is claimed.',
})

export type CardInvitationCreatedHolderId = Schema.Schema.Type<
  typeof CardInvitationCreatedHolderIdSchema
>

export const CardInvitationHolderIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description:
    'The ID of the team member to be assigned as the holder of the card after the invitation is claimed.\n\n:::note\nIf the team member has been deleted since the invitation was created, the `holder_id` is not returned.\n:::',
})

export type CardInvitationHolderId = Schema.Schema.Type<typeof CardInvitationHolderIdSchema>

export const CardInvitationVirtualSchema = Schema.Boolean.annotate({
  description:
    'Specifies whether the issued card will be a virtual (`true`) or physical (`false`) one.',
})

export type CardInvitationVirtual = Schema.Schema.Type<typeof CardInvitationVirtualSchema>

export const CardInvitationLabelSchema = Schema.String.annotate({
  description: 'The label of the card.',
})

export type CardInvitationLabel = Schema.Schema.Type<typeof CardInvitationLabelSchema>

export const SpendingPeriodSchemaSchema = Schema.Union([Schema.Unknown, Schema.Unknown])

export type SpendingPeriodSchema = Schema.Schema.Type<typeof SpendingPeriodSchemaSchema>

export const CardInvitationSpendingPeriodSchema = SpendingPeriodSchemaSchema.annotate({
  description:
    "The controls for the card's spending period.\n\nThey specify the dates when the card will become available or unavailable for spending, and define what happens after the end date.",
})

export type CardInvitationSpendingPeriod = Schema.Schema.Type<
  typeof CardInvitationSpendingPeriodSchema
>

export const CardInvitationCategoriesSchema = Schema.Array(BusinessMerchantCategorySchema).annotate(
  {
    description:
      'The list of merchant categories that will be available for card spending.             \nIf this parameter is not specified, categories are not restricted.',
  },
)

export type CardInvitationCategories = Schema.Schema.Type<typeof CardInvitationCategoriesSchema>

export const CardInvitationCountriesSchema = Schema.Array(
  Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({ jsonSchemaExamples: ['GB'] }),
).annotate({
  description:
    'The list of countries where the team member will be able to use the card.\nSpecified as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
})

export type CardInvitationCountries = Schema.Schema.Type<typeof CardInvitationCountriesSchema>

export const CardInvitationAccountsSchema = Schema.Array(
  Schema.String.check(Schema.isUUID()),
).annotate({ description: 'The list of accounts that will be linked to the card.' })

export type CardInvitationAccounts = Schema.Schema.Type<typeof CardInvitationAccountsSchema>

export const TransactionLimitCurrencySchema = Schema.String.check(
  Schema.isPattern(/^[A-Z]{3}$/),
).annotate({
  description:
    'The currency of the spending limit, provided as [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code in upper case.',
})

export type TransactionLimitCurrency = Schema.Schema.Type<typeof TransactionLimitCurrencySchema>

export const SpendingLimitSingleTransactionSchema = Schema.Struct({
  amount: Schema.Number.annotate({ description: 'The value of the spending limit.' }),
  currency: TransactionLimitCurrencySchema,
}).annotate({ description: 'The limit for a single transaction.' })

export type SpendingLimitSingleTransaction = Schema.Schema.Type<
  typeof SpendingLimitSingleTransactionSchema
>

export const SpendingLimitPeriodicSchema = Schema.Struct({
  amount: Schema.Number.annotate({ description: 'The value of the spending limit.' }),
  currency: TransactionLimitCurrencySchema,
}).annotate({ description: 'The limit for transactions within a given period.' })

export type SpendingLimitPeriodic = Schema.Schema.Type<typeof SpendingLimitPeriodicSchema>

export const SpendingLimitsSchemaSchema = Schema.Struct({
  single: Schema.optionalKey(
    SpendingLimitSingleTransactionSchema.annotate({
      description: 'The limit for a single transaction.',
    }),
  ),
  day: Schema.optionalKey(
    SpendingLimitPeriodicSchema.annotate({ description: 'The daily limit for transactions.' }),
  ),
  week: Schema.optionalKey(
    SpendingLimitPeriodicSchema.annotate({ description: 'The weekly limit for transactions.' }),
  ),
  month: Schema.optionalKey(
    SpendingLimitPeriodicSchema.annotate({ description: 'The monthly limit for transactions.' }),
  ),
  quarter: Schema.optionalKey(
    SpendingLimitPeriodicSchema.annotate({ description: 'The quarterly limit for transactions.' }),
  ),
  year: Schema.optionalKey(
    SpendingLimitPeriodicSchema.annotate({ description: 'The yearly limit for transactions.' }),
  ),
  all_time: Schema.optionalKey(
    SpendingLimitPeriodicSchema.annotate({ description: 'The all-time limit for transactions.' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { single: { amount: 200.22, currency: 'GBP' }, week: { amount: 200.44, currency: 'GBP' } },
  ],
})

export type SpendingLimitsSchema = Schema.Schema.Type<typeof SpendingLimitsSchemaSchema>

export const MerchantControlsSchemaSchema = Schema.Struct({
  control_type: Schema.Literals(['block', 'allow']).annotate({
    description:
      'The type of control to apply.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`allow`** | Permits only the specified merchants. |\n| **`block`** | Blocks the specified merchants. |',
  }),
  merchant_ids: Schema.Array(Schema.String.check(Schema.isUUID()))
    .check(Schema.isMinLength(1), Schema.isMaxLength(20))
    .annotate({
      description:
        'The list of IDs of merchants to which the control applies.\n\n:::tip\nTo find merchant IDs, check transaction details (→ `merchant.id`).\nYou can fetch transaction details for a [specific transaction](https://developer.revolut.com/docs/api/business#get-transaction#response) or for [all transactions](https://developer.revolut.com/docs/api/business#get-transactions#response).\n:::',
    }),
}).annotate({ description: 'The merchant-level controls for card spending.' })

export type MerchantControlsSchema = Schema.Schema.Type<typeof MerchantControlsSchemaSchema>

export const MccControlTypeSchema = Schema.Literal('allow').annotate({
  description: 'The type of control to apply.',
})

export type MccControlType = Schema.Schema.Type<typeof MccControlTypeSchema>

export const MccsSchema = Schema.Array(
  Schema.String.check(Schema.isPattern(/^[0-9]{4}$/)).annotate({
    description:
      'A 4-digit [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category code.',
    jsonSchemaExamples: ['7033'],
  }),
)
  .check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique())
  .annotate({
    description:
      'The list of [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes to which the control applies.',
  })

export type Mccs = Schema.Schema.Type<typeof MccsSchema>

export const MccControlsSchemaSchema = Schema.Struct({
  control_type: MccControlTypeSchema,
  mccs: MccsSchema,
}).annotate({
  description:
    'The MCC controls for card spending.\nThey restrict card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
})

export type MccControlsSchema = Schema.Schema.Type<typeof MccControlsSchemaSchema>

export const CardInvitationCreatedResponseSchema = Schema.Struct({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  expiry_date: Schema.optionalKey(CardInvitationExpiryDateSchema),
  holder_id: Schema.optionalKey(CardInvitationCreatedHolderIdSchema),
  virtual: CardInvitationVirtualSchema,
  label: Schema.optionalKey(CardInvitationLabelSchema),
  spending_limits: Schema.optionalKey(SpendingLimitsSchemaSchema),
  spending_period: Schema.optionalKey(CardInvitationSpendingPeriodSchema),
  categories: Schema.optionalKey(CardInvitationCategoriesSchema),
  merchant_controls: Schema.optionalKey(MerchantControlsSchemaSchema),
  mcc_controls: Schema.optionalKey(MccControlsSchemaSchema),
  countries: Schema.optionalKey(CardInvitationCountriesSchema),
  accounts: CardInvitationAccountsSchema,
})

export type CardInvitationCreatedResponse = Schema.Schema.Type<
  typeof CardInvitationCreatedResponseSchema
>

export const SpendProgramSchema = Schema.Struct({
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ).annotate({ description: 'The name of the spend program.' }),
}).annotate({
  description:
    'The [spend program](https://help.revolut.com/business/help/making-paymentsbusiness/spend-controls/setting-card-presets-for-my-team-members/) assigned to the card.\n:::note\nTo use this property, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
  readOnly: true,
})

export type SpendProgram = Schema.Schema.Type<typeof SpendProgramSchema>

export const CardInvitationUpdatedResponseSchema = Schema.Struct({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  expiry_date: Schema.optionalKey(CardInvitationExpiryDateSchema),
  holder_id: Schema.optionalKey(CardInvitationCreatedHolderIdSchema),
  virtual: CardInvitationVirtualSchema,
  label: Schema.optionalKey(CardInvitationLabelSchema),
  spend_program: Schema.optionalKey(SpendProgramSchema),
  spending_limits: Schema.optionalKey(SpendingLimitsSchemaSchema),
  spending_period: Schema.optionalKey(CardInvitationSpendingPeriodSchema),
  categories: Schema.optionalKey(CardInvitationCategoriesSchema),
  merchant_controls: Schema.optionalKey(MerchantControlsSchemaSchema),
  mcc_controls: Schema.optionalKey(MccControlsSchemaSchema),
  countries: Schema.optionalKey(CardInvitationCountriesSchema),
  accounts: CardInvitationAccountsSchema,
})

export type CardInvitationUpdatedResponse = Schema.Schema.Type<
  typeof CardInvitationUpdatedResponseSchema
>

export const CardInvitationResponseSchema = Schema.Struct({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  expiry_date: Schema.optionalKey(CardInvitationExpiryDateSchema),
  card_id: Schema.optionalKey(CardInvitationCardIdSchema),
  holder_id: Schema.optionalKey(CardInvitationHolderIdSchema),
  virtual: CardInvitationVirtualSchema,
  label: Schema.optionalKey(CardInvitationLabelSchema),
  spend_program: Schema.optionalKey(SpendProgramSchema),
  spending_limits: Schema.optionalKey(SpendingLimitsSchemaSchema),
  spending_period: Schema.optionalKey(CardInvitationSpendingPeriodSchema),
  categories: Schema.optionalKey(CardInvitationCategoriesSchema),
  merchant_controls: Schema.optionalKey(MerchantControlsSchemaSchema),
  mcc_controls: Schema.optionalKey(MccControlsSchemaSchema),
  countries: Schema.optionalKey(CardInvitationCountriesSchema),
  accounts: CardInvitationAccountsSchema,
})

export type CardInvitationResponse = Schema.Schema.Type<typeof CardInvitationResponseSchema>

export const CardInvitationsResponseSchema = Schema.Array(CardInvitationResponseSchema).annotate({
  description: 'A list of card invitations',
})

export type CardInvitationsResponse = Schema.Schema.Type<typeof CardInvitationsResponseSchema>

export const CardIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The ID of the card.',
})

export type CardId = Schema.Schema.Type<typeof CardIdSchema>

export const CardHolderIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description:
    'The ID of the team member who is the holder of the card.\nIf the card belongs to the business, this will be empty.\n\nFor more information, see the guides: [Manage Cards - Create a virtual card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#create-a-virtual-card).',
})

export type CardHolderId = Schema.Schema.Type<typeof CardHolderIdSchema>

export const CardContactSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: "One of the card's contacts.",
})

export type CardContact = Schema.Schema.Type<typeof CardContactSchema>

export const CardContactsSchema = Schema.Array(CardContactSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique())
  .annotate({
    description:
      'The list of contacts for a [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards).',
  })

export type CardContacts = Schema.Schema.Type<typeof CardContactsSchema>

export const CardCreatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date and time the card was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type CardCreatedAt = Schema.Schema.Type<typeof CardCreatedAtSchema>

export const CardUpdatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date and time the card was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type CardUpdatedAt = Schema.Schema.Type<typeof CardUpdatedAtSchema>

export const CardProductSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'The code of the card product.' }),
}).annotate({
  description:
    'The card product offered by the card provider for this card.\nIn other words, the program that the card was issued under.\n\n:::note\nThis property is only available to travel intermediaries using our travel solution.\nTo use it, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
})

export type CardProduct = Schema.Schema.Type<typeof CardProductSchema>

export const CardVirtualSchema = Schema.Boolean.annotate({
  description: 'Specifies whether the card is virtual (`true`) or physical (`false`).',
})

export type CardVirtual = Schema.Schema.Type<typeof CardVirtualSchema>

export const CardLastDigitsSchema = Schema.String.check(Schema.isPattern(/^[0-9]{4}$/)).annotate({
  description: "The last 4 digits of the card's PAN.",
})

export type CardLastDigits = Schema.Schema.Type<typeof CardLastDigitsSchema>

export const CardExpirySchema = Schema.String.check(
  Schema.isPattern(/^(0[1-9]|1[0-2])\/[0-9]{4}$/),
).annotate({ description: 'The card expiration date.' })

export type CardExpiry = Schema.Schema.Type<typeof CardExpirySchema>

export const CardLabelSchema = Schema.String.annotate({ description: 'The label of the card.' })

export type CardLabel = Schema.Schema.Type<typeof CardLabelSchema>

export const CardReferenceSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ).annotate({ description: 'The name of the card reference.\nMust be unique.' }),
  value: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ description: 'The value for this reference.' }),
}).annotate({
  description:
    'Reference for the card.\nOne of the name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present). \n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, the new references are only applied to future transactions.\nExisting transaction are not affected.\n:::',
  jsonSchemaExamples: [{ name: 'PNR', value: 'RT12345' }],
})

export type CardReference = Schema.Schema.Type<typeof CardReferenceSchema>

export const CardReferencesSchema = Schema.Array(CardReferenceSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique())
  .annotate({
    description:
      'References for the card.\nUp to 5 name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\n\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present).\n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, they will only be applied to future transactions.\nExisting transaction are not affected.\n:::',
    jsonSchemaExamples: [
      [
        { name: 'PNR', value: 'RT12345' },
        { name: 'Traveller', value: 'John Smith' },
      ],
    ],
  })

export type CardReferences = Schema.Schema.Type<typeof CardReferencesSchema>

export const CardStateSchema = Schema.Literals([
  'created',
  'pending',
  'active',
  'frozen',
  'locked',
]).annotate({
  description:
    "The state that the card is in.\n\nPossible values:\n| Value | Description |\n| --- | --- |\n| **`active`** | The card is available for spending. Newly created cards typically go into `active` unless subject to certain conditions, for example, spending period starting in the future. |\n| **`frozen`** | The card has been frozen and is temporarily unavailable for spending. |\n| **`locked`** | The card is locked, typically due to an [admin lock](https://developer.revolut.com/docs/api/business#lock-card) or spending period settings, i.e. when its `spending_period.start_date` is in the future or `spending_period.end_date` is in the past. A locked card is unavailable for spending until it's [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) and active. |\n| **`created`** | The card has been created but is not yet active. Used only for a specific type of cards. |\n| **`pending`** | This status is currently not in use. |\n\n:::tip[Card locked?]\nTo see if the card can be unlocked, check the `can_be_unlocked` parameter.\nNote that you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock it.\n:::",
})

export type CardState = Schema.Schema.Type<typeof CardStateSchema>

export const CardCanBeUnlockedSchema = Schema.Boolean.annotate({
  description:
    "Returned for locked cards (`state=locked`).\nIndicates whether the card can be [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) manually (via API or in-app).\nIf `true`, you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock the card.\n\n:::info\nCards can be locked for various reasons.\nFor example, a card can be locked by the user, due to spending period settings, or automatically by the system.\nOnly certain types of lock can be lifted manually.\n:::",
})

export type CardCanBeUnlocked = Schema.Schema.Type<typeof CardCanBeUnlockedSchema>

export const CardSpendingPeriodSchema = SpendingPeriodSchemaSchema.annotate({
  description:
    "The controls for the card's spending period.\n\nThey specify the dates when the card becomes available or unavailable for spending, and define what happens after the end date.",
})

export type CardSpendingPeriod = Schema.Schema.Type<typeof CardSpendingPeriodSchema>

export const CardBusinessMerchantCategoriesSchema = Schema.Array(
  BusinessMerchantCategorySchema,
).annotate({
  description:
    'The list of merchant categories that are available for card spending. If not specified, categories are not restricted.',
})

export type CardBusinessMerchantCategories = Schema.Schema.Type<
  typeof CardBusinessMerchantCategoriesSchema
>

export const CardMerchantControlsSchema = MerchantControlsSchemaSchema.annotate({
  description:
    'The merchant-level controls for card spending.\n\nThey block or allow the card to only transact with specific merchants.',
})

export type CardMerchantControls = Schema.Schema.Type<typeof CardMerchantControlsSchema>

export const CardCountriesSchema = Schema.Array(
  Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({ jsonSchemaExamples: ['GB'] }),
).annotate({
  description:
    'The list of countries where the card can be used, specified as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
})

export type CardCountries = Schema.Schema.Type<typeof CardCountriesSchema>

export const CardAccountsSchema = Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
  description: 'The list of linked accounts.',
})

export type CardAccounts = Schema.Schema.Type<typeof CardAccountsSchema>

export const CardCreatedResponseSchema = Schema.Struct({
  id: CardIdSchema,
  holder_id: Schema.optionalKey(CardHolderIdSchema),
  contact_ids: Schema.optionalKey(CardContactsSchema),
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  product: Schema.optionalKey(CardProductSchema),
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  label: Schema.optionalKey(CardLabelSchema),
  references: Schema.optionalKey(CardReferencesSchema),
  state: CardStateSchema.annotate({ description: 'The state that the card is in.' }),
  can_be_unlocked: Schema.optionalKey(CardCanBeUnlockedSchema),
  spending_limits: Schema.optionalKey(SpendingLimitsSchemaSchema),
  spending_period: Schema.optionalKey(CardSpendingPeriodSchema),
  categories: Schema.optionalKey(CardBusinessMerchantCategoriesSchema),
  merchant_controls: Schema.optionalKey(CardMerchantControlsSchema),
  mcc_controls: Schema.optionalKey(MccControlsSchemaSchema),
  countries: Schema.optionalKey(CardCountriesSchema),
  accounts: CardAccountsSchema,
})

export type CardCreatedResponse = Schema.Schema.Type<typeof CardCreatedResponseSchema>

export const CardResponseSchema = Schema.Struct({
  id: CardIdSchema,
  holder_id: Schema.optionalKey(CardHolderIdSchema),
  contact_ids: Schema.optionalKey(CardContactsSchema),
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  product: Schema.optionalKey(CardProductSchema),
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  label: Schema.optionalKey(CardLabelSchema),
  references: Schema.optionalKey(CardReferencesSchema),
  state: CardStateSchema,
  can_be_unlocked: Schema.optionalKey(CardCanBeUnlockedSchema),
  spend_program: Schema.optionalKey(SpendProgramSchema),
  spending_limits: Schema.optionalKey(SpendingLimitsSchemaSchema),
  spending_period: Schema.optionalKey(CardSpendingPeriodSchema),
  categories: Schema.optionalKey(CardBusinessMerchantCategoriesSchema),
  merchant_controls: Schema.optionalKey(CardMerchantControlsSchema),
  mcc_controls: Schema.optionalKey(MccControlsSchemaSchema),
  countries: Schema.optionalKey(CardCountriesSchema),
  accounts: CardAccountsSchema,
})

export type CardResponse = Schema.Schema.Type<typeof CardResponseSchema>

export const CardsResponseSchema = Schema.Array(CardResponseSchema).annotate({
  description: 'A list of cards.',
})

export type CardsResponse = Schema.Schema.Type<typeof CardsResponseSchema>

export const CardTerminatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date and time the card was terminated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Only returned for cards in the `terminated` state. This is distinct from `updated_at`, as a terminated card can still have updates after termination.',
  jsonSchemaExamples: ['2026-07-22T11:15:41.113202Z'],
})

export type CardTerminatedAt = Schema.Schema.Type<typeof CardTerminatedAtSchema>

export const CardStateWithTerminatedSchema = Schema.Literals([
  'created',
  'pending',
  'active',
  'frozen',
  'locked',
  'terminated',
]).annotate({
  description:
    "The state that the card is in.\n\nPossible values:\n| Value | Description |\n| --- | --- |\n| **`active`** | The card is available for spending. Newly created cards typically go into `active` unless subject to certain conditions, for example, spending period starting in the future. |\n| **`frozen`** | The card has been frozen and is temporarily unavailable for spending. |\n| **`locked`** | The card is locked, typically due to an [admin lock](https://developer.revolut.com/docs/api/business#lock-card) or spending period settings, i.e. when its `spending_period.start_date` is in the future or `spending_period.end_date` is in the past. A locked card is unavailable for spending until it's [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) and active. |\n| **`created`** | The card has been created but is not yet active. Used only for a specific type of cards. |\n| **`pending`** | This status is currently not in use. |\n| **`terminated`** | The card is terminated and cannot be used. This is a final state and cannot be reversed. |\n\n:::tip[Card locked?]\nTo see if the card can be unlocked, check the `can_be_unlocked` parameter.\nNote that you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock it.\n:::",
})

export type CardStateWithTerminated = Schema.Schema.Type<typeof CardStateWithTerminatedSchema>

export const SpendingLimitPeriodicWithUsageSchema = (() => {
  const M0 = SpendingLimitPeriodicSchema
  const M1 = Schema.Struct({
    usage: Schema.optionalKey(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'The amount used within the current spending-limit period, in the same currency and decimal representation as `amount`. Returned only when usage data is available.',
      }),
    ),
  })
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
})().annotate({
  description:
    'The limit for transactions within a given period, including spending limit utilisation.',
})

export type SpendingLimitPeriodicWithUsage = Schema.Schema.Type<
  typeof SpendingLimitPeriodicWithUsageSchema
>

export const SpendingLimitsWithUsageSchema = Schema.Struct({
  single: Schema.optionalKey(
    SpendingLimitSingleTransactionSchema.annotate({
      description: 'The limit for a single transaction.',
    }),
  ),
  day: Schema.optionalKey(
    SpendingLimitPeriodicWithUsageSchema.annotate({
      description: 'The daily limit for transactions.',
    }),
  ),
  week: Schema.optionalKey(
    SpendingLimitPeriodicWithUsageSchema.annotate({
      description: 'The weekly limit for transactions.',
    }),
  ),
  month: Schema.optionalKey(
    SpendingLimitPeriodicWithUsageSchema.annotate({
      description: 'The monthly limit for transactions.',
    }),
  ),
  quarter: Schema.optionalKey(
    SpendingLimitPeriodicWithUsageSchema.annotate({
      description: 'The quarterly limit for transactions.',
    }),
  ),
  year: Schema.optionalKey(
    SpendingLimitPeriodicWithUsageSchema.annotate({
      description: 'The yearly limit for transactions.',
    }),
  ),
  all_time: Schema.optionalKey(
    SpendingLimitPeriodicWithUsageSchema.annotate({
      description: 'The all-time limit for transactions.',
    }),
  ),
}).annotate({
  description:
    'All spending limits set for the card, including spending limit utilisation for periodic limits.',
})

export type SpendingLimitsWithUsage = Schema.Schema.Type<typeof SpendingLimitsWithUsageSchema>

export const CardResponseWithTerminatedSchema = Schema.Struct({
  id: CardIdSchema,
  holder_id: Schema.optionalKey(CardHolderIdSchema),
  contact_ids: Schema.optionalKey(CardContactsSchema),
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  terminated_at: Schema.optionalKey(CardTerminatedAtSchema),
  product: Schema.optionalKey(CardProductSchema),
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  label: Schema.optionalKey(CardLabelSchema),
  references: Schema.optionalKey(CardReferencesSchema),
  state: CardStateWithTerminatedSchema,
  can_be_unlocked: Schema.optionalKey(CardCanBeUnlockedSchema),
  spend_program: Schema.optionalKey(SpendProgramSchema),
  spending_limits: Schema.optionalKey(SpendingLimitsWithUsageSchema),
  spending_period: Schema.optionalKey(CardSpendingPeriodSchema),
  categories: Schema.optionalKey(CardBusinessMerchantCategoriesSchema),
  merchant_controls: Schema.optionalKey(CardMerchantControlsSchema),
  mcc_controls: Schema.optionalKey(MccControlsSchemaSchema),
  countries: Schema.optionalKey(CardCountriesSchema),
  accounts: CardAccountsSchema,
})

export type CardResponseWithTerminated = Schema.Schema.Type<typeof CardResponseWithTerminatedSchema>

export const CategorySchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the accounting category.',
  }),
  name: Schema.String.annotate({ description: 'The name of the accounting category.' }),
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The code of the accounting category.' }),
  ),
}).annotate({
  description:
    'The [accounting category](https://developer.revolut.com/docs/api/business#delete-accounting-category) of the expense split.',
})

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const ChargeBearerSchema = Schema.Literals(['shared', 'debtor', 'prefer_debtor']).annotate({
  description:
    "The party to which any transaction fees are charged if the resulting transaction route has associated fees: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n| **`prefer_debtor`** | Selects the SWIFT **OUR** option when available. If the payment doesn't offer the OUR option, this value is ignored and the default fee handling applies — no error `3287` is returned. |\n\n:::note\nSome transactions with fees might not support forced charge bearer selection.\nIf this is the case, the request will return an error.\nThis does **not** apply to `prefer_debtor`, which falls back to default if `debtor` is not available.\n:::",
})

export type ChargeBearer = Schema.Schema.Type<typeof ChargeBearerSchema>

export const ProfileTypeSchema = Schema.Literals(['personal', 'business']).annotate({
  description:
    'The type of the counterparty.\nIndicates whether the recipient is an individual or a company.',
})

export type ProfileType = Schema.Schema.Type<typeof ProfileTypeSchema>

export const CountryCodeSchema = Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
  description:
    "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.",
})

export type CountryCode = Schema.Schema.Type<typeof CountryCodeSchema>

export const CounterpartyAddressSchema = Schema.Struct({
  street_line1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Street line 1 information.' }),
  ),
  street_line2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Street line 2 information.' }),
  ),
  region: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'The name of the region (state or province), for example, Ontario for Canada.',
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'The name of the city.' }),
  ),
  country: Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
    description:
      'The country of the counterparty, as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
  }),
  postcode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ).annotate({ description: 'The postcode of the counterparty address.' }),
  ),
}).annotate({ description: "The address of the counterparty's account." })

export type CounterpartyAddress = Schema.Schema.Type<typeof CounterpartyAddressSchema>

export const CounterpartyAccountSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: "The ID of the counterparty's account.",
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the counterparty.' }),
  ),
  bank_country: Schema.optionalKey(BankCountryCodeSchema),
  currency: AccountCurrencySchema,
  type: Schema.Literals(['revolut', 'external']).annotate({
    description: 'Indicates the type of account.',
  }),
  account_no: Schema.optionalKey(
    Schema.String.annotate({ description: 'The bank account number of the counterparty.' }),
  ),
  iban: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IBAN number of the counterparty's account if applicable.",
    }),
  ),
  sort_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The sort code of the counterparty's account if applicable.",
    }),
  ),
  routing_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The routing number of the counterparty's account if applicable.",
    }),
  ),
  bic: Schema.optionalKey(
    Schema.String.annotate({
      description: "The BIC number of the counterparty's account if applicable.",
    }),
  ),
  clabe: Schema.optionalKey(
    Schema.String.annotate({
      description: "The CLABE number of the counterparty's account if applicable.",
    }),
  ),
  ifsc: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IFSC number of the counterparty's account if applicable.",
    }),
  ),
  bsb_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The BSB number of the counterparty's account if applicable.",
    }),
  ),
  route: Schema.optionalKey(
    Schema.Literals(['ach', 'fedwire', 'swift']).annotate({
      description:
        'Routing method for US/USD transfers. Defaults to `ach` for US-registered businesses and `fedwire` for non-US businesses.',
      jsonSchemaExamples: ['ach'],
    }),
  ),
  bank_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Brazilian bank identification code (COMPE). Returned for BR counterparties.',
      jsonSchemaExamples: ['033'],
    }),
  ),
  branch_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Brazilian branch (agência) code. Returned for BR counterparties.',
      jsonSchemaExamples: ['0001'],
    }),
  ),
  account_type: Schema.optionalKey(
    Schema.Literals(['checking', 'savings']).annotate({
      description:
        'Bank account type. Returned for BR, CO, and CL counterparties. Defaults to `checking` for US ACH transfers.',
      jsonSchemaExamples: ['checking'],
    }),
  ),
  tax_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description:
        'Tax identification number.\nRouted based on `bank_country` and recipient type:\n\n| Country   | Recipient type                   | Tax ID type                                   | Format                                              | Example                                  |\n|-----------|----------------------------------|-----------------------------------------------|-----------------------------------------------------|------------------------------------------|\n| **BR**    | **Individual**                   | CPF (Cadastro de Pessoas Físicas)             | `^\\d{11}$` or `^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$`         | `52998224725` or `529.982.247-25`        |\n| **BR**    | **Company**                      | CNPJ (Cadastro Nacional da Pessoa Jurídica)   | `^\\d{14}$` or `^\\d{2}\\.\\d{3}\\.\\d{3}/\\d{4}-\\d{2}$`   | `12345678000195` or `12.345.678/0001-95` |\n| **CO**    | **Company**                      | NIT (Número de Identificación Tributaria)     | `^\\d{10}$`                                          | `9012345678`                             |\n| **CL**    | **Individual**, **Company**      | RUT (Rol Único Tributario)                    | `^\\d{7,8}[0-9Kk]$`                                  | `12345678K`                              |',
    }),
  ),
  national_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'National identification number.\nSpecifies Colombian Cédula de Ciudadanía when `bank_country` is `CO` and `profile_type` is `personal`.',
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description:
        'The phone number of the counterparty in [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\nCountry-specific formats:\n\n| Country | Format description          | Format          | Example         |\n|---------|-----------------------------|-----------------|-----------------|\n| **CO**  | `+57` followed by 10 digits | `^\\+?57\\d{10}$` | `+573001234567` |\n| **LK**  | `+94` followed by 10 digits | `^\\+?94\\d{10}$` | `+941234567890` |\n| **KR**  | `+82` followed by 10 digits | `^\\+?82\\d{10}$` | `+821012345678` |',
      jsonSchemaExamples: ['+573001234567'],
    }),
  ),
  business_registration_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'Company registration number. Used for business LK counterparties.',
      jsonSchemaExamples: ['PV12345'],
    }),
  ),
  recipient_charges: Schema.optionalKey(
    Schema.Literals(['no', 'expected']).annotate({
      description:
        'Indicates the possibility of the recipient charges.\n\n:::warning\nThis field is deprecated and should be disregarded.\nIt is returned for legacy purposes only.\n:::',
      jsonSchemaDeprecated: true,
    }),
  ),
  address: Schema.optionalKey(CounterpartyAddressSchema),
})

export type CounterpartyAccount = Schema.Schema.Type<typeof CounterpartyAccountSchema>

export const CountryCodeCardSchema = Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
  description:
    'The country of the card issuer, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
})

export type CountryCodeCard = Schema.Schema.Type<typeof CountryCodeCardSchema>

export const CounterpartyCardSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: "The ID of the counterparty's card.",
  }),
  name: Schema.String.annotate({ description: 'The name of the counterparty.' }),
  last_digits: Schema.String.annotate({ description: 'The last four digits of the card number.' }),
  scheme: Schema.Literals(['visa', 'mastercard']).annotate({ description: 'The card brand.' }),
  country: CountryCodeCardSchema,
  currency: CurrencySchema,
})

export type CounterpartyCard = Schema.Schema.Type<typeof CounterpartyCardSchema>

export const CounterpartySchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the counterparty.' }),
  name: Schema.String.annotate({ description: 'The name of the counterparty.' }),
  revtag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Revtag](https://help.revolut.com/help/transfers/internal-transfers/username-payments/revtags/) of the counterparty.',
    }),
  ),
  profile_type: Schema.optionalKey(ProfileTypeSchema),
  country: Schema.optionalKey(CountryCodeSchema),
  state: Schema.Literals(['created', 'draft', 'deleted']).annotate({
    description: 'Indicates the state of the counterparty.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the counterparty was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the counterparty was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  accounts: Schema.optionalKey(
    Schema.Array(CounterpartyAccountSchema).annotate({
      description: 'The list of public accounts associated with this counterparty.',
    }),
  ),
  cards: Schema.optionalKey(
    Schema.Array(CounterpartyCardSchema).annotate({
      description: 'The list of cards associated with this counterparty.',
    }),
  ),
})

export type Counterparty = Schema.Schema.Type<typeof CounterpartySchema>

export const CounterpartiesSchema = Schema.Array(CounterpartySchema)

export type Counterparties = Schema.Schema.Type<typeof CounterpartiesSchema>

export const CounterpartyErrorParamsSchema = Schema.Struct({
  counterparty_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ID of the Revolut counterparty (i.e. internal counterparty) that already exists.',
    }),
  ),
}).annotate({ description: 'Additional parameters related to the error.' })

export type CounterpartyErrorParams = Schema.Schema.Type<typeof CounterpartyErrorParamsSchema>

export const CounterpartyErrorSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt()).annotate({ description: 'The error code.' }),
  message: Schema.String.annotate({ description: 'The description of the error.' }),
  params: Schema.optionalKey(CounterpartyErrorParamsSchema),
})

export type CounterpartyError = Schema.Schema.Type<typeof CounterpartyErrorSchema>

export const CountryCodeMerchantSchema = Schema.String.check(
  Schema.isPattern(/^[A-Z]{2,3}$/),
).annotate({
  description:
    'The bank country of the merchant, provided as an [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.\nTypically 3 letters, though in some cases, card networks might provide it as a 2-letter code.',
})

export type CountryCodeMerchant = Schema.Schema.Type<typeof CountryCodeMerchantSchema>

export const CreateAccountingCategoryRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 60, {
      expected: 'a string of at most 60 characters',
    }),
  ).annotate({
    description: 'The full name for the accounting category.',
    jsonSchemaExamples: ['Work From Home equipment'],
  }),
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({
    description: 'The code name for the accounting category.',
    jsonSchemaExamples: ['WFH'],
  }),
  default_tax_rate_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ID of the default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
      jsonSchemaExamples: ['f93f6c3e-bf95-4b58-bfcd-e642c4fc098e'],
    }),
  ),
}).annotate({ description: 'The accounting category to create.' })

export type CreateAccountingCategoryRequest = Schema.Schema.Type<
  typeof CreateAccountingCategoryRequestSchema
>

export const CounterpartyCountrySchema = Schema.Struct({
  country: BankCountryCodeSchema,
  currencies: Schema.Array(CurrencySchema).annotate({
    description: 'The currencies available for counterparty creation in this country.',
  }),
}).annotate({ description: 'A supported bank country with its available currencies.' })

export type CounterpartyCountry = Schema.Schema.Type<typeof CounterpartyCountrySchema>

export const CounterpartyCountriesResponseSchema = Schema.Struct({
  countries: Schema.Array(CounterpartyCountrySchema).annotate({
    description: 'A list of supported bank countries.',
  }),
}).annotate({
  description: 'The response containing supported bank countries and their available currencies.',
})

export type CounterpartyCountriesResponse = Schema.Schema.Type<
  typeof CounterpartyCountriesResponseSchema
>

export const CounterpartyRequirementsFieldRegexSchema = Schema.Struct({
  pattern: Schema.String.annotate({ description: 'The regex pattern the field value must match.' }),
  description: Schema.String.annotate({
    description: 'A human-readable description of the regex constraint.',
  }),
}).annotate({ description: 'Regular expression validation rules.' })

export type CounterpartyRequirementsFieldRegex = Schema.Schema.Type<
  typeof CounterpartyRequirementsFieldRegexSchema
>

export const CounterpartyRequirementsFieldOptionSchema = Schema.Struct({
  value: Schema.String.annotate({ description: 'The accepted value to be passed to the API.' }),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates the default option for the field if there is one.',
    }),
  ),
}).annotate({ description: 'An allowed value option for the field.' })

export type CounterpartyRequirementsFieldOption = Schema.Schema.Type<
  typeof CounterpartyRequirementsFieldOptionSchema
>

export const CounterpartyRequirementsFieldSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      'The name of the field to be provided in the [Create a counterparty endpoint](https://developer.revolut.com/docs/api/business#add-counterparty) request body. \nMatches the field names in the Create a counterparty endpoint exactly (e.g. `first_name`, `last_name`, `tax_id`, `route`, `account_type`).',
  }),
  required: Schema.Boolean.annotate({
    description: 'Indicates whether this field must be provided when creating the counterparty.',
  }),
  regex: Schema.optionalKey(CounterpartyRequirementsFieldRegexSchema),
  options: Schema.optionalKey(
    Schema.Array(CounterpartyRequirementsFieldOptionSchema).annotate({
      description:
        'A list of allowed values for the field (enum).\nIf provided, the field value must be one of these options.',
    }),
  ),
}).annotate({ description: 'Represents a contextual field and its rules.' })

export type CounterpartyRequirementsField = Schema.Schema.Type<
  typeof CounterpartyRequirementsFieldSchema
>

export const CounterpartyRequirementsResponseSchema = Schema.Struct({
  fields: Schema.Array(CounterpartyRequirementsFieldSchema).annotate({
    description:
      'A list of applicable and conditionally required fields for the specific counterparty context.',
  }),
}).annotate({
  description: 'The response containing applicable counterparty fields and their validation rules.',
})

export type CounterpartyRequirementsResponse = Schema.Schema.Type<
  typeof CounterpartyRequirementsResponseSchema
>

export const IndividualNameSchema = Schema.Struct({
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name of the individual counterparty.' }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last name of the individual counterparty.' }),
  ),
}).annotate({
  description:
    'The name of the counterparty, provided when the counterparty is an **individual** (personal account type) and is **not** being added via Revtag.\n\nIf specified, `company_name` and `name` must be empty.',
})

export type IndividualName = Schema.Schema.Type<typeof IndividualNameSchema>

export const CreateCounterpartyRequestSchema = Schema.Struct({
  profile_type: Schema.optionalKey(
    Schema.Literals(['personal', 'business']).annotate({
      description:
        'The type of the Revolut profile.\nIndicates whether the counterparty is a personal or business account.\nProvide it when adding a Revolut counterparty via Revtag.',
    }),
  ),
  revtag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Revtag](https://help.revolut.com/help/transfers/internal-transfers/username-payments/revtags/) of the counterparty to add.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the counterparty, provided when the counterparty is being added via **Revtag**.\n\nIf specified, `individual_name` and `company_name` must be empty.\n\n:::note\nThe name that you provide must match or closely match the actual name associated with the account that you're trying to add.\nOtherwise, the creation fails and a `404` error is returned.\n:::\n",
    }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the counterparty, provided when the counterparty is a **company** (business account type) and is **not** being added via Revtag.\n\nIf specified, `individual_name` and `name` must be empty.\n\n:::warning\nThe `company_name` must contain at least 2 letters (not just characters).\nFor example, names like `12` will fail validation because they are two characters but not two letters.\n:::',
    }),
  ),
  individual_name: Schema.optionalKey(IndividualNameSchema),
  bank_country: Schema.optionalKey(BankCountryCodeSchema),
  currency: Schema.optionalKey(CurrencySchema),
  account_no: Schema.optionalKey(
    Schema.String.annotate({ description: 'The bank account number of the counterparty.' }),
  ),
  iban: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IBAN number of the counterparty's account. This field is displayed for IBAN countries.",
    }),
  ),
  sort_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The sort code of the counterparty's account. This field is required for GBP accounts.",
    }),
  ),
  routing_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The routing number of the counterparty's account. This field is required for USD accounts.",
    }),
  ),
  bic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The BIC number of the counterparty's account. This field is required for non-SEPA IBAN/SWIFT.",
    }),
  ),
  clabe: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The CLABE number of the counterparty's account. This field is required for SWIFT MX.",
    }),
  ),
  ifsc: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IFSC number of the counterparty's account. This field is required for INR accounts.",
    }),
  ),
  bsb_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The BSB number of the counterparty's account. This field is required for AUD accounts.",
    }),
  ),
  address: Schema.optionalKey(BeneficiaryAddressSchema),
  route: Schema.optionalKey(
    Schema.Literals(['ach', 'fedwire', 'swift']).annotate({
      description:
        'Routing method for US USD transfers. When omitted, defaults to `ach` for US-registered businesses and `fedwire` for non-US businesses. \n\nRequired when `bank_country` is `US` and the desired routing method differs from the default.',
      jsonSchemaExamples: ['ach'],
    }),
  ),
  bank_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({
      description: 'Brazilian bank identification code (COMPE). Required for BR counterparties.',
      jsonSchemaExamples: ['033'],
    }),
  ),
  branch_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 4, {
        expected: 'a string of 4 characters',
      }),
    ).annotate({
      description: 'Brazilian branch (agência) code. Required for BR counterparties.',
      jsonSchemaExamples: ['0001'],
    }),
  ),
  account_type: Schema.optionalKey(
    Schema.Literals(['checking', 'savings']).annotate({
      description:
        'Bank account type. Defaults to `checking` for US ACH transfers when omitted. \n\nRequired for BR, CO, and CL counterparties.',
      jsonSchemaExamples: ['checking'],
    }),
  ),
  tax_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description:
        'Tax identification number.\n\nRequired and routed based on `bank_country` and recipient type:\n\n| Country   | Recipient type                   | Tax ID type                                   | Format                                              | Example                                  |\n|-----------|----------------------------------|-----------------------------------------------|-----------------------------------------------------|------------------------------------------|\n| **BR**    | **Individual**                   | CPF (Cadastro de Pessoas Físicas)             | `^\\d{11}$` or `^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$`         | `52998224725` or `529.982.247-25`        |\n| **BR**    | **Company**                      | CNPJ (Cadastro Nacional da Pessoa Jurídica)   | `^\\d{14}$` or `^\\d{2}\\.\\d{3}\\.\\d{3}/\\d{4}-\\d{2}$`   | `12345678000195` or `12.345.678/0001-95` |\n| **CO**    | **Company**                      | NIT (Número de Identificación Tributaria)     | `^\\d{10}$`                                          | `9012345678`                             |\n| **CL**    | **Individual**, **Company**      | RUT (Rol Único Tributario)                    | `^\\d{7,8}[0-9Kk]$`                                  | `12345678K`                              |',
    }),
  ),
  national_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'National identification number. Required  when `bank_country` is `CO` and `profile_type` is `personal`, must specify Colombian Cédula de Ciudadanía.',
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description:
        "The phone number of the counterparty in [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\n- For internal (Revolut) counterparties: the recipient's Revolut phone number used to look them up.\n- For external counterparties in CO, KR, and LK: the bank account phone number. Required when `bank_country` is `CO`, `KR`, or `LK`.\n\nCountry-specific formats:\n\n| Country | Format description          | Format          | Example         |\n|---------|-----------------------------|-----------------|-----------------|\n| **CO**  | `+57` followed by 10 digits | `^\\+?57\\d{10}$` | `+573001234567` |\n| **KR**  | `+82` followed by 10 digits | `^\\+?82\\d{10}$` | `+821012345678` |\n| **LK**  | `+94` followed by 10 digits | `^\\+?94\\d{10}$` | `+941234567890` |",
      jsonSchemaExamples: ['+573001234567'],
    }),
  ),
  business_registration_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'Company registration number. Required for business LK counterparties (`profile_type`: `business`).',
      jsonSchemaExamples: ['PV12345'],
    }),
  ),
})

export type CreateCounterpartyRequest = Schema.Schema.Type<typeof CreateCounterpartyRequestSchema>

export const CreateLabelRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'The name for the new label.' }),
})

export type CreateLabelRequest = Schema.Schema.Type<typeof CreateLabelRequestSchema>

export const CreateLabelGroupRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'The name for the new label group.' }),
  labels: Schema.Array(CreateLabelRequestSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(200))
    .annotate({
      description:
        'The labels to create in the new group.\n\nThe maximum number of labels you can create for a new group is 200.\nIf you need to add more, you can add them later by [creating new labels individually](https://developer.revolut.com/docs/api/business#create-label).',
    }),
})

export type CreateLabelGroupRequest = Schema.Schema.Type<typeof CreateLabelGroupRequestSchema>

export const PaymentReceiverSchema = Schema.Struct({
  counterparty_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the receiving counterparty.',
  }),
  account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "The ID of the receiving counterparty's account. Used for bank transfers.\n\nIf the counterparty has multiple payment methods available, use it to specify the account to which you want to send the money.",
    }),
  ),
  card_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "The ID of the receiving counterparty's card.\nUsed for card transfers.\n\nIf the counterparty has multiple payment methods available, use it to specify the card to which you want to send the money.",
    }),
  ),
}).annotate({
  description:
    'The details of the transfer recipient.\n\nIf the counterparty has multiple payment methods available (e.g. 2 accounts, or 1 account and 1 card), you must specify the account (`account_id`) or card (`card_id`) to which you want to transfer the money.',
})

export type PaymentReceiver = Schema.Schema.Type<typeof PaymentReceiverSchema>

export const TransferReasonCodeSchema = Schema.String.annotate({
  description:
    'The reason code for the transaction. Transactions to certain countries and currencies might require you to provide a transfer reason. \nYou can check available reason codes with the [`GET /transfer-reasons` operation](https://developer.revolut.com/docs/api/business#get-transfer-reasons).\n\nIf a transfer reason is not required for the given currency and country, this field is ignored.',
  jsonSchemaExamples: ['property_rental'],
})

export type TransferReasonCode = Schema.Schema.Type<typeof TransferReasonCodeSchema>

export const PaymentRequestSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The ID of the account to pay from. \n\n:::note\nYou can specify only one account ID for multiple payments in the same payment draft.\n:::',
  }),
  receiver: PaymentReceiverSchema,
  amount: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
    description: 'The amount of the payment.',
  }),
  currency: CurrencySchema,
  reference: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description:
      'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you.',
  }),
  charge_bearer: Schema.optionalKey(
    Schema.Literals(['shared', 'debtor']).annotate({
      description:
        'The party that should bear the transaction fees related to the selected transaction route if applied.\nPossible options are: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n\n:::note\n- This field is not supported for [bulk payments](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#use-cases).\n- Some transactions with fees might not support charge bearer selection.\n  If this is the case, the request will return an error.\n  To proceed with the default fee handling, remove this field from your request and try again.\n:::',
    }),
  ),
  transfer_reason_code: Schema.optionalKey(TransferReasonCodeSchema),
}).annotate({ description: 'The details of the draft payment.' })

export type PaymentRequest = Schema.Schema.Type<typeof PaymentRequestSchema>

export const CreatePaymentDraftRequestSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The title of the payment draft.' }),
  ),
  schedule_for: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
  payments: Schema.Array(PaymentRequestSchema).annotate({
    description: 'The details of the payment(s) to be made.',
  }),
})

export type CreatePaymentDraftRequest = Schema.Schema.Type<typeof CreatePaymentDraftRequestSchema>

export const CreatePaymentDraftResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the payment draft created.' }),
})

export type CreatePaymentDraftResponse = Schema.Schema.Type<typeof CreatePaymentDraftResponseSchema>

export const CreatePaymentDraftPaymentResponseSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the payment added to the draft.',
  }),
})

export type CreatePaymentDraftPaymentResponse = Schema.Schema.Type<
  typeof CreatePaymentDraftPaymentResponseSchema
>

export const PayoutLinkCounterpartyNameSchema = Schema.String.annotate({
  description: 'The name of the counterparty provided by the sender.',
  jsonSchemaExamples: ['John Smith'],
})

export type PayoutLinkCounterpartyName = Schema.Schema.Type<typeof PayoutLinkCounterpartyNameSchema>

export const PayoutLinkRequestIdSchema = Schema.String.annotate({
  description: 'The ID of the request, provided by the sender.',
  jsonSchemaExamples: ['5a7fcb46-4be4-47d4-a56f-27a2e5b78dd1'],
})

export type PayoutLinkRequestId = Schema.Schema.Type<typeof PayoutLinkRequestIdSchema>

export const PayoutLinkAccountIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: "The ID of the sender's account.",
  jsonSchemaExamples: ['85f515e4-588f-4496-a6a5-a7615a193e6b'],
})

export type PayoutLinkAccountId = Schema.Schema.Type<typeof PayoutLinkAccountIdSchema>

export const PayoutLinkAmountSchema = Schema.Number.annotate({
  description:
    'The amount of money to be transferred.\n\n:::note\nThe amount must be between £1 and £2,500, or equivalent in the selected currency.\n:::',
  jsonSchemaExamples: [105.6],
})

export type PayoutLinkAmount = Schema.Schema.Type<typeof PayoutLinkAmountSchema>

export const PayoutMethodSchema = Schema.Literals(['revolut', 'bank_account', 'card']).annotate({
  description:
    'The payout method that the recipient can use to claim the payout.\n\n| Value | Description |\n| --- | --- |\n| **`revolut`** | Revolut peer-to-peer (P2P) transfer |\n| **`bank_account`** | External bank transfer |\n| **`card`** | Card transfer <br /> **Note:** <ul><li>This payout method is available in the UK and the EEA. </li><li>This payout method is not available in Sandbox.</li></ul> |',
})

export type PayoutMethod = Schema.Schema.Type<typeof PayoutMethodSchema>

export const PayoutLinkPayoutMethodsSchema = Schema.Array(PayoutMethodSchema).annotate({
  description: 'The list of payout methods that the recipient can use to claim the payout.',
  jsonSchemaExamples: [['revolut', 'bank_account', 'card']],
})

export type PayoutLinkPayoutMethods = Schema.Schema.Type<typeof PayoutLinkPayoutMethodsSchema>

export const PayoutLinkExpiryPeriodSchema = Schema.String.check(
  Schema.isPattern(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed('P7D')))
  .annotate({
    description:
      'The period after which the payout link expires if not claimed before, provided in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).\n\nThe default and maximum value is 7 days from the link creation.',
    jsonSchemaExamples: ['P3D'],
  })

export type PayoutLinkExpiryPeriod = Schema.Schema.Type<typeof PayoutLinkExpiryPeriodSchema>

export const CreatePayoutLinkRequestSchema = Schema.Struct({
  counterparty_name: PayoutLinkCounterpartyNameSchema,
  save_counterparty: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      "Indicates whether to save the recipient as your counterparty upon link claim.\nIf `false` then the counterparty will not show up on your counterparties list, for example, when you retrieve your counterparties. \nHowever, you will still be able to retrieve this counterparty by its ID.\n\nIf you don't choose to save the counterparty on link creation, you can do it later from your transactions list in the Business app.",
  }),
  request_id: PayoutLinkRequestIdSchema.annotate({
    description:
      'The ID of the request, provided by the sender.\n\n:::warning\nTo ensure that a link payment is not processed multiple times if there are network or system errors, the same `request_id` should be used for requests related to the same link.\n:::',
    jsonSchemaExamples: ['5a7fcb46-4be4-47d4-a56f-27a2e5b78dd1'],
  }),
  account_id: PayoutLinkAccountIdSchema,
  amount: PayoutLinkAmountSchema,
  currency: CurrencySchema.annotate({ jsonSchemaExamples: ['GBP'] }),
  reference: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description:
      'The reference for the payout link.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you or the recipient.',
  }),
  payout_methods: PayoutLinkPayoutMethodsSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed(['revolut', 'bank_account'])),
  ),
  expiry_period: Schema.optionalKey(PayoutLinkExpiryPeriodSchema),
  transfer_reason_code: Schema.optionalKey(TransferReasonCodeSchema),
})

export type CreatePayoutLinkRequest = Schema.Schema.Type<typeof CreatePayoutLinkRequestSchema>

export const CreateTaxRateRequestSchema = (() => {
  const M0 = AccountingTaxRateSchema
  const M1 = Schema.Unknown.annotate({ description: 'The tax rate to create.' })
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
})()

export type CreateTaxRateRequest = Schema.Schema.Type<typeof CreateTaxRateRequestSchema>

export const UrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({
  description:
    'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
})

export type Url = Schema.Schema.Type<typeof UrlSchema>

export const WebhookEventTypeSchema = Schema.Literals([
  'TransactionCreated',
  'TransactionStateChanged',
  'PayoutLinkCreated',
  'PayoutLinkStateChanged',
]).annotate({ description: 'The type of the webhook event to subscribe to.' })

export type WebhookEventType = Schema.Schema.Type<typeof WebhookEventTypeSchema>

export const CreateWebhookRequestSchema = Schema.Struct({
  url: UrlSchema.annotate({
    description:
      'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
  }),
  events: Schema.Array(WebhookEventTypeSchema)
    .pipe(
      Schema.withDecodingDefault(Effect.succeed(['TransactionCreated', 'TransactionStateChanged'])),
    )
    .annotate({
      description:
        "A list of event types to subscribe to.\nIf you don't provide it, you're automatically subscribed to the [default event types](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks#default-event-types).",
    }),
})

export type CreateWebhookRequest = Schema.Schema.Type<typeof CreateWebhookRequestSchema>

export const DepartmentSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the department.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'The name of the department.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the department was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the department was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
})

export type Department = Schema.Schema.Type<typeof DepartmentSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt()).annotate({ description: 'The error code.' }),
  message: Schema.String.annotate({ description: 'The description of the error.' }),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorWithIdSchema = Schema.Struct({
  error_id: Schema.String.annotate({
    description: 'The ID of the specific error instance. Used for traceability.',
  }),
  code: Schema.Number.check(Schema.isInt()).annotate({ description: 'The error code.' }),
  message: Schema.String.annotate({ description: 'The description of the error.' }),
})

export type ErrorWithId = Schema.Schema.Type<typeof ErrorWithIdSchema>

export const ErrorWithStatusSchema = Schema.Struct({
  status: Schema.Number.check(Schema.isInt()).annotate({ description: 'The error code.' }),
  message: Schema.String.annotate({ description: 'The description of the error.' }),
}).annotate({ description: 'Error returning a status instead of code.' })

export type ErrorWithStatus = Schema.Schema.Type<typeof ErrorWithStatusSchema>

export const ErrorUnauthorizedSchema = ErrorWithStatusSchema.annotate({
  description:
    'Unauthorised\n\nReturned, for example, when the credentials you used to make the request are invalid.\nFor more information, see the **Authorization** section.',
})

export type ErrorUnauthorized = Schema.Schema.Type<typeof ErrorUnauthorizedSchema>

export const ErrorUnprocessableEntitySchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The error code.' }),
  ),
  message: Schema.String.annotate({ description: 'The description of the error.' }),
}).annotate({
  description:
    'Unprocessable entity\n\nReturned, for example, when you try to modify a resource which is not a in state that would allow for modifications, e.g. a card invitation in state `failed`.',
})

export type ErrorUnprocessableEntity = Schema.Schema.Type<typeof ErrorUnprocessableEntitySchema>

export const ExchangePartFromSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the account to sell currency from.',
  }),
  currency: CurrencySchema,
  amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount of currency.\nSpecify **only** if you want to sell currency.',
    }),
  ),
}).annotate({ description: 'The details of the currency to exchange from.' })

export type ExchangePartFrom = Schema.Schema.Type<typeof ExchangePartFromSchema>

export const ExchangePartToSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the account to receive exchanged currency into.',
  }),
  currency: CurrencySchema,
  amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount of currency.\nSpecify **only** if you want to buy currency.',
    }),
  ),
}).annotate({ description: 'The details of the currency to exchange to.' })

export type ExchangePartTo = Schema.Schema.Type<typeof ExchangePartToSchema>

export const FeeSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number.annotate({ description: 'The fee amount.' })),
  currency: Schema.optionalKey(CurrencySchema),
})

export type Fee = Schema.Schema.Type<typeof FeeSchema>

export const ExchangeRateResponseSchema = Schema.Struct({
  from: AmountWithCurrencySchema.annotate({ description: 'The money to sell.' }),
  to: AmountWithCurrencySchema.annotate({ description: 'The money to receive.' }),
  rate: Schema.Number.annotate({ description: 'The proposed exchange rate.' }),
  fee: FeeSchema.annotate({ description: 'The expected fee for the transaction.' }),
  rate_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date of the proposed exchange rate in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
})

export type ExchangeRateResponse = Schema.Schema.Type<typeof ExchangeRateResponseSchema>

export const ExchangeReasonSchema = Schema.Struct({
  code: Schema.Literals([
    'business_expense_and_claims',
    'fees_and_charges',
    'fund_transfer_and_intracompany_payment',
    'gifts_and_donations',
    'government_services_and_tax',
    'insurance',
    'inventory',
    'investment_dividend_and_interest',
    'loan_and_loan_repayment',
    'marketing',
    'payment_for_goods_and_services',
    'payroll',
    'refund',
    'rental_and_property',
    'sales',
    'service_provider_and_software',
    'travel_and_transportation',
    'utilities',
  ]).annotate({ description: 'Category code of the reason for the exchange.' }),
  name: Schema.String.annotate({ description: 'Category name of the reason for the exchange.' }),
})

export type ExchangeReason = Schema.Schema.Type<typeof ExchangeReasonSchema>

export const ExchangeReasonsSchema = Schema.Array(ExchangeReasonSchema).annotate({
  description: 'The list of available exchange reasons.',
  jsonSchemaExamples: [
    [
      { code: 'business_expense_and_claims', name: 'Business expense and claims' },
      { code: 'fees_and_charges', name: 'Fees and charges' },
      {
        code: 'fund_transfer_and_intracompany_payment',
        name: 'Fund transfer and intracompany payment',
      },
      { code: 'gifts_and_donations', name: 'Gifts and donations' },
      { code: 'government_services_and_tax', name: 'Government services and tax' },
      { code: 'insurance', name: 'Insurance' },
      { code: 'inventory', name: 'Inventory' },
      { code: 'investment_dividend_and_interest', name: 'Investment, dividend and interest' },
      { code: 'loan_and_loan_repayment', name: 'Loan and loan repayment' },
      { code: 'marketing', name: 'Marketing' },
      { code: 'payment_for_goods_and_services', name: 'Payment for goods and services' },
      { code: 'payroll', name: 'Payroll' },
      { code: 'refund', name: 'Refund' },
      { code: 'rental_and_property', name: 'Rental and property' },
      { code: 'sales', name: 'Sales' },
      { code: 'service_provider_and_software', name: 'Service provider and software' },
      { code: 'travel_and_transportation', name: 'Travel and transportation' },
      { code: 'utilities', name: 'Utilities' },
    ],
  ],
})

export type ExchangeReasons = Schema.Schema.Type<typeof ExchangeReasonsSchema>

export const ExchangeReasonCodeSchema = Schema.String.annotate({
  description:
    'The reason code for the exchange.\nDepending on the country and the amount of funds to be exchanged, you might be required to provide an exchange reason. \nYou can check available reason codes with the [`GET /exchange-reasons` operation](https://developer.revolut.com/docs/api/business#get-exchange-reasons).\n\nIf an exchange reason is not required, this field is ignored.',
  jsonSchemaExamples: ['fund_transfer_and_intracompany_payment'],
})

export type ExchangeReasonCode = Schema.Schema.Type<typeof ExchangeReasonCodeSchema>

export const ExchangeRequestSchema = Schema.Struct({
  from: ExchangePartFromSchema,
  to: ExchangePartToSchema,
  reference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reference for the exchange transaction, provided by you.\nIt helps you to identify the transaction if you want to look it up later.',
    }),
  ),
  request_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({
    description:
      'The ID of the request, provided by you.\nIt helps you identify the transaction in your system.\n\n:::warning\nTo ensure that an exchange transaction is not processed multiple times if there are network or system errors,\nthe same `request_id` should be used for requests related to the same transaction.\n:::',
  }),
  exchange_reason_code: Schema.optionalKey(ExchangeReasonCodeSchema),
}).annotate({ description: 'The exchange information.' })

export type ExchangeRequest = Schema.Schema.Type<typeof ExchangeRequestSchema>

export const TransactionStateSchema = Schema.Literals([
  'created',
  'pending',
  'completed',
  'declined',
  'failed',
  'reverted',
]).annotate({
  description:
    "Indicates the transaction state.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | The transaction has been created and is either processed asynchronously or scheduled for a later time. |\n| **`pending`** | The transaction is pending until it's being processed. If the transfer is made between Revolut accounts, this state is skipped and the transaction is executed instantly. |\n| **`completed`** | The transaction was successful. |\n| **`declined`** | The transaction was unsuccessful. This can happen for a variety of reasons, for example, insufficient account balance, wrong receiver information, etc. |\n| **`failed`** | The transaction was unsuccessful. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc. |\n| **`reverted`** | The transaction was reverted. This can happen for a variety of reasons, for example, the receiver being inaccessible. |",
})

export type TransactionState = Schema.Schema.Type<typeof TransactionStateSchema>

export const ExchangeResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the created transaction.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the transaction. For money exchange, it is `exchange`.',
    }),
  ),
  reason_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason why the transaction was failed or declined.\n\nPresent only when the `state` parameter of the transaction is `declined` or `failed`.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
  state: Schema.optionalKey(TransactionStateSchema),
})

export type ExchangeResponse = Schema.Schema.Type<typeof ExchangeResponseSchema>

export const ExpenseStateSchema = Schema.Literals([
  'missing_info',
  'awaiting_review',
  'rejected',
  'pending_reimbursement',
  'refund_requested',
  'refunded',
  'approved',
  'reverted',
]).annotate({
  description:
    "Indicates the state of the expense.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`missing_info`** | The expense is missing some required information. This is the initial state of the expense when it's first created. Once the missing information is provided, the expense is ready to be submitted. |\n| **`awaiting_review`** | The expense is awaiting approval before it can be completed. The approver can approve, reject, or request repayment for the expense. It is also possible for the submitter to undo the submission at this stage. |\n| **`rejected`** | The expense has been rejected by the approver. The expense submitter (typically, the payer) should fix the issue that was the reason for the rejection and resubmit the expense. |\n| **`pending_reimbursement`** | The reimbursement request has been approved, and the expense is awaiting reimbursement. This state is possible for reimbursements (transaction type = `External`). |\n| **`refund_requested`** | The expense has been rejected and repayment has been requested.* This state is possible for card transactions. It indicates that following the review, the approver rejected the expense and requested that it be paid back to the business account. This can happen, for example, if an employee accidentally makes a personal purchase with their business card. Once the money has been returned, the **admin** can mark this expense as repaid. |\n| **`refunded`** | The expense has been repaid.* This state indicates that the admin has marked the expense as repaid. |\n| **`approved`** | The expense has been approved and is now completed.* |\n| **`reverted`** | The expense has been reverted. This status indicates that the transaction related to the expense has been reverted. In such a case, the expense status is automatically set to `reverted`, and the expense is completed. This can happen, for example, when the transaction has been reverted by the merchant. |\n\n_*Additionally, if an admin has previously approved the expense, marked it as repaid/completed, or requested repayment, they can revert their decision.\nIn such a case, the expense goes back to the initial `missing_info` state._\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses#expense-state).",
})

export type ExpenseState = Schema.Schema.Type<typeof ExpenseStateSchema>

export const ExpenseTransactionTypeSchema = Schema.Literals([
  'atm',
  'card_payment',
  'fee',
  'transfer',
  'external',
  'mileage_reimbursement',
  'rev_payment',
]).annotate({
  description:
    'The type of the [transaction](https://developer.revolut.com/docs/api/business#get-transaction) related to the expense.',
})

export type ExpenseTransactionType = Schema.Schema.Type<typeof ExpenseTransactionTypeSchema>

export const LabelGroupSchema = Schema.Array(
  Schema.String.annotate({
    description: 'The name of the selected label.',
    jsonSchemaExamples: ['HR'],
  }),
)
  .check(Schema.isBetweenLength(1, 1))
  .annotate({
    description:
      'A label group with the selected label from that group.\n\nFor example, you might have a label group called **Department**, and the label you select from that group might be **HR**: `"Department": [ "HR" ]`.',
    jsonSchemaExamples: [['HR']],
  })

export type LabelGroup = Schema.Schema.Type<typeof LabelGroupSchema>

export const TaxRateSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the tax rate.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 20, {
      expected: 'a string of at most 20 characters',
    }),
  ).annotate({ description: 'The name of the tax.' }),
  percentage: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)).annotate(
      {
        description:
          'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.',
      },
    ),
  ),
}).annotate({
  description:
    'The [tax rate](https://developer.revolut.com/docs/api/business#delete-tax-rate) applied to the expense split.',
})

export type TaxRate = Schema.Schema.Type<typeof TaxRateSchema>

export const ExpenseSplitSchema = Schema.Struct({
  amount: Schema.Struct({
    amount: Schema.optionalKey(AmountSchema),
    currency: Schema.optionalKey(CurrencySchema),
  }).annotate({ description: 'The original amount of the expense split.' }),
  category: CategorySchema,
  labels: Schema.Record(Schema.String, LabelGroupSchema).annotate({
    description:
      ':::note\nThis field replaces the expense-level `labels` field, which is now deprecated.\nDuring the deprecation period, the labels are filled as follows:\n- For expenses created before the migration, the expense-level label is copied to all splits of the expense.\n- For new expenses, the labels are set at the split level, and the expense-level label is populated with the first label from the first split.\n:::\n\nThe [labels](https://developer.revolut.com/docs/api/business#delete-label) assigned to the split, organised in groups.\n\nYou can have up to 5 label groups, with max. 1 label per group.\nEach split can have a different set of labels.\n\nThe labels are provided as an object, where each key is the name of a label group, and each value is a single-element array containing the selected label from that group.\n\nThis field is always returned, but it can be an empty object (`{}`) when the split has no labels.',
    jsonSchemaExamples: [{ 'Office supplies': ['Photocopying'] }],
  }),
  tax_rate: TaxRateSchema,
})

export type ExpenseSplit = Schema.Schema.Type<typeof ExpenseSplitSchema>

export const ExpenseSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the expense.' }),
  state: ExpenseStateSchema,
  transaction_type: ExpenseTransactionTypeSchema,
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the expense.' }),
  ),
  submitted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the expense was submitted in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the expense was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
  payer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the [team member](https://developer.revolut.com/docs/api/business#delete-team-member) who made the transaction, refund request, or ATM withdrawal, or the name of the business if the related transaction is of type `fee`.',
    }),
  ),
  merchant: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the merchant.' }),
  ),
  transaction_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ID of the [transaction](https://developer.revolut.com/docs/api/business#get-transaction) related to the expense. Not available for transactions of type `external`.',
    }),
  ),
  expense_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      "The expense data depends on the type of the expense and whether it has been completed.\n\nTypically, it's the date and time of the expense [transaction](https://developer.revolut.com/docs/api/business#get-transaction) in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n- If the transaction related to the expense is completed, it is the date and time of its completion ([`completed_at`](https://developer.revolut.com/docs/api/business#get-transaction#response)).\n- Otherwise, it is the date and time of its creation ([`created_at`](https://developer.revolut.com/docs/api/business#get-transaction#response)).\n\nFor reimbursements, it's the payment date provided in the reimbursement request.",
  }),
  labels: Schema.Record(Schema.String, LabelGroupSchema).annotate({
    description:
      ':::warning [Deprecated]\nThis field is deprecated.\nLabels are now assigned per split and returned in `splits[].labels`.\nDuring the deprecation period, this field is still returned for backwards compatibility, and the labels are filled as follows:\n- For expenses created before the migration, the expense-level label is copied to all splits of the expense.\n- For new expenses, the labels are set at the split level, and the expense-level label is populated with the label from the first split.\nThis field will be removed in a future release.\n:::\n\nThe [labels](https://developer.revolut.com/docs/api/business#delete-label) added to the expense, organised in groups.\n\nYou can have up to 5 label groups, with max. 1 label per group.\n\nThe labels are provided as an object, where each key is the name of a label group, and each value is a single-element array containing the selected label from that group.\n\nThis field is always returned, but it can be an empty object (`{}`) if no label is assigned.',
    jsonSchemaExamples: [{ 'Office supplies': ['Photocopying'], Department: ['HR'] }],
    jsonSchemaDeprecated: true,
  }),
  splits: Schema.Array(ExpenseSplitSchema).annotate({
    description:
      'The splits of the expense.\n\nA single expense can be divided into multiple parts (splits), for example, to allocate different portions of the expense to different categories.',
  }),
  receipt_ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
    description: 'The IDs of the receipts related to the expense.',
  }),
  spent_amount: Schema.Struct({ amount: AmountSchema, currency: CurrencySchema }).annotate({
    description:
      'The expense amount in billed currency.\n\nIf the expense involves FX, this currency can differ from the currency of the splits.',
  }),
})

export type Expense = Schema.Schema.Type<typeof ExpenseSchema>

export const ExpensesSchema = Schema.Array(ExpenseSchema)

export type Expenses = Schema.Schema.Type<typeof ExpensesSchema>

export const IndicativeQuoteEstimatedArrivalSchema = Schema.Struct({
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      'The estimated arrival date provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  speed: Schema.Literals(['instant', 'in_seconds', 'today', 'tomorrow', 'by_date']).annotate({
    description:
      'The expected speed of the transfer.\n\nPossible values are:\n| Value | Description |\n| --- | --- |\n| **`instant`** | The funds are expected to reach the recipient **immediately** after the transfer is created. |\n| **`in_seconds`** | The funds are expected to reach the recipient **within 5 minutes** after the transfer is created. |\n| **`today`** | The funds are expected to reach the recipient by the end of the **same day** the transfer is created. |\n| **`tomorrow`** | The funds are expected to reach the recipient by the end of the **day after** the transfer is created. |\n| **`by_date`** | The funds are expected to reach the recipient by the end of the **day specified** in the `date` parameter. |',
  }),
}).annotate({
  description:
    'Estimated time and speed of funds arrival in relation to the current date and time.\nPresent if such information is available.',
})

export type IndicativeQuoteEstimatedArrival = Schema.Schema.Type<
  typeof IndicativeQuoteEstimatedArrivalSchema
>

export const SimpleFeeSchema = Schema.Struct({
  amount: Schema.Number.annotate({ description: 'Fee amount in major units.' }),
  currency: CurrencySchema,
}).annotate({ description: 'A specific fee component.' })

export type SimpleFee = Schema.Schema.Type<typeof SimpleFeeSchema>

export const IndicativeQuoteFeeBreakdownSchema = Schema.Struct({
  transfer_fee: Schema.optionalKey(SimpleFeeSchema),
  exchange_fee: Schema.optionalKey(SimpleFeeSchema),
}).annotate({
  description:
    'Breakdown of transfer and exchange fees.\n\nWhen the total `fee` is zero, this field is omitted from the response.',
})

export type IndicativeQuoteFeeBreakdown = Schema.Schema.Type<
  typeof IndicativeQuoteFeeBreakdownSchema
>

export const IndicativeQuoteFeeSchema = Schema.Struct({
  amount: Schema.Number.annotate({ description: 'Fee amount in major units.' }),
  currency: CurrencySchema,
  breakdown: Schema.optionalKey(IndicativeQuoteFeeBreakdownSchema),
}).annotate({ description: 'Details of the total fee for the transfer.' })

export type IndicativeQuoteFee = Schema.Schema.Type<typeof IndicativeQuoteFeeSchema>

export const IndicativeQuoteRequestSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the account from which the transfer will be made.',
  }),
  receiver: PaymentReceiverSchema,
  amount: Schema.Number.annotate({ description: 'The transfer amount in major units.' }),
  currency: CurrencySchema,
  charge_bearer: Schema.optionalKey(ChargeBearerSchema),
  transfer_reason_code: Schema.optionalKey(TransferReasonCodeSchema),
  exchange_reason_code: Schema.optionalKey(ExchangeReasonCodeSchema),
}).annotate({ description: 'The request details for an indicative quote.' })

export type IndicativeQuoteRequest = Schema.Schema.Type<typeof IndicativeQuoteRequestSchema>

export const MoneySchema = Schema.Struct({
  amount: Schema.Number.annotate({ description: 'Amount in major units.' }),
  currency: CurrencySchema,
}).annotate({ description: 'A monetary amount and its associated currency.' })

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const IndicativeQuoteResponseSchema = Schema.Struct({
  amount: MoneySchema.annotate({
    description: 'Amount the recipient receives before fees are deducted, in major units.',
  }),
  fee: IndicativeQuoteFeeSchema.annotate({
    description: 'Total fee for the transfer (in source or target currency).',
  }),
  estimated_total: MoneySchema.annotate({
    description: "Total amount of money which will be charged on the sender's account.",
  }),
  estimated_exchange_rate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Exchange rate for the transfer.\n\nFor same-currency transfers, this field is omitted from the response.',
    }),
  ),
  estimated_amount_after_exchange: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        "Amount of the money converted to the sender's currency.\n\nFor same-currency transfers, this field is omitted from the response.",
    }),
  ),
  estimated_arrival: Schema.optionalKey(IndicativeQuoteEstimatedArrivalSchema),
  warnings: Schema.optionalKey(
    Schema.Array(Schema.Literal('volatile_fx_rate')).annotate({
      description:
        'Potential warnings regarding the quote:\n\n| Value | Description |\n| --- | --- |\n| **`volatile_fx_rate`** | Returned when the specified FX rate is volatile. |',
    }),
  ),
}).annotate({ description: 'The expected processing attributes for a potential transfer.' })

export type IndicativeQuoteResponse = Schema.Schema.Type<typeof IndicativeQuoteResponseSchema>

export const LabelGroupResponseSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique ID of the label group.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'The name of the label group.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the label group was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    readOnly: true,
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the label group was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    readOnly: true,
  }),
})

export type LabelGroupResponse = Schema.Schema.Type<typeof LabelGroupResponseSchema>

export const LabelResponseSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique ID of the label.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'The name of the label.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the label was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    readOnly: true,
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the label was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    readOnly: true,
  }),
})

export type LabelResponse = Schema.Schema.Type<typeof LabelResponseSchema>

export const PaymentStateSchema = Schema.Literals([
  'CREATED',
  'PENDING',
  'COMPLETED',
  'REVERTED',
  'DECLINED',
  'CANCELLED',
  'FAILED',
  'DELETED',
]).annotate({ description: 'Indicates the state of the transaction.' })

export type PaymentState = Schema.Schema.Type<typeof PaymentStateSchema>

export const PaymentInfoSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The ID of the payment.\n\nDo not confuse it with the [payment draft ID](https://developer.revolut.com/docs/api/business#get-payment-drafts#response) or [transaction ID](https://developer.revolut.com/docs/api/business#get-transaction).',
  }),
  amount: AmountWithCurrencySchema,
  currency: Schema.optionalKey(CurrencySchema),
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the account to pay from.',
  }),
  receiver: Schema.optionalKey(PaymentReceiverSchema),
  state: PaymentStateSchema,
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reason for the current state.' }),
  ),
  error_message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the error message.' }),
  ),
  current_charge_options: Schema.Struct({
    from: AmountWithCurrencySchema,
    to: AmountWithCurrencySchema,
    rate: Schema.optionalKey(Schema.String),
    fee: Schema.optionalKey(AmountWithCurrencySchema),
  }).annotate({ description: 'The explanation of conversion process.' }),
  reference: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the transaction.' }),
  ),
  transfer_reason_code: Schema.optionalKey(TransferReasonCodeSchema),
}).annotate({ description: 'The details of the payment draft.' })

export type PaymentInfo = Schema.Schema.Type<typeof PaymentInfoSchema>

export const PaymentDraftResponseSchema = Schema.Struct({
  scheduled_for: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the payment draft.' }),
  ),
  payments: Schema.Array(PaymentInfoSchema).annotate({
    description: 'The list of payments in the bulk.',
  }),
  source: Schema.optionalKey(
    Schema.Literals(['api', 'integration', 'email', 'business_app']).annotate({
      description: 'The source from which the payment draft was created.',
    }),
  ),
})

export type PaymentDraftResponse = Schema.Schema.Type<typeof PaymentDraftResponseSchema>

export const PageTokenSchema = Schema.String.annotate({
  description:
    'Cursor for the next page. \nUsed for pagination when the total number of results exceeds the maximum number per page.\n\nTo get the next page of results, make a new request and set `page_token` to the `next_page_token` value returned in the previous response.\nOmit this parameter to fetch the first page.\n:::note\nIf there are no more results to fetch, `next_page_token` is not returned in the response.\n:::',
  jsonSchemaExamples: [
    'MjAyNi0wMS0wMVQwOToxMzoxNS40MDZaN2RhNTFjZGY0LTZiYjctNDRkNi04OWU1LTc2OWEzZGYxZDc5ZA',
  ],
})

export type PageToken = Schema.Schema.Type<typeof PageTokenSchema>

export const PaymentOrderInfoSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the payment draft.',
  }),
  scheduled_for: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the payment draft.' }),
  ),
  payments_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of payments in the payment draft.',
  }),
  source: Schema.optionalKey(
    Schema.Literals(['api', 'integration', 'email', 'business_app']).annotate({
      description: 'The source from which the payment draft was created.',
    }),
  ),
}).annotate({ description: 'A list of payments.' })

export type PaymentOrderInfo = Schema.Schema.Type<typeof PaymentOrderInfoSchema>

export const PaymentDraftsResponseSchema = Schema.Struct({
  payment_orders: Schema.Array(PaymentOrderInfoSchema).annotate({
    description: "The list of payment drafts that haven't been sent for processing.",
  }),
})

export type PaymentDraftsResponse = Schema.Schema.Type<typeof PaymentDraftsResponseSchema>

export const PaymentRequirementsRequestSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the account from which the transfer will be made.',
  }),
  receiver: PaymentReceiverSchema,
}).annotate({ description: 'The request details to evaluate payment requirements.' })

export type PaymentRequirementsRequest = Schema.Schema.Type<typeof PaymentRequirementsRequestSchema>

export const PaymentRequirementsFieldRegexSchema = Schema.Struct({
  pattern: Schema.String.annotate({ description: 'The regex pattern the field value must match.' }),
  description: Schema.String.annotate({
    description: 'A human-readable description of the regex constraint.',
  }),
}).annotate({ description: 'Regular expression validation rules.' })

export type PaymentRequirementsFieldRegex = Schema.Schema.Type<
  typeof PaymentRequirementsFieldRegexSchema
>

export const PaymentRequirementsFieldValidationSchema = Schema.Struct({
  min_length: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The minimum allowed character length for the field value.',
    }),
  ),
  max_length: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum allowed character length for the field value.',
    }),
  ),
  regex: Schema.optionalKey(PaymentRequirementsFieldRegexSchema),
}).annotate({ description: 'Validation rules applied to the field.' })

export type PaymentRequirementsFieldValidation = Schema.Schema.Type<
  typeof PaymentRequirementsFieldValidationSchema
>

export const PaymentRequirementsFieldOptionSchema = Schema.Struct({
  value: Schema.String.annotate({ description: 'The accepted value to be passed to the API.' }),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates the default option for the field if there is one.',
    }),
  ),
}).annotate({ description: 'An allowed value option for the field.' })

export type PaymentRequirementsFieldOption = Schema.Schema.Type<
  typeof PaymentRequirementsFieldOptionSchema
>

export const PaymentRequirementsFieldSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      'The name of the field to be provided in the [`/pay` endpoint](https://developer.revolut.com/docs/business#create-payment) request body.\nMatches the field names in the `/pay` endpoint exactly.\n\nE.g. `reference`, `charge_bearer`, `transfer_reason_code`, `exchange_reason_code`, `fiscal_code`.\n\nUniversally required fields (such as `amount`, `account_id`, `receiver`, and `request_id`) are always required and are intentionally excluded from this response.\nFor field descriptions, see the [`/pay` endpoint](https://developer.revolut.com/docs/business#create-payment) request body.',
  }),
  required: Schema.Boolean.annotate({
    description: 'Indicates whether this field must be provided for the given transfer.',
  }),
  validation: Schema.optionalKey(PaymentRequirementsFieldValidationSchema),
  options: Schema.optionalKey(
    Schema.Array(PaymentRequirementsFieldOptionSchema).annotate({
      description:
        'A list of allowed values for the field (enum).\nIf provided, the field value must be one of these options.',
    }),
  ),
}).annotate({ description: 'Represents a contextual field and its rules.' })

export type PaymentRequirementsField = Schema.Schema.Type<typeof PaymentRequirementsFieldSchema>

export const PaymentRequirementsResponseSchema = Schema.Struct({
  fields: Schema.Array(PaymentRequirementsFieldSchema).annotate({
    description:
      'A list of applicable and conditionally required fields for the specific payment context.',
  }),
}).annotate({
  description: 'The response containing applicable payment fields and their validation rules.',
})

export type PaymentRequirementsResponse = Schema.Schema.Type<
  typeof PaymentRequirementsResponseSchema
>

export const PayoutLinkStateSchema = Schema.Literals([
  'created',
  'failed',
  'awaiting',
  'active',
  'expired',
  'cancelled',
  'processing',
  'processed',
]).annotate({
  description:
    "The state that the payout link is in.\nPossible states are:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | The payout link has been created, but the amount has not yet been [blocked](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links#sender-link-generation). |\n| **`failed`** | The payout link couldn't be generated due to a failure during transaction booking. |\n| **`awaiting`** | The payout link is awaiting approval. |\n| **`active`** | The payout link can be redeemed. |\n| **`expired`** | The payout link cannot be redeemed because it wasn't claimed before its expiry date. |\n| **`cancelled`** | The payout link cannot be redeemed because it was cancelled. |\n| **`processing`** | The payout link has been redeemed and is being processed. |\n| **`processed`** | The payout link has been redeemed and the money has been transferred to the recipient. |",
})

export type PayoutLinkState = Schema.Schema.Type<typeof PayoutLinkStateSchema>

export const PayoutLinkExpiryDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed('now + 7 days')))
  .annotate({
    description:
      "The date and time after which the payout link expires in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).\nIf the recipient doesn't claim the money before then, the payout link expires and is no longer available.\n\nThe default and maximum value is the date and time of creating the link + 7 days.",
    jsonSchemaExamples: ['2023‐07‐20T15:09:24Z'],
  })

export type PayoutLinkExpiryDate = Schema.Schema.Type<typeof PayoutLinkExpiryDateSchema>

export const PayoutLinkReferenceSchema = Schema.String.annotate({
  description: 'The reference for the payout transaction, provided by the sender.',
  jsonSchemaExamples: ['Rent'],
})

export type PayoutLinkReference = Schema.Schema.Type<typeof PayoutLinkReferenceSchema>

export const PayoutLinkInitialPropsSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the payout link.' }),
  state: PayoutLinkStateSchema,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the payout link was created in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the payout link was last updated in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).',
  }),
  counterparty_name: PayoutLinkCounterpartyNameSchema,
  save_counterparty: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      "Indicates whether you chose to save the recipient as your counterparty upon link claim. \nIf `false` then the counterparty will not show up on your counterparties list, for example, when you [retrieve your counterparties](https://developer.revolut.com/docs/api/business#get-counterparties). \nHowever, you can still [retrieve this counterparty by its ID](https://developer.revolut.com/docs/api/business#get-counterparty).\n\nIf you didn't choose to save the counterparty on link creation, you can still do it from your transactions list in the Business app.",
  }),
  request_id: PayoutLinkRequestIdSchema,
  expiry_date: Schema.optionalKey(PayoutLinkExpiryDateSchema),
  payout_methods: PayoutLinkPayoutMethodsSchema,
  account_id: PayoutLinkAccountIdSchema,
  amount: PayoutLinkAmountSchema,
  currency: CurrencySchema,
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the payout link. Returned only for active payout links.',
    }),
  ),
  reference: PayoutLinkReferenceSchema,
  transfer_reason_code: Schema.optionalKey(TransferReasonCodeSchema),
})

export type PayoutLinkInitialProps = Schema.Schema.Type<typeof PayoutLinkInitialPropsSchema>

export const PayoutLinkAdditionalPropsSchema = Schema.Struct({
  counterparty_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "The ID of the counterparty created based on the recipient's details. \n\n:::note\nBy default, the newly created counterparty is hidden from your counterparties list. \n\nTo automatically save it when the link is claimed, pass the `save_counterparty` parameter set to `true`. \n\nAlternatively, you can add the recipient to your counterparties later from the list of transactions in the Business app.\n:::",
    }),
  ),
  transaction_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ID of the created transaction. Returned only if the payout has been claimed.',
    }),
  ),
  cancellation_reason: Schema.optionalKey(
    Schema.Literal('too_many_name_check_attempts').annotate({
      description: 'The reason for which the payout link was cancelled.',
      readOnly: true,
    }),
  ),
})

export type PayoutLinkAdditionalProps = Schema.Schema.Type<typeof PayoutLinkAdditionalPropsSchema>

export const PayoutLinkSchema = (() => {
  const M0 = PayoutLinkInitialPropsSchema
  const M1 = PayoutLinkAdditionalPropsSchema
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
})()

export type PayoutLink = Schema.Schema.Type<typeof PayoutLinkSchema>

export const PayoutLinksSchema = Schema.Array(PayoutLinkSchema).annotate({
  description: 'A list of payout links',
})

export type PayoutLinks = Schema.Schema.Type<typeof PayoutLinksSchema>

export const ResourceCreatedResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the created resource.',
    }),
  ),
}).annotate({ description: 'Successfully created resource.' })

export type ResourceCreatedResponse = Schema.Schema.Type<typeof ResourceCreatedResponseSchema>

export const RoleSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the role. This can be a UUID or other default role such as `OWNER`.',
  }),
  name: Schema.String.annotate({ description: 'The name of the role.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the role was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the role was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
})

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const TaxRateResponseSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique ID of the tax rate.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 20, {
      expected: 'a string of at most 20 characters',
    }),
  ).annotate({ description: 'The name of the tax.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the tax rate was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    readOnly: true,
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the tax rate was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    readOnly: true,
  }),
  percentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(-100),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({
      description:
        'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.\n\n:::note\nYou cannot create negative tax rates manually. \nHowever, negative tax rates might be synced from your accounting software, if integrated. \n:::',
    }),
  ),
})

export type TaxRateResponse = Schema.Schema.Type<typeof TaxRateResponseSchema>

export const TeamMemberStateSchema = Schema.Literals([
  'created',
  'confirmed',
  'waiting',
  'active',
  'locked',
  'disabled',
]).annotate({ description: 'The state that the team member is in.' })

export type TeamMemberState = Schema.Schema.Type<typeof TeamMemberStateSchema>

export const TeamMemberSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the team member.' }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email of the team member.' }),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The team member's first name." }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The team member's last name." }),
  ),
  state: TeamMemberStateSchema,
  role_id: Schema.String.annotate({
    description:
      "The ID of the team member's [role](https://developer.revolut.com/docs/api/business#get-roles). This can be a UUID or other default role such as `Owner`.",
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the team member was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the team member was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  department_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ID of the [department](https://developer.revolut.com/docs/api/business#get-departments) the team member is assigned to.',
    }),
  ),
  manager_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: "The ID of the team member's manager.",
    }),
  ),
})

export type TeamMember = Schema.Schema.Type<typeof TeamMemberSchema>

export const TransactionTypeSchema = Schema.Literals([
  'atm',
  'card_payment',
  'card_refund',
  'card_chargeback',
  'card_credit',
  'charge',
  'charge_refund',
  'exchange',
  'transfer',
  'loan',
  'fee',
  'refund',
  'topup',
  'topup_return',
  'tax',
  'tax_refund',
  'rev_payment',
]).annotate({ description: 'Indicates the transaction type.' })

export type TransactionType = Schema.Schema.Type<typeof TransactionTypeSchema>

export const TransactionMerchantSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the merchant.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the merchant. If `full_name` is available and merchant mapping applies, this is the cleaned, mapped name.',
      jsonSchemaExamples: ['Acme Corp.'],
    }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The original merchant name supplied by the card network.',
      jsonSchemaExamples: ['ACME*1234MN1HA2'],
    }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: 'The city of the merchant.' })),
  category_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The category code of the merchant.' }),
  ),
  country: Schema.optionalKey(CountryCodeMerchantSchema),
}).annotate({ description: 'The information about the merchant (only for card transactions).' })

export type TransactionMerchant = Schema.Schema.Type<typeof TransactionMerchantSchema>

export const TransactionCounterpartyAccountTypeSchema = Schema.Literals([
  'self',
  'revolut',
  'external',
]).annotate({ description: 'Indicates the type of the account.' })

export type TransactionCounterpartyAccountType = Schema.Schema.Type<
  typeof TransactionCounterpartyAccountTypeSchema
>

export const TransactionCounterpartySchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the counterparty account.',
    }),
  ),
  account_type: TransactionCounterpartyAccountTypeSchema,
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the counterparty.' }),
  ),
})

export type TransactionCounterparty = Schema.Schema.Type<typeof TransactionCounterpartySchema>

export const TransactionLegSchema = Schema.Struct({
  leg_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the leg.' }),
  amount: Schema.Number.annotate({ description: 'The amount of the transaction.' }),
  fee: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of the transaction fee.' }),
  ),
  currency: CurrencySchema,
  bill_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The billing amount for cross-currency payments.' }),
  ),
  bill_currency: Schema.optionalKey(CurrencySchema),
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the account that the transaction is associated with.',
  }),
  counterparty: Schema.optionalKey(TransactionCounterpartySchema),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The transaction leg purpose.' }),
  ),
  balance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total balance of the account that the transaction is associated with.',
    }),
  ),
}).annotate({
  description:
    'The legs of the transaction:\n- For transactions between your Revolut accounts, there can be 2 legs, for example, an internal transfer made out of the BGP account and into the EUR account.\n- For transactions in other cases, there is only 1 leg.',
})

export type TransactionLeg = Schema.Schema.Type<typeof TransactionLegSchema>

export const TransactionCardSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the card.' }),
  ),
  card_number: Schema.optionalKey(
    Schema.String.annotate({ description: 'The masked card number.' }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name of the cardholder.' }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last name of the cardholder.' }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The phone number of the cardholder in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
    }),
  ),
  references: Schema.optionalKey(
    Schema.Array(CardReferenceSchema)
      .check(Schema.isMinLength(1), Schema.isMaxLength(5))
      .annotate({
        description:
          'Card references ([`references`](https://developer.revolut.com/docs/api/business#get-card#response)).\n\n:::note\nThese are the references that were assigned to the card at the time the transaction was made.\nAny [update](https://developer.revolut.com/docs/api/business#update-card-references) to card references does not affect existing transactions.\n:::',
      }),
  ),
}).annotate({ description: 'The details of the card associated with the transaction.' })

export type TransactionCard = Schema.Schema.Type<typeof TransactionCardSchema>

export const TransactionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the transaction.' }),
  type: TransactionTypeSchema,
  request_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The request ID that you provided previously.' }),
  ),
  state: TransactionStateSchema,
  reason_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reason code when the transaction `state` is `declined` or `failed`.',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the transaction was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. \nThis is required when the transaction `state` is `completed`.',
    }),
  ),
  scheduled_for: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The scheduled date of the payment, if applicable.\nProvided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
  related_transaction_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ID of the original transaction to which this transaction is related. \nReturned, for example, when this transaction is a refund of the related transaction, or for transactions related to cashback.',
    }),
  ),
  merchant: Schema.optionalKey(TransactionMerchantSchema),
  reference: Schema.optionalKey(Schema.String.annotate({ description: 'The payment reference.' })),
  legs: Schema.Array(TransactionLegSchema).annotate({
    description:
      'The legs of the transaction:\n- For transactions between your Revolut accounts, there can be 2 legs, for example, an internal transfer made out of the GBP account and into the EUR account.\n- For transactions in other cases, there is only 1 leg.',
  }),
  card: Schema.optionalKey(TransactionCardSchema),
  auth_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The authorization code from the card network.\nReturned for card transactions when the authorization code is available.',
    }),
  ),
})

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const TransactionsSchema = Schema.Array(TransactionSchema)

export type Transactions = Schema.Schema.Type<typeof TransactionsSchema>

export const TransactionPaymentRequestSchema = Schema.Struct({
  request_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({
    description:
      'A unique identifier for the transaction, provided by you.  \nThis is used for idempotency to prevent duplicate payments. \nThere are no strict format requirements, but we recommend using UUID v4 values.\n\n:::tip[Retrying requests safely with idempotency]\nIf you do not receive a response (for example, due to a network error or timeout), you can safely retry the request using the same `request_id`. \n\nIf a transaction with the same `request_id` was already created, the API will not create a duplicate transaction.\n\n:::warning[Idempotency expiry]\nIdempotency checks apply only to transactions created **within the last 2 weeks**. \nReusing a `request_id` **after this period** may result in a **new transaction being created**.\n:::',
  }),
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the account that you send the funds from.',
  }),
  receiver: PaymentReceiverSchema,
  amount: Schema.Number.annotate({ description: 'The amount to transfer.' }),
  currency: CurrencySchema,
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({
      description:
        'The reference for the payment.\n\n- For **BRL**/**KRW**/**VND**/**COP**/**LKR**/**CLP**/**NPR** company transfers, and all **INR** transfers:\n          \n  This field must specify the commercial invoice number.\n\n- For other corridors:\n\n  A piece of text or number you provide to help identify what the payment relates to.\n  It can be used, for example, for reconciliation or tracking purposes.\n\n  You might include an invoice number, account or transaction ID, or any other reference meaningful to you.\n\nIf the provided reference is longer than 140 characters, it will be truncated.\nNote that some recipient banks might truncate the reference even further.',
    }),
  ),
  charge_bearer: Schema.optionalKey(ChargeBearerSchema),
  transfer_reason_code: Schema.optionalKey(TransferReasonCodeSchema),
  exchange_reason_code: Schema.optionalKey(ExchangeReasonCodeSchema),
  fiscal_code: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]+$/),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        "Fiscal code of the payer, required for payments to Romanian tax authority beneficiaries (counterparty BIC: `TREZROBUXXX`).\n\nThe business's own tax identification number (TIN) is attached automatically from the business profile.",
      jsonSchemaExamples: ['RO12345678'],
    }),
  ),
  name_validation_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The identifier returned by a preceding [account name validation (CoP)](https://developer.revolut.com/docs/api/business#validate-account-name) check.\n\nPass this to link the CoP check to the payment, preventing rate-limiting issues in regions like Romania, where CoP queries are limited to 3 per 24 hours without an initiated payment.',
      jsonSchemaExamples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
    }),
  ),
})

export type TransactionPaymentRequest = Schema.Schema.Type<typeof TransactionPaymentRequestSchema>

export const TransferReasonSchema = Schema.Struct({
  country: CountryCodeSchema,
  currency: CurrencySchema,
  code: Schema.Literals([
    'advertising',
    'advisor_fees',
    'business_insurance',
    'construction',
    'delivery',
    'education',
    'family',
    'fund_investment',
    'goods',
    'homesend',
    'hotel',
    'exports',
    'insurance_claims',
    'insurance_premium',
    'loan_repayment',
    'medical',
    'office',
    'other_fees',
    'personal_transfer',
    'property_purchase',
    'property_rental',
    'royalties',
    'services',
    'share_investment',
    'tax',
    'transfer',
    'transportation',
    'travel',
    'utilities',
  ]).annotate({ description: 'Category name of the transfer reason.' }),
  description: Schema.String.annotate({
    description: 'The description of the given transfer reason.',
  }),
})

export type TransferReason = Schema.Schema.Type<typeof TransferReasonSchema>

export const TransferReasonsSchema = Schema.Array(TransferReasonSchema)

export type TransferReasons = Schema.Schema.Type<typeof TransferReasonsSchema>

export const TransferRequestSchema = Schema.Struct({
  request_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({
    description:
      'The ID of the request, provided by you.\nIt helps you identify the transaction in your system.\n\n:::warning\nTo ensure that a transfer is not processed multiple times if there are network or system errors,\nthe same `request_id` should be used for requests related to the same transfer.\n:::',
  }),
  source_account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the source account that you transfer the funds from.',
  }),
  target_account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the target account that you transfer the funds to.',
  }),
  amount: Schema.Number.annotate({ description: 'The amount of the funds to be transferred.' }),
  currency: CurrencySchema,
  reference: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reference for the funds transfer.' }),
  ),
}).annotate({
  description: 'Transfer the funds between accounts of the business in the same currency.',
})

export type TransferRequest = Schema.Schema.Type<typeof TransferRequestSchema>

export const TransferResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the transaction created.' }),
  state: TransactionStateSchema,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
})

export type TransferResponse = Schema.Schema.Type<typeof TransferResponseSchema>

export const UpdateAccountingCategoryRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 60, {
          expected: 'a string of at most 60 characters',
        }),
      ).annotate({
        description: 'The new full name for the accounting category.',
        jsonSchemaExamples: ['Work From Home equipment'],
      }),
    ),
    code: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({
        description: 'The new code name for the accounting category.',
        jsonSchemaExamples: ['WFH'],
      }),
    ),
    default_tax_rate_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'The ID of the new default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
        jsonSchemaExamples: ['f93f6c3e-bf95-4b58-bfcd-e642c4fc098e'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({ description: 'The new settings for the accounting category.' })

export type UpdateAccountingCategoryRequest = Schema.Schema.Type<
  typeof UpdateAccountingCategoryRequestSchema
>

export const UpdateDraftPaymentRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    receiver: Schema.optionalKey(PaymentReceiverSchema),
    amount: Schema.optionalKey(
      Schema.Number.check(Schema.isGreaterThan(0)).annotate({
        description: 'The amount of the payment.',
      }),
    ),
    currency: Schema.optionalKey(CurrencySchema),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.',
      }),
    ),
    charge_bearer: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['shared', 'debtor'])).annotate({
        description:
          'The party that should bear the transaction fees related to the selected transaction route if applied.\n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |',
      }),
    ),
    transfer_reason_code: Schema.optionalKey(TransferReasonCodeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({ description: 'The updated details of a single payment in a payment draft.' })

export type UpdateDraftPaymentRequest = Schema.Schema.Type<typeof UpdateDraftPaymentRequestSchema>

export const UpdateLabelGroupRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'The new name for the label group.' }),
}).annotate({ description: 'The new name for the label group.' })

export type UpdateLabelGroupRequest = Schema.Schema.Type<typeof UpdateLabelGroupRequestSchema>

export const UpdateLabelRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'The new name for the label.' }),
}).annotate({ description: 'The new name for the label.' })

export type UpdateLabelRequest = Schema.Schema.Type<typeof UpdateLabelRequestSchema>

export const UpdatePaymentDraftRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ).annotate({
        description: 'The title of the payment draft. To clear the title, provide `null`.',
      }),
    ),
    schedule_for: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\n:::note\nThe date must be in the future.\n:::\n\nTo clear the scheduled date, provide `null`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({ description: 'The updated metadata of a payment draft.' })

export type UpdatePaymentDraftRequest = Schema.Schema.Type<typeof UpdatePaymentDraftRequestSchema>

export const UpdateTaxRateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 20, {
          expected: 'a string of at most 20 characters',
        }),
      ).annotate({ description: 'The new name for the tax rate.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({ description: 'The new setting for the tax rate.' })

export type UpdateTaxRateRequest = Schema.Schema.Type<typeof UpdateTaxRateRequestSchema>

export const UpdateWebhookRequestSchema = Schema.Struct({
  url: Schema.optionalKey(
    UrlSchema.annotate({
      description:
        'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
    }),
  ),
  events: Schema.optionalKey(
    Schema.Array(WebhookEventTypeSchema).annotate({
      description: 'A list of event types to subscribe to.',
    }),
  ),
})

export type UpdateWebhookRequest = Schema.Schema.Type<typeof UpdateWebhookRequestSchema>

export const AccountNameValidationIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description:
    'The unique identifier of a CoP (Confirmation of Payee) check.\n\nPass this as `name_validation_id` on a subsequent [`POST /pay`](https://developer.revolut.com/docs/api/business#create-payment) request to link the check to the payment.\nThis prevents rate-limiting issues in regions like Romania, where CoP queries are limited to 3 per 24 hours without an initiated payment.',
  jsonSchemaExamples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
})

export type AccountNameValidationId = Schema.Schema.Type<typeof AccountNameValidationIdSchema>

export const ValidateAccountNameRequestSchema = Schema.Unknown

export type ValidateAccountNameRequest = Schema.Schema.Type<typeof ValidateAccountNameRequestSchema>

export const ValidateAccountNameRequestUKSchema = Schema.Struct({
  account_no: Schema.String.annotate({ description: 'The account number of the counterparty.' }),
  sort_code: Schema.String.annotate({
    description: "The sort code of the counterparty's account.",
  }),
  company_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
    }),
  ),
  individual_name: Schema.optionalKey(
    Schema.Struct({
      first_name: Schema.String.annotate({ description: 'The first name of the recipient.' }),
      last_name: Schema.String.annotate({ description: 'The last name of the recipient.' }),
    }).annotate({
      description:
        "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
    }),
  ),
})

export type ValidateAccountNameRequestUK = Schema.Schema.Type<
  typeof ValidateAccountNameRequestUKSchema
>

export const ValidateAccountNameRequestAUSchema = Schema.Struct({
  account_no: Schema.String.annotate({ description: 'The account number of the counterparty.' }),
  bsb: Schema.String.annotate({
    description:
      "The BSB (Bank-State-Branch) number for the counterparty's account.\nUsed to identify the bank and branch in Australia.",
  }),
  company_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
    }),
  ),
  individual_name: Schema.optionalKey(
    Schema.Struct({
      first_name: Schema.String.annotate({ description: 'The first name of the recipient.' }),
      last_name: Schema.String.annotate({ description: 'The last name of the recipient.' }),
    }).annotate({
      description:
        "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
    }),
  ),
})

export type ValidateAccountNameRequestAU = Schema.Schema.Type<
  typeof ValidateAccountNameRequestAUSchema
>

export const ValidateAccountNameRequestROSchema = Schema.Struct({
  iban: Schema.String.annotate({
    description: "The IBAN (International Bank Account Number) for the counterparty's account.",
  }),
  bic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The BIC (Bank Identifier Code) for the counterparty's account.\nAlso known as the SWIFT code.\nThis value is optional. \nIt can be provided, for example, when the automatic BIC detection fails and the check is unsuccessful.",
    }),
  ),
  recipient_country: Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
    description:
      "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.\n\nFor RO CoP, the **possible value** is `RO`.",
    jsonSchemaExamples: ['RO'],
  }),
  recipient_currency: Schema.String.check(Schema.isPattern(/^[A-Z]{3}$/)).annotate({
    description:
      'The counterparty account’s currency, provided as a 3-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code.\n\nFor RO CoP, the **possible value** is `RON`.\n',
    jsonSchemaExamples: ['RON'],
  }),
  company_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n\nⓘ Note that for [RO](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services), the name you provide helps identify the request, but is **not** used for the actual check.\nThe API simply returns the partially masked name associated with the IBAN for you to validate.\nTherefore, the returned name may differ from the one you provide.\n',
    }),
  ),
  individual_name: Schema.optionalKey(
    Schema.Struct({
      first_name: Schema.String.annotate({ description: 'The first name of the recipient.' }),
      last_name: Schema.String.annotate({ description: 'The last name of the recipient.' }),
    }).annotate({
      description:
        "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n\nⓘ Note that for [RO](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services), the name you provide helps identify the request, but is **not** used for the actual check.\nThe API simply returns the partially masked name associated with the IBAN for you to validate.\nTherefore, the returned name may differ from the one you provide.\n",
    }),
  ),
})

export type ValidateAccountNameRequestRO = Schema.Schema.Type<
  typeof ValidateAccountNameRequestROSchema
>

export const ValidateAccountNameRequestEURSchema = Schema.Struct({
  iban: Schema.String.annotate({
    description: "The IBAN (International Bank Account Number) for the counterparty's account.",
  }),
  bic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The BIC (Bank Identifier Code) for the counterparty's account.\nAlso known as the SWIFT code.\nIt can be provided, for example, when the automatic BIC detection fails and the check is unsuccessful.",
    }),
  ),
  recipient_country: Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
    description:
      "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.",
    jsonSchemaExamples: ['FR'],
  }),
  recipient_currency: Schema.String.check(Schema.isPattern(/^[A-Z]{3}$/)).annotate({
    description:
      'The counterparty account’s currency, provided as a 3-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code.\n\nFor VoP, the **possible value** is `EUR`.\n',
    jsonSchemaExamples: ['EUR'],
  }),
  company_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
    }),
  ),
  individual_name: Schema.optionalKey(
    Schema.Struct({
      first_name: Schema.String.annotate({ description: 'The first name of the recipient.' }),
      last_name: Schema.String.annotate({ description: 'The last name of the recipient.' }),
    }).annotate({
      description:
        "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
    }),
  ),
})

export type ValidateAccountNameRequestEUR = Schema.Schema.Type<
  typeof ValidateAccountNameRequestEURSchema
>

export const ValidateAccountNameResponseSchema = Schema.Unknown

export type ValidateAccountNameResponse = Schema.Schema.Type<
  typeof ValidateAccountNameResponseSchema
>

export const ValidateAccountNameResponseUKSchema = Schema.Struct({
  result_code: Schema.Literals([
    'matched',
    'close_match',
    'not_matched',
    'cannot_be_checked',
    'temporarily_unavailable',
  ]).annotate({
    description:
      "The result of the check. \n\nPossible values for UK:\n\n| Result code       | Description |\n|-------------------|-------------|\n| **`matched`**     | The name and account type match the provided details. |\n| **`close_match`** | The name and/or account type are similar to the provided values: <ul><li>The name is a match, but the account type is incorrect. For example, an individual recipient's name was provided under `company_name`. The **actual account type** is returned.</li><li>The name is similar to the provided values. Account type is correct. The **actual name** is returned.</li><li>The name is similar to the provided values, and the account type is incorrect. The **actual values** are returned.</li></ul>The actual values are returned. |\n| **`not_matched`** | The name and account type don't match the provided values. |\n| **`cannot_be_checked`** | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
  }),
  reason: Schema.optionalKey(AccountNameValidationReasonUKSchema),
  company_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual full name is returned, otherwise, the name you provided is returned.',
    }),
  ),
  individual_name: Schema.optionalKey(
    Schema.Struct({
      first_name: Schema.String.annotate({ description: 'The first name of the recipient.' }),
      last_name: Schema.String.annotate({ description: 'The last name of the recipient.' }),
    }).annotate({
      description:
        'The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual first and last names are returned in full.',
    }),
  ),
  name_validation_id: Schema.optionalKey(AccountNameValidationIdSchema),
})

export type ValidateAccountNameResponseUK = Schema.Schema.Type<
  typeof ValidateAccountNameResponseUKSchema
>

export const ValidateAccountNameResponseAUSchema = Schema.Struct({
  result_code: Schema.Literals([
    'matched',
    'close_match',
    'not_matched',
    'cannot_be_checked',
    'temporarily_unavailable',
  ]).annotate({
    description:
      "The result of the check. \n\nPossible values for AU:\n\n| Result code                        | Description |\n|------------------------------------|-------------|\n| **`matched`**                      | The name matches the provided details. For personal accounts, this also covers **close matches**, in which case the **actual name** is returned. |\n| **`close_match` (business account)** | The name is similar to the provided value. |\n| **`not_matched`**                  | The name doesn't match the provided values. |\n| **`cannot_be_checked`**            | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`**      | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
  }),
  reason: Schema.optionalKey(AccountNameValidationReasonAUSchema),
  company_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual full name is returned.\nOtherwise, the name you provided is returned.\n\n:::tip[Mismatched name type is corrected]\nThe mismatched name type in the request is corrected in the response.\nThis means that, for example, if an individual recipient's name was provided under `company_name`, in the response it is returned under `individual_name`.\n:::",
    }),
  ),
  individual_name: Schema.optionalKey(
    Schema.Struct({
      first_name: Schema.String.annotate({ description: 'The first name of the recipient.' }),
      last_name: Schema.String.annotate({ description: 'The last name of the recipient.' }),
    }).annotate({
      description:
        "The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual first and last names are returned.\nOtherwise, the name you provided is returned.\n\n:::tip[Mismatched name type is corrected]\nThe mismatched name type in the request is corrected in the response.\nThis means that, for example, if an individual recipient's name was provided under `company_name`, in the response it is returned under `individual_name`.\n:::",
    }),
  ),
  name_validation_id: Schema.optionalKey(AccountNameValidationIdSchema),
})

export type ValidateAccountNameResponseAU = Schema.Schema.Type<
  typeof ValidateAccountNameResponseAUSchema
>

export const ValidateAccountNameResponseROSchema = Schema.Struct({
  result_code: Schema.Literals([
    'matched',
    'close_match',
    'not_matched',
    'cannot_be_checked',
    'temporarily_unavailable',
  ]).annotate({
    description:
      "The result of the check. \n\nFor RO CoP, the API **checks if an account exists for the provided IBAN**.\nPossible results are:\n\n| Result code                 | Description |\n|-----------------------------|-------------|\n| **`matched`**               | An account with the provided IBAN was found. When this status is returned, the API also returns a partial name of the account holder. Use this returned name to validate your recipient's details. |\n| **`cannot_be_checked`**     | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
  }),
  reason: Schema.optionalKey(AccountNameValidationReasonROSchema),
  company_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The **partially masked** name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\n:::warning[Name considerations]\n- The name you provide helps identify the request, but is not used for the actual check.\n  The API simply returns the partial name associated with the IBAN for you to validate.\n  Therefore, the **returned name may differ** from the one you provided.\n- **Mismatched name type is not corrected**.\n  This means that the name type in the response is returned as it was provided in the request.\n  For example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
      jsonSchemaExamples: ['Rodri**** SA'],
    }),
  ),
  individual_name: Schema.optionalKey(
    Schema.Struct({
      first_name: Schema.String.annotate({
        description: 'The first name of the recipient.',
        jsonSchemaExamples: ['Alexandru'],
      }),
      last_name: Schema.String.annotate({
        description: 'The initial of the last name of the recipient.',
        jsonSchemaExamples: ['I.'],
      }),
    }).annotate({
      description:
        "The partial name of the recipient when the account type is personal, that is, the first name and the last name's initial.\nProvided only if `company_name` is not specified.\n\n:::warning[Name considerations]\n- The name you provide helps identify the request, but is not used for the actual check.\n  The API simply returns the partial name associated with the IBAN for you to validate.\n  Therefore, the **returned name may differ** from the one you provided.\n- **Mismatched name type is not corrected**.\n  This means that the name type in the response is returned as it was provided in the request.\n  For example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
    }),
  ),
  name_validation_id: Schema.optionalKey(AccountNameValidationIdSchema),
})

export type ValidateAccountNameResponseRO = Schema.Schema.Type<
  typeof ValidateAccountNameResponseROSchema
>

export const ValidateAccountNameResponseEURSchema = Schema.Struct({
  result_code: Schema.Literals([
    'matched',
    'close_match',
    'not_matched',
    'cannot_be_checked',
    'temporarily_unavailable',
  ]).annotate({
    description:
      "The result of the check. \n\nPossible values for EUR:\n\n| Result code                 | Description |\n|-----------------------------|-------------|\n| **`matched`**               | The name matches the provided details. |\n| **`close_match`**           | The recipient's name is similar to the provided value. The **actual name** is returned. |\n| **`not_matched`**           | The name and account type don't match the provided values. The **name provided in the request** is returned. |\n| **`cannot_be_checked`**     | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support VoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
  }),
  reason: Schema.optionalKey(AccountNameValidationReasonEURSchema),
  company_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual name is returned.\nOtherwise, the name you provided is returned.\n\n:::warning[Mismatched name type is not corrected]\nThe name type in the response is returned as it was provided in the request.\nFor example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
    }),
  ),
  individual_name: Schema.optionalKey(
    Schema.Struct({
      first_name: Schema.String.annotate({ description: 'The first name of the recipient.' }),
      last_name: Schema.String.annotate({ description: 'The last name of the recipient.' }),
    }).annotate({
      description:
        "The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual name is returned.\nOtherwise, the name you provided is returned.\n\n:::warning[Mismatched name type is not corrected]\nThe name type in the response is returned as it was provided in the request.\nFor example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
    }),
  ),
  name_validation_id: Schema.optionalKey(AccountNameValidationIdSchema),
})

export type ValidateAccountNameResponseEUR = Schema.Schema.Type<
  typeof ValidateAccountNameResponseEURSchema
>

export const WebhookV1Schema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
  }),
})

export type WebhookV1 = Schema.Schema.Type<typeof WebhookV1Schema>

export const WebhookV2BasicSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the webhook.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
  }),
  events: Schema.Array(WebhookEventTypeSchema).annotate({
    description: 'The list of event types that you are subscribed to.',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      id: '6fc346be-5cb5-4c14-aadc-e8aba6a655d7',
      url: 'https://www.example.com/',
      events: ['TransactionCreated'],
    },
  ],
})

export type WebhookV2Basic = Schema.Schema.Type<typeof WebhookV2BasicSchema>

export const WebhookV2Schema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the webhook.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
  }),
  events: Schema.Array(WebhookEventTypeSchema).annotate({
    description: 'The list of event types that you are subscribed to.',
  }),
  signing_secret: Schema.String.annotate({ description: 'The signing secret for the webhook.' }),
}).annotate({
  jsonSchemaExamples: [
    {
      id: '6fc346be-5cb5-4c14-aadc-e8aba6a655d7',
      url: 'https://www.example.com/',
      events: ['TransactionCreated'],
      signing_secret: 'wsk_4jETWMz1g1b37gCONjNp84t2KSSIT7dK',
    },
  ],
})

export type WebhookV2 = Schema.Schema.Type<typeof WebhookV2Schema>

export const WebhooksSchema = Schema.Array(WebhookV2BasicSchema)

export type Webhooks = Schema.Schema.Type<typeof WebhooksSchema>

export const WebhookEventSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the webhook event.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the event was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the event was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  webhook_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the webhook for which the event failed.',
  }),
  webhook_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
  }),
  payload: Schema.Struct({}).annotate({ description: 'The details of the failed event.' }),
  last_sent_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the last attempt at the event delivery occurred in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
}).annotate({ description: 'A webhook event' })

export type WebhookEvent = Schema.Schema.Type<typeof WebhookEventSchema>

export const WebhookEventsSchema = Schema.Array(WebhookEventSchema)

export type WebhookEvents = Schema.Schema.Type<typeof WebhookEventsSchema>

export const WebhookSigningSecretRotateRequestSchema = Schema.Struct({
  expiration_period: Schema.String.check(
    Schema.isPattern(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('P0D')))
    .annotate({
      description:
        'The expiration period for the signing secret in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations). If set, when you rotate the secret, it continues to be valid until the expiration period has passed. Otherwise, on rotation, the secret is invalidated immediately. The maximum value is 7 days.',
      jsonSchemaExamples: ['PT5H30M'],
    }),
})

export type WebhookSigningSecretRotateRequest = Schema.Schema.Type<
  typeof WebhookSigningSecretRotateRequestSchema
>

export const AnalyticsAggregationCycleSchema = Schema.Literals([
  'day',
  'week',
  'month',
  'quarter',
  'year',
]).annotate({
  description:
    'The length of the interval that each returned data point covers, for example `month` returns one data point per month in the requested period.',
  jsonSchemaExamples: ['month'],
})

export type AnalyticsAggregationCycle = Schema.Schema.Type<typeof AnalyticsAggregationCycleSchema>

export const AnalyticsAssetTypeSchema = Schema.Literals([
  'cash',
  'savings_deposits',
  'savings_mmf',
  'merchant',
  'crypto',
]).annotate({
  description:
    "The type of the asset contributing to the total wealth:\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Funds in the business's cash accounts. |\n| **`savings_deposits`** | Funds in savings accounts and deposits. |\n| **`savings_mmf`** | Funds in savings money market funds. |\n| **`merchant`** | Funds held with merchants. |\n| **`crypto`** | Cryptocurrency holdings. |",
  jsonSchemaExamples: ['cash'],
})

export type AnalyticsAssetType = Schema.Schema.Type<typeof AnalyticsAssetTypeSchema>

export const AnalyticsAssetGroupSchema = Schema.Literals(['cash', 'treasury', 'merchant']).annotate(
  {
    description:
      'A group of asset types:\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Cash accounts. |\n| **`treasury`** | Combines `savings_deposits`, `savings_mmf`, and `crypto`. |\n| **`merchant`** | Merchant balances. |',
    jsonSchemaExamples: ['treasury'],
  },
)

export type AnalyticsAssetGroup = Schema.Schema.Type<typeof AnalyticsAssetGroupSchema>

export const AnalyticsCurrencySchema = Schema.String.check(Schema.isPattern(/^[A-Z]{3}$/)).annotate(
  {
    description:
      'The currency of the amount, provided as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code or a standard cryptocurrency code such as `BTC` or `ETH`.',
    jsonSchemaExamples: ['GBP'],
  },
)

export type AnalyticsCurrency = Schema.Schema.Type<typeof AnalyticsCurrencySchema>

export const AnalyticsMoneySchema = Schema.Struct({
  amount: Schema.String.check(Schema.isPattern(/^-?\d+(\.\d+)?$/)).annotate({
    description: 'The monetary amount as a decimal string.',
    jsonSchemaExamples: ['1099.72'],
  }),
  currency: AnalyticsCurrencySchema,
}).annotate({ description: 'A monetary amount and the currency it is expressed in.' })

export type AnalyticsMoney = Schema.Schema.Type<typeof AnalyticsMoneySchema>

export const AnalyticsTransactionTypeSchema = Schema.String.annotate({
  description:
    'The transaction type. For example:\n\n| Transaction direction | Example values |\n| --------------------- | -------------- |\n| Money in | `cashback`, `refund`, `card_refund`, `topup`, `merchant_withdrawal`, `reward`, `rev_payment_refund` |\n| Money out | `atm`, `fee`, `physical_card`, `rev_payment`, `tax`, `virtual_card` |\n| Either direction | `transfer`, `other` |\n\nNew transaction types may be added.',
  jsonSchemaExamples: ['topup'],
})

export type AnalyticsTransactionType = Schema.Schema.Type<typeof AnalyticsTransactionTypeSchema>

export const AnalyticsTransactionTypesSchema = Schema.Array(
  AnalyticsTransactionTypeSchema.annotate({
    description:
      '**Array item:** The transaction type. For example:\n\n| Transaction direction | Example values |\n| --------------------- | -------------- |\n| Money in | `cashback`, `refund`, `card_refund`, `topup`, `merchant_withdrawal`, `reward`, `rev_payment_refund` |\n| Money out | `atm`, `fee`, `physical_card`, `rev_payment`, `tax`, `virtual_card` |\n| Either direction | `transfer`, `other` |\n\nNew transaction types may be added.',
  }),
)
  .check(Schema.isMaxLength(100))
  .annotate({
    description: 'Restricts the analytics to transactions of the given types.',
    jsonSchemaExamples: [['topup', 'transfer']],
  })

export type AnalyticsTransactionTypes = Schema.Schema.Type<typeof AnalyticsTransactionTypesSchema>

export const AnalyticsPageTokenSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 4096, {
    expected: 'a string of at most 4096 characters',
  }),
).annotate({
  description:
    'An opaque cursor taken from `next_page_token` in a previous response.\nOmit it to retrieve the first page.',
  jsonSchemaExamples: ['eyJvZmZzZXQiOjJ9'],
})

export type AnalyticsPageToken = Schema.Schema.Type<typeof AnalyticsPageTokenSchema>

export const AnalyticsLimitSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(500),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
  .annotate({
    description: 'The maximum number of rows to return per page.',
    jsonSchemaExamples: [20],
  })

export type AnalyticsLimit = Schema.Schema.Type<typeof AnalyticsLimitSchema>

export const AnalyticsReportingPeriodStartSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description:
    "The start date of the reporting period (inclusive).\nInterpreted in the business's timezone.\nCannot be in the future.",
  jsonSchemaExamples: ['2025-01-01'],
})

export type AnalyticsReportingPeriodStart = Schema.Schema.Type<
  typeof AnalyticsReportingPeriodStartSchema
>

export const AnalyticsReportingPeriodEndSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description:
    "The end date of the reporting period (exclusive).\nInterpreted in the business's timezone.\nMust be 1-365 days after `from`.\nCannot be in the future.\nFor example, to cover all of January 2025, set the dates as follows: `from` -> `2025-01-01`, `to` -> `2025-02-01`.",
  jsonSchemaExamples: ['2025-02-01'],
})

export type AnalyticsReportingPeriodEnd = Schema.Schema.Type<
  typeof AnalyticsReportingPeriodEndSchema
>

export const AnalyticsAccountIdsSchema = Schema.Array(
  Schema.String.check(Schema.isUUID()).annotate({
    description: '**Array item:** The ID of an account to include in the analytics.',
  }),
)
  .check(Schema.isMaxLength(100))
  .annotate({
    description:
      'Restricts the analytics to transactions on the given accounts. If not provided, the analytics cover all accounts of the business.',
    jsonSchemaExamples: [
      ['9d2b4c1e-7a34-4f5a-9b0c-1e6f8a7b2c3d', 'b3d9e7f1-4c2a-4b8e-9d5f-6a7b8c9d0e1f'],
    ],
  })

export type AnalyticsAccountIds = Schema.Schema.Type<typeof AnalyticsAccountIdsSchema>

export const AnalyticsCurrenciesSchema = Schema.Array(
  AnalyticsCurrencySchema.annotate({
    description:
      '**Array item:** An [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code or a standard cryptocurrency code such as `BTC` or `ETH`.',
  }),
)
  .check(Schema.isMaxLength(100))
  .annotate({
    description: 'Restricts the analytics to transactions in the given currencies.',
    jsonSchemaExamples: [['GBP', 'EUR']],
  })

export type AnalyticsCurrencies = Schema.Schema.Type<typeof AnalyticsCurrenciesSchema>

export const AnalyticsMerchantIdsSchema = Schema.Array(
  Schema.String.check(Schema.isUUID()).annotate({
    description: '**Array item:** The ID of a merchant to include in the analytics.',
  }),
)
  .check(Schema.isMaxLength(100))
  .annotate({
    description: 'Restricts the analytics to transactions made with the given merchants.',
    jsonSchemaExamples: [['5e8a9f2b-3c1d-4e6f-8a7b-2c3d4e5f6a7b']],
  })

export type AnalyticsMerchantIds = Schema.Schema.Type<typeof AnalyticsMerchantIdsSchema>

export const AnalyticsBrandIdsSchema = Schema.Array(
  Schema.String.check(Schema.isUUID()).annotate({
    description: '**Array item:** The ID of a brand to include in the analytics.',
  }),
)
  .check(Schema.isMaxLength(100))
  .annotate({
    description:
      'Restricts the analytics to transactions made with the given brands.\nA brand groups multiple merchants.\nFor example, `Amazon UK` and `Amazon PL` are merchants, and `Amazon` is their brand.',
    jsonSchemaExamples: [['1f2e3d4c-5b6a-4c9d-8e7f-6a5b4c3d2e1f']],
  })

export type AnalyticsBrandIds = Schema.Schema.Type<typeof AnalyticsBrandIdsSchema>

export const AnalyticsSpendProgramIdsSchema = Schema.Array(
  Schema.String.check(Schema.isUUID()).annotate({
    description: '**Array item:** The ID of a spend program to include in the analytics.',
  }),
)
  .check(Schema.isMaxLength(100))
  .annotate({
    description: 'Restricts the analytics to transactions made under the given spend programs.',
    jsonSchemaExamples: [
      ['a1b2c3d4-e5f6-4789-aabb-001122334455', 'b2c3d4e5-f6a7-4898-9abb-112233445566'],
    ],
  })

export type AnalyticsSpendProgramIds = Schema.Schema.Type<typeof AnalyticsSpendProgramIdsSchema>

export const AnalyticsTeamMemberIdsSchema = Schema.Array(
  Schema.String.check(Schema.isUUID()).annotate({
    description: '**Array item:** The ID of a team member to include in the analytics.',
  }),
)
  .check(Schema.isMaxLength(100))
  .annotate({
    description: 'Restricts the analytics to transactions made by the given team members.',
    jsonSchemaExamples: [
      ['77c3e5a1-9b8d-4f2e-a6c4-3d5e7f9a1b2c', '88d4f6b2-0c9e-4039-b7d5-4e6f80a2c3d4'],
    ],
  })

export type AnalyticsTeamMemberIds = Schema.Schema.Type<typeof AnalyticsTeamMemberIdsSchema>

export const AnalyticsMerchantCategoriesSchema = Schema.Array(
  Schema.String.annotate({
    description: '**Array item:** A merchant category to include in the analytics.',
    jsonSchemaExamples: ['food'],
  }),
)
  .check(Schema.isMaxLength(100))
  .annotate({
    description: 'Restricts the analytics to transactions with merchants in the given categories.',
    jsonSchemaExamples: [['food', 'software']],
  })

export type AnalyticsMerchantCategories = Schema.Schema.Type<
  typeof AnalyticsMerchantCategoriesSchema
>

export const AnalyticsMerchantCountriesSchema = Schema.Array(
  Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
    description:
      '**Array item:** The country of a merchant to include in the analytics, an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
    jsonSchemaExamples: ['GB'],
  }),
)
  .check(Schema.isMaxLength(100))
  .annotate({
    description: 'Restricts the analytics to transactions with merchants in the given countries.',
    jsonSchemaExamples: [['GB', 'US']],
  })

export type AnalyticsMerchantCountries = Schema.Schema.Type<typeof AnalyticsMerchantCountriesSchema>

export const AnalyticsSpendingFilterSchema = Schema.Struct({
  account_id: Schema.optionalKey(AnalyticsAccountIdsSchema),
  merchant_id: Schema.optionalKey(AnalyticsMerchantIdsSchema),
  brand_id: Schema.optionalKey(AnalyticsBrandIdsSchema),
  spend_program_id: Schema.optionalKey(AnalyticsSpendProgramIdsSchema),
  team_member_id: Schema.optionalKey(AnalyticsTeamMemberIdsSchema),
  currency: Schema.optionalKey(AnalyticsCurrenciesSchema),
  merchant_category: Schema.optionalKey(AnalyticsMerchantCategoriesSchema),
  merchant_country: Schema.optionalKey(AnalyticsMerchantCountriesSchema),
  transaction_type: Schema.optionalKey(AnalyticsTransactionTypesSchema),
}).annotate({ description: 'Filters for the spending report.' })

export type AnalyticsSpendingFilter = Schema.Schema.Type<typeof AnalyticsSpendingFilterSchema>

export const AnalyticsSpendingSearchRequestSchema = Schema.Struct({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  filter: Schema.optionalKey(AnalyticsSpendingFilterSchema),
})

export type AnalyticsSpendingSearchRequest = Schema.Schema.Type<
  typeof AnalyticsSpendingSearchRequestSchema
>

export const AnalyticsSpendingBreakdownSearchRequestSchema = Schema.Struct({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: Schema.Literals([
    'transaction_type',
    'merchant_category',
    'merchant_country',
    'merchant_group',
    'team_member',
    'currency',
    'spend_program',
  ]).annotate({
    description: 'The dimension to group spending by.',
    jsonSchemaExamples: ['merchant_category'],
  }),
  filter: Schema.optionalKey(AnalyticsSpendingFilterSchema),
  limit: Schema.optionalKey(AnalyticsLimitSchema),
  page_token: Schema.optionalKey(AnalyticsPageTokenSchema),
})

export type AnalyticsSpendingBreakdownSearchRequest = Schema.Schema.Type<
  typeof AnalyticsSpendingBreakdownSearchRequestSchema
>

export const AnalyticsIncomeFilterSchema = Schema.Struct({
  account_id: Schema.optionalKey(AnalyticsAccountIdsSchema),
  currency: Schema.optionalKey(AnalyticsCurrenciesSchema),
  transaction_type: Schema.optionalKey(AnalyticsTransactionTypesSchema),
}).annotate({ description: 'Filters for the income report.' })

export type AnalyticsIncomeFilter = Schema.Schema.Type<typeof AnalyticsIncomeFilterSchema>

export const AnalyticsIncomeSearchRequestSchema = Schema.Struct({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  filter: Schema.optionalKey(AnalyticsIncomeFilterSchema),
})

export type AnalyticsIncomeSearchRequest = Schema.Schema.Type<
  typeof AnalyticsIncomeSearchRequestSchema
>

export const AnalyticsIncomeBreakdownSearchRequestSchema = Schema.Struct({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: Schema.Literals(['transaction_type', 'currency']).annotate({
    description: 'The dimension to group income by.',
    jsonSchemaExamples: ['transaction_type'],
  }),
  filter: Schema.optionalKey(AnalyticsIncomeFilterSchema),
  limit: Schema.optionalKey(AnalyticsLimitSchema),
  page_token: Schema.optionalKey(AnalyticsPageTokenSchema),
})

export type AnalyticsIncomeBreakdownSearchRequest = Schema.Schema.Type<
  typeof AnalyticsIncomeBreakdownSearchRequestSchema
>

export const AnalyticsCashflowFilterSchema = Schema.Struct({
  account_id: Schema.optionalKey(AnalyticsAccountIdsSchema),
}).annotate({ description: 'Filters for the cashflow report.' })

export type AnalyticsCashflowFilter = Schema.Schema.Type<typeof AnalyticsCashflowFilterSchema>

export const AnalyticsCashflowSearchRequestSchema = Schema.Struct({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  filter: Schema.optionalKey(AnalyticsCashflowFilterSchema),
})

export type AnalyticsCashflowSearchRequest = Schema.Schema.Type<
  typeof AnalyticsCashflowSearchRequestSchema
>

export const AnalyticsTotalWealthFilterSchema = Schema.Struct({
  asset_type: Schema.optionalKey(
    Schema.Literals(['cash', 'savings_deposits', 'savings_mmf', 'merchant', 'crypto']).annotate({
      description:
        "Restricts the report to the given asset type.\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Funds in the business's cash accounts. |\n| **`savings_deposits`** | Funds in savings accounts and deposits. |\n| **`savings_mmf`** | Funds in savings money market funds. |\n| **`merchant`** | Funds held with merchants. |\n| **`crypto`** | Cryptocurrency holdings. |\n\nOmit it to include all asset types.",
      jsonSchemaExamples: ['crypto'],
    }),
  ),
}).annotate({ description: 'Filters for the total wealth report.' })

export type AnalyticsTotalWealthFilter = Schema.Schema.Type<typeof AnalyticsTotalWealthFilterSchema>

export const AnalyticsTotalWealthSearchRequestSchema = Schema.Struct({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  filter: Schema.optionalKey(AnalyticsTotalWealthFilterSchema),
})

export type AnalyticsTotalWealthSearchRequest = Schema.Schema.Type<
  typeof AnalyticsTotalWealthSearchRequestSchema
>

export const AnalyticsTotalWealthBreakdownSearchRequestSchema = Schema.Struct({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: Schema.Literals(['asset_type', 'asset_group']).annotate({
    description:
      'The dimension to group wealth by:\n\n| Dimension value | Example groupings |\n| --- | --- |\n| **`asset_type`** | `cash`, `savings_deposits`, `savings_mmf`, `merchant`, `crypto` |\n| **`asset_group`** | `cash`, `treasury`, `merchant` |',
    jsonSchemaExamples: ['asset_type'],
  }),
})

export type AnalyticsTotalWealthBreakdownSearchRequest = Schema.Schema.Type<
  typeof AnalyticsTotalWealthBreakdownSearchRequestSchema
>

export const AnalyticsTimeSeriesDataPointSchema = Schema.Struct({
  from: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      "The start date of this data point (inclusive). Interpreted in the business's timezone.",
    jsonSchemaExamples: ['2025-08-01'],
  }),
  to: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      "The end date of this data point (exclusive). Interpreted in the business's timezone.",
    jsonSchemaExamples: ['2025-08-02'],
  }),
  total: AnalyticsMoneySchema.annotate({
    description:
      "The total for this data point's interval, i.e. the sum of the transactions in this interval.\nExpressed in the business's base currency.",
  }),
}).annotate({ description: 'A single data point of a time series.' })

export type AnalyticsTimeSeriesDataPoint = Schema.Schema.Type<
  typeof AnalyticsTimeSeriesDataPointSchema
>

export const AnalyticsSpendingSearchResponseSchema = Schema.Struct({
  total: AnalyticsMoneySchema.annotate({
    description:
      "The total spending for the whole requested period.\nEquals the sum of all data point totals.\nExpressed in the business's base currency.",
  }),
  data_points: Schema.Array(
    AnalyticsTimeSeriesDataPointSchema.annotate({
      description: '**Array item:** A single data point of the spending time series.',
    }),
  ).annotate({ description: 'Data points for the requested aggregation cycle.' }),
}).annotate({ description: 'A spending time series report with the period total.' })

export type AnalyticsSpendingSearchResponse = Schema.Schema.Type<
  typeof AnalyticsSpendingSearchResponseSchema
>

export const AnalyticsIncomeSearchResponseSchema = Schema.Struct({
  total: AnalyticsMoneySchema.annotate({
    description:
      "The total income for the whole requested period.\nEquals the sum of all data point totals.\nExpressed in the business's base currency.",
  }),
  data_points: Schema.Array(
    AnalyticsTimeSeriesDataPointSchema.annotate({
      description: '**Array item:** A single data point of the income time series.',
    }),
  ).annotate({ description: 'Data points for the requested aggregation cycle.' }),
}).annotate({ description: 'An income time series report with the period total.' })

export type AnalyticsIncomeSearchResponse = Schema.Schema.Type<
  typeof AnalyticsIncomeSearchResponseSchema
>

export const AnalyticsTotalWealthDataPointSchema = Schema.Struct({
  from: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      "The start date of this data point (inclusive). Interpreted in the business's timezone.",
    jsonSchemaExamples: ['2026-08-01'],
  }),
  to: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      "The end date of this data point (exclusive). Interpreted in the business's timezone.",
    jsonSchemaExamples: ['2026-08-02'],
  }),
  total: AnalyticsMoneySchema.annotate({
    description:
      "The total value of the business's assets.\nExpressed in the business's base currency.",
  }),
}).annotate({ description: 'A single data point of a total wealth time series.' })

export type AnalyticsTotalWealthDataPoint = Schema.Schema.Type<
  typeof AnalyticsTotalWealthDataPointSchema
>

export const AnalyticsTotalWealthSearchResponseSchema = Schema.Struct({
  total: AnalyticsMoneySchema.annotate({
    description: "The total wealth of the business.\nExpressed in the business's base currency.",
  }),
  data_points: Schema.Array(
    AnalyticsTotalWealthDataPointSchema.annotate({
      description: '**Array item:** A single data point of the total wealth time series.',
    }),
  ).annotate({ description: 'Daily data points over the requested period.' }),
}).annotate({ description: 'A total wealth time series report with the period total.' })

export type AnalyticsTotalWealthSearchResponse = Schema.Schema.Type<
  typeof AnalyticsTotalWealthSearchResponseSchema
>

export const AnalyticsTimeSeriesSchema = Schema.Struct({
  data_points: Schema.Array(
    AnalyticsTimeSeriesDataPointSchema.annotate({
      description: '**Array item:** A single data point of the cashflow time series.',
    }),
  ).annotate({ description: 'Data points for the requested aggregation cycle.' }),
}).annotate({ description: 'A time series of a cashflow side.' })

export type AnalyticsTimeSeries = Schema.Schema.Type<typeof AnalyticsTimeSeriesSchema>

export const AnalyticsCashflowSummarySchema = Schema.Struct({
  total: AnalyticsMoneySchema.annotate({
    description:
      "The net cashflow, calculated as income minus spending.\nExpressed in the business's base currency.",
  }),
  total_income: AnalyticsMoneySchema.annotate({
    description:
      "The total income for the requested period.\nExpressed in the business's base currency.",
  }),
  total_spent: AnalyticsMoneySchema.annotate({
    description:
      "The total spending for the requested period.\nExpressed in the business's base currency.",
  }),
}).annotate({ description: 'The period totals of a cashflow report.' })

export type AnalyticsCashflowSummary = Schema.Schema.Type<typeof AnalyticsCashflowSummarySchema>

export const AnalyticsCashflowResponseSchema = Schema.Struct({
  summary: AnalyticsCashflowSummarySchema,
  income: AnalyticsTimeSeriesSchema.annotate({ description: 'The income time series.' }),
  spent: AnalyticsTimeSeriesSchema.annotate({ description: 'The spending time series.' }),
}).annotate({
  description: 'A cashflow report with income and spending time series and the period totals.',
})

export type AnalyticsCashflowResponse = Schema.Schema.Type<typeof AnalyticsCashflowResponseSchema>

export const AnalyticsExcludedSummarySchema = Schema.Struct({
  total: AnalyticsMoneySchema.annotate({
    description:
      "The total amount of the excluded transactions.\nExpressed in the business's base currency.",
  }),
  transaction_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate(
    { description: 'The number of excluded transactions.', jsonSchemaExamples: [2] },
  ),
}).annotate({ description: 'Summary of the transactions that a user excluded from analytics.' })

export type AnalyticsExcludedSummary = Schema.Schema.Type<typeof AnalyticsExcludedSummarySchema>

export const AnalyticsMerchantCategoryRecordInfoSchema = Schema.Struct({
  type: Schema.Literal('merchant_category'),
  name: Schema.String.annotate({
    description: 'Merchant category display name.',
    jsonSchemaExamples: ['software'],
  }),
})

export type AnalyticsMerchantCategoryRecordInfo = Schema.Schema.Type<
  typeof AnalyticsMerchantCategoryRecordInfoSchema
>

export const AnalyticsMerchantCountryRecordInfoSchema = Schema.Struct({
  type: Schema.Literal('merchant_country'),
  country: Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
    description:
      'Merchant country, an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
    jsonSchemaExamples: ['GB'],
  }),
})

export type AnalyticsMerchantCountryRecordInfo = Schema.Schema.Type<
  typeof AnalyticsMerchantCountryRecordInfoSchema
>

export const AnalyticsMerchantGroupRecordInfoSchema = Schema.Struct({
  type: Schema.Literal('merchant_group'),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The merchant UUID for the `merchant` group, or the brand UUID for the `brand` group.',
  }),
  group: Schema.Literals(['merchant', 'brand']).annotate({
    description:
      "Whether the record represents a merchant or a brand.\n\n| Value | Meaning | Example |\n|-------|---------|---------|\n| `merchant` | The merchant doesn't belong to any brand. | Joe's Café |\n| `brand` | The merchant belongs to a brand. | Amazon |",
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Display name of the merchant or brand.',
      jsonSchemaExamples: ['Software Ltd'],
    }),
  ),
})

export type AnalyticsMerchantGroupRecordInfo = Schema.Schema.Type<
  typeof AnalyticsMerchantGroupRecordInfoSchema
>

export const AnalyticsTeamMemberRecordInfoSchema = Schema.Struct({
  type: Schema.Literal('team_member'),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The team member UUID.' }),
})

export type AnalyticsTeamMemberRecordInfo = Schema.Schema.Type<
  typeof AnalyticsTeamMemberRecordInfoSchema
>

export const AnalyticsTransactionTypeRecordInfoSchema = Schema.Struct({
  type: Schema.Literal('transaction_type'),
  transaction_type: AnalyticsTransactionTypeSchema,
})

export type AnalyticsTransactionTypeRecordInfo = Schema.Schema.Type<
  typeof AnalyticsTransactionTypeRecordInfoSchema
>

export const AnalyticsCurrencyRecordInfoSchema = Schema.Struct({
  type: Schema.Literal('currency'),
  currency: AnalyticsCurrencySchema,
})

export type AnalyticsCurrencyRecordInfo = Schema.Schema.Type<
  typeof AnalyticsCurrencyRecordInfoSchema
>

export const AnalyticsSpendProgramRecordInfoSchema = Schema.Struct({
  type: Schema.Literal('spend_program'),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The spend program UUID.' }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Display name of the spend program.',
      jsonSchemaExamples: ['Team budget'],
    }),
  ),
})

export type AnalyticsSpendProgramRecordInfo = Schema.Schema.Type<
  typeof AnalyticsSpendProgramRecordInfoSchema
>

export const AnalyticsSpendingRecordInfoSchema = Schema.Union([
  (() => {
    const M0 = AnalyticsMerchantCategoryRecordInfoSchema
    const M1 = Schema.Struct({ type: Schema.Literal('merchant_category') })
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
    const M0 = AnalyticsMerchantCountryRecordInfoSchema
    const M1 = Schema.Struct({ type: Schema.Literal('merchant_country') })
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
    const M0 = AnalyticsMerchantGroupRecordInfoSchema
    const M1 = Schema.Struct({ type: Schema.Literal('merchant_group') })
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
    const M0 = AnalyticsTeamMemberRecordInfoSchema
    const M1 = Schema.Struct({ type: Schema.Literal('team_member') })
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
    const M0 = AnalyticsTransactionTypeRecordInfoSchema
    const M1 = Schema.Struct({ type: Schema.Literal('transaction_type') })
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
    const M0 = AnalyticsCurrencyRecordInfoSchema
    const M1 = Schema.Struct({ type: Schema.Literal('currency') })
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
    const M0 = AnalyticsSpendProgramRecordInfoSchema
    const M1 = Schema.Struct({ type: Schema.Literal('spend_program') })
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
    'The dimension value that a spending breakdown row represents, for example a merchant category name or a team member ID.',
})

export type AnalyticsSpendingRecordInfo = Schema.Schema.Type<
  typeof AnalyticsSpendingRecordInfoSchema
>

export const AnalyticsIncomeRecordInfoSchema = Schema.Union([
  (() => {
    const M0 = AnalyticsTransactionTypeRecordInfoSchema
    const M1 = Schema.Struct({ type: Schema.Literal('transaction_type') })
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
    const M0 = AnalyticsCurrencyRecordInfoSchema
    const M1 = Schema.Struct({ type: Schema.Literal('currency') })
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
    'The dimension value that an income breakdown row represents, for example a currency code or transaction type.',
})

export type AnalyticsIncomeRecordInfo = Schema.Schema.Type<typeof AnalyticsIncomeRecordInfoSchema>

export const AnalyticsAssetTypeRecordInfoSchema = Schema.Struct({
  type: Schema.Literal('asset_type'),
  asset_type: AnalyticsAssetTypeSchema,
})

export type AnalyticsAssetTypeRecordInfo = Schema.Schema.Type<
  typeof AnalyticsAssetTypeRecordInfoSchema
>

export const AnalyticsAssetGroupRecordInfoSchema = Schema.Struct({
  type: Schema.Literal('asset_group'),
  asset_group: AnalyticsAssetGroupSchema,
})

export type AnalyticsAssetGroupRecordInfo = Schema.Schema.Type<
  typeof AnalyticsAssetGroupRecordInfoSchema
>

export const AnalyticsSpendingAggregationRecordSchema = Schema.Struct({
  record_type: Schema.Literals(['default', 'other', 'excluded']).annotate({
    description:
      'The type of this record:\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of transactions sharing a dimension value. |\n| **`other`** | Transactions that have no value for the requested dimension. |\n| **`excluded`** | Transactions that a user excluded from analytics. |',
    jsonSchemaExamples: ['default'],
  }),
  record_info: Schema.optionalKey(
    AnalyticsSpendingRecordInfoSchema.annotate({
      description:
        'The dimension value of this row. Present only for `default` records; omitted for `other` and `excluded` records.',
    }),
  ),
  total: AnalyticsMoneySchema.annotate({
    description: "The total of the transactions in this group, in the business's base currency.",
  }),
  percentage: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ).annotate({
    description: 'The share of the overall total that this group represents, on a 0-100 scale.',
    jsonSchemaExamples: [27.4],
  }),
  transaction_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate(
    { description: 'The number of transactions in this group.', jsonSchemaExamples: [42] },
  ),
}).annotate({
  description:
    'A single row of a spending breakdown, i.e. one group of transactions that share the value of the requested dimension.',
})

export type AnalyticsSpendingAggregationRecord = Schema.Schema.Type<
  typeof AnalyticsSpendingAggregationRecordSchema
>

export const AnalyticsIncomeAggregationRecordSchema = Schema.Struct({
  record_type: Schema.Literals(['default', 'other', 'excluded']).annotate({
    description:
      'The type of this record:\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of transactions sharing a dimension value. |\n| **`other`** | Transactions that have no value for the requested dimension. |\n| **`excluded`** | Transactions that a user excluded from analytics. |',
    jsonSchemaExamples: ['default'],
  }),
  record_info: Schema.optionalKey(
    AnalyticsIncomeRecordInfoSchema.annotate({
      description:
        'The dimension value of this row. Present only for `default` records; omitted for `other` and `excluded` records.',
    }),
  ),
  total: AnalyticsMoneySchema.annotate({
    description: "The total of the transactions in this group, in the business's base currency.",
  }),
  percentage: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ).annotate({
    description: 'The share of the overall total that this group represents, on a 0-100 scale.',
    jsonSchemaExamples: [27.4],
  }),
  transaction_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate(
    { description: 'The number of transactions in this group.', jsonSchemaExamples: [42] },
  ),
}).annotate({
  description:
    'A single row of a income breakdown, i.e. one group of transactions that share the value of the requested dimension.',
})

export type AnalyticsIncomeAggregationRecord = Schema.Schema.Type<
  typeof AnalyticsIncomeAggregationRecordSchema
>

export const AnalyticsSpendingBreakdownResponseSchema = Schema.Struct({
  total: AnalyticsMoneySchema.annotate({
    description:
      "The total spending for the whole requested period, across all aggregation groups.\nExpressed in the business's base currency.",
  }),
  aggregations: Schema.Array(
    AnalyticsSpendingAggregationRecordSchema.annotate({
      description: '**Array item:** A single row of the breakdown.',
    }),
  ).annotate({
    description:
      "Rows grouped by the requested dimension, ordered by total in the business's base currency in descending order.",
  }),
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An opaque cursor for the next page. Omitted when no further pages exist.',
    }),
  ),
  excluded: Schema.optionalKey(
    AnalyticsExcludedSummarySchema.annotate({
      description:
        'Summary of the transactions excluded from analytics by the user. Returned only on the first page, only when relevant.',
    }),
  ),
}).annotate({
  description: 'A spending breakdown report with the period total and one row per dimension value.',
})

export type AnalyticsSpendingBreakdownResponse = Schema.Schema.Type<
  typeof AnalyticsSpendingBreakdownResponseSchema
>

export const AnalyticsIncomeBreakdownResponseSchema = Schema.Struct({
  total: AnalyticsMoneySchema.annotate({
    description:
      "The total income for the whole requested period, across all aggregation groups.\nExpressed in the business's base currency.",
  }),
  aggregations: Schema.Array(
    AnalyticsIncomeAggregationRecordSchema.annotate({
      description: '**Array item:** A single row of the breakdown.',
    }),
  ).annotate({
    description:
      "Rows grouped by the requested dimension, ordered by total in the business's base currency in descending order.",
  }),
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An opaque cursor for the next page. Omitted when no further pages exist.',
    }),
  ),
  excluded: Schema.optionalKey(
    AnalyticsExcludedSummarySchema.annotate({
      description:
        'Summary of the transactions excluded from analytics by the user. Returned only on the first page, only when relevant.',
    }),
  ),
}).annotate({
  description: 'An income breakdown report with the period total and one row per dimension value.',
})

export type AnalyticsIncomeBreakdownResponse = Schema.Schema.Type<
  typeof AnalyticsIncomeBreakdownResponseSchema
>

export const AnalyticsTotalWealthAggregationRecordSchema = Schema.Struct({
  record_type: Schema.Literal('default').annotate({
    description:
      'The type of this record.\nTotal wealth breakdowns contain only `default` records.\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of assets sharing the requested dimension value. |',
    jsonSchemaExamples: ['default'],
  }),
  record_info: Schema.Union([
    (() => {
      const M0 = AnalyticsAssetTypeRecordInfoSchema
      const M1 = Schema.Struct({ type: Schema.Literal('asset_type') })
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
      const M0 = AnalyticsAssetGroupRecordInfoSchema
      const M1 = Schema.Struct({ type: Schema.Literal('asset_group') })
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
  ]).annotate({ description: 'The asset type or group of this row.' }),
  total: AnalyticsMoneySchema.annotate({
    description: "The total value of the assets in this group, in the business's base currency.",
  }),
  percentage: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ).annotate({
    description: 'The share of the overall total that this group represents, on a 0-100 scale.',
    jsonSchemaExamples: [60],
  }),
  account_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The number of accounts included in this group.',
    jsonSchemaExamples: [3],
  }),
}).annotate({
  description: 'A single row of a total wealth breakdown, i.e. one asset type or asset group.',
})

export type AnalyticsTotalWealthAggregationRecord = Schema.Schema.Type<
  typeof AnalyticsTotalWealthAggregationRecordSchema
>

export const AnalyticsTotalWealthBreakdownResponseSchema = Schema.Struct({
  total: AnalyticsMoneySchema.annotate({
    description: "The total wealth of the business.\nExpressed in the business's base currency.",
  }),
  aggregations: Schema.Array(
    AnalyticsTotalWealthAggregationRecordSchema.annotate({
      description: '**Array item:** A single row of the total wealth breakdown.',
    }),
  ).annotate({
    description:
      "Rows for the requested dimension, ordered by total in the business's base currency in descending order.\nRows with the same total keep the order in which the values are listed in the enum - see `record_info.asset_type` and `record_info.asset_group`.\nGroup totals and account counts are combined before percentages are calculated.",
  }),
}).annotate({ description: 'A total wealth breakdown by asset type or asset group.' })

export type AnalyticsTotalWealthBreakdownResponse = Schema.Schema.Type<
  typeof AnalyticsTotalWealthBreakdownResponseSchema
>

export const ErrorV2Schema = Schema.Struct({
  code: Schema.String.annotate({ description: 'The error code.' }),
  message: Schema.String.annotate({ description: 'The description of the error.' }),
  error_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the specific error instance. Used for traceability.',
  }),
}).annotate({ description: 'An error response.' })

export type ErrorV2 = Schema.Schema.Type<typeof ErrorV2Schema>

export const PageTokenParamsSchema = PageTokenSchema
export const AuthorizationParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: [
    'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
  ],
})
export const RevolutApiTimestampParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['1783616701644'],
})
export const RevolutApiSignatureParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: [
    'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
  ],
})

export const RequestIdHeaderSchema = Schema.String.annotate({
  jsonSchemaExamples: ['19NKYQ7EBT9ZX'],
})
export const RetryAfterHeaderSchema = Schema.Number.check(Schema.isInt()).annotate({
  jsonSchemaExamples: [120],
})

export const ApiKeySecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'The Business API uses API keys for authentication.\nEach request must include an `Authorization` header with your API key in the format `Bearer <your_api_key>`.\nIf your [key has signing enabled](https://developer.revolut.com/docs/guides/api-console/create-key#how-it-works), each request must also include:\n- `Revolut-Api-Timestamp`: the current Unix timestamp in **milliseconds**, for example `1783616701644`. Used to prevent replay attacks.\n- `Revolut-Api-Signature`: a Base64-encoded Ed25519 [signature](https://developer.revolut.com/docs/guides/api-console/make-a-request#message-construction) of the request data.\n\nThe scopes required by each endpoint correspond to the **Products and permissions** you select for your API key in the [API Console](https://developer.revolut.com/docs/guides/api-console/introduction).\nA key can only access the resources covered by its permissions — see the API Console documentation: [Create an API key](https://developer.revolut.com/docs/guides/api-console/create-key#2-select-products-and-permissions), [Manage API key settings](https://developer.revolut.com/docs/guides/api-console/manage-key-permissions#update-product-permissions), and [Signing requirements](https://developer.revolut.com/docs/guides/api-console/signing-requirements).\n\n:::info\nTo create an API key, configure signing, and make your first authenticated request, see the [API Console guides](https://developer.revolut.com/docs/guides/api-console/introduction).\n:::',
}
export const AccessTokenSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    ':::warning[Deprecated]\nThe access token (OAuth 2.0) authentication method is deprecated.\nUse API key authentication instead.\nIf you already use access tokens, switch to API keys as soon as possible — see the [API Console guides](https://developer.revolut.com/docs/guides/api-console/introduction).\n:::\n\nEach Business API request must contain an authorization header in the following format to make a call: `Bearer <your_access_token>`.\n\nThe access token will be obtained the first time you set up your application and has an expiration of 40 minutes. \nDuring setup, a `refresh_token` will also be obtained which allows to obtain a new `access_token`.\n\n:::danger\nNever share your client-assertion JWT (JSON web token), `access_token` and `refresh_token` with anyone, as these can be used to access your banking data and initiate transactions.\n:::\n\nAccess tokens can be issued with four security scopes and require a JWT (JSON Web Token) signature to be obtained:\n- `READ`: Permissions for `GET` operations.\n- `WRITE`: Permissions to update counterparties, webhooks, and issue payment drafts.\n- `PAY`: Permissions to initiate or cancel transactions and currency exchanges.    \n- `READ_SENSITIVE_CARD_DATA`: Permissions to retrieve sensitive card details.\n\n  :::warning\n  If you enable the `READ_SENSITIVE_CARD_DATA` scope for your access token, you must set up IP whitelisting. \n  Failing to do so will prevent you from accessing **any** Business API endpoint. \n\n  IP whitelisting means that you must specify an IP or a set of IPs which will be the only IPs from which requests to the API will be accepted. \n  To do so:\n  1. Go to the Revolut Business web app [settings](https://business.revolut.com/settings) → **APIs** → **Business API**.\n  2. Select the corresponding API certificate.\n  3. In **Production IP whitelist**, provide the IP(s) which should be whitelisted.\n      Make sure that the IPs you provide are **not** [local (i.e. private) IP addresses](https://www.okta.com/en-sg/identity-101/understanding-private-ip-ranges/). \n  4. Save the new settings.\n  :::\n\nTo configure your JWT and obtain the refresh and first access tokens, complete the following steps:\n\n  1. [Sign up for a Revolut Business account](https://developer.revolut.com/docs/guides/manage-accounts/get-started/sign-up-for-revolut-business-account)\n  2. [Prepare your Sandbox environment](https://developer.revolut.com/docs/guides/manage-accounts/get-started/prepare-sandbox-environment)\n  3. [Make your first API request](https://developer.revolut.com/docs/guides/manage-accounts/get-started/make-your-first-api-request)',
}

export const UnauthorizedResponse = {
  description:
    'Unauthorized – authentication credentials are missing or invalid\n\nReturned when the request was not fulfilled because authentication has failed or has not been provided.',
  headers: { 'Request-Id': { $ref: '#/components/headers/Request-Id' } },
  content: {
    'application/json': {
      schema: ErrorWithIdSchema,
      examples: {
        invalid_api_key: {
          summary: 'Invalid API key',
          value: {
            error_id: '6b043594-38a0-a398-aa83-156fb0a47794',
            code: 'unauthenticated',
            message: 'Invalid API key',
          },
        },
        access_token_invalid_or_expired: {
          summary: 'Access token invalid or expired (legacy auth)',
          value: {
            error_id: '6b044267-34ee-a331-8eee-197195c59574',
            code: 1000,
            message:
              "Access token is invalid or has expired. Please refresh your access token or generate a new one following the 'Get a new access token' guide in the Revolut API docs.",
          },
        },
        invalid_token: {
          summary: 'Invalid Authorization header value',
          value: {
            error_id: '6b0442ff-f1ad-af28-bcc5-432f748d4679',
            code: 1000,
            message:
              "Invalid token. The authorization header must follow the 'Bearer <token>' format.",
          },
        },
      },
    },
  },
}
export const ForbiddenResponse = {
  description:
    "Action forbidden - insufficient permissions to perform this action\n\nReturned, for example, when you don't have permissions necessary to perform this action.",
  headers: { 'Request-Id': { $ref: '#/components/headers/Request-Id' } },
  content: {
    'application/json': {
      schema: ErrorWithIdSchema,
      example: {
        error_id: 'c5deadcc-1934-4438-818a-3c7ca1e6c01c',
        code: 9002,
        message: 'This action is forbidden',
      },
    },
  },
}
export const TooManyRequestsResponse = {
  description:
    'Too many requests\n\nReturned, for example, when the rate limit has been exceeded.\nIf the response includes the `Retry-After` header, check it for the number of seconds to wait, and retry only after that time has passed - not earlier.',
  headers: {
    'Request-Id': { $ref: '#/components/headers/Request-Id' },
    'Retry-After': { $ref: '#/components/headers/Retry-After' },
  },
  content: {
    'application/json': {
      schema: ErrorWithIdSchema,
      examples: {
        rateLimitExceededNoRetryAfter: {
          summary: 'Rate limit exceeded (no Retry-After)',
          value: {
            error_id: '06153eec-c5cd-4db8-8898-7ae96b9d89ab',
            code: 3162,
            message: 'Request rate limit has been reached. Try again later.',
          },
        },
        rateLimitExceededWithRetryAfter: {
          summary: 'Rate limit exceeded (with Retry-After)',
          value: {
            error_id: '06153eec-c5cd-4db8-8898-7ae96b9d89ab',
            code: 3162,
            message: 'Request rate limit has been reached. Try again later.',
          },
        },
      },
    },
  },
}
export const InternalServerErrorResponse = {
  description: 'Internal server error\n\nAn unexpected application error occurred.',
  headers: { 'Request-Id': { $ref: '#/components/headers/Request-Id' } },
  content: {
    'application/json': {
      schema: ErrorWithIdSchema,
      example: {
        error_id: '7f96652e-7518-4229-872b-4e4c867fb4da',
        code: 5000,
        message:
          'An unexpected error occurred while processing your request. If the issue persists, please contact support',
      },
    },
  },
}
export const ServiceUnavailableResponse = {
  description:
    'Service Unavailable\n\nThe system is temporarily unavailable.\nIf the response includes the `Retry-After` header instruction, please respect it and refrain from earlier retry attempts.',
  headers: { 'Request-Id': { $ref: '#/components/headers/Request-Id' } },
  content: {
    'application/json': {
      schema: ErrorWithIdSchema,
      examples: {
        service_unavailable: {
          summary: 'System temporarily unavailable',
          value: {
            error_id: '201768bc-c5cd-4db8-8898-7ae96b9d89ab',
            code: 5003,
            message:
              'The service is temporarily unavailable. Try again in a few moments. If the issue persists, please contact support',
          },
        },
      },
    },
  },
}
export const AnalyticsBadRequestResponse = {
  description:
    'Bad Request\n\nReturned when the request contains invalid fields or a date range that is empty, reversed, or includes future dates.',
  headers: { 'Request-Id': { $ref: '#/components/headers/Request-Id' } },
  content: {
    'application/json': {
      schema: ErrorV2Schema,
      examples: {
        missing_required_field: {
          summary: 'Missing required field',
          value: {
            code: 'bad_request',
            message: "'from' is required",
            error_id: '3b1f6c2a-9e4d-4f7a-b1c8-6e2f8a9d0c4b',
          },
        },
        invalid_date_format: {
          summary: 'Invalid date format',
          value: {
            code: 'bad_request',
            message: "'from' must be a valid date (YYYY-MM-DD)",
            error_id: '8a4d2e6f-1c3b-4a5d-9e7f-2b8c0d1e3a5c',
          },
        },
        empty_or_reversed_range: {
          summary: 'Empty or reversed period',
          value: {
            code: 'bad_request',
            message: 'from must be before to',
            error_id: '6b06a635-e558-a87f-a3ba-1da73ed4b642',
          },
        },
        period_too_long: {
          summary: 'Period longer than 365 days',
          value: {
            code: 'bad_request',
            message: "The period between 'from' and 'to' must not exceed 365 days",
            error_id: '5c7e9a1b-3d5f-4c6e-8a0b-1d3f5a7c9e2b',
          },
        },
        period_includes_future_dates: {
          summary: 'Period includes future dates',
          value: {
            code: 'bad_request',
            message:
              "The reporting period must not include future dates (interpreted in the business's timezone)",
            error_id: '6b069cc4-2a04-a6d9-ab8f-f524b636c36c',
          },
        },
      },
    },
  },
}
export const ForbiddenAnalyticsResponse = {
  description:
    'Forbidden\n\nReturned when your API key is missing the required `analytics:read` permission.',
  headers: { 'Request-Id': { $ref: '#/components/headers/Request-Id' } },
  content: {
    'application/json': {
      schema: ErrorV2Schema,
      example: {
        code: 'forbidden',
        message: 'The following scopes are required: [analytics:read]',
        error_id: 'e2a4c6b8-1d3f-4a5c-9e7b-0f2d4a6c8e1b',
      },
    },
  },
}
export const AnalyticsNotEnabledResponse = {
  description:
    'Unprocessable entity\n\nReturned when the Analytics capability is not enabled for your business.\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).',
  headers: { 'Request-Id': { $ref: '#/components/headers/Request-Id' } },
  content: {
    'application/json': {
      schema: ErrorV2Schema,
      example: {
        code: 'analytics_not_enabled',
        message: 'Analytics is not enabled for this business',
        error_id: 'b6d8f0a2-4c6e-4d8f-9a1b-3c5e7a9d1f3b',
      },
    },
  },
}
export const AnalyticsRateLimitedResponse = {
  description:
    'Too many requests\n\nReturned when the request rate limit has been exceeded.\nThe response includes a `Retry-After` header: check it for the number of seconds to wait, and retry only after that time has passed - not earlier.',
  headers: {
    'Request-Id': { $ref: '#/components/headers/Request-Id' },
    'Retry-After': { $ref: '#/components/headers/Retry-After' },
  },
  content: {
    'application/json': {
      schema: ErrorV2Schema,
      example: {
        code: 'rate_limit_exceeded',
        message: 'Request rate limit has been reached. Try again later.',
        error_id: 'c9e1a3b5-7d9f-4e1a-8b3c-5d7f9a1c3e5d',
      },
    },
  },
}
export const ResourceCreatedResponseResponse = {
  description:
    'Resource created\n\nOn successful creation, the response returns only the ID of the new resource, even if the resource has more properties.\nTo get all details, use the returned resource ID with a GET request.',
  content: {
    'application/json': {
      schema: ResourceCreatedResponseSchema,
      examples: {
        resource_created: {
          summary: 'Resource created',
          value: { id: '6a37383e-cfd3-4a2f-aa81-e3a6e6939efa' },
        },
      },
    },
  },
}

export const CardErrorBadIdExample = {
  summary: 'Invalid ID - the path parameter must be UUID',
  value: { message: "Invalid path parameter 'id': expected UUID", code: 2101 },
}
export const CardErrorBadCountryCodeExample = {
  summary: 'Invalid country code (when countries=["GB", "USA"])',
  value: {
    code: 3000,
    message: "Invalid value for 'countries[1]': expected a 2-letter ISO country code (e.g. 'US').",
  },
}
export const CardInvitationMinCreateExample = {
  summary: 'Card invitation for an onboarding team member - minimal example',
  value: {
    request_id: '4016b891-bb50-4bd2-8a1b-adb74f4aacdd',
    holder_id: '3791712d-e5b5-4d5f-b1f1-79a93d57e08b',
    virtual: true,
  },
}
export const CardInvitationMaxCreateExample = {
  summary: 'Card invitation for an onboarding team member - full example',
  value: {
    request_id: '4016b891-bb50-4bd2-8a1b-adb74f4aacdd',
    expiry_period: 'P14D',
    holder_id: '3791712d-e5b5-4d5f-b1f1-79a93d57e08b',
    virtual: true,
    label: 'Dariel Pattie',
    spending_limits: {
      single: { amount: 50, currency: 'GBP' },
      week: { amount: 250, currency: 'GBP' },
    },
    spending_period: { end_date: '2026-12-31', end_date_action: 'terminate' },
    categories: ['groceries', 'restaurants'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '14c8d663-2093-4086-96ed-334a4011333f',
        '06e0f7fa-38a2-4fcf-a115-df5caf190b55',
      ],
    },
    countries: ['GB'],
    accounts: ['26a852b8-4046-4e71-949d-22f4cb6be26a'],
  },
}
export const CardInvitationWithMccControlsCreateExample = {
  summary: 'Card invitation with MCC controls',
  value: {
    request_id: '5027c902-cc61-5ce3-9b2c-bec85f5bbdce',
    expiry_period: 'P14D',
    holder_id: '3791712d-e5b5-4d5f-b1f1-79a93d57e08b',
    virtual: true,
    label: 'Dariel Pattie',
    mcc_controls: { control_type: 'allow', mccs: ['5411', '7011'] },
    countries: ['GB'],
    accounts: ['26a852b8-4046-4e71-949d-22f4cb6be26a'],
  },
}
export const CardInvitationUpdatedAllPropertiesExample = {
  summary: 'Update all properties',
  value: {
    id: '4016b891-bb50-4bd2-8a1b-adb74f4aacdd',
    state: 'created',
    created_at: '2025-11-21T00:00:00Z',
    updated_at: '2025-11-21T10:27:15Z',
    expiry_date: '2025-12-06T00:00:00Z',
    holder_id: '3791712d-e5b5-4d5f-b1f1-79a93d57e08b',
    virtual: true,
    label: 'New card label',
    spending_limits: {
      single: { amount: 100, currency: 'GBP' },
      week: { amount: 300, currency: 'GBP' },
    },
    spending_period: { start_date: '2025-12-20', end_date: '2027-12-20', end_date_action: 'lock' },
    categories: ['services', 'shopping', 'furniture'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '46df0a1b-3678-4ded-9cf5-9f4da1b5019d',
        'e8a87432-f71e-4deb-be84-969a02792929',
        '3f09819f-63d1-473a-966c-54d8b9f43a93',
      ],
    },
    countries: ['GB', 'SG', 'ES'],
    accounts: ['f52c6c84-26b9-4e95-bbcf-99ed6523fb51', '9ae4345a-5ee5-496b-b776-241fcc5a5ba4'],
  },
}
export const CardInvitationUpdatedEraseSpendingPeriodStartDateExample = {
  summary: 'Erase spending period start date and update end date',
  value: {
    id: '4016b891-bb50-4bd2-8a1b-adb74f4aacdd',
    state: 'created',
    created_at: '2025-11-21T00:00:00Z',
    updated_at: '2025-11-21T10:27:15Z',
    expiry_date: '2025-12-06T00:00:00Z',
    holder_id: '3791712d-e5b5-4d5f-b1f1-79a93d57e08b',
    virtual: true,
    label: 'Dariel Pattie',
    spending_limits: {
      single: { amount: 50, currency: 'GBP' },
      week: { amount: 250, currency: 'GBP' },
    },
    spending_period: { end_date: '2027-12-20', end_date_action: 'terminate' },
    categories: ['groceries', 'restaurants'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '14c8d663-2093-4086-96ed-334a4011333f',
        '06e0f7fa-38a2-4fcf-a115-df5caf190b55',
      ],
    },
    countries: ['GB'],
    accounts: ['26a852b8-4046-4e71-949d-22f4cb6be26a'],
  },
}
export const CardInvitationUpdatedEraseAllSpendingLimitsExample = {
  summary: 'Erase all spending limits',
  value: {
    id: '4016b891-bb50-4bd2-8a1b-adb74f4aacdd',
    state: 'created',
    created_at: '2025-11-21T00:00:00Z',
    updated_at: '2025-11-21T10:27:15Z',
    expiry_date: '2025-12-06T00:00:00Z',
    holder_id: '3791712d-e5b5-4d5f-b1f1-79a93d57e08b',
    virtual: true,
    label: 'Dariel Pattie',
    spending_period: { start_date: '2025-12-20', end_date: '2026-12-31', end_date_action: 'lock' },
    categories: ['groceries', 'restaurants'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '14c8d663-2093-4086-96ed-334a4011333f',
        '06e0f7fa-38a2-4fcf-a115-df5caf190b55',
      ],
    },
    countries: ['GB'],
    accounts: ['26a852b8-4046-4e71-949d-22f4cb6be26a'],
  },
}
export const CardInvitationUpdatedAllowSpecificMerchantsExample = {
  summary: 'Erase single-transaction limit',
  value: {
    id: '4016b891-bb50-4bd2-8a1b-adb74f4aacdd',
    state: 'created',
    created_at: '2025-11-21T00:00:00Z',
    updated_at: '2025-11-21T10:27:15Z',
    expiry_date: '2025-12-06T00:00:00Z',
    holder_id: '3791712d-e5b5-4d5f-b1f1-79a93d57e08b',
    virtual: true,
    label: 'Dariel Pattie',
    spending_limits: {
      single: { amount: 50, currency: 'GBP' },
      week: { amount: 250, currency: 'GBP' },
    },
    spending_period: { start_date: '2025-12-20', end_date: '2026-12-31', end_date_action: 'lock' },
    merchant_controls: {
      control_type: 'allow',
      merchant_ids: [
        '46df0a1b-3678-4ded-9cf5-9f4da1b5019d',
        'e8a87432-f71e-4deb-be84-969a02792929',
      ],
    },
    countries: ['GB'],
    accounts: ['26a852b8-4046-4e71-949d-22f4cb6be26a'],
  },
}
export const CardInvitationUpdatedEraseSingleTransactionLimitExample = {
  summary: 'Erase single-transaction limit',
  value: {
    id: '4016b891-bb50-4bd2-8a1b-adb74f4aacdd',
    state: 'created',
    created_at: '2025-11-21T00:00:00Z',
    updated_at: '2025-11-21T10:27:15Z',
    expiry_date: '2025-12-06T00:00:00Z',
    holder_id: '3791712d-e5b5-4d5f-b1f1-79a93d57e08b',
    virtual: true,
    label: 'Dariel Pattie',
    spending_limits: { week: { amount: 250, currency: 'GBP' } },
    spending_period: { start_date: '2025-12-20', end_date: '2026-12-31', end_date_action: 'lock' },
    categories: ['groceries', 'restaurants'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '14c8d663-2093-4086-96ed-334a4011333f',
        '06e0f7fa-38a2-4fcf-a115-df5caf190b55',
      ],
    },
    countries: ['GB'],
    accounts: ['26a852b8-4046-4e71-949d-22f4cb6be26a'],
  },
}
export const CardInvitationCreatedDetailsExample = {
  summary: 'Created (active) invitation (example with spending limits)',
  value: {
    id: '4016b891-bb50-4bd2-8a1b-adb74f4aacdd',
    state: 'created',
    created_at: '2025-11-21T00:00:00Z',
    updated_at: '2025-11-21T00:00:00Z',
    expiry_date: '2025-12-06T00:00:00Z',
    holder_id: '3791712d-e5b5-4d5f-b1f1-79a93d57e08b',
    virtual: true,
    label: 'Dariel Pattie',
    spending_limits: {
      single: { amount: 50, currency: 'GBP' },
      week: { amount: 250, currency: 'GBP' },
    },
    spending_period: { end_date: '2026-12-31', end_date_action: 'lock' },
    categories: ['groceries', 'restaurants'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '14c8d663-2093-4086-96ed-334a4011333f',
        '06e0f7fa-38a2-4fcf-a115-df5caf190b55',
      ],
    },
    countries: ['GB'],
    accounts: ['26a852b8-4046-4e71-949d-22f4cb6be26a'],
  },
}
export const CardInvitationRedeemedDetailsExample = {
  summary: 'Redeemed invitation (example with spend program)',
  value: {
    id: '809d745d-9598-4680-8464-d82113e9024b',
    state: 'redeemed',
    created_at: '2025-11-21T00:00:00Z',
    updated_at: '2025-11-23T09:01:13Z',
    card_id: '744b29d4-19e9-40f8-89e6-bfb264ef5710',
    holder_id: '19c76bef-3583-4848-af09-4b2a96c75a14',
    virtual: true,
    label: 'Manuel Haleigh - WFH',
    spend_program: { label: 'WFH equipment' },
    spending_period: {
      start_date: '2025-11-23',
      end_date: '2025-12-23',
      end_date_action: 'terminate',
    },
    categories: ['furniture', 'hardware'],
    countries: ['GB'],
    accounts: ['6b472c0e-f595-4681-88b4-76eaa0522824'],
  },
}
export const CardInvitationExpiredDetailsExample = {
  summary: 'Expired or cancelled invitation',
  value: {
    id: '0c0d252e-5fff-498e-83f8-f9b635904275',
    state: 'expired',
    created_at: '2025-11-22T00:00:00Z',
    updated_at: '2025-11-30T00:00:00Z',
    holder_id: '5ea0ffa1-5dc5-43c4-ac5e-b9e0deb9ec12',
    virtual: true,
    label: 'Valeria Keone - meals',
    spending_limits: {
      single: { amount: 50, currency: 'GBP' },
      week: { amount: 250, currency: 'GBP' },
    },
    spending_period: {
      start_date: '2025-11-29',
      end_date: '2025-12-29',
      end_date_action: 'terminate',
    },
    categories: ['groceries', 'restaurants'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '14c8d663-2093-4086-96ed-334a4011333f',
        '06e0f7fa-38a2-4fcf-a115-df5caf190b55',
      ],
    },
    countries: ['GB'],
    accounts: ['6b472c0e-f595-4681-88b4-76eaa0522824'],
  },
}
export const CardInvitationFailedDetailsExample = {
  summary: 'Failed invitation',
  value: {
    id: '9ab6019a-6a26-41f8-b034-44b591f8b1a8',
    state: 'failed',
    created_at: '2025-11-27T00:00:00Z',
    updated_at: '2025-11-27T00:00:00Z',
    holder_id: 'af686385-4ec0-4139-a4a0-963ee9fa5bc8',
    virtual: true,
    label: 'Connor Thato - meals',
    spending_period: {
      start_date: '2025-12-01',
      end_date: '2026-01-01',
      end_date_action: 'terminate',
    },
    categories: ['groceries', 'restaurants'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '14c8d663-2093-4086-96ed-334a4011333f',
        '06e0f7fa-38a2-4fcf-a115-df5caf190b55',
      ],
    },
    countries: ['GB'],
    accounts: ['6b472c0e-f595-4681-88b4-76eaa0522824'],
  },
}
export const CardInvitationFailedNoHolderDetailsExample = {
  summary: 'Invitation that failed because team member was deleted',
  value: {
    id: 'bfc40b73-1e8b-4cba-ad7d-2f54ee707a21',
    state: 'failed',
    created_at: '2025-11-28T00:00:00Z',
    updated_at: '2025-12-02T11:31:15Z',
    virtual: true,
    label: 'Natália Popović - offb',
    spending_period: {
      start_date: '2025-11-30',
      end_date: '2026-11-30',
      end_date_action: 'terminate',
    },
    categories: ['groceries', 'restaurants'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '14c8d663-2093-4086-96ed-334a4011333f',
        '06e0f7fa-38a2-4fcf-a115-df5caf190b55',
      ],
    },
    countries: ['GB'],
    accounts: ['6b472c0e-f595-4681-88b4-76eaa0522824'],
  },
}
export const CardInvitationsListExample = {
  summary: 'List of card invitations',
  value: [
    {
      id: '4016b891-bb50-4bd2-8a1b-adb74f4aacdd',
      state: 'created',
      created_at: '2025-11-21T00:00:00Z',
      updated_at: '2025-11-21T00:00:00Z',
      expiry_date: '2025-12-06T00:00:00Z',
      holder_id: '3791712d-e5b5-4d5f-b1f1-79a93d57e08b',
      virtual: true,
      label: 'Dariel Pattie',
      spending_limits: {
        single: { amount: 50, currency: 'GBP' },
        week: { amount: 250, currency: 'GBP' },
      },
      spending_period: { end_date: '2026-12-31', end_date_action: 'lock' },
      categories: ['groceries', 'restaurants'],
      merchant_controls: {
        control_type: 'block',
        merchant_ids: [
          '14c8d663-2093-4086-96ed-334a4011333f',
          '06e0f7fa-38a2-4fcf-a115-df5caf190b55',
        ],
      },
      countries: ['GB'],
      accounts: ['26a852b8-4046-4e71-949d-22f4cb6be26a'],
    },
    {
      id: '809d745d-9598-4680-8464-d82113e9024b',
      state: 'redeemed',
      created_at: '2025-11-21T00:00:00Z',
      updated_at: '2025-11-23T09:01:13Z',
      card_id: '744b29d4-19e9-40f8-89e6-bfb264ef5710',
      holder_id: '19c76bef-3583-4848-af09-4b2a96c75a14',
      virtual: true,
      label: 'Manuel Haleigh - WFH',
      spend_program: { label: 'WFH equipment' },
      spending_period: {
        start_date: '2025-11-23',
        end_date: '2025-12-23',
        end_date_action: 'terminate',
      },
      categories: ['furniture', 'hardware'],
      countries: ['GB'],
      accounts: ['6b472c0e-f595-4681-88b4-76eaa0522824'],
    },
    {
      id: '0c0d252e-5fff-498e-83f8-f9b635904275',
      state: 'expired',
      created_at: '2025-11-22T00:00:00Z',
      updated_at: '2025-11-30T00:00:00Z',
      holder_id: '5ea0ffa1-5dc5-43c4-ac5e-b9e0deb9ec12',
      virtual: true,
      label: 'Valeria Keone - meals',
      spending_limits: {
        single: { amount: 50, currency: 'GBP' },
        week: { amount: 250, currency: 'GBP' },
      },
      spending_period: {
        start_date: '2025-11-29',
        end_date: '2025-12-29',
        end_date_action: 'terminate',
      },
      categories: ['groceries', 'restaurants'],
      merchant_controls: {
        control_type: 'block',
        merchant_ids: [
          '14c8d663-2093-4086-96ed-334a4011333f',
          '06e0f7fa-38a2-4fcf-a115-df5caf190b55',
        ],
      },
      countries: ['GB'],
      accounts: ['6b472c0e-f595-4681-88b4-76eaa0522824'],
    },
    {
      id: '9ab6019a-6a26-41f8-b034-44b591f8b1a8',
      state: 'failed',
      created_at: '2025-11-27T00:00:00Z',
      updated_at: '2025-11-27T00:00:00Z',
      holder_id: 'af686385-4ec0-4139-a4a0-963ee9fa5bc8',
      virtual: true,
      label: 'Connor Thato - meals',
      spending_period: {
        start_date: '2025-12-01',
        end_date: '2026-01-01',
        end_date_action: 'terminate',
      },
      categories: ['groceries', 'restaurants'],
      merchant_controls: {
        control_type: 'block',
        merchant_ids: [
          '14c8d663-2093-4086-96ed-334a4011333f',
          '06e0f7fa-38a2-4fcf-a115-df5caf190b55',
        ],
      },
      countries: ['GB'],
      accounts: ['6b472c0e-f595-4681-88b4-76eaa0522824'],
    },
    {
      id: 'bfc40b73-1e8b-4cba-ad7d-2f54ee707a21',
      state: 'failed',
      created_at: '2025-11-28T00:00:00Z',
      updated_at: '2025-12-02T11:31:15Z',
      virtual: true,
      label: 'Natália Popović - offb',
      spending_period: {
        start_date: '2025-11-30',
        end_date: '2026-11-30',
        end_date_action: 'terminate',
      },
      categories: ['groceries', 'restaurants'],
      merchant_controls: {
        control_type: 'block',
        merchant_ids: [
          '14c8d663-2093-4086-96ed-334a4011333f',
          '06e0f7fa-38a2-4fcf-a115-df5caf190b55',
        ],
      },
      countries: ['GB'],
      accounts: ['6b472c0e-f595-4681-88b4-76eaa0522824'],
    },
  ],
}
export const CardsListSimpleExample = {
  summary: 'List of cards - virtual and physical',
  value: [
    {
      id: 'aa14a9af-d7a7-4214-a743-10b818f74bd0',
      holder_id: '173ab846-de2a-1234-5678-160bd2e660e6',
      created_at: '2025-09-15T11:04:11.047305Z',
      updated_at: '2025-09-17T08:32:11.024721Z',
      virtual: true,
      last_digits: '2671',
      expiry: '09/2030',
      label: 'Kirby Janette',
      state: 'active',
      spending_limits: {
        single: { amount: 200.22, currency: 'GBP' },
        month: { amount: 200.44, currency: 'GBP' },
      },
      spending_period: {
        start_date: '2025-09-20',
        end_date: '2026-12-20',
        end_date_action: 'terminate',
      },
      categories: ['restaurants', 'groceries'],
      merchant_controls: {
        control_type: 'block',
        merchant_ids: [
          '46df0a1b-3678-4ded-9cf5-9f4da1b5019d',
          'e8a87432-f71e-4deb-be84-969a02792929',
        ],
      },
      countries: ['GB', 'SG'],
      accounts: ['f52c6c84-26b9-4e95-bbcf-99ed6523fb51'],
    },
    {
      id: 'b8b56da4-1fde-4320-a8d7-cb7560252f7e',
      created_at: '2025-09-15T11:04:11.047305Z',
      updated_at: '2025-09-15T11:04:11.047305Z',
      virtual: false,
      last_digits: '2672',
      expiry: '09/2030',
      state: 'active',
    },
  ],
}
export const CardIndividualCreateExample = {
  summary: 'Team member card',
  value: {
    request_id: '7a10f3eb-fe56-4699-9bd0-044a63508828',
    holder_id: '173ab846-de2a-1234-5678-160bd2e660e6',
    virtual: true,
    label: 'Kirby Janette',
    spending_limits: {
      single: { amount: 200.22, currency: 'GBP' },
      week: { amount: 200.44, currency: 'GBP' },
    },
    spending_period: { end_date: '2026-12-15', end_date_action: 'terminate' },
    categories: ['groceries', 'restaurants'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '46df0a1b-3678-4ded-9cf5-9f4da1b5019d',
        'e8a87432-f71e-4deb-be84-969a02792929',
      ],
    },
    countries: ['GB', 'SG'],
    accounts: ['75aa436d-2a04-4ab9-af14-ed0955769b8c'],
  },
}
export const CardWithMccControlsCreateExample = {
  summary: 'Team member card with MCC controls',
  value: {
    request_id: '8b21f4fc-af67-578a-0ce1-15bd3e7719e7',
    holder_id: '173ab846-de2a-1234-5678-160bd2e660e6',
    virtual: true,
    label: 'Kirby Janette',
    mcc_controls: { control_type: 'allow', mccs: ['5411', '7011'] },
    countries: ['GB'],
    accounts: ['75aa436d-2a04-4ab9-af14-ed0955769b8c'],
  },
}
export const CardWithAllControlsCreateExample = {
  summary: 'Team member card with categories, merchant controls, and MCC controls',
  value: {
    request_id: '9c32f5ad-b078-689b-1df2-26ce4f882af8',
    holder_id: '173ab846-de2a-1234-5678-160bd2e660e6',
    virtual: true,
    label: 'Kirby Janette',
    categories: ['groceries', 'restaurants'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: ['46df0a1b-3678-4ded-9cf5-9f4da1b5019d'],
    },
    mcc_controls: { control_type: 'allow', mccs: ['5411', '7011'] },
    countries: ['GB'],
    accounts: ['75aa436d-2a04-4ab9-af14-ed0955769b8c'],
  },
}
export const CardIndividualDetailsExample = {
  summary: 'Team member card',
  value: {
    id: 'aa14a9af-d7a7-4214-a743-10b818f74bd0',
    holder_id: '173ab846-de2a-1234-5678-160bd2e660e6',
    created_at: '2025-09-15T11:04:11.047305Z',
    updated_at: '2025-09-15T11:04:11.047305Z',
    virtual: true,
    last_digits: '2671',
    expiry: '09/2030',
    label: 'Kirby Janette',
    state: 'active',
    spending_limits: { single: { amount: 200.22, currency: 'GBP' } },
    spending_period: {
      end_date: '2026-12-15',
      end_date_action: 'terminate',
      week: { amount: 200.44, currency: 'GBP' },
    },
    categories: ['restaurants', 'groceries'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '46df0a1b-3678-4ded-9cf5-9f4da1b5019d',
        'e8a87432-f71e-4deb-be84-969a02792929',
      ],
    },
    countries: ['GB', 'SG'],
    accounts: ['f52c6c84-26b9-4e95-bbcf-99ed6523fb51'],
  },
}
export const CardCompanyCreateExample = {
  summary: 'Company card',
  value: {
    request_id: '7a10f3eb-fe56-4699-9bd0-044a63508829',
    contact_ids: [
      '3ea984a5-d599-4c97-b2b3-c6c12bb9b5e9',
      '02b969cb-b984-4a70-873d-f93220805e5e',
      '36d9604d-4821-45fc-bf1a-a2881f6336c0',
    ],
    virtual: true,
    label: 'Engagement team',
    spending_limits: {
      single: { amount: 200, currency: 'GBP' },
      week: { amount: 1000, currency: 'GBP' },
    },
    spending_period: { end_date: '2026-12-15', end_date_action: 'terminate' },
    categories: ['accommodation'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '46df0a1b-3678-4ded-9cf5-9f4da1b5019d',
        'e8a87432-f71e-4deb-be84-969a02792929',
      ],
    },
    countries: ['GB', 'SG'],
    accounts: ['75aa436d-2a04-4ab9-af14-ed0955769b8c'],
  },
}
export const CardCompanyDetailsExample = {
  summary: 'Company card',
  value: {
    id: '448b9493-8bd7-48f9-a7ce-59293b5118ec',
    contact_ids: [
      '3ea984a5-d599-4c97-b2b3-c6c12bb9b5e9',
      '02b969cb-b984-4a70-873d-f93220805e5e',
      '36d9604d-4821-45fc-bf1a-a2881f6336c0',
    ],
    created_at: '2025-09-15T11:04:11.047305Z',
    updated_at: '2025-09-15T11:04:11.047305Z',
    virtual: true,
    last_digits: '4321',
    expiry: '09/2030',
    label: 'Engagement team',
    state: 'active',
    spending_limits: {
      single: { amount: 200, currency: 'GBP' },
      week: { amount: 1000, currency: 'GBP' },
    },
    spending_period: { end_date: '2026-12-15', end_date_action: 'terminate' },
    categories: ['accommodation'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '46df0a1b-3678-4ded-9cf5-9f4da1b5019d',
        'e8a87432-f71e-4deb-be84-969a02792929',
      ],
    },
    countries: ['GB', 'SG'],
    accounts: ['75aa436d-2a04-4ab9-af14-ed0955769b8c'],
  },
}
export const CardAutogeneratedCreateExample = {
  summary: 'Auto-issued card',
  value: {
    request_id: '7a10f3eb-fe56-4699-9bd0-044a63508830',
    product: { code: 'MBJ' },
    virtual: true,
    label: 'Reservation 123456',
    references: [
      { name: 'PNR', value: 'RT12345' },
      { name: 'Traveller', value: 'John Smith' },
    ],
    spending_limits: {
      single: { amount: 1500, currency: 'GBP' },
      week: { amount: 3000, currency: 'GBP' },
    },
    spending_period: { end_date: '2026-12-15', end_date_action: 'terminate' },
    categories: ['airlines'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '46df0a1b-3678-4ded-9cf5-9f4da1b5019d',
        'e8a87432-f71e-4deb-be84-969a02792929',
      ],
    },
    countries: ['GB', 'SG'],
    accounts: ['75aa436d-2a04-4ab9-af14-ed0955769b8c'],
  },
}
export const CardAutogeneratedDetailsExample = {
  summary: 'Auto-issued card',
  value: {
    id: 'f296f3b6-d28c-44e7-aae5-3d540e6a20e9',
    created_at: '2025-09-15T11:04:11.047305Z',
    updated_at: '2025-09-15T11:04:11.047305Z',
    product: { code: 'MBJ' },
    virtual: true,
    last_digits: '9876',
    expiry: '09/2030',
    label: 'Reservation 123456',
    references: [
      { name: 'PNR', value: 'RT12345' },
      { name: 'Traveller', value: 'John Smith' },
    ],
    state: 'active',
    spending_limits: {
      single: { amount: 1500, currency: 'GBP' },
      week: { amount: 3000, currency: 'GBP' },
    },
    spending_period: { end_date: '2026-12-15', end_date_action: 'terminate' },
    categories: ['airlines'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '46df0a1b-3678-4ded-9cf5-9f4da1b5019d',
        'e8a87432-f71e-4deb-be84-969a02792929',
      ],
    },
    countries: ['GB', 'SG'],
    accounts: ['75aa436d-2a04-4ab9-af14-ed0955769b8c'],
  },
}
export const CardWithSpendingPeriodStartDateCreateExample = {
  summary: 'Card with a spending period start date',
  value: {
    request_id: '7a10f3eb-fe56-4699-9bd0-044a63508831',
    holder_id: 'd2d68875-55b4-42d9-a816-19449b8e0840',
    virtual: true,
    label: 'Kim Took',
    spending_limits: {
      single: { amount: 200.22, currency: 'GBP' },
      week: { amount: 200.44, currency: 'GBP' },
    },
    spending_period: {
      start_date: '2025-11-16',
      end_date: '2026-12-15',
      end_date_action: 'terminate',
    },
    categories: ['groceries', 'restaurants'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '46df0a1b-3678-4ded-9cf5-9f4da1b5019d',
        'e8a87432-f71e-4deb-be84-969a02792929',
      ],
    },
    countries: ['GB', 'SG'],
    accounts: ['75aa436d-2a04-4ab9-af14-ed0955769b8c'],
  },
}
export const CardWithSpendingPeriodStartDateDetailsExample = {
  summary: 'Card with a spending period start date',
  value: {
    id: 'e466e17f-7727-46b3-be0f-56acf9209195',
    holder_id: 'd2d68875-55b4-42d9-a816-19449b8e0840',
    created_at: '2025-09-15T11:04:11.047305Z',
    updated_at: '2025-09-15T11:04:11.047305Z',
    virtual: true,
    last_digits: '1289',
    expiry: '09/2030',
    label: 'Kim Took',
    state: 'locked',
    can_be_unlocked: true,
    spending_limits: {
      single: { amount: 200.22, currency: 'GBP' },
      week: { amount: 200.44, currency: 'GBP' },
    },
    spending_period: {
      start_date: '2025-11-16',
      end_date: '2026-12-15',
      end_date_action: 'terminate',
    },
    categories: ['groceries', 'restaurants'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '46df0a1b-3678-4ded-9cf5-9f4da1b5019d',
        'e8a87432-f71e-4deb-be84-969a02792929',
      ],
    },
    countries: ['GB', 'SG'],
    accounts: ['75aa436d-2a04-4ab9-af14-ed0955769b8c'],
  },
}
export const CardWithSpendProgramDetailsExample = {
  summary: 'Card with a spend program',
  value: {
    id: 'f9bea0b8-ddbd-47c8-bccd-40c60c8fa266',
    contact_ids: [
      '3ea984a5-d599-4c97-b2b3-c6c12bb9b5e9',
      '02b969cb-b984-4a70-873d-f93220805e5e',
      '36d9604d-4821-45fc-bf1a-a2881f6336c0',
    ],
    created_at: '2025-09-15T11:04:11.047305Z',
    updated_at: '2025-09-15T11:04:11.047305Z',
    virtual: true,
    last_digits: '3467',
    expiry: '09/2030',
    label: 'Company lunches',
    state: 'locked',
    spend_program: { label: 'Lunch' },
    merchant_controls: {
      control_type: 'allow',
      merchant_ids: [
        '46df0a1b-3678-4ded-9cf5-9f4da1b5019d',
        'e8a87432-f71e-4deb-be84-969a02792929',
      ],
    },
    countries: ['GB'],
    accounts: ['75aa436d-2a04-4ab9-af14-ed0955769b8c'],
  },
}
export const CardPhysicalDetailsExample = {
  summary: 'Physical card details',
  value: {
    id: 'b8b56da4-1fde-4320-a8d7-cb7560252f7e',
    created_at: '2025-09-15T11:04:11.047305Z',
    updated_at: '2025-09-15T11:04:11.047305Z',
    virtual: false,
    last_digits: '2672',
    expiry: '09/2030',
    state: 'active',
  },
}
export const CardTerminatedDetailsExample = {
  summary: 'Terminated card details',
  value: {
    id: 'aa14a9af-d7a7-4214-a743-10b818f74bd0',
    holder_id: '173ab846-de2a-1234-5678-160bd2e660e6',
    created_at: '2025-09-15T11:04:11.047305Z',
    updated_at: '2025-09-18T09:15:22.031844Z',
    terminated_at: '2025-09-17T14:22:18.113202Z',
    virtual: true,
    last_digits: '2671',
    expiry: '09/2030',
    label: 'Kirby Janette',
    state: 'terminated',
    spending_limits: {
      single: { amount: 200.22, currency: 'GBP' },
      month: { amount: 200.44, currency: 'GBP' },
    },
    spending_period: {
      start_date: '2025-09-20',
      end_date: '2026-12-20',
      end_date_action: 'terminate',
    },
    categories: ['restaurants', 'groceries'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '46df0a1b-3678-4ded-9cf5-9f4da1b5019d',
        'e8a87432-f71e-4deb-be84-969a02792929',
      ],
    },
    countries: ['GB', 'SG'],
    accounts: ['f52c6c84-26b9-4e95-bbcf-99ed6523fb51'],
  },
}
export const CardUpdatedAllPropertiesDetailsExample = {
  summary: 'Update all properties',
  value: {
    id: 'aa14a9af-d7a7-4214-a743-10b818f74bd0',
    holder_id: '173ab846-de2a-1234-5678-160bd2e660e6',
    created_at: '2025-09-15T11:04:11.047305Z',
    updated_at: '2025-09-17T08:32:11.024721Z',
    virtual: true,
    last_digits: '2671',
    expiry: '09/2030',
    label: 'New card label',
    state: 'locked',
    spending_limits: {
      single: { amount: 100, currency: 'GBP' },
      week: { amount: 300, currency: 'GBP' },
    },
    spending_period: { start_date: '2025-09-18', end_date: '2026-12-20', end_date_action: 'lock' },
    categories: ['services', 'shopping', 'furniture'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '46df0a1b-3678-4ded-9cf5-9f4da1b5019d',
        'e8a87432-f71e-4deb-be84-969a02792929',
        '3f09819f-63d1-473a-966c-54d8b9f43a93',
      ],
    },
    countries: ['GB', 'SG', 'ES'],
    accounts: ['f52c6c84-26b9-4e95-bbcf-99ed6523fb51', '9ae4345a-5ee5-496b-b776-241fcc5a5ba4'],
  },
}
export const CardUpdatedEraseSpendingPeriodStartDateDetailsExample = {
  summary: 'Erase spending period start date',
  value: {
    id: 'aa14a9af-d7a7-4214-a743-10b818f74bd0',
    holder_id: '173ab846-de2a-1234-5678-160bd2e660e6',
    created_at: '2025-09-15T11:04:11.047305Z',
    updated_at: '2025-09-17T08:32:11.024721Z',
    virtual: true,
    last_digits: '2671',
    expiry: '09/2030',
    label: 'Kirby Janette',
    state: 'active',
    spending_period: { end_date: '2026-12-20', end_date_action: 'lock' },
    categories: ['restaurants', 'groceries'],
    accounts: ['f52c6c84-26b9-4e95-bbcf-99ed6523fb51'],
  },
}
export const CardUpdatedEraseAllSpendingLimitsDetailsExample = {
  summary: 'Erase all spending limits',
  value: {
    id: 'aa14a9af-d7a7-4214-a743-10b818f74bd0',
    holder_id: '173ab846-de2a-1234-5678-160bd2e660e6',
    created_at: '2025-09-15T11:04:11.047305Z',
    updated_at: '2025-09-17T08:32:11.024721Z',
    virtual: true,
    last_digits: '2671',
    expiry: '09/2030',
    label: 'Kirby Janette',
    state: 'active',
    categories: ['restaurants', 'groceries'],
    accounts: ['f52c6c84-26b9-4e95-bbcf-99ed6523fb51'],
  },
}
export const CardUpdatedEraseSingleTransactionLimitDetailsExample = {
  summary: 'Erase the single-transaction limit',
  value: {
    id: 'aa14a9af-d7a7-4214-a743-10b818f74bd0',
    holder_id: '173ab846-de2a-1234-5678-160bd2e660e6',
    created_at: '2025-09-15T11:04:11.047305Z',
    updated_at: '2025-09-17T08:32:11.024721Z',
    virtual: true,
    last_digits: '2671',
    expiry: '09/2030',
    label: 'Kirby Janette',
    state: 'active',
    spending_limits: { month: { amount: 200.44, currency: 'GBP' } },
    categories: ['restaurants', 'groceries'],
    accounts: ['f52c6c84-26b9-4e95-bbcf-99ed6523fb51'],
  },
}
export const CardUpdatedAllowSpecificMerchantsDetailsExample = {
  summary: 'Allow only specific merchants',
  value: {
    id: 'aa14a9af-d7a7-4214-a743-10b818f74bd0',
    holder_id: '173ab846-de2a-1234-5678-160bd2e660e6',
    created_at: '2025-09-15T11:04:11.047305Z',
    updated_at: '2025-09-17T08:32:11.024721Z',
    virtual: true,
    last_digits: '2671',
    expiry: '09/2030',
    label: 'Kirby Janette',
    state: 'active',
    spending_limits: {
      single: { amount: 200.22, currency: 'GBP' },
      month: { amount: 200.44, currency: 'GBP' },
    },
    merchant_controls: {
      control_type: 'allow',
      merchant_ids: [
        '46df0a1b-3678-4ded-9cf5-9f4da1b5019d',
        'e8a87432-f71e-4deb-be84-969a02792929',
      ],
    },
    accounts: ['f52c6c84-26b9-4e95-bbcf-99ed6523fb51'],
  },
}
export const CardVirtualDetailsExample = {
  summary: 'Virtual card details',
  value: {
    id: 'aa14a9af-d7a7-4214-a743-10b818f74bd0',
    holder_id: '173ab846-de2a-1234-5678-160bd2e660e6',
    created_at: '2025-09-15T11:04:11.047305Z',
    updated_at: '2025-09-17T08:32:11.024721Z',
    virtual: true,
    last_digits: '2671',
    expiry: '09/2030',
    label: 'Kirby Janette',
    state: 'active',
    spending_limits: {
      single: { amount: 200.22, currency: 'GBP' },
      month: { amount: 200.44, currency: 'GBP' },
    },
    spending_period: {
      start_date: '2025-09-20',
      end_date: '2026-12-20',
      end_date_action: 'terminate',
    },
    categories: ['restaurants', 'groceries'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '46df0a1b-3678-4ded-9cf5-9f4da1b5019d',
        'e8a87432-f71e-4deb-be84-969a02792929',
      ],
    },
    countries: ['GB', 'SG'],
    accounts: ['f52c6c84-26b9-4e95-bbcf-99ed6523fb51'],
  },
}
export const CardWithSpendLimitUsageExample = {
  summary: 'Card with spending limit utilisation',
  value: {
    id: 'aa14a9af-d7a7-4214-a743-10b818f74bd0',
    holder_id: '173ab846-de2a-1234-5678-160bd2e660e6',
    created_at: '2025-09-15T11:04:11.047305Z',
    updated_at: '2025-09-17T08:32:11.024721Z',
    virtual: true,
    last_digits: '2671',
    expiry: '09/2030',
    label: 'Kirby Janette',
    state: 'active',
    spending_limits: {
      single: { amount: 200.22, currency: 'GBP' },
      month: { amount: 200.44, currency: 'GBP', usage: 125.3 },
    },
    spending_period: {
      start_date: '2025-09-20',
      end_date: '2026-12-20',
      end_date_action: 'terminate',
    },
    categories: ['restaurants', 'groceries'],
    merchant_controls: {
      control_type: 'block',
      merchant_ids: [
        '46df0a1b-3678-4ded-9cf5-9f4da1b5019d',
        'e8a87432-f71e-4deb-be84-969a02792929',
      ],
    },
    countries: ['GB', 'SG'],
    accounts: ['f52c6c84-26b9-4e95-bbcf-99ed6523fb51'],
  },
}
export const CardContactsExample = {
  summary: 'Company card contacts (max.5)',
  value: [
    '3ea984a5-d599-4c97-b2b3-c6c12bb9b5e9',
    '02b969cb-b984-4a70-873d-f93220805e5e',
    '36d9604d-4821-45fc-bf1a-a2881f6336c0',
  ],
}
export const CardReferencesExample = {
  summary: 'References for the card (max.5)',
  value: [
    { name: 'Budget', value: 'Engagement' },
    { name: 'Department', value: 'Business' },
  ],
}
export const ErrorUnauthorizedExample = {
  summary: 'Unauthorized',
  value: { status: 401, message: 'The request should be authorized.' },
}
export const PayoutLinkActiveExample = {
  id: '12dcd8c2-6408-458f-98a9-3f4abc180898',
  state: 'active',
  created_at: '2023-07-11T13:55:54.834963Z',
  updated_at: '2023-07-11T13:55:55.082655Z',
  counterparty_name: 'John Smith',
  request_id: '5a7fcb46-4be4-47d4-a56f-27a2e5b78dd1',
  expiry_date: '2023-07-18T13:55:55.082280Z',
  payout_methods: ['revolut', 'bank_account', 'card'],
  account_id: '85f515e4-588f-4496-a6a5-a7615a193e6b',
  amount: 105.6,
  currency: 'GBP',
  url: 'https://business.revolut.com/p/uSJVAd5SnP1',
  reference: 'Rent',
  transfer_reason_code: 'property_rental',
}
export const PayoutLinkProcessedExample = {
  id: '8e32b08a-e012-4530-bd15-c4e9ebde953d',
  state: 'processed',
  created_at: '2024-01-11T14:02:53.472318Z',
  updated_at: '2024-01-11T14:05:02.962886Z',
  counterparty_name: 'Jane Doe',
  request_id: '5a7fcb46-4be4-47d4-a56f-27a2e5b78dMM',
  expiry_date: '2023-07-18T14:02:53.717626Z',
  payout_methods: ['revolut'],
  account_id: '85f515e4-588f-4496-a6a5-a7615a193e6b',
  amount: 5.6,
  currency: 'GBP',
  counterparty_id: '2ef4618a-f258-4ac5-a846-ca6e089214f6',
  transaction_id: '64ad618e-655a-a925-8425-2284c03f6c08',
  reference: 'Bus ticket',
  transfer_reason_code: 'travel',
}
export const PayoutLinkCancelledExample = {
  id: '12dcd8c2-6408-458f-98a9-3f4abc180898',
  state: 'cancelled',
  created_at: '2023-07-11T13:55:54.834963Z',
  updated_at: '2023-07-11T15:01:20.236508Z',
  counterparty_name: 'John Doe',
  request_id: '5a7fcb46-4be4-47d4-a56f-27a2e5b78dd1',
  expiry_date: '2023-07-18T13:55:55.082280Z',
  payout_methods: ['revolut', 'bank_account'],
  account_id: '85f515e4-588f-4496-a6a5-a7615a193e6b',
  amount: 105.6,
  currency: 'GBP',
  reference: 'Rent',
  transfer_reason_code: 'property_rental',
}
export const WebhookV2BasicSelectedEventsExample = {
  id: 'c6db947e-e9ce-41c2-b445-02e6eb741d21',
  url: 'https://www.example.com',
  events: ['TransactionCreated', 'PayoutLinkCreated'],
}
export const WebhookV2BasicAllEventsExample = {
  id: '9f9919a2-932d-498f-a088-3a01b9080c4a',
  url: 'https://www.revolut.com',
  events: [
    'TransactionCreated',
    'TransactionStateChanged',
    'PayoutLinkCreated',
    'PayoutLinkStateChanged',
  ],
}

export const getAccountingCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ jsonSchemaExamples: [10] }),
      page_token: Schema.optionalKey(PageTokenSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      next_page_token: Schema.optionalKey(PageTokenSchema),
      accounting_categories: Schema.Array(AccountingCategoryResponseSchema).annotate({
        description: 'The list of accounting categories.',
      }),
    }),
  ),
})

export const postAccountingCategoriesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateAccountingCategoryRequestSchema),
  response: Schema.toStandardSchemaV1(ResourceCreatedResponseSchema),
})

export const getAccountingCategoriesAccountingCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accounting_category_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['64a2d310-e2a0-43c2-872f-969098141ebb'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountingCategoryResponseSchema),
})

export const deleteAccountingCategoriesAccountingCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accounting_category_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['64a2d310-e2a0-43c2-872f-969098141ebb'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const patchAccountingCategoriesAccountingCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accounting_category_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['64a2d310-e2a0-43c2-872f-969098141ebb'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAccountingCategoryRequestSchema),
})

export const postAccountNameValidationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ValidateAccountNameRequestSchema),
  response: Schema.toStandardSchemaV1(ValidateAccountNameResponseSchema),
})

export const getAccountsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountsSchema),
})

export const getAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getAccountsAccountIdBankDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountBankDetailsItemsSchema),
})

export const postAnalyticsSpendingSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnalyticsSpendingSearchRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyticsSpendingSearchResponseSchema),
})

export const postAnalyticsSpendingBreakdownSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnalyticsSpendingBreakdownSearchRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyticsSpendingBreakdownResponseSchema),
})

export const postAnalyticsIncomeSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnalyticsIncomeSearchRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyticsIncomeSearchResponseSchema),
})

export const postAnalyticsIncomeBreakdownSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnalyticsIncomeBreakdownSearchRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyticsIncomeBreakdownResponseSchema),
})

export const postAnalyticsCashflowSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnalyticsCashflowSearchRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyticsCashflowResponseSchema),
})

export const postAnalyticsTotalWealthSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnalyticsTotalWealthSearchRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyticsTotalWealthSearchResponseSchema),
})

export const postAnalyticsTotalWealthBreakdownSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnalyticsTotalWealthBreakdownSearchRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyticsTotalWealthBreakdownResponseSchema),
})

export const getCardInvitationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      created_before: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('the date-time at which the request is made'),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      state: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(CardInvitationStateSchema).check(Schema.isUnique())),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CardInvitationsResponseSchema)),
})

export const postCardInvitationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      request_id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ).annotate({
        description:
          'A unique ID of the request that you provide.\n\nThere is no strict requirement on the format of this ID, but we suggest using v4 UUIDs.\n\n:::warning\nThis ID is used to prevent duplicate card creation requests in case of a lost connection or client error, so make sure you use the same `request_id` for requests related to the same card invitation.\nThe deduplication is limited to 24 hours counting from the first request using a given ID.\n:::\nFor more information, see the guides: [Manage card invitations - Idempotency](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#idempotency).',
      }),
      expiry_period: Schema.String.check(Schema.isPattern(/^P\d+D$/))
        .pipe(Schema.withDecodingDefault(Effect.succeed('P90D')))
        .annotate({
          description:
            "The period after which the card invitation expires if it hasn't been claimed or cancelled. \nMust be specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) duration format.\nThe duration is counted from the card invitation creation.\n- **Minimum duration:** 1 day (`P1D`)\n- **Maximum duration:** 90 days (`P90D`)\n- **Default duration:** 90 days (`P90D`)",
          jsonSchemaExamples: ['P3D'],
        }),
      holder_id: Schema.String.check(Schema.isUUID()).annotate({
        description:
          "The ID of the team member who will be assigned as the holder of the card after the invitation is claimed.\n\n:::tip\nTo retrieve a team member's ID, use the [`GET /team-members` operation](https://developer.revolut.com/docs/api/business#get-team-members).\n:::",
      }),
      virtual: Schema.Literal(true).annotate({
        description:
          'Specifies the type of the card. \nMust be set to `true`, as with the API, you can create only virtual cards.\n\n:::tip\nTo create physical cards, use the [Revolut Business app](https://business.revolut.com).\n:::',
      }),
      label: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 30, {
          expected: 'a string of at most 30 characters',
        }),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed('Virtual')))
        .annotate({
          description:
            "The label for the card to be issued, displayed in the UI to help distinguish between cards.\nIf not specified, the default label will be set according to the card's type.\nFor card invitations created via API, it's always `Virtual`.",
        }),
      spending_limits: Schema.optionalKey(
        SpendingLimitsSchemaSchema.annotate({
          description:
            'All spending limits set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.',
        }),
      ),
      spending_period: Schema.optionalKey(
        SpendingPeriodSchemaSchema.annotate({
          description:
            "The controls for the card's spending period.\n\nThey let you set the dates when the card becomes available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe dates provided must be in the future.",
        }),
      ),
      categories: Schema.optionalKey(
        Schema.Array(BusinessMerchantCategorySchema).annotate({
          description:
            'The list of merchant categories to be available for card spending.\nIf not specified, all categories will be allowed.',
        }),
      ),
      merchant_controls: Schema.optionalKey(
        MerchantControlsSchemaSchema.annotate({
          description:
            'The merchant-level controls for card spending.\nThey let you block or allow the card to only transact with specific merchants.',
        }),
      ),
      mcc_controls: Schema.optionalKey(
        MccControlsSchemaSchema.annotate({
          description:
            'Restricts card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
        }),
      ),
      countries: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
            jsonSchemaExamples: ['GB'],
          }),
        ).annotate({
          description:
            'Restricts card use to specified countries, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
        }),
      ),
      accounts: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
          description:
            'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardInvitationCreatedResponseSchema),
})

export const getCardInvitationsCardInvitationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ card_invitation_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardInvitationResponseSchema),
})

export const patchCardInvitationsCardInvitationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ card_invitation_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      label: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 30, {
          expected: 'a string of at most 30 characters',
        }),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed("Default label according to card's type")))
        .annotate({
          description:
            "The label of the card.\n\nCards without labels are not allowed.\nIf set to `null`, the default label will be set according to the card's type.\n\n:::tip[Default labels]\nFor virtual cards, the default label is `Virtual`.\nFor physical cards, depending on the type, it can be, for example, `Standard` or `Metal`. \n\nAs these values depend on available card types, they are subject to change over time.\n:::",
        }),
      spending_limits: Schema.optionalKey(
        SpendingLimitsSchemaSchema.annotate({
          description:
            'All spending limits to be set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.\n\nUse `null` as the value for a specific limit to erase that limit.\nUse `null` as the value for the `spending_limits` object to erase all limits.',
        }),
      ),
      spending_period: Schema.optionalKey(
        SpendingPeriodSchemaSchema.annotate({
          description:
            "The controls for the card's spending period.\n\nThey let you set or modify the dates when the card should become available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe spending period dates must be in the future.\n\nThe dates are inclusive.\nThis means that:\n- If you set the `start_date` to `2026-03-31`, the card will become active on that day.\n- If you set the `end_date` to `2027-12-31`, the card will be active through that day, and will be locked/terminated starting on 1st Jan 2028.\n\n:::note\nYou can update the spending period settings in a few ways, depending on your use case:\n- To remove the start date, but keep the end date settings, provide the current `spending_period` settings without the `start_date`.\n- To remove the start date when no end date is set, provide the `spending_period.start_date` set to `null`.\n- To remove **all** spending period settings, provide `spending_period` set to `null`.\n\nIf you wish to erase a spending period end date, you can do this in a similar way, applying the steps to `spending_period.end_date` and `spending_period.end_date_action`.\n:::",
        }),
      ),
      categories: Schema.optionalKey(
        Schema.Array(BusinessMerchantCategorySchema).annotate({
          description:
            'The list of merchant categories to be available for card spending.\nUse `null` to erase the value and reset to empty (all categories will be allowed).',
        }),
      ),
      merchant_controls: Schema.optionalKey(
        MerchantControlsSchemaSchema.annotate({
          description:
            'The merchant-level controls for card spending.\n\nThey let you block or allow the card to only transact with specific merchants.',
        }),
      ),
      mcc_controls: Schema.optionalKey(
        Schema.NullOr(MccControlsSchemaSchema).annotate({
          description:
            'The MCC controls for card spending.\nSet to `null` to remove MCC controls.\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
        }),
      ),
      countries: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
            jsonSchemaExamples: ['GB'],
          }),
        ).annotate({
          description:
            'The list of countries where the card can be used, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
        }),
      ),
      accounts: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
          description:
            'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardInvitationUpdatedResponseSchema),
})

export const postCardInvitationsCardInvitationIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ card_invitation_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const getCardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      created_after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_before: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('the date-time at which the request is made'),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardsResponseSchema),
})

export const postCardsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      request_id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ).annotate({
        description:
          'A unique ID of the request that you provide.\n\nThere is no strict requirement on the format of this ID, but we suggest using v4 UUIDs.\n\n:::warning\nThis ID is used to prevent duplicate card creation requests in case of a lost connection or client error, so make sure you use the same `request_id` for requests related to the same card.\nThe deduplication is limited to 24 hours counting from the first request using a given ID.\nFor more information, see the guides: [Manage cards - Idempotency](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#idempotency).\n:::',
      }),
      holder_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            "The ID of the team member to assign as the holder of the card.\n\n:::tip\nTo retrieve a team member's ID, use the [`GET /team-members` operation](https://developer.revolut.com/docs/api/business#get-team-members).\n:::\n\nFor virtual cards (`virtual=true`), this field is optional.                    \nIf not provided, the type of the issued card depends on `contact_ids`:\n  - `contact_ids` provided → [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)\n  - `contact_ids` not specified → [auto-issued card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)",
        }),
      ),
      contact_ids: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID()))
          .check(Schema.isMinLength(1), Schema.isMaxLength(5))
          .annotate({
            description:
              'The list of [contacts](https://help.revolut.com/business/help/cards/more-on-cards/company-cards/) for the card.\nUp to 5 team members sharing the card, much like co-holders.\nCan be [edited](https://developer.revolut.com/docs/api/business#update-card-contacts).\n\nAllowed only for [company cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`virtual=true`, `holder_id` not specified).',
          }),
      ),
      product: Schema.optionalKey(
        Schema.Struct({
          code: Schema.String.annotate({
            description: 'The code of the card product.',
            jsonSchemaExamples: ['MBJ'],
          }),
        }).annotate({
          description:
            'The card product offered by the card provider for this card.\nIn other words, the program that the card is issued under.\n\nProvided only for virtual cards with no holder ID (`virtual=true`, and `holder_id` not specified):\n- **Required** for [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`contact_ids` not specified)\n- Optional for [company cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`contact_ids` specified)\n\nNot allowed for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`holder_id` present).\n\n:::note\nThis property is only available to travel intermediaries using our travel solution.\nTo use it, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
        }),
      ),
      virtual: Schema.Literal(true).annotate({
        description:
          'Specifies the type of the card. \nMust be set to `true`, as with the API, you can create only virtual cards.\n\n:::tip\nTo create a physical card, use the [Revolut Business app](https://business.revolut.com).\n:::',
      }),
      label: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 30, {
            expected: 'a string of at most 30 characters',
          }),
        ).annotate({
          description:
            'The label for the issued card, displayed in the UI to help distinguish between cards.\nIf not specified, no label will be added.',
        }),
      ),
      references: Schema.optionalKey(
        CardReferencesSchema.annotate({
          description:
            'References for the card.\nUp to 5 name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\n\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present). \n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, they will only be applied to future transactions. \nExisting transaction are not affected.\n:::',
        }),
      ),
      spending_limits: Schema.optionalKey(
        SpendingLimitsSchemaSchema.annotate({
          description:
            'All spending limits set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.',
        }),
      ),
      spending_period: Schema.optionalKey(
        SpendingPeriodSchemaSchema.annotate({
          description:
            "The controls for the card's spending period.\n\nThey let you set the dates when the card becomes available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe dates provided must be in the future.",
        }),
      ),
      categories: Schema.optionalKey(
        Schema.Array(BusinessMerchantCategorySchema).annotate({
          description:
            'The list of merchant categories to be available for card spending.\nIf not specified, all categories will be allowed.',
        }),
      ),
      merchant_controls: Schema.optionalKey(
        MerchantControlsSchemaSchema.annotate({
          description:
            'The merchant-level controls for card spending.\n\nThey let you block or allow the card to only transact with specific merchants.',
        }),
      ),
      mcc_controls: Schema.optionalKey(
        MccControlsSchemaSchema.annotate({
          description:
            'Restricts card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
        }),
      ),
      countries: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
            jsonSchemaExamples: ['GB'],
          }),
        ).annotate({
          description:
            'Restricts card use to specified countries, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
        }),
      ),
      accounts: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
          description:
            'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardCreatedResponseSchema),
})

export const getCardsCardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ card_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardResponseWithTerminatedSchema),
})

export const deleteCardsCardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ card_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const patchCardsCardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ card_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      label: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 30, {
            expected: 'a string of at most 30 characters',
          }),
        ).annotate({ description: 'The label of the card.' }),
      ),
      spending_limits: Schema.optionalKey(
        SpendingLimitsSchemaSchema.annotate({
          description:
            'All spending limits set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.\n\nUse `null` as the value for a specific limit to erase that limit.\nUse `null` as the value for the `spending_limits` object to erase all limits.\n\n:::note\nUpdating a spending limit does not reset the spending counter.\nFor more information, see the guides: [Manage cards - Update a card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#update-a-card).\n:::',
        }),
      ),
      spending_period: Schema.optionalKey(
        SpendingPeriodSchemaSchema.annotate({
          description:
            "The controls for the card's spending period.\n\nThey let you set or modify the dates when the card becomes available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe spending period dates must be in the future.\n\nThe dates are inclusive.\nThis means that:\n- If you set the `start_date` to `2025-12-31`, the card will become active on that day.\n- If you set the `end_date` to `2026-06-01`, the card will be active through that day, and will be locked/terminated starting on 2nd June 2026.\n\n:::note []\nIf you wish to unlock a card with a spending period starting in the future and make it available for spending right away, you can do it in a few ways, depending on your use case:\n- To remove the start date, but keep the end date settings, provide the current `spending_period` settings without the `start_date`.\n- To remove the start date when no end date is set, provide the `spending_period.start_date` set to `null`.\n- To remove **all** spending period settings, either provide `spending_period` set to `null`, or use the dedicated endpoint to [unlock](https://developer.revolut.com/docs/api/business#unlock-card) the card.\n\nIf you wish to erase a spending period end date, you can do this in a similar way, applying the steps to `spending_period.end_date` and `spending_period.end_date_action`.\n:::",
        }),
      ),
      categories: Schema.optionalKey(
        Schema.Array(BusinessMerchantCategorySchema).annotate({
          description:
            'The list of merchant categories that will be available for card spending.\nUse `null` to erase the value and reset to empty (all categories will be allowed).',
        }),
      ),
      merchant_controls: Schema.optionalKey(
        MerchantControlsSchemaSchema.annotate({
          description:
            'The merchant-level controls for card spending.\n\nThey let you block or allow the card to only transact with specific merchants.',
        }),
      ),
      mcc_controls: Schema.optionalKey(
        Schema.NullOr(MccControlsSchemaSchema).annotate({
          description:
            'The MCC controls for card spending.\nSet to `null` to remove MCC controls.\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
        }),
      ),
      countries: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
            jsonSchemaExamples: ['GB'],
          }),
        ).annotate({
          description:
            'The list of countries where the card can be used, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
        }),
      ),
      accounts: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
          description:
            'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardResponseSchema),
})

export const putCardsCardIdContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ card_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CardContactsSchema),
  response: Schema.toStandardSchemaV1(CardContactsSchema),
})

export const putCardsCardIdReferencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ card_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CardReferencesSchema),
  response: Schema.toStandardSchemaV1(
    CardReferencesSchema.annotate({
      description:
        'References for the card.\nUp to 5 name-value pairs assigned to the card for tracking.\n\nThe names must be unique.\nThe references can be amended up to 10 times.',
    }),
  ),
})

export const postCardsCardIdFreezeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ card_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const postCardsCardIdUnfreezeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ card_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const postCardsCardIdLockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ card_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const postCardsCardIdUnlockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ card_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const getCardsCardIdSensitiveDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ card_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      pan: Schema.String.annotate({ description: 'The PAN (Primary Account Number) of the card.' }),
      cvv: Schema.String.annotate({
        description: 'The CVV (Card Verification Value) of the card.',
      }),
      expiry: Schema.String.check(Schema.isPattern(/^[0-9]{2}\/[0-9]{4}$/)).annotate({
        description: 'The card expiration date.',
      }),
    }),
  ),
})

export const getCounterpartiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      account_no: Schema.optionalKey(Schema.String),
      sort_code: Schema.optionalKey(Schema.String),
      iban: Schema.optionalKey(Schema.String),
      bic: Schema.optionalKey(Schema.String),
      created_before: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('the date-time at which the request is made'),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CounterpartiesSchema),
})

export const getCounterpartiesCountriesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CounterpartyCountriesResponseSchema),
})

export const getCounterpartiesFieldsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: BankCountryCodeSchema,
      currency: CurrencySchema,
      recipient_type: Schema.Literals(['personal', 'business']),
      route: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CounterpartyRequirementsResponseSchema),
})

export const patchCounterpartiesCounterpartyIdPaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      counterparty_id: Schema.String.check(Schema.isUUID()),
      payment_method_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateCounterpartyPaymentMethodRequestSchema),
})

export const postCounterpartyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateCounterpartyRequestSchema),
  response: Schema.toStandardSchemaV1(CounterpartySchema),
})

export const getCounterpartyCounterpartyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ counterparty_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CounterpartySchema),
})

export const deleteCounterpartyCounterpartyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ counterparty_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const getRateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: CurrencySchema,
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      to: CurrencySchema,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExchangeRateResponseSchema),
})

export const postExchangeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExchangeRequestSchema),
  response: Schema.toStandardSchemaV1(ExchangeResponseSchema),
})

export const getExchangeReasonsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExchangeReasonsSchema),
})

export const getExpensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      state: Schema.optionalKey(
        Schema.Literals([
          'missing_info',
          'awaiting_review',
          'reverted',
          'pending_reimbursement',
          'refund_requested',
          'refunded',
          'approved',
          'rejected',
        ]),
      ),
      transaction_type: Schema.optionalKey(
        Schema.Literals([
          'atm',
          'card_payment',
          'fee',
          'transfer',
          'external',
          'mileage_reimbursement',
          'rev_payment',
        ]),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExpensesSchema),
})

export const getExpensesExpenseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ expense_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExpenseSchema),
})

export const getExpensesExpenseIdReceiptsReceiptIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      expense_id: Schema.String.check(Schema.isUUID()),
      receipt_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const getLabelGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ jsonSchemaExamples: [10] }),
      page_token: Schema.optionalKey(PageTokenSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      next_page_token: Schema.optionalKey(PageTokenSchema),
      label_groups: Schema.Array(LabelGroupResponseSchema).annotate({
        description: 'List of label groups.',
      }),
    }),
  ),
})

export const postLabelGroupsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateLabelGroupRequestSchema),
  response: Schema.toStandardSchemaV1(ResourceCreatedResponseSchema),
})

export const getLabelGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabelGroupResponseSchema),
})

export const deleteLabelGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const patchLabelGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateLabelGroupRequestSchema),
})

export const getLabelGroupsGroupIdLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ jsonSchemaExamples: [10] }),
      page_token: Schema.optionalKey(PageTokenSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      next_page_token: Schema.optionalKey(PageTokenSchema),
      labels: Schema.Array(LabelResponseSchema).annotate({
        description: 'List of labels in the specified group',
      }),
    }),
  ),
})

export const postLabelGroupsGroupIdLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateLabelRequestSchema),
  response: Schema.toStandardSchemaV1(ResourceCreatedResponseSchema),
})

export const deleteLabelGroupsGroupIdLabelsLabelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
      }),
      label_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['33279b4f-97ac-4a6f-8932-c6a3b0974060'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const patchLabelGroupsGroupIdLabelsLabelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
      }),
      label_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['33279b4f-97ac-4a6f-8932-c6a3b0974060'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateLabelRequestSchema),
})

export const getPaymentDraftsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.optionalKey(Schema.Literals(['api', 'integration', 'email', 'all'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentDraftsResponseSchema),
})

export const postPaymentDraftsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreatePaymentDraftRequestSchema),
  response: Schema.toStandardSchemaV1(CreatePaymentDraftResponseSchema),
})

export const getPaymentDraftsPaymentDraftIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payment_draft_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentDraftResponseSchema),
})

export const deletePaymentDraftsPaymentDraftIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payment_draft_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const patchPaymentDraftsPaymentDraftIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payment_draft_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePaymentDraftRequestSchema),
})

export const postPaymentDraftsPaymentDraftIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payment_draft_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentRequestSchema),
  response: Schema.toStandardSchemaV1(CreatePaymentDraftPaymentResponseSchema),
})

export const deletePaymentDraftsPaymentDraftIdPaymentsPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payment_draft_id: Schema.String.check(Schema.isUUID()),
      payment_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const patchPaymentDraftsPaymentDraftIdPaymentsPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payment_draft_id: Schema.String.check(Schema.isUUID()),
      payment_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateDraftPaymentRequestSchema),
})

export const getPayoutLinksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(PayoutLinkStateSchema).check(Schema.isUnique())),
        ),
      ),
      created_before: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('the date-time at which the request is made'),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayoutLinksSchema),
})

export const postPayoutLinksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreatePayoutLinkRequestSchema),
  response: Schema.toStandardSchemaV1(PayoutLinkInitialPropsSchema),
})

export const getPayoutLinksPayoutLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payout_link_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayoutLinkSchema),
})

export const postPayoutLinksPayoutLinkIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payout_link_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const postSandboxTransactionsIdActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      action: Schema.Literals(['complete', 'revert', 'decline', 'fail']).annotate({
        description:
          'Indicates the transaction state update. Possible values:\n- `complete` - Transaction is successfully processed.\n- `revert` - Transaction is reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible.\n- `decline` - Transaction is declined to the user for a good reason, such as insufficient account balance, wrong receiver information, etc.\n- `fail` - Transaction fails during initiation or completion. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the transfer whose state was updated.',
      }),
      state: Schema.Literals(['completed', 'reverted', 'declined', 'failed']).annotate({
        description:
          'Indicates the simulated transaction state. Possible values:\n- `completed` - Transaction was successfully processed.\n- `reverted` - Transaction was reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible.\n- `declined` - Transaction was declined to the user for a good reason, such as insufficient account balance, wrong receiver information, etc.\n- `failed` - Transaction failed during initiation or completion. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc.',
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time the transfer was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
      completed_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The date and time the transfer was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
        }),
      ),
    }),
  ),
})

export const postSandboxTopupHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the account that you want to top up.',
      }),
      amount: Schema.Number.check(Schema.isLessThanOrEqualTo(10000)).annotate({
        description: 'The amount with which you want to top up the account.',
      }),
      currency: CurrencySchema.annotate({
        description: 'The currency of the account that you want to top up.',
      }),
      reference: Schema.String.pipe(
        Schema.withDecodingDefault(Effect.succeed('Test Top-up')),
      ).annotate({ description: 'A short description for your top up.' }),
      state: Schema.Literals(['pending', 'completed', 'reverted', 'failed'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('completed')))
        .annotate({ description: 'The state to which you want to set the top-up transaction.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the account that was topped up.',
      }),
      state: Schema.Literals(['pending', 'completed', 'reverted', 'failed']).annotate({
        description: 'The state of the top-up transaction.',
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
      completed_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
        }),
      ),
    }),
  ),
})

export const getTaxRatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ jsonSchemaExamples: [10] }),
      page_token: Schema.optionalKey(PageTokenSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      next_page_token: Schema.optionalKey(PageTokenSchema),
      tax_rates: Schema.Array(TaxRateResponseSchema),
    }),
  ),
})

export const postTaxRatesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateTaxRateRequestSchema),
  response: Schema.toStandardSchemaV1(ResourceCreatedResponseSchema),
})

export const getTaxRatesTaxRateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tax_rate_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaxRateResponseSchema),
})

export const deleteTaxRatesTaxRateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tax_rate_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const patchTaxRatesTaxRateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tax_rate_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateTaxRateRequestSchema),
})

export const getTeamMembersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      created_before: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('the date-time at which the request is made'),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamMemberSchema)),
})

export const postTeamMembersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({ description: 'The email address of the invited member.' }),
      role_id: Schema.String.annotate({
        description:
          'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) to assign to the new member.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({ description: 'The email address of the invited member.' }),
      id: Schema.String.annotate({ description: 'The ID of the invited member.' }),
      role_id: Schema.String.annotate({
        description:
          'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) assigned to the member.',
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date and time when the member was created.' }),
      updated_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date and time when the member was last updated.' }),
    }),
  ),
})

export const getTeamMembersTeamMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_member_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TeamMemberSchema),
})

export const deleteTeamMembersTeamMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_member_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const putTeamMembersTeamMemberIdDepartmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_member_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      department_id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the department to assign to the team member.',
      }),
    }),
  ),
})

export const deleteTeamMembersTeamMemberIdDepartmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_member_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const putTeamMembersTeamMemberIdManagerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_member_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      manager_id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the manager to assign to the team member.',
      }),
    }),
  ),
})

export const deleteTeamMembersTeamMemberIdManagerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_member_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const putTeamMembersTeamMemberIdRoleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_member_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      role_id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ).annotate({
        description:
          'The ID of the role to assign to the team member.\n\nFor default roles (such as `Owner`, `Admin`, `Member`), the ID is the same as the role name.\nFor custom roles, use the UUID returned by the [`GET /roles` operation](#get-roles).',
      }),
    }),
  ),
})

export const postTeamMembersTeamMemberIdSuspendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_member_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const postTeamMembersTeamMemberIdUnsuspendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_member_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['76969b71-a123-42dc-b874-a34688d7bba4'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const getRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      created_before: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('the date-time at which the request is made'),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleSchema)),
})

export const getDepartmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      page_token: Schema.optionalKey(PageTokenSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      departments: Schema.Array(DepartmentSchema),
      next_page_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Token to fetch the next page.\n\nOmitted when there are no more results.',
        }),
      ),
    }),
  ),
})

export const postDepartmentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'The name of the department.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the created department.',
      }),
    }),
  ),
})

export const getDepartmentsDepartmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      department_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DepartmentSchema),
})

export const deleteDepartmentsDepartmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      department_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const patchDepartmentsDepartmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      department_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'The new name for the department.' }),
    }),
  ),
})

export const getTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(Schema.String),
      to: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('the date-time at which the request is made'),
        ),
      ),
      account: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      type: Schema.optionalKey(TransactionTypeSchema),
      request_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['invoice00912345'] }),
      ),
      state: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'created',
                'pending',
                'completed',
                'declined',
                'failed',
                'reverted',
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransactionsSchema),
})

export const getTransactionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ id_type: Schema.optionalKey(Schema.Literal('request_id')) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransactionSchema),
})

export const postPayHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TransactionPaymentRequestSchema),
  response: Schema.toStandardSchemaV1(TransferResponseSchema),
})

export const postPayIndicativeQuoteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(IndicativeQuoteRequestSchema),
  response: Schema.toStandardSchemaV1(IndicativeQuoteResponseSchema),
})

export const postPayFieldsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentRequirementsRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentRequirementsResponseSchema),
})

export const postTransferHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TransferRequestSchema),
  response: Schema.toStandardSchemaV1(TransferResponseSchema),
})

export const getTransferReasonsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransferReasonsSchema),
})

export const getWebhookHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookV1Schema),
})

export const postWebhookHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(WebhookV1Schema),
})

export const deleteWebhookHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const getWebhooksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhooksSchema),
})

export const postWebhooksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(WebhookV2Schema),
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookV2Schema),
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
})

export const patchWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(WebhookV2BasicSchema),
})

export const postWebhooksWebhookIdRotateSigningSecretHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(WebhookSigningSecretRotateRequestSchema),
  response: Schema.toStandardSchemaV1(WebhookV2Schema),
})

export const getWebhooksWebhookIdFailedEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      created_before: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('the date-time at which the request is made'),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
      ),
      'revolut-api-signature': Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookEventsSchema),
})
