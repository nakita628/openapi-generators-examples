import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountingCategoryResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique ID of the accounting category.'),
    v.metadata({ examples: ['8d831292-f950-4c5a-83f9-030df8cacd3f'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the accounting category.'),
    v.metadata({ examples: ['Transportation'] }),
  ),
  code: v.optional(
    v.pipe(
      v.string(),
      v.description('The code of the accounting category.'),
      v.metadata({ examples: ['305'] }),
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the accounting category was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
    v.metadata({ examples: ['2025-10-20T15:09:24Z'] }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the accounting category was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
    v.metadata({ examples: ['2025-10-20T15:09:24Z'] }),
  ),
  default_tax_rate_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ID of the default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) applied to items in this accounting category unless overridden for a specific item.',
      ),
      v.metadata({ examples: ['2a3520af-e6f7-416c-821e-0e83ffac1dfa'] }),
    ),
  ),
})

export type AccountingCategoryResponse = v.InferOutput<typeof AccountingCategoryResponseSchema>

export const AccountingTaxRateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
      v.description('The name of the tax.'),
    ),
    percentage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description(
          'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.',
        ),
      ),
    ),
  }),
  v.description('The tax rate that can be applied to financial records, such as expenses.'),
)

export type AccountingTaxRate = v.InferOutput<typeof AccountingTaxRateSchema>

export const AccountCurrencySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{3}$/)),
  v.description('[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.'),
)

export type AccountCurrency = v.InferOutput<typeof AccountCurrencySchema>

export const AccountSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The account ID.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('The account name.'))),
    balance: v.pipe(v.number(), v.description('The current balance on the account.')),
    currency: AccountCurrencySchema,
    state: v.pipe(
      v.picklist(['active', 'inactive']),
      v.description('Indicates the state of the account.'),
    ),
    public: v.pipe(
      v.boolean(),
      v.description('Indicates whether the account is visible to other businesses on Revolut.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time the account was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time the account was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    ),
    account_type: v.pipe(
      v.picklist(['current', 'merchant', 'savings', 'credit', 'debt', 'blocking', 'other']),
      v.description(
        "The type of the account.\n\n| Value | Description |\n| --- | --- |\n| **`current`** | Standard account for everyday spending and transfers. |\n| **`merchant`** | Account for receiving payments as a [merchant](https://developer.revolut.com/docs/guides/merchant/introduction), for example from sales, invoices, and payment requests. |\n| **`savings`** | Savings account, such as a vault or cashback account. |\n| **`credit`** | Account associated with a credit card. |\n| **`debt`** | Account holding funds blocked or collected on behalf of a government authority. The account holder can't use these funds, and they contribute to the total negative balance. |\n| **`blocking`** | Account holding funds temporarily blocked during a compliance review. |\n| **`other`** | Any account type not covered by the above categories. |",
      ),
    ),
  }),
  v.description(''),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountsSchema = v.array(AccountSchema)

export type Accounts = v.InferOutput<typeof AccountsSchema>

export const BeneficiaryAddressSchema = v.pipe(
  v.object({
    street_line1: v.optional(
      v.pipe(
        v.string(),
        v.description('Street line 1 information.'),
        v.metadata({ examples: ['Revolut LTD'] }),
      ),
    ),
    street_line2: v.optional(
      v.pipe(
        v.string(),
        v.description('Street line 2 information.'),
        v.metadata({ examples: ['1 Canada Square'] }),
      ),
    ),
    region: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the region (state or province), for example, Ontario for Canada.',
        ),
        v.metadata({ examples: ['Ontario'] }),
      ),
    ),
    city: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the city.'),
        v.metadata({ examples: ['London'] }),
      ),
    ),
    country: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
      v.description(
        'The country of the counterparty, as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
      ),
      v.metadata({ examples: ['GB'] }),
    ),
    postcode: v.pipe(
      v.string(),
      v.description('The postcode of the counterparty address.'),
      v.metadata({ examples: ['E14 5AB'] }),
    ),
  }),
  v.description('The address of the counterparty.'),
)

export type BeneficiaryAddress = v.InferOutput<typeof BeneficiaryAddressSchema>

export const BankCountryCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
  v.description(
    'The country of the bank, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
  ),
  v.metadata({ examples: ['GB'] }),
)

export type BankCountryCode = v.InferOutput<typeof BankCountryCodeSchema>

export const PaymentSystemSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Indicates the payment scheme used to execute transactions.'),
  v.metadata({ examples: ['swift'] }),
)

export type PaymentSystem = v.InferOutput<typeof PaymentSystemSchema>

export const EstimatedTimeSchema = v.pipe(
  v.object({
    unit: v.pipe(
      v.picklist(['days', 'hours']),
      v.description('The estimated time unit of the inbound transfer of the funds.'),
      v.metadata({ examples: ['days'] }),
    ),
    min: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The minimum time estimate.'),
        v.metadata({ examples: [1] }),
      ),
    ),
    max: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum time estimate.'),
        v.metadata({ examples: [3] }),
      ),
    ),
  }),
  v.description(
    'The estimated time of the inbound transfer of the funds, i.e. when we expect the recipient to receive the transfer.',
  ),
)

export type EstimatedTime = v.InferOutput<typeof EstimatedTimeSchema>

export const AccountBankDetailsItemSchema = v.pipe(
  v.object({
    iban: v.optional(v.pipe(v.string(), v.description('The IBAN number.'))),
    bic: v.optional(v.pipe(v.string(), v.description('The BIC number, also known as SWIFT code.'))),
    account_no: v.optional(v.pipe(v.string(), v.description('The account number.'))),
    sort_code: v.optional(v.pipe(v.string(), v.description('The sort code of the account.'))),
    routing_number: v.optional(
      v.pipe(v.string(), v.description('The routing number of the account.')),
    ),
    beneficiary: v.pipe(v.string(), v.description('The name of the counterparty.')),
    beneficiary_address: BeneficiaryAddressSchema,
    bank_country: v.optional(BankCountryCodeSchema),
    pooled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether the account address is pooled or unique.'),
      ),
    ),
    unique_reference: v.optional(
      v.pipe(v.string(), v.description('The reference of the pooled account.')),
    ),
    schemes: v.pipe(
      v.array(PaymentSystemSchema),
      v.description('The schemes that are available for this currency account.'),
    ),
    estimated_time: EstimatedTimeSchema,
  }),
  v.description(''),
)

export type AccountBankDetailsItem = v.InferOutput<typeof AccountBankDetailsItemSchema>

export const AccountBankDetailsItemsSchema = v.pipe(
  v.array(AccountBankDetailsItemSchema),
  v.description('Indicates the payment scheme used to execute transactions.'),
)

export type AccountBankDetailsItems = v.InferOutput<typeof AccountBankDetailsItemsSchema>

export const AccountNameValidationReasonUKSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['uk_cop', 'eu_cop', 'ro_cop', 'au_cop']),
        v.description(
          'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor UK, the values is: `uk_cop`.',
        ),
      ),
      code: v.pipe(
        v.picklist([
          'close_match',
          'individual_account_name_matched',
          'company_account_name_matched',
          'individual_account_close_match',
          'company_account_close_match',
          'not_matched',
          'account_does_not_exist',
          'account_switched',
          'cannot_be_checked',
        ]),
        v.description(
          "The reason code.\nPossible values for UK:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** | The provided name is similar to the account name, the account type is correct. The actual name is returned. |\n| **`individual_account_name_matched`** | The names match but the counterparty is an individual, not a business. |\n| **`company_account_name_matched`** | The names match but the counterparty is a business, not an individual. |\n| **`individual_account_close_match`** | The provided name is similar to the account name, and the account type is incorrect – the counterparty is an individual, not a business. The actual name is returned. |\n| **`company_account_close_match`** | The provided name is similar to the account name, and the account type is incorrect - the counterparty is a business, not an individual. The actual name is returned. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
        ),
      ),
    }),
  ),
  v.description(
    'A code which explains why a given result was returned, and the service that returned it.\nFor example, it might happen that the details you provided match the account details, but you specified the counterparty as an individual, and the account type is business.',
  ),
)

export type AccountNameValidationReasonUK = v.InferOutput<
  typeof AccountNameValidationReasonUKSchema
>

export const AccountNameValidationReasonAUSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['uk_cop', 'eu_cop', 'ro_cop', 'au_cop']),
        v.description(
          'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor AU, the value is: `au_cop`.',
        ),
      ),
      code: v.pipe(
        v.picklist([
          'close_match',
          'individual_account_name_matched',
          'company_account_name_matched',
          'individual_account_close_match',
          'company_account_close_match',
          'not_matched',
          'account_does_not_exist',
          'account_switched',
          'cannot_be_checked',
        ]),
        v.description(
          "The reason code.\nPossible values for AU:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** (business accounts): | The provided name is similar to the account name. The actual name is returned. Mismatched account type is corrected. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
        ),
      ),
    }),
  ),
  v.description(
    'A code which explains why a given result was returned, and the service that returned it.\nIn some cases, it may provide more details about the result.',
  ),
)

export type AccountNameValidationReasonAU = v.InferOutput<
  typeof AccountNameValidationReasonAUSchema
>

export const AccountNameValidationReasonROSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['uk_cop', 'eu_cop', 'ro_cop', 'au_cop']),
        v.description(
          'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor RO, the value is: `ro_cop`.',
        ),
      ),
      code: v.pipe(
        v.picklist([
          'close_match',
          'individual_account_name_matched',
          'company_account_name_matched',
          'individual_account_close_match',
          'company_account_close_match',
          'not_matched',
          'account_does_not_exist',
          'account_switched',
          'cannot_be_checked',
        ]),
        v.description(
          'The reason code.\nPossible values for RO:\n\n| Value | Description |\n| --- | --- |\n| **`cannot_be_checked`** | The account cannot be checked. |',
        ),
      ),
    }),
  ),
  v.description(
    'A code which explains why a given result was returned, and the service that returned it.',
  ),
)

export type AccountNameValidationReasonRO = v.InferOutput<
  typeof AccountNameValidationReasonROSchema
>

export const AccountNameValidationReasonEURSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['uk_cop', 'eu_cop', 'ro_cop', 'au_cop']),
        v.description(
          'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor EUR, the value is: `eu_cop`.',
        ),
      ),
      code: v.pipe(
        v.picklist([
          'close_match',
          'individual_account_name_matched',
          'company_account_name_matched',
          'individual_account_close_match',
          'company_account_close_match',
          'not_matched',
          'account_does_not_exist',
          'account_switched',
          'cannot_be_checked',
        ]),
        v.description(
          "The reason code.\nPossible values for EUR:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** | The provided name is similar to the account name. The actual name is returned. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
        ),
      ),
    }),
  ),
  v.description(
    'A code which explains why a given result was returned, and the service that returned it.\nFor example, it might happen that the details you provided match the account details, but you specified the counterparty as an individual, and the account type is business.',
  ),
)

export type AccountNameValidationReasonEUR = v.InferOutput<
  typeof AccountNameValidationReasonEURSchema
>

export const AmountSchema = v.pipe(v.number(), v.description('The amount of money.'))

export type Amount = v.InferOutput<typeof AmountSchema>

export const CurrencySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{3}$/)),
  v.description('[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.'),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const AmountWithCurrencySchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(v.number(), v.description('The amount of the transaction.')),
      currency: CurrencySchema,
    }),
  ),
  v.description(''),
)

export type AmountWithCurrency = v.InferOutput<typeof AmountWithCurrencySchema>

export const UpdateCounterpartyPaymentMethodAddressSchema = v.pipe(
  v.object({
    street_line1: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('Street line 1 information.'),
      v.metadata({ examples: ['7 Revolut Street'] }),
    ),
    street_line2: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('Street line 2 information.'),
        v.metadata({ examples: ['Floor 3'] }),
      ),
    ),
    region: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          'The name of the region (state or province), for example, Ontario for Canada.',
        ),
        v.metadata({ examples: ['Greater London'] }),
      ),
    ),
    city: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('The name of the city.'),
      v.metadata({ examples: ['London'] }),
    ),
    country: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
      v.description(
        'The country of the counterparty, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
      ),
      v.metadata({ examples: ['GB'] }),
    ),
    postcode: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(15)),
      v.description('The postcode of the counterparty address.'),
      v.metadata({ examples: ['EC2V 8PH'] }),
    ),
  }),
  v.description(
    "The updated address for the counterparty's payment method. All required fields must be provided.",
  ),
)

export type UpdateCounterpartyPaymentMethodAddress = v.InferOutput<
  typeof UpdateCounterpartyPaymentMethodAddressSchema
>

export const UpdateCounterpartyPaymentMethodRequestSchema = v.pipe(
  v.object({ address: UpdateCounterpartyPaymentMethodAddressSchema }),
  v.description("The request body for updating a counterparty's payment method address."),
)

export type UpdateCounterpartyPaymentMethodRequest = v.InferOutput<
  typeof UpdateCounterpartyPaymentMethodRequestSchema
>

export const BusinessMerchantCategorySchema = v.picklist([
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

export type BusinessMerchantCategory = v.InferOutput<typeof BusinessMerchantCategorySchema>

export const CardInvitationIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('The ID of the card invitation.'),
)

export type CardInvitationId = v.InferOutput<typeof CardInvitationIdSchema>

export const CardInvitationStateSchema = v.pipe(
  v.picklist(['created', 'expired', 'failed', 'redeemed']),
  v.description(
    'The current state of the card invitation:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | Invitation has been created but not yet claimed. |\n| **`expired`** | Invitation has expired due to expiry date being reached or manual cancellation. |\n| **`failed`** | Invitation claim attempt failed. |\n| **`redeemed`** | Invitation has been successfully claimed. |\n\nTo learn more about card invitation lifecycle, see the guide: [Manage card invitations → Card invitation state](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#card-invitation-state).',
  ),
)

export type CardInvitationState = v.InferOutput<typeof CardInvitationStateSchema>

export const CardInvitationCreatedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    'The date and time the card invitation was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
)

export type CardInvitationCreatedAt = v.InferOutput<typeof CardInvitationCreatedAtSchema>

export const CardInvitationUpdatedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    'The date and time the card invitation was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
)

export type CardInvitationUpdatedAt = v.InferOutput<typeof CardInvitationUpdatedAtSchema>

export const CardInvitationExpiryDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    'The date and time after which this card invitation expires if not claimed or cancelled before then.\nSpecified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n:::note\nOnly returned for invitations in state `created`.\n:::tip\nFor other states, to find out when a card invitation transitioned to its [final state](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#card-invitation-state), check the `updated_at` value. \n:::',
  ),
  v.metadata({ examples: ['2025-10-20T15:09:24Z'] }),
)

export type CardInvitationExpiryDate = v.InferOutput<typeof CardInvitationExpiryDateSchema>

export const CardInvitationCardIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description(
    'The ID of the card issued after this invitation was claimed. \n:::note\nOnly returned for invitations in state `redeemed`.\n:::\n',
  ),
)

export type CardInvitationCardId = v.InferOutput<typeof CardInvitationCardIdSchema>

export const CardInvitationCreatedHolderIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description(
    'The ID of the team member to be assigned as the holder of the card after the invitation is claimed.',
  ),
)

export type CardInvitationCreatedHolderId = v.InferOutput<
  typeof CardInvitationCreatedHolderIdSchema
>

export const CardInvitationHolderIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description(
    'The ID of the team member to be assigned as the holder of the card after the invitation is claimed.\n\n:::note\nIf the team member has been deleted since the invitation was created, the `holder_id` is not returned.\n:::',
  ),
)

export type CardInvitationHolderId = v.InferOutput<typeof CardInvitationHolderIdSchema>

export const CardInvitationVirtualSchema = v.pipe(
  v.boolean(),
  v.description(
    'Specifies whether the issued card will be a virtual (`true`) or physical (`false`) one.',
  ),
)

export type CardInvitationVirtual = v.InferOutput<typeof CardInvitationVirtualSchema>

export const CardInvitationLabelSchema = v.pipe(v.string(), v.description('The label of the card.'))

export type CardInvitationLabel = v.InferOutput<typeof CardInvitationLabelSchema>

export const SpendingPeriodSchemaSchema = v.union([v.any(), v.any()])

export type SpendingPeriodSchema = v.InferOutput<typeof SpendingPeriodSchemaSchema>

export const CardInvitationSpendingPeriodSchema = v.pipe(
  SpendingPeriodSchemaSchema,
  v.description(
    "The controls for the card's spending period.\n\nThey specify the dates when the card will become available or unavailable for spending, and define what happens after the end date.",
  ),
)

export type CardInvitationSpendingPeriod = v.InferOutput<typeof CardInvitationSpendingPeriodSchema>

export const CardInvitationCategoriesSchema = v.pipe(
  v.array(BusinessMerchantCategorySchema),
  v.description(
    'The list of merchant categories that will be available for card spending.             \nIf this parameter is not specified, categories are not restricted.',
  ),
)

export type CardInvitationCategories = v.InferOutput<typeof CardInvitationCategoriesSchema>

export const CardInvitationCountriesSchema = v.pipe(
  v.array(v.pipe(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)), v.metadata({ examples: ['GB'] }))),
  v.description(
    'The list of countries where the team member will be able to use the card.\nSpecified as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
  ),
)

export type CardInvitationCountries = v.InferOutput<typeof CardInvitationCountriesSchema>

export const CardInvitationAccountsSchema = v.pipe(
  v.array(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  v.description('The list of accounts that will be linked to the card.'),
)

export type CardInvitationAccounts = v.InferOutput<typeof CardInvitationAccountsSchema>

export const TransactionLimitCurrencySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{3}$/)),
  v.description(
    'The currency of the spending limit, provided as [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code in upper case.',
  ),
)

export type TransactionLimitCurrency = v.InferOutput<typeof TransactionLimitCurrencySchema>

export const SpendingLimitSingleTransactionSchema = v.pipe(
  v.object({
    amount: v.pipe(v.number(), v.description('The value of the spending limit.')),
    currency: TransactionLimitCurrencySchema,
  }),
  v.description('The limit for a single transaction.'),
)

export type SpendingLimitSingleTransaction = v.InferOutput<
  typeof SpendingLimitSingleTransactionSchema
>

export const SpendingLimitPeriodicSchema = v.pipe(
  v.object({
    amount: v.pipe(v.number(), v.description('The value of the spending limit.')),
    currency: TransactionLimitCurrencySchema,
  }),
  v.description('The limit for transactions within a given period.'),
)

export type SpendingLimitPeriodic = v.InferOutput<typeof SpendingLimitPeriodicSchema>

export const SpendingLimitsSchemaSchema = v.pipe(
  v.partial(
    v.object({
      single: v.pipe(
        SpendingLimitSingleTransactionSchema,
        v.description('The limit for a single transaction.'),
      ),
      day: v.pipe(SpendingLimitPeriodicSchema, v.description('The daily limit for transactions.')),
      week: v.pipe(
        SpendingLimitPeriodicSchema,
        v.description('The weekly limit for transactions.'),
      ),
      month: v.pipe(
        SpendingLimitPeriodicSchema,
        v.description('The monthly limit for transactions.'),
      ),
      quarter: v.pipe(
        SpendingLimitPeriodicSchema,
        v.description('The quarterly limit for transactions.'),
      ),
      year: v.pipe(
        SpendingLimitPeriodicSchema,
        v.description('The yearly limit for transactions.'),
      ),
      all_time: v.pipe(
        SpendingLimitPeriodicSchema,
        v.description('The all-time limit for transactions.'),
      ),
    }),
  ),
  v.metadata({
    examples: [
      { single: { amount: 200.22, currency: 'GBP' }, week: { amount: 200.44, currency: 'GBP' } },
    ],
  }),
)

export type SpendingLimitsSchema = v.InferOutput<typeof SpendingLimitsSchemaSchema>

export const MerchantControlsSchemaSchema = v.pipe(
  v.object({
    control_type: v.pipe(
      v.picklist(['block', 'allow']),
      v.description(
        'The type of control to apply.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`allow`** | Permits only the specified merchants. |\n| **`block`** | Blocks the specified merchants. |',
      ),
    ),
    merchant_ids: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.minLength(1),
        v.maxLength(20),
      ),
      v.description(
        'The list of IDs of merchants to which the control applies.\n\n:::tip\nTo find merchant IDs, check transaction details (→ `merchant.id`).\nYou can fetch transaction details for a [specific transaction](https://developer.revolut.com/docs/api/business#get-transaction#response) or for [all transactions](https://developer.revolut.com/docs/api/business#get-transactions#response).\n:::',
      ),
    ),
  }),
  v.description('The merchant-level controls for card spending.'),
)

export type MerchantControlsSchema = v.InferOutput<typeof MerchantControlsSchemaSchema>

export const MccControlTypeSchema = v.pipe(
  v.literal('allow'),
  v.description('The type of control to apply.'),
)

export type MccControlType = v.InferOutput<typeof MccControlTypeSchema>

export const MccsSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{4}$/)),
        v.description(
          'A 4-digit [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category code.',
        ),
        v.metadata({ examples: ['7033'] }),
      ),
    ),
    v.minLength(1),
    v.maxLength(100),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description(
    'The list of [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes to which the control applies.',
  ),
)

export type Mccs = v.InferOutput<typeof MccsSchema>

export const MccControlsSchemaSchema = v.pipe(
  v.object({ control_type: MccControlTypeSchema, mccs: MccsSchema }),
  v.description(
    'The MCC controls for card spending.\nThey restrict card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
  ),
)

export type MccControlsSchema = v.InferOutput<typeof MccControlsSchemaSchema>

export const CardInvitationCreatedResponseSchema = v.object({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  expiry_date: v.optional(CardInvitationExpiryDateSchema),
  holder_id: v.optional(CardInvitationCreatedHolderIdSchema),
  virtual: CardInvitationVirtualSchema,
  label: v.optional(CardInvitationLabelSchema),
  spending_limits: v.optional(SpendingLimitsSchemaSchema),
  spending_period: v.optional(CardInvitationSpendingPeriodSchema),
  categories: v.optional(CardInvitationCategoriesSchema),
  merchant_controls: v.optional(MerchantControlsSchemaSchema),
  mcc_controls: v.optional(MccControlsSchemaSchema),
  countries: v.optional(CardInvitationCountriesSchema),
  accounts: CardInvitationAccountsSchema,
})

export type CardInvitationCreatedResponse = v.InferOutput<
  typeof CardInvitationCreatedResponseSchema
>

export const SpendProgramSchema = v.pipe(
  v.object({
    label: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(30)),
      v.description('The name of the spend program.'),
    ),
  }),
  v.description(
    'The [spend program](https://help.revolut.com/business/help/making-paymentsbusiness/spend-controls/setting-card-presets-for-my-team-members/) assigned to the card.\n:::note\nTo use this property, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
  ),
  v.metadata({ readOnly: true }),
)

export type SpendProgram = v.InferOutput<typeof SpendProgramSchema>

export const CardInvitationUpdatedResponseSchema = v.object({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  expiry_date: v.optional(CardInvitationExpiryDateSchema),
  holder_id: v.optional(CardInvitationCreatedHolderIdSchema),
  virtual: CardInvitationVirtualSchema,
  label: v.optional(CardInvitationLabelSchema),
  spend_program: v.optional(SpendProgramSchema),
  spending_limits: v.optional(SpendingLimitsSchemaSchema),
  spending_period: v.optional(CardInvitationSpendingPeriodSchema),
  categories: v.optional(CardInvitationCategoriesSchema),
  merchant_controls: v.optional(MerchantControlsSchemaSchema),
  mcc_controls: v.optional(MccControlsSchemaSchema),
  countries: v.optional(CardInvitationCountriesSchema),
  accounts: CardInvitationAccountsSchema,
})

export type CardInvitationUpdatedResponse = v.InferOutput<
  typeof CardInvitationUpdatedResponseSchema
>

export const CardInvitationResponseSchema = v.object({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  expiry_date: v.optional(CardInvitationExpiryDateSchema),
  card_id: v.optional(CardInvitationCardIdSchema),
  holder_id: v.optional(CardInvitationHolderIdSchema),
  virtual: CardInvitationVirtualSchema,
  label: v.optional(CardInvitationLabelSchema),
  spend_program: v.optional(SpendProgramSchema),
  spending_limits: v.optional(SpendingLimitsSchemaSchema),
  spending_period: v.optional(CardInvitationSpendingPeriodSchema),
  categories: v.optional(CardInvitationCategoriesSchema),
  merchant_controls: v.optional(MerchantControlsSchemaSchema),
  mcc_controls: v.optional(MccControlsSchemaSchema),
  countries: v.optional(CardInvitationCountriesSchema),
  accounts: CardInvitationAccountsSchema,
})

export type CardInvitationResponse = v.InferOutput<typeof CardInvitationResponseSchema>

export const CardInvitationsResponseSchema = v.pipe(
  v.array(CardInvitationResponseSchema),
  v.description('A list of card invitations'),
)

export type CardInvitationsResponse = v.InferOutput<typeof CardInvitationsResponseSchema>

export const CardIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('The ID of the card.'),
)

export type CardId = v.InferOutput<typeof CardIdSchema>

export const CardHolderIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description(
    'The ID of the team member who is the holder of the card.\nIf the card belongs to the business, this will be empty.\n\nFor more information, see the guides: [Manage Cards - Create a virtual card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#create-a-virtual-card).',
  ),
)

export type CardHolderId = v.InferOutput<typeof CardHolderIdSchema>

export const CardContactSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description("One of the card's contacts."),
)

export type CardContact = v.InferOutput<typeof CardContactSchema>

export const CardContactsSchema = v.pipe(
  v.pipe(
    v.array(CardContactSchema),
    v.minLength(1),
    v.maxLength(5),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description(
    'The list of contacts for a [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards).',
  ),
)

export type CardContacts = v.InferOutput<typeof CardContactsSchema>

export const CardCreatedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    'The date and time the card was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
)

export type CardCreatedAt = v.InferOutput<typeof CardCreatedAtSchema>

export const CardUpdatedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    'The date and time the card was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
)

export type CardUpdatedAt = v.InferOutput<typeof CardUpdatedAtSchema>

export const CardProductSchema = v.pipe(
  v.object({ code: v.pipe(v.string(), v.description('The code of the card product.')) }),
  v.description(
    'The card product offered by the card provider for this card.\nIn other words, the program that the card was issued under.\n\n:::note\nThis property is only available to travel intermediaries using our travel solution.\nTo use it, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
  ),
)

export type CardProduct = v.InferOutput<typeof CardProductSchema>

export const CardVirtualSchema = v.pipe(
  v.boolean(),
  v.description('Specifies whether the card is virtual (`true`) or physical (`false`).'),
)

export type CardVirtual = v.InferOutput<typeof CardVirtualSchema>

export const CardLastDigitsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{4}$/)),
  v.description("The last 4 digits of the card's PAN."),
)

export type CardLastDigits = v.InferOutput<typeof CardLastDigitsSchema>

export const CardExpirySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(0[1-9]|1[0-2])\/[0-9]{4}$/)),
  v.description('The card expiration date.'),
)

export type CardExpiry = v.InferOutput<typeof CardExpirySchema>

export const CardLabelSchema = v.pipe(v.string(), v.description('The label of the card.'))

export type CardLabel = v.InferOutput<typeof CardLabelSchema>

export const CardReferenceSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
      v.description('The name of the card reference.\nMust be unique.'),
    ),
    value: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('The value for this reference.'),
    ),
  }),
  v.description(
    'Reference for the card.\nOne of the name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present). \n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, the new references are only applied to future transactions.\nExisting transaction are not affected.\n:::',
  ),
  v.metadata({ examples: [{ name: 'PNR', value: 'RT12345' }] }),
)

export type CardReference = v.InferOutput<typeof CardReferenceSchema>

export const CardReferencesSchema = v.pipe(
  v.pipe(
    v.array(CardReferenceSchema),
    v.minLength(1),
    v.maxLength(5),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description(
    'References for the card.\nUp to 5 name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\n\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present).\n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, they will only be applied to future transactions.\nExisting transaction are not affected.\n:::',
  ),
  v.metadata({
    examples: [
      [
        { name: 'PNR', value: 'RT12345' },
        { name: 'Traveller', value: 'John Smith' },
      ],
    ],
  }),
)

export type CardReferences = v.InferOutput<typeof CardReferencesSchema>

export const CardStateSchema = v.pipe(
  v.picklist(['created', 'pending', 'active', 'frozen', 'locked']),
  v.description(
    "The state that the card is in.\n\nPossible values:\n| Value | Description |\n| --- | --- |\n| **`active`** | The card is available for spending. Newly created cards typically go into `active` unless subject to certain conditions, for example, spending period starting in the future. |\n| **`frozen`** | The card has been frozen and is temporarily unavailable for spending. |\n| **`locked`** | The card is locked, typically due to an [admin lock](https://developer.revolut.com/docs/api/business#lock-card) or spending period settings, i.e. when its `spending_period.start_date` is in the future or `spending_period.end_date` is in the past. A locked card is unavailable for spending until it's [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) and active. |\n| **`created`** | The card has been created but is not yet active. Used only for a specific type of cards. |\n| **`pending`** | This status is currently not in use. |\n\n:::tip[Card locked?]\nTo see if the card can be unlocked, check the `can_be_unlocked` parameter.\nNote that you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock it.\n:::",
  ),
)

export type CardState = v.InferOutput<typeof CardStateSchema>

export const CardCanBeUnlockedSchema = v.pipe(
  v.boolean(),
  v.description(
    "Returned for locked cards (`state=locked`).\nIndicates whether the card can be [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) manually (via API or in-app).\nIf `true`, you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock the card.\n\n:::info\nCards can be locked for various reasons.\nFor example, a card can be locked by the user, due to spending period settings, or automatically by the system.\nOnly certain types of lock can be lifted manually.\n:::",
  ),
)

export type CardCanBeUnlocked = v.InferOutput<typeof CardCanBeUnlockedSchema>

export const CardSpendingPeriodSchema = v.pipe(
  SpendingPeriodSchemaSchema,
  v.description(
    "The controls for the card's spending period.\n\nThey specify the dates when the card becomes available or unavailable for spending, and define what happens after the end date.",
  ),
)

export type CardSpendingPeriod = v.InferOutput<typeof CardSpendingPeriodSchema>

export const CardBusinessMerchantCategoriesSchema = v.pipe(
  v.array(BusinessMerchantCategorySchema),
  v.description(
    'The list of merchant categories that are available for card spending. If not specified, categories are not restricted.',
  ),
)

export type CardBusinessMerchantCategories = v.InferOutput<
  typeof CardBusinessMerchantCategoriesSchema
>

export const CardMerchantControlsSchema = v.pipe(
  MerchantControlsSchemaSchema,
  v.description(
    'The merchant-level controls for card spending.\n\nThey block or allow the card to only transact with specific merchants.',
  ),
)

export type CardMerchantControls = v.InferOutput<typeof CardMerchantControlsSchema>

export const CardCountriesSchema = v.pipe(
  v.array(v.pipe(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)), v.metadata({ examples: ['GB'] }))),
  v.description(
    'The list of countries where the card can be used, specified as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
  ),
)

export type CardCountries = v.InferOutput<typeof CardCountriesSchema>

export const CardAccountsSchema = v.pipe(
  v.array(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  v.description('The list of linked accounts.'),
)

export type CardAccounts = v.InferOutput<typeof CardAccountsSchema>

export const CardCreatedResponseSchema = v.object({
  id: CardIdSchema,
  holder_id: v.optional(CardHolderIdSchema),
  contact_ids: v.optional(CardContactsSchema),
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  product: v.optional(CardProductSchema),
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  label: v.optional(CardLabelSchema),
  references: v.optional(CardReferencesSchema),
  state: v.pipe(CardStateSchema, v.description('The state that the card is in.')),
  can_be_unlocked: v.optional(CardCanBeUnlockedSchema),
  spending_limits: v.optional(SpendingLimitsSchemaSchema),
  spending_period: v.optional(CardSpendingPeriodSchema),
  categories: v.optional(CardBusinessMerchantCategoriesSchema),
  merchant_controls: v.optional(CardMerchantControlsSchema),
  mcc_controls: v.optional(MccControlsSchemaSchema),
  countries: v.optional(CardCountriesSchema),
  accounts: CardAccountsSchema,
})

export type CardCreatedResponse = v.InferOutput<typeof CardCreatedResponseSchema>

export const CardResponseSchema = v.object({
  id: CardIdSchema,
  holder_id: v.optional(CardHolderIdSchema),
  contact_ids: v.optional(CardContactsSchema),
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  product: v.optional(CardProductSchema),
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  label: v.optional(CardLabelSchema),
  references: v.optional(CardReferencesSchema),
  state: CardStateSchema,
  can_be_unlocked: v.optional(CardCanBeUnlockedSchema),
  spend_program: v.optional(SpendProgramSchema),
  spending_limits: v.optional(SpendingLimitsSchemaSchema),
  spending_period: v.optional(CardSpendingPeriodSchema),
  categories: v.optional(CardBusinessMerchantCategoriesSchema),
  merchant_controls: v.optional(CardMerchantControlsSchema),
  mcc_controls: v.optional(MccControlsSchemaSchema),
  countries: v.optional(CardCountriesSchema),
  accounts: CardAccountsSchema,
})

export type CardResponse = v.InferOutput<typeof CardResponseSchema>

export const CardsResponseSchema = v.pipe(
  v.array(CardResponseSchema),
  v.description('A list of cards.'),
)

export type CardsResponse = v.InferOutput<typeof CardsResponseSchema>

export const CardTerminatedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    'The date and time the card was terminated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Only returned for cards in the `terminated` state. This is distinct from `updated_at`, as a terminated card can still have updates after termination.',
  ),
  v.metadata({ examples: ['2026-07-22T11:15:41.113202Z'] }),
)

export type CardTerminatedAt = v.InferOutput<typeof CardTerminatedAtSchema>

export const CardStateWithTerminatedSchema = v.pipe(
  v.picklist(['created', 'pending', 'active', 'frozen', 'locked', 'terminated']),
  v.description(
    "The state that the card is in.\n\nPossible values:\n| Value | Description |\n| --- | --- |\n| **`active`** | The card is available for spending. Newly created cards typically go into `active` unless subject to certain conditions, for example, spending period starting in the future. |\n| **`frozen`** | The card has been frozen and is temporarily unavailable for spending. |\n| **`locked`** | The card is locked, typically due to an [admin lock](https://developer.revolut.com/docs/api/business#lock-card) or spending period settings, i.e. when its `spending_period.start_date` is in the future or `spending_period.end_date` is in the past. A locked card is unavailable for spending until it's [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) and active. |\n| **`created`** | The card has been created but is not yet active. Used only for a specific type of cards. |\n| **`pending`** | This status is currently not in use. |\n| **`terminated`** | The card is terminated and cannot be used. This is a final state and cannot be reversed. |\n\n:::tip[Card locked?]\nTo see if the card can be unlocked, check the `can_be_unlocked` parameter.\nNote that you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock it.\n:::",
  ),
)

export type CardStateWithTerminated = v.InferOutput<typeof CardStateWithTerminatedSchema>

export const SpendingLimitPeriodicWithUsageSchema = v.pipe(
  v.intersect([
    SpendingLimitPeriodicSchema,
    v.partial(
      v.object({
        usage: v.pipe(
          v.pipe(v.number(), v.minValue(0)),
          v.description(
            'The amount used within the current spending-limit period, in the same currency and decimal representation as `amount`. Returned only when usage data is available.',
          ),
        ),
      }),
    ),
  ]),
  v.description(
    'The limit for transactions within a given period, including spending limit utilisation.',
  ),
)

export type SpendingLimitPeriodicWithUsage = v.InferOutput<
  typeof SpendingLimitPeriodicWithUsageSchema
>

export const SpendingLimitsWithUsageSchema = v.pipe(
  v.partial(
    v.object({
      single: v.pipe(
        SpendingLimitSingleTransactionSchema,
        v.description('The limit for a single transaction.'),
      ),
      day: v.pipe(
        SpendingLimitPeriodicWithUsageSchema,
        v.description('The daily limit for transactions.'),
      ),
      week: v.pipe(
        SpendingLimitPeriodicWithUsageSchema,
        v.description('The weekly limit for transactions.'),
      ),
      month: v.pipe(
        SpendingLimitPeriodicWithUsageSchema,
        v.description('The monthly limit for transactions.'),
      ),
      quarter: v.pipe(
        SpendingLimitPeriodicWithUsageSchema,
        v.description('The quarterly limit for transactions.'),
      ),
      year: v.pipe(
        SpendingLimitPeriodicWithUsageSchema,
        v.description('The yearly limit for transactions.'),
      ),
      all_time: v.pipe(
        SpendingLimitPeriodicWithUsageSchema,
        v.description('The all-time limit for transactions.'),
      ),
    }),
  ),
  v.description(
    'All spending limits set for the card, including spending limit utilisation for periodic limits.',
  ),
)

export type SpendingLimitsWithUsage = v.InferOutput<typeof SpendingLimitsWithUsageSchema>

export const CardResponseWithTerminatedSchema = v.object({
  id: CardIdSchema,
  holder_id: v.optional(CardHolderIdSchema),
  contact_ids: v.optional(CardContactsSchema),
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  terminated_at: v.optional(CardTerminatedAtSchema),
  product: v.optional(CardProductSchema),
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  label: v.optional(CardLabelSchema),
  references: v.optional(CardReferencesSchema),
  state: CardStateWithTerminatedSchema,
  can_be_unlocked: v.optional(CardCanBeUnlockedSchema),
  spend_program: v.optional(SpendProgramSchema),
  spending_limits: v.optional(SpendingLimitsWithUsageSchema),
  spending_period: v.optional(CardSpendingPeriodSchema),
  categories: v.optional(CardBusinessMerchantCategoriesSchema),
  merchant_controls: v.optional(CardMerchantControlsSchema),
  mcc_controls: v.optional(MccControlsSchemaSchema),
  countries: v.optional(CardCountriesSchema),
  accounts: CardAccountsSchema,
})

export type CardResponseWithTerminated = v.InferOutput<typeof CardResponseWithTerminatedSchema>

export const CategorySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the accounting category.'),
    ),
    name: v.pipe(v.string(), v.description('The name of the accounting category.')),
    code: v.optional(v.pipe(v.string(), v.description('The code of the accounting category.'))),
  }),
  v.description(
    'The [accounting category](https://developer.revolut.com/docs/api/business#delete-accounting-category) of the expense split.',
  ),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const ChargeBearerSchema = v.pipe(
  v.picklist(['shared', 'debtor', 'prefer_debtor']),
  v.description(
    "The party to which any transaction fees are charged if the resulting transaction route has associated fees: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n| **`prefer_debtor`** | Selects the SWIFT **OUR** option when available. If the payment doesn't offer the OUR option, this value is ignored and the default fee handling applies — no error `3287` is returned. |\n\n:::note\nSome transactions with fees might not support forced charge bearer selection.\nIf this is the case, the request will return an error.\nThis does **not** apply to `prefer_debtor`, which falls back to default if `debtor` is not available.\n:::",
  ),
)

export type ChargeBearer = v.InferOutput<typeof ChargeBearerSchema>

export const ProfileTypeSchema = v.pipe(
  v.picklist(['personal', 'business']),
  v.description(
    'The type of the counterparty.\nIndicates whether the recipient is an individual or a company.',
  ),
)

export type ProfileType = v.InferOutput<typeof ProfileTypeSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
  v.description(
    "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.",
  ),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const CounterpartyAddressSchema = v.pipe(
  v.object({
    street_line1: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('Street line 1 information.')),
    ),
    street_line2: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('Street line 2 information.')),
    ),
    region: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          'The name of the region (state or province), for example, Ontario for Canada.',
        ),
      ),
    ),
    city: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('The name of the city.')),
    ),
    country: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
      v.description(
        'The country of the counterparty, as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
      ),
    ),
    postcode: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(15)),
        v.description('The postcode of the counterparty address.'),
      ),
    ),
  }),
  v.description("The address of the counterparty's account."),
)

export type CounterpartyAddress = v.InferOutput<typeof CounterpartyAddressSchema>

export const CounterpartyAccountSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description("The ID of the counterparty's account."),
  ),
  name: v.optional(v.pipe(v.string(), v.description('The name of the counterparty.'))),
  bank_country: v.optional(BankCountryCodeSchema),
  currency: AccountCurrencySchema,
  type: v.pipe(
    v.picklist(['revolut', 'external']),
    v.description('Indicates the type of account.'),
  ),
  account_no: v.optional(
    v.pipe(v.string(), v.description('The bank account number of the counterparty.')),
  ),
  iban: v.optional(
    v.pipe(
      v.string(),
      v.description("The IBAN number of the counterparty's account if applicable."),
    ),
  ),
  sort_code: v.optional(
    v.pipe(v.string(), v.description("The sort code of the counterparty's account if applicable.")),
  ),
  routing_number: v.optional(
    v.pipe(
      v.string(),
      v.description("The routing number of the counterparty's account if applicable."),
    ),
  ),
  bic: v.optional(
    v.pipe(
      v.string(),
      v.description("The BIC number of the counterparty's account if applicable."),
    ),
  ),
  clabe: v.optional(
    v.pipe(
      v.string(),
      v.description("The CLABE number of the counterparty's account if applicable."),
    ),
  ),
  ifsc: v.optional(
    v.pipe(
      v.string(),
      v.description("The IFSC number of the counterparty's account if applicable."),
    ),
  ),
  bsb_code: v.optional(
    v.pipe(
      v.string(),
      v.description("The BSB number of the counterparty's account if applicable."),
    ),
  ),
  route: v.optional(
    v.pipe(
      v.picklist(['ach', 'fedwire', 'swift']),
      v.description(
        'Routing method for US/USD transfers. Defaults to `ach` for US-registered businesses and `fedwire` for non-US businesses.',
      ),
      v.metadata({ examples: ['ach'] }),
    ),
  ),
  bank_number: v.optional(
    v.pipe(
      v.string(),
      v.description('Brazilian bank identification code (COMPE). Returned for BR counterparties.'),
      v.metadata({ examples: ['033'] }),
    ),
  ),
  branch_code: v.optional(
    v.pipe(
      v.string(),
      v.description('Brazilian branch (agência) code. Returned for BR counterparties.'),
      v.metadata({ examples: ['0001'] }),
    ),
  ),
  account_type: v.optional(
    v.pipe(
      v.picklist(['checking', 'savings']),
      v.description(
        'Bank account type. Returned for BR, CO, and CL counterparties. Defaults to `checking` for US ACH transfers.',
      ),
      v.metadata({ examples: ['checking'] }),
    ),
  ),
  tax_id: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(20)),
      v.description(
        'Tax identification number.\nRouted based on `bank_country` and recipient type:\n\n| Country   | Recipient type                   | Tax ID type                                   | Format                                              | Example                                  |\n|-----------|----------------------------------|-----------------------------------------------|-----------------------------------------------------|------------------------------------------|\n| **BR**    | **Individual**                   | CPF (Cadastro de Pessoas Físicas)             | `^\\d{11}$` or `^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$`         | `52998224725` or `529.982.247-25`        |\n| **BR**    | **Company**                      | CNPJ (Cadastro Nacional da Pessoa Jurídica)   | `^\\d{14}$` or `^\\d{2}\\.\\d{3}\\.\\d{3}/\\d{4}-\\d{2}$`   | `12345678000195` or `12.345.678/0001-95` |\n| **CO**    | **Company**                      | NIT (Número de Identificación Tributaria)     | `^\\d{10}$`                                          | `9012345678`                             |\n| **CL**    | **Individual**, **Company**      | RUT (Rol Único Tributario)                    | `^\\d{7,8}[0-9Kk]$`                                  | `12345678K`                              |',
      ),
    ),
  ),
  national_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'National identification number.\nSpecifies Colombian Cédula de Ciudadanía when `bank_country` is `CO` and `profile_type` is `personal`.',
      ),
    ),
  ),
  phone: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(20)),
      v.description(
        'The phone number of the counterparty in [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\nCountry-specific formats:\n\n| Country | Format description          | Format          | Example         |\n|---------|-----------------------------|-----------------|-----------------|\n| **CO**  | `+57` followed by 10 digits | `^\\+?57\\d{10}$` | `+573001234567` |\n| **LK**  | `+94` followed by 10 digits | `^\\+?94\\d{10}$` | `+941234567890` |\n| **KR**  | `+82` followed by 10 digits | `^\\+?82\\d{10}$` | `+821012345678` |',
      ),
      v.metadata({ examples: ['+573001234567'] }),
    ),
  ),
  business_registration_id: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description('Company registration number. Used for business LK counterparties.'),
      v.metadata({ examples: ['PV12345'] }),
    ),
  ),
  recipient_charges: v.optional(
    v.pipe(
      v.picklist(['no', 'expected']),
      v.description(
        'Indicates the possibility of the recipient charges.\n\n:::warning\nThis field is deprecated and should be disregarded.\nIt is returned for legacy purposes only.\n:::',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  address: v.optional(CounterpartyAddressSchema),
})

export type CounterpartyAccount = v.InferOutput<typeof CounterpartyAccountSchema>

export const CountryCodeCardSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
  v.description(
    'The country of the card issuer, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
  ),
)

export type CountryCodeCard = v.InferOutput<typeof CountryCodeCardSchema>

export const CounterpartyCardSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description("The ID of the counterparty's card."),
  ),
  name: v.pipe(v.string(), v.description('The name of the counterparty.')),
  last_digits: v.pipe(v.string(), v.description('The last four digits of the card number.')),
  scheme: v.pipe(v.picklist(['visa', 'mastercard']), v.description('The card brand.')),
  country: CountryCodeCardSchema,
  currency: CurrencySchema,
})

export type CounterpartyCard = v.InferOutput<typeof CounterpartyCardSchema>

export const CounterpartySchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the counterparty.'),
  ),
  name: v.pipe(v.string(), v.description('The name of the counterparty.')),
  revtag: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The [Revtag](https://help.revolut.com/help/transfers/internal-transfers/username-payments/revtags/) of the counterparty.',
      ),
    ),
  ),
  profile_type: v.optional(ProfileTypeSchema),
  country: v.optional(CountryCodeSchema),
  state: v.pipe(
    v.picklist(['created', 'draft', 'deleted']),
    v.description('Indicates the state of the counterparty.'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the counterparty was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the counterparty was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
  ),
  accounts: v.optional(
    v.pipe(
      v.array(CounterpartyAccountSchema),
      v.description('The list of public accounts associated with this counterparty.'),
    ),
  ),
  cards: v.optional(
    v.pipe(
      v.array(CounterpartyCardSchema),
      v.description('The list of cards associated with this counterparty.'),
    ),
  ),
})

export type Counterparty = v.InferOutput<typeof CounterpartySchema>

export const CounterpartiesSchema = v.array(CounterpartySchema)

export type Counterparties = v.InferOutput<typeof CounterpartiesSchema>

export const CounterpartyErrorParamsSchema = v.pipe(
  v.partial(
    v.object({
      counterparty_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The ID of the Revolut counterparty (i.e. internal counterparty) that already exists.',
        ),
      ),
    }),
  ),
  v.description('Additional parameters related to the error.'),
)

export type CounterpartyErrorParams = v.InferOutput<typeof CounterpartyErrorParamsSchema>

export const CounterpartyErrorSchema = v.object({
  code: v.pipe(v.pipe(v.number(), v.integer()), v.description('The error code.')),
  message: v.pipe(v.string(), v.description('The description of the error.')),
  params: v.optional(CounterpartyErrorParamsSchema),
})

export type CounterpartyError = v.InferOutput<typeof CounterpartyErrorSchema>

export const CountryCodeMerchantSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{2,3}$/)),
  v.description(
    'The bank country of the merchant, provided as an [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.\nTypically 3 letters, though in some cases, card networks might provide it as a 2-letter code.',
  ),
)

export type CountryCodeMerchant = v.InferOutput<typeof CountryCodeMerchantSchema>

export const CreateAccountingCategoryRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(60)),
      v.description('The full name for the accounting category.'),
      v.metadata({ examples: ['Work From Home equipment'] }),
    ),
    code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('The code name for the accounting category.'),
      v.metadata({ examples: ['WFH'] }),
    ),
    default_tax_rate_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The ID of the default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
        ),
        v.metadata({ examples: ['f93f6c3e-bf95-4b58-bfcd-e642c4fc098e'] }),
      ),
    ),
  }),
  v.description('The accounting category to create.'),
)

export type CreateAccountingCategoryRequest = v.InferOutput<
  typeof CreateAccountingCategoryRequestSchema
>

export const CounterpartyCountrySchema = v.pipe(
  v.object({
    country: BankCountryCodeSchema,
    currencies: v.pipe(
      v.array(CurrencySchema),
      v.description('The currencies available for counterparty creation in this country.'),
    ),
  }),
  v.description('A supported bank country with its available currencies.'),
)

export type CounterpartyCountry = v.InferOutput<typeof CounterpartyCountrySchema>

export const CounterpartyCountriesResponseSchema = v.pipe(
  v.object({
    countries: v.pipe(
      v.array(CounterpartyCountrySchema),
      v.description('A list of supported bank countries.'),
    ),
  }),
  v.description('The response containing supported bank countries and their available currencies.'),
)

export type CounterpartyCountriesResponse = v.InferOutput<
  typeof CounterpartyCountriesResponseSchema
>

export const CounterpartyRequirementsFieldRegexSchema = v.pipe(
  v.object({
    pattern: v.pipe(v.string(), v.description('The regex pattern the field value must match.')),
    description: v.pipe(
      v.string(),
      v.description('A human-readable description of the regex constraint.'),
    ),
  }),
  v.description('Regular expression validation rules.'),
)

export type CounterpartyRequirementsFieldRegex = v.InferOutput<
  typeof CounterpartyRequirementsFieldRegexSchema
>

export const CounterpartyRequirementsFieldOptionSchema = v.pipe(
  v.object({
    value: v.pipe(v.string(), v.description('The accepted value to be passed to the API.')),
    default: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates the default option for the field if there is one.'),
      ),
    ),
  }),
  v.description('An allowed value option for the field.'),
)

export type CounterpartyRequirementsFieldOption = v.InferOutput<
  typeof CounterpartyRequirementsFieldOptionSchema
>

export const CounterpartyRequirementsFieldSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the field to be provided in the [Create a counterparty endpoint](https://developer.revolut.com/docs/api/business#add-counterparty) request body. \nMatches the field names in the Create a counterparty endpoint exactly (e.g. `first_name`, `last_name`, `tax_id`, `route`, `account_type`).',
      ),
    ),
    required: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether this field must be provided when creating the counterparty.',
      ),
    ),
    regex: v.optional(CounterpartyRequirementsFieldRegexSchema),
    options: v.optional(
      v.pipe(
        v.array(CounterpartyRequirementsFieldOptionSchema),
        v.description(
          'A list of allowed values for the field (enum).\nIf provided, the field value must be one of these options.',
        ),
      ),
    ),
  }),
  v.description('Represents a contextual field and its rules.'),
)

export type CounterpartyRequirementsField = v.InferOutput<
  typeof CounterpartyRequirementsFieldSchema
>

export const CounterpartyRequirementsResponseSchema = v.pipe(
  v.object({
    fields: v.pipe(
      v.array(CounterpartyRequirementsFieldSchema),
      v.description(
        'A list of applicable and conditionally required fields for the specific counterparty context.',
      ),
    ),
  }),
  v.description(
    'The response containing applicable counterparty fields and their validation rules.',
  ),
)

export type CounterpartyRequirementsResponse = v.InferOutput<
  typeof CounterpartyRequirementsResponseSchema
>

export const IndividualNameSchema = v.pipe(
  v.partial(
    v.object({
      first_name: v.pipe(
        v.string(),
        v.description('The first name of the individual counterparty.'),
      ),
      last_name: v.pipe(v.string(), v.description('The last name of the individual counterparty.')),
    }),
  ),
  v.description(
    'The name of the counterparty, provided when the counterparty is an **individual** (personal account type) and is **not** being added via Revtag.\n\nIf specified, `company_name` and `name` must be empty.',
  ),
)

export type IndividualName = v.InferOutput<typeof IndividualNameSchema>

export const CreateCounterpartyRequestSchema = v.partial(
  v.object({
    profile_type: v.pipe(
      v.picklist(['personal', 'business']),
      v.description(
        'The type of the Revolut profile.\nIndicates whether the counterparty is a personal or business account.\nProvide it when adding a Revolut counterparty via Revtag.',
      ),
    ),
    revtag: v.pipe(
      v.string(),
      v.description(
        'The [Revtag](https://help.revolut.com/help/transfers/internal-transfers/username-payments/revtags/) of the counterparty to add.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        "The name of the counterparty, provided when the counterparty is being added via **Revtag**.\n\nIf specified, `individual_name` and `company_name` must be empty.\n\n:::note\nThe name that you provide must match or closely match the actual name associated with the account that you're trying to add.\nOtherwise, the creation fails and a `404` error is returned.\n:::\n",
      ),
    ),
    company_name: v.pipe(
      v.string(),
      v.description(
        'The name of the counterparty, provided when the counterparty is a **company** (business account type) and is **not** being added via Revtag.\n\nIf specified, `individual_name` and `name` must be empty.\n\n:::warning\nThe `company_name` must contain at least 2 letters (not just characters).\nFor example, names like `12` will fail validation because they are two characters but not two letters.\n:::',
      ),
    ),
    individual_name: IndividualNameSchema,
    bank_country: BankCountryCodeSchema,
    currency: CurrencySchema,
    account_no: v.pipe(v.string(), v.description('The bank account number of the counterparty.')),
    iban: v.pipe(
      v.string(),
      v.description(
        "The IBAN number of the counterparty's account. This field is displayed for IBAN countries.",
      ),
    ),
    sort_code: v.pipe(
      v.string(),
      v.description(
        "The sort code of the counterparty's account. This field is required for GBP accounts.",
      ),
    ),
    routing_number: v.pipe(
      v.string(),
      v.description(
        "The routing number of the counterparty's account. This field is required for USD accounts.",
      ),
    ),
    bic: v.pipe(
      v.string(),
      v.description(
        "The BIC number of the counterparty's account. This field is required for non-SEPA IBAN/SWIFT.",
      ),
    ),
    clabe: v.pipe(
      v.string(),
      v.description(
        "The CLABE number of the counterparty's account. This field is required for SWIFT MX.",
      ),
    ),
    ifsc: v.pipe(
      v.string(),
      v.description(
        "The IFSC number of the counterparty's account. This field is required for INR accounts.",
      ),
    ),
    bsb_code: v.pipe(
      v.string(),
      v.description(
        "The BSB number of the counterparty's account. This field is required for AUD accounts.",
      ),
    ),
    address: BeneficiaryAddressSchema,
    route: v.pipe(
      v.picklist(['ach', 'fedwire', 'swift']),
      v.description(
        'Routing method for US USD transfers. When omitted, defaults to `ach` for US-registered businesses and `fedwire` for non-US businesses. \n\nRequired when `bank_country` is `US` and the desired routing method differs from the default.',
      ),
      v.metadata({ examples: ['ach'] }),
    ),
    bank_number: v.pipe(
      v.pipe(v.string(), v.codePoints(3)),
      v.description('Brazilian bank identification code (COMPE). Required for BR counterparties.'),
      v.metadata({ examples: ['033'] }),
    ),
    branch_code: v.pipe(
      v.pipe(v.string(), v.codePoints(4)),
      v.description('Brazilian branch (agência) code. Required for BR counterparties.'),
      v.metadata({ examples: ['0001'] }),
    ),
    account_type: v.pipe(
      v.picklist(['checking', 'savings']),
      v.description(
        'Bank account type. Defaults to `checking` for US ACH transfers when omitted. \n\nRequired for BR, CO, and CL counterparties.',
      ),
      v.metadata({ examples: ['checking'] }),
    ),
    tax_id: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(20)),
      v.description(
        'Tax identification number.\n\nRequired and routed based on `bank_country` and recipient type:\n\n| Country   | Recipient type                   | Tax ID type                                   | Format                                              | Example                                  |\n|-----------|----------------------------------|-----------------------------------------------|-----------------------------------------------------|------------------------------------------|\n| **BR**    | **Individual**                   | CPF (Cadastro de Pessoas Físicas)             | `^\\d{11}$` or `^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$`         | `52998224725` or `529.982.247-25`        |\n| **BR**    | **Company**                      | CNPJ (Cadastro Nacional da Pessoa Jurídica)   | `^\\d{14}$` or `^\\d{2}\\.\\d{3}\\.\\d{3}/\\d{4}-\\d{2}$`   | `12345678000195` or `12.345.678/0001-95` |\n| **CO**    | **Company**                      | NIT (Número de Identificación Tributaria)     | `^\\d{10}$`                                          | `9012345678`                             |\n| **CL**    | **Individual**, **Company**      | RUT (Rol Único Tributario)                    | `^\\d{7,8}[0-9Kk]$`                                  | `12345678K`                              |',
      ),
    ),
    national_id: v.pipe(
      v.string(),
      v.description(
        'National identification number. Required  when `bank_country` is `CO` and `profile_type` is `personal`, must specify Colombian Cédula de Ciudadanía.',
      ),
    ),
    phone: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(20)),
      v.description(
        "The phone number of the counterparty in [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\n- For internal (Revolut) counterparties: the recipient's Revolut phone number used to look them up.\n- For external counterparties in CO, KR, and LK: the bank account phone number. Required when `bank_country` is `CO`, `KR`, or `LK`.\n\nCountry-specific formats:\n\n| Country | Format description          | Format          | Example         |\n|---------|-----------------------------|-----------------|-----------------|\n| **CO**  | `+57` followed by 10 digits | `^\\+?57\\d{10}$` | `+573001234567` |\n| **KR**  | `+82` followed by 10 digits | `^\\+?82\\d{10}$` | `+821012345678` |\n| **LK**  | `+94` followed by 10 digits | `^\\+?94\\d{10}$` | `+941234567890` |",
      ),
      v.metadata({ examples: ['+573001234567'] }),
    ),
    business_registration_id: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description(
        'Company registration number. Required for business LK counterparties (`profile_type`: `business`).',
      ),
      v.metadata({ examples: ['PV12345'] }),
    ),
  }),
)

export type CreateCounterpartyRequest = v.InferOutput<typeof CreateCounterpartyRequestSchema>

export const CreateLabelRequestSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description('The name for the new label.'),
  ),
})

export type CreateLabelRequest = v.InferOutput<typeof CreateLabelRequestSchema>

export const CreateLabelGroupRequestSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description('The name for the new label group.'),
  ),
  labels: v.pipe(
    v.pipe(v.array(CreateLabelRequestSchema), v.minLength(1), v.maxLength(200)),
    v.description(
      'The labels to create in the new group.\n\nThe maximum number of labels you can create for a new group is 200.\nIf you need to add more, you can add them later by [creating new labels individually](https://developer.revolut.com/docs/api/business#create-label).',
    ),
  ),
})

export type CreateLabelGroupRequest = v.InferOutput<typeof CreateLabelGroupRequestSchema>

export const PaymentReceiverSchema = v.pipe(
  v.object({
    counterparty_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the receiving counterparty.'),
    ),
    account_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          "The ID of the receiving counterparty's account. Used for bank transfers.\n\nIf the counterparty has multiple payment methods available, use it to specify the account to which you want to send the money.",
        ),
      ),
    ),
    card_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          "The ID of the receiving counterparty's card.\nUsed for card transfers.\n\nIf the counterparty has multiple payment methods available, use it to specify the card to which you want to send the money.",
        ),
      ),
    ),
  }),
  v.description(
    'The details of the transfer recipient.\n\nIf the counterparty has multiple payment methods available (e.g. 2 accounts, or 1 account and 1 card), you must specify the account (`account_id`) or card (`card_id`) to which you want to transfer the money.',
  ),
)

export type PaymentReceiver = v.InferOutput<typeof PaymentReceiverSchema>

export const TransferReasonCodeSchema = v.pipe(
  v.string(),
  v.description(
    'The reason code for the transaction. Transactions to certain countries and currencies might require you to provide a transfer reason. \nYou can check available reason codes with the [`GET /transfer-reasons` operation](https://developer.revolut.com/docs/api/business#get-transfer-reasons).\n\nIf a transfer reason is not required for the given currency and country, this field is ignored.',
  ),
  v.metadata({ examples: ['property_rental'] }),
)

export type TransferReasonCode = v.InferOutput<typeof TransferReasonCodeSchema>

export const PaymentRequestSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ID of the account to pay from. \n\n:::note\nYou can specify only one account ID for multiple payments in the same payment draft.\n:::',
      ),
    ),
    receiver: PaymentReceiverSchema,
    amount: v.pipe(v.pipe(v.number(), v.gtValue(0)), v.description('The amount of the payment.')),
    currency: CurrencySchema,
    reference: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you.',
      ),
    ),
    charge_bearer: v.optional(
      v.pipe(
        v.picklist(['shared', 'debtor']),
        v.description(
          'The party that should bear the transaction fees related to the selected transaction route if applied.\nPossible options are: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n\n:::note\n- This field is not supported for [bulk payments](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#use-cases).\n- Some transactions with fees might not support charge bearer selection.\n  If this is the case, the request will return an error.\n  To proceed with the default fee handling, remove this field from your request and try again.\n:::',
        ),
      ),
    ),
    transfer_reason_code: v.optional(TransferReasonCodeSchema),
  }),
  v.description('The details of the draft payment.'),
)

export type PaymentRequest = v.InferOutput<typeof PaymentRequestSchema>

export const CreatePaymentDraftRequestSchema = v.object({
  title: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The title of the payment draft.'),
    ),
  ),
  schedule_for: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    ),
  ),
  payments: v.pipe(
    v.array(PaymentRequestSchema),
    v.description('The details of the payment(s) to be made.'),
  ),
})

export type CreatePaymentDraftRequest = v.InferOutput<typeof CreatePaymentDraftRequestSchema>

export const CreatePaymentDraftResponseSchema = v.object({
  id: v.pipe(v.string(), v.description('The ID of the payment draft created.')),
})

export type CreatePaymentDraftResponse = v.InferOutput<typeof CreatePaymentDraftResponseSchema>

export const CreatePaymentDraftPaymentResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the payment added to the draft.'),
  ),
})

export type CreatePaymentDraftPaymentResponse = v.InferOutput<
  typeof CreatePaymentDraftPaymentResponseSchema
>

export const PayoutLinkCounterpartyNameSchema = v.pipe(
  v.string(),
  v.description('The name of the counterparty provided by the sender.'),
  v.metadata({ examples: ['John Smith'] }),
)

export type PayoutLinkCounterpartyName = v.InferOutput<typeof PayoutLinkCounterpartyNameSchema>

export const PayoutLinkRequestIdSchema = v.pipe(
  v.string(),
  v.description('The ID of the request, provided by the sender.'),
  v.metadata({ examples: ['5a7fcb46-4be4-47d4-a56f-27a2e5b78dd1'] }),
)

export type PayoutLinkRequestId = v.InferOutput<typeof PayoutLinkRequestIdSchema>

export const PayoutLinkAccountIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description("The ID of the sender's account."),
  v.metadata({ examples: ['85f515e4-588f-4496-a6a5-a7615a193e6b'] }),
)

export type PayoutLinkAccountId = v.InferOutput<typeof PayoutLinkAccountIdSchema>

export const PayoutLinkAmountSchema = v.pipe(
  v.number(),
  v.description(
    'The amount of money to be transferred.\n\n:::note\nThe amount must be between £1 and £2,500, or equivalent in the selected currency.\n:::',
  ),
  v.metadata({ examples: [105.6] }),
)

export type PayoutLinkAmount = v.InferOutput<typeof PayoutLinkAmountSchema>

export const PayoutMethodSchema = v.pipe(
  v.picklist(['revolut', 'bank_account', 'card']),
  v.description(
    'The payout method that the recipient can use to claim the payout.\n\n| Value | Description |\n| --- | --- |\n| **`revolut`** | Revolut peer-to-peer (P2P) transfer |\n| **`bank_account`** | External bank transfer |\n| **`card`** | Card transfer <br /> **Note:** <ul><li>This payout method is available in the UK and the EEA. </li><li>This payout method is not available in Sandbox.</li></ul> |',
  ),
)

export type PayoutMethod = v.InferOutput<typeof PayoutMethodSchema>

export const PayoutLinkPayoutMethodsSchema = v.pipe(
  v.array(PayoutMethodSchema),
  v.description('The list of payout methods that the recipient can use to claim the payout.'),
  v.metadata({ examples: [['revolut', 'bank_account', 'card']] }),
)

export type PayoutLinkPayoutMethods = v.InferOutput<typeof PayoutLinkPayoutMethodsSchema>

export const PayoutLinkExpiryPeriodSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
      ),
    ),
    'P7D',
  ),
  v.description(
    'The period after which the payout link expires if not claimed before, provided in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).\n\nThe default and maximum value is 7 days from the link creation.',
  ),
  v.metadata({ examples: ['P3D'] }),
)

export type PayoutLinkExpiryPeriod = v.InferOutput<typeof PayoutLinkExpiryPeriodSchema>

export const CreatePayoutLinkRequestSchema = v.object({
  counterparty_name: PayoutLinkCounterpartyNameSchema,
  save_counterparty: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "Indicates whether to save the recipient as your counterparty upon link claim.\nIf `false` then the counterparty will not show up on your counterparties list, for example, when you retrieve your counterparties. \nHowever, you will still be able to retrieve this counterparty by its ID.\n\nIf you don't choose to save the counterparty on link creation, you can do it later from your transactions list in the Business app.",
    ),
  ),
  request_id: v.pipe(
    PayoutLinkRequestIdSchema,
    v.description(
      'The ID of the request, provided by the sender.\n\n:::warning\nTo ensure that a link payment is not processed multiple times if there are network or system errors, the same `request_id` should be used for requests related to the same link.\n:::',
    ),
    v.metadata({ examples: ['5a7fcb46-4be4-47d4-a56f-27a2e5b78dd1'] }),
  ),
  account_id: PayoutLinkAccountIdSchema,
  amount: PayoutLinkAmountSchema,
  currency: v.pipe(CurrencySchema, v.metadata({ examples: ['GBP'] })),
  reference: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description(
      'The reference for the payout link.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you or the recipient.',
    ),
  ),
  payout_methods: v.optional(PayoutLinkPayoutMethodsSchema, ['revolut', 'bank_account']),
  expiry_period: v.optional(PayoutLinkExpiryPeriodSchema),
  transfer_reason_code: v.optional(TransferReasonCodeSchema),
})

export type CreatePayoutLinkRequest = v.InferOutput<typeof CreatePayoutLinkRequestSchema>

export const CreateTaxRateRequestSchema = v.intersect([
  AccountingTaxRateSchema,
  v.pipe(v.any(), v.description('The tax rate to create.')),
])

export type CreateTaxRateRequest = v.InferOutput<typeof CreateTaxRateRequestSchema>

export const UrlSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description(
    'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
  ),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const WebhookEventTypeSchema = v.pipe(
  v.picklist([
    'TransactionCreated',
    'TransactionStateChanged',
    'PayoutLinkCreated',
    'PayoutLinkStateChanged',
  ]),
  v.description('The type of the webhook event to subscribe to.'),
)

export type WebhookEventType = v.InferOutput<typeof WebhookEventTypeSchema>

export const CreateWebhookRequestSchema = v.object({
  url: v.pipe(
    UrlSchema,
    v.description(
      'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
    ),
  ),
  events: v.pipe(
    v.optional(v.array(WebhookEventTypeSchema), ['TransactionCreated', 'TransactionStateChanged']),
    v.description(
      "A list of event types to subscribe to.\nIf you don't provide it, you're automatically subscribed to the [default event types](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks#default-event-types).",
    ),
  ),
})

export type CreateWebhookRequest = v.InferOutput<typeof CreateWebhookRequestSchema>

export const DepartmentSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the department.'),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(100)),
    v.description('The name of the department.'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the department was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the department was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
  ),
})

export type Department = v.InferOutput<typeof DepartmentSchema>

export const ErrorSchema = v.object({
  code: v.pipe(v.pipe(v.number(), v.integer()), v.description('The error code.')),
  message: v.pipe(v.string(), v.description('The description of the error.')),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorWithIdSchema = v.object({
  error_id: v.pipe(
    v.string(),
    v.description('The ID of the specific error instance. Used for traceability.'),
  ),
  code: v.pipe(v.pipe(v.number(), v.integer()), v.description('The error code.')),
  message: v.pipe(v.string(), v.description('The description of the error.')),
})

export type ErrorWithId = v.InferOutput<typeof ErrorWithIdSchema>

export const ErrorWithStatusSchema = v.pipe(
  v.object({
    status: v.pipe(v.pipe(v.number(), v.integer()), v.description('The error code.')),
    message: v.pipe(v.string(), v.description('The description of the error.')),
  }),
  v.description('Error returning a status instead of code.'),
)

export type ErrorWithStatus = v.InferOutput<typeof ErrorWithStatusSchema>

export const ErrorUnauthorizedSchema = v.pipe(
  ErrorWithStatusSchema,
  v.description(
    'Unauthorised\n\nReturned, for example, when the credentials you used to make the request are invalid.\nFor more information, see the **Authorization** section.',
  ),
)

export type ErrorUnauthorized = v.InferOutput<typeof ErrorUnauthorizedSchema>

export const ErrorUnprocessableEntitySchema = v.pipe(
  v.object({
    code: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('The error code.'))),
    message: v.pipe(v.string(), v.description('The description of the error.')),
  }),
  v.description(
    'Unprocessable entity\n\nReturned, for example, when you try to modify a resource which is not a in state that would allow for modifications, e.g. a card invitation in state `failed`.',
  ),
)

export type ErrorUnprocessableEntity = v.InferOutput<typeof ErrorUnprocessableEntitySchema>

export const ExchangePartFromSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the account to sell currency from.'),
    ),
    currency: CurrencySchema,
    amount: v.optional(
      v.pipe(
        v.number(),
        v.description('The amount of currency.\nSpecify **only** if you want to sell currency.'),
      ),
    ),
  }),
  v.description('The details of the currency to exchange from.'),
)

export type ExchangePartFrom = v.InferOutput<typeof ExchangePartFromSchema>

export const ExchangePartToSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the account to receive exchanged currency into.'),
    ),
    currency: CurrencySchema,
    amount: v.optional(
      v.pipe(
        v.number(),
        v.description('The amount of currency.\nSpecify **only** if you want to buy currency.'),
      ),
    ),
  }),
  v.description('The details of the currency to exchange to.'),
)

export type ExchangePartTo = v.InferOutput<typeof ExchangePartToSchema>

export const FeeSchema = v.partial(
  v.object({
    amount: v.pipe(v.number(), v.description('The fee amount.')),
    currency: CurrencySchema,
  }),
)

export type Fee = v.InferOutput<typeof FeeSchema>

export const ExchangeRateResponseSchema = v.object({
  from: v.pipe(AmountWithCurrencySchema, v.description('The money to sell.')),
  to: v.pipe(AmountWithCurrencySchema, v.description('The money to receive.')),
  rate: v.pipe(v.number(), v.description('The proposed exchange rate.')),
  fee: v.pipe(FeeSchema, v.description('The expected fee for the transaction.')),
  rate_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date of the proposed exchange rate in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
  ),
})

export type ExchangeRateResponse = v.InferOutput<typeof ExchangeRateResponseSchema>

export const ExchangeReasonSchema = v.object({
  code: v.pipe(
    v.picklist([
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
    ]),
    v.description('Category code of the reason for the exchange.'),
  ),
  name: v.pipe(v.string(), v.description('Category name of the reason for the exchange.')),
})

export type ExchangeReason = v.InferOutput<typeof ExchangeReasonSchema>

export const ExchangeReasonsSchema = v.pipe(
  v.array(ExchangeReasonSchema),
  v.description('The list of available exchange reasons.'),
  v.metadata({
    examples: [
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
  }),
)

export type ExchangeReasons = v.InferOutput<typeof ExchangeReasonsSchema>

export const ExchangeReasonCodeSchema = v.pipe(
  v.string(),
  v.description(
    'The reason code for the exchange.\nDepending on the country and the amount of funds to be exchanged, you might be required to provide an exchange reason. \nYou can check available reason codes with the [`GET /exchange-reasons` operation](https://developer.revolut.com/docs/api/business#get-exchange-reasons).\n\nIf an exchange reason is not required, this field is ignored.',
  ),
  v.metadata({ examples: ['fund_transfer_and_intracompany_payment'] }),
)

export type ExchangeReasonCode = v.InferOutput<typeof ExchangeReasonCodeSchema>

export const ExchangeRequestSchema = v.pipe(
  v.object({
    from: ExchangePartFromSchema,
    to: ExchangePartToSchema,
    reference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The reference for the exchange transaction, provided by you.\nIt helps you to identify the transaction if you want to look it up later.',
        ),
      ),
    ),
    request_id: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(40)),
      v.description(
        'The ID of the request, provided by you.\nIt helps you identify the transaction in your system.\n\n:::warning\nTo ensure that an exchange transaction is not processed multiple times if there are network or system errors,\nthe same `request_id` should be used for requests related to the same transaction.\n:::',
      ),
    ),
    exchange_reason_code: v.optional(ExchangeReasonCodeSchema),
  }),
  v.description('The exchange information.'),
)

export type ExchangeRequest = v.InferOutput<typeof ExchangeRequestSchema>

export const TransactionStateSchema = v.pipe(
  v.picklist(['created', 'pending', 'completed', 'declined', 'failed', 'reverted']),
  v.description(
    "Indicates the transaction state.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | The transaction has been created and is either processed asynchronously or scheduled for a later time. |\n| **`pending`** | The transaction is pending until it's being processed. If the transfer is made between Revolut accounts, this state is skipped and the transaction is executed instantly. |\n| **`completed`** | The transaction was successful. |\n| **`declined`** | The transaction was unsuccessful. This can happen for a variety of reasons, for example, insufficient account balance, wrong receiver information, etc. |\n| **`failed`** | The transaction was unsuccessful. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc. |\n| **`reverted`** | The transaction was reverted. This can happen for a variety of reasons, for example, the receiver being inaccessible. |",
  ),
)

export type TransactionState = v.InferOutput<typeof TransactionStateSchema>

export const ExchangeResponseSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the created transaction.'),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the transaction. For money exchange, it is `exchange`.'),
    ),
    reason_code: v.pipe(
      v.string(),
      v.description(
        'The reason why the transaction was failed or declined.\n\nPresent only when the `state` parameter of the transaction is `declined` or `failed`.',
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    ),
    completed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    ),
    state: TransactionStateSchema,
  }),
)

export type ExchangeResponse = v.InferOutput<typeof ExchangeResponseSchema>

export const ExpenseStateSchema = v.pipe(
  v.picklist([
    'missing_info',
    'awaiting_review',
    'rejected',
    'pending_reimbursement',
    'refund_requested',
    'refunded',
    'approved',
    'reverted',
  ]),
  v.description(
    "Indicates the state of the expense.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`missing_info`** | The expense is missing some required information. This is the initial state of the expense when it's first created. Once the missing information is provided, the expense is ready to be submitted. |\n| **`awaiting_review`** | The expense is awaiting approval before it can be completed. The approver can approve, reject, or request repayment for the expense. It is also possible for the submitter to undo the submission at this stage. |\n| **`rejected`** | The expense has been rejected by the approver. The expense submitter (typically, the payer) should fix the issue that was the reason for the rejection and resubmit the expense. |\n| **`pending_reimbursement`** | The reimbursement request has been approved, and the expense is awaiting reimbursement. This state is possible for reimbursements (transaction type = `External`). |\n| **`refund_requested`** | The expense has been rejected and repayment has been requested.* This state is possible for card transactions. It indicates that following the review, the approver rejected the expense and requested that it be paid back to the business account. This can happen, for example, if an employee accidentally makes a personal purchase with their business card. Once the money has been returned, the **admin** can mark this expense as repaid. |\n| **`refunded`** | The expense has been repaid.* This state indicates that the admin has marked the expense as repaid. |\n| **`approved`** | The expense has been approved and is now completed.* |\n| **`reverted`** | The expense has been reverted. This status indicates that the transaction related to the expense has been reverted. In such a case, the expense status is automatically set to `reverted`, and the expense is completed. This can happen, for example, when the transaction has been reverted by the merchant. |\n\n_*Additionally, if an admin has previously approved the expense, marked it as repaid/completed, or requested repayment, they can revert their decision.\nIn such a case, the expense goes back to the initial `missing_info` state._\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses#expense-state).",
  ),
)

export type ExpenseState = v.InferOutput<typeof ExpenseStateSchema>

export const ExpenseTransactionTypeSchema = v.pipe(
  v.picklist([
    'atm',
    'card_payment',
    'fee',
    'transfer',
    'external',
    'mileage_reimbursement',
    'rev_payment',
  ]),
  v.description(
    'The type of the [transaction](https://developer.revolut.com/docs/api/business#get-transaction) related to the expense.',
  ),
)

export type ExpenseTransactionType = v.InferOutput<typeof ExpenseTransactionTypeSchema>

export const LabelGroupSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.description('The name of the selected label.'),
        v.metadata({ examples: ['HR'] }),
      ),
    ),
    v.length(1),
  ),
  v.description(
    'A label group with the selected label from that group.\n\nFor example, you might have a label group called **Department**, and the label you select from that group might be **HR**: `"Department": [ "HR" ]`.',
  ),
  v.metadata({ examples: [['HR']] }),
)

export type LabelGroup = v.InferOutput<typeof LabelGroupSchema>

export const TaxRateSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the tax rate.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
      v.description('The name of the tax.'),
    ),
    percentage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description(
          'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.',
        ),
      ),
    ),
  }),
  v.description(
    'The [tax rate](https://developer.revolut.com/docs/api/business#delete-tax-rate) applied to the expense split.',
  ),
)

export type TaxRate = v.InferOutput<typeof TaxRateSchema>

export const ExpenseSplitSchema = v.object({
  amount: v.pipe(
    v.partial(v.object({ amount: AmountSchema, currency: CurrencySchema })),
    v.description('The original amount of the expense split.'),
  ),
  category: CategorySchema,
  labels: v.pipe(
    v.record(v.string(), LabelGroupSchema),
    v.description(
      ':::note\nThis field replaces the expense-level `labels` field, which is now deprecated.\nDuring the deprecation period, the labels are filled as follows:\n- For expenses created before the migration, the expense-level label is copied to all splits of the expense.\n- For new expenses, the labels are set at the split level, and the expense-level label is populated with the first label from the first split.\n:::\n\nThe [labels](https://developer.revolut.com/docs/api/business#delete-label) assigned to the split, organised in groups.\n\nYou can have up to 5 label groups, with max. 1 label per group.\nEach split can have a different set of labels.\n\nThe labels are provided as an object, where each key is the name of a label group, and each value is a single-element array containing the selected label from that group.\n\nThis field is always returned, but it can be an empty object (`{}`) when the split has no labels.',
    ),
    v.metadata({ examples: [{ 'Office supplies': ['Photocopying'] }] }),
  ),
  tax_rate: TaxRateSchema,
})

export type ExpenseSplit = v.InferOutput<typeof ExpenseSplitSchema>

export const ExpenseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the expense.'),
  ),
  state: ExpenseStateSchema,
  transaction_type: ExpenseTransactionTypeSchema,
  description: v.optional(v.pipe(v.string(), v.description('The description of the expense.'))),
  submitted_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time the expense was submitted in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    ),
  ),
  completed_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time the expense was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    ),
  ),
  payer: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the [team member](https://developer.revolut.com/docs/api/business#delete-team-member) who made the transaction, refund request, or ATM withdrawal, or the name of the business if the related transaction is of type `fee`.',
      ),
    ),
  ),
  merchant: v.optional(v.pipe(v.string(), v.description('The name of the merchant.'))),
  transaction_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ID of the [transaction](https://developer.revolut.com/docs/api/business#get-transaction) related to the expense. Not available for transactions of type `external`.',
      ),
    ),
  ),
  expense_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      "The expense data depends on the type of the expense and whether it has been completed.\n\nTypically, it's the date and time of the expense [transaction](https://developer.revolut.com/docs/api/business#get-transaction) in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n- If the transaction related to the expense is completed, it is the date and time of its completion ([`completed_at`](https://developer.revolut.com/docs/api/business#get-transaction#response)).\n- Otherwise, it is the date and time of its creation ([`created_at`](https://developer.revolut.com/docs/api/business#get-transaction#response)).\n\nFor reimbursements, it's the payment date provided in the reimbursement request.",
    ),
  ),
  labels: v.pipe(
    v.record(v.string(), LabelGroupSchema),
    v.description(
      ':::warning [Deprecated]\nThis field is deprecated.\nLabels are now assigned per split and returned in `splits[].labels`.\nDuring the deprecation period, this field is still returned for backwards compatibility, and the labels are filled as follows:\n- For expenses created before the migration, the expense-level label is copied to all splits of the expense.\n- For new expenses, the labels are set at the split level, and the expense-level label is populated with the label from the first split.\nThis field will be removed in a future release.\n:::\n\nThe [labels](https://developer.revolut.com/docs/api/business#delete-label) added to the expense, organised in groups.\n\nYou can have up to 5 label groups, with max. 1 label per group.\n\nThe labels are provided as an object, where each key is the name of a label group, and each value is a single-element array containing the selected label from that group.\n\nThis field is always returned, but it can be an empty object (`{}`) if no label is assigned.',
    ),
    v.metadata({
      examples: [{ 'Office supplies': ['Photocopying'], Department: ['HR'] }],
      deprecated: true,
    }),
  ),
  splits: v.pipe(
    v.array(ExpenseSplitSchema),
    v.description(
      'The splits of the expense.\n\nA single expense can be divided into multiple parts (splits), for example, to allocate different portions of the expense to different categories.',
    ),
  ),
  receipt_ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description('The IDs of the receipts related to the expense.'),
  ),
  spent_amount: v.pipe(
    v.object({ amount: AmountSchema, currency: CurrencySchema }),
    v.description(
      'The expense amount in billed currency.\n\nIf the expense involves FX, this currency can differ from the currency of the splits.',
    ),
  ),
})

export type Expense = v.InferOutput<typeof ExpenseSchema>

export const ExpensesSchema = v.array(ExpenseSchema)

export type Expenses = v.InferOutput<typeof ExpensesSchema>

export const IndicativeQuoteEstimatedArrivalSchema = v.pipe(
  v.object({
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The estimated arrival date provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    ),
    speed: v.pipe(
      v.picklist(['instant', 'in_seconds', 'today', 'tomorrow', 'by_date']),
      v.description(
        'The expected speed of the transfer.\n\nPossible values are:\n| Value | Description |\n| --- | --- |\n| **`instant`** | The funds are expected to reach the recipient **immediately** after the transfer is created. |\n| **`in_seconds`** | The funds are expected to reach the recipient **within 5 minutes** after the transfer is created. |\n| **`today`** | The funds are expected to reach the recipient by the end of the **same day** the transfer is created. |\n| **`tomorrow`** | The funds are expected to reach the recipient by the end of the **day after** the transfer is created. |\n| **`by_date`** | The funds are expected to reach the recipient by the end of the **day specified** in the `date` parameter. |',
      ),
    ),
  }),
  v.description(
    'Estimated time and speed of funds arrival in relation to the current date and time.\nPresent if such information is available.',
  ),
)

export type IndicativeQuoteEstimatedArrival = v.InferOutput<
  typeof IndicativeQuoteEstimatedArrivalSchema
>

export const SimpleFeeSchema = v.pipe(
  v.object({
    amount: v.pipe(v.number(), v.description('Fee amount in major units.')),
    currency: CurrencySchema,
  }),
  v.description('A specific fee component.'),
)

export type SimpleFee = v.InferOutput<typeof SimpleFeeSchema>

export const IndicativeQuoteFeeBreakdownSchema = v.pipe(
  v.partial(v.object({ transfer_fee: SimpleFeeSchema, exchange_fee: SimpleFeeSchema })),
  v.description(
    'Breakdown of transfer and exchange fees.\n\nWhen the total `fee` is zero, this field is omitted from the response.',
  ),
)

export type IndicativeQuoteFeeBreakdown = v.InferOutput<typeof IndicativeQuoteFeeBreakdownSchema>

export const IndicativeQuoteFeeSchema = v.pipe(
  v.object({
    amount: v.pipe(v.number(), v.description('Fee amount in major units.')),
    currency: CurrencySchema,
    breakdown: v.optional(IndicativeQuoteFeeBreakdownSchema),
  }),
  v.description('Details of the total fee for the transfer.'),
)

export type IndicativeQuoteFee = v.InferOutput<typeof IndicativeQuoteFeeSchema>

export const IndicativeQuoteRequestSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the account from which the transfer will be made.'),
    ),
    receiver: PaymentReceiverSchema,
    amount: v.pipe(v.number(), v.description('The transfer amount in major units.')),
    currency: CurrencySchema,
    charge_bearer: v.optional(ChargeBearerSchema),
    transfer_reason_code: v.optional(TransferReasonCodeSchema),
    exchange_reason_code: v.optional(ExchangeReasonCodeSchema),
  }),
  v.description('The request details for an indicative quote.'),
)

export type IndicativeQuoteRequest = v.InferOutput<typeof IndicativeQuoteRequestSchema>

export const MoneySchema = v.pipe(
  v.object({
    amount: v.pipe(v.number(), v.description('Amount in major units.')),
    currency: CurrencySchema,
  }),
  v.description('A monetary amount and its associated currency.'),
)

export type Money = v.InferOutput<typeof MoneySchema>

export const IndicativeQuoteResponseSchema = v.pipe(
  v.object({
    amount: v.pipe(
      MoneySchema,
      v.description('Amount the recipient receives before fees are deducted, in major units.'),
    ),
    fee: v.pipe(
      IndicativeQuoteFeeSchema,
      v.description('Total fee for the transfer (in source or target currency).'),
    ),
    estimated_total: v.pipe(
      MoneySchema,
      v.description("Total amount of money which will be charged on the sender's account."),
    ),
    estimated_exchange_rate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Exchange rate for the transfer.\n\nFor same-currency transfers, this field is omitted from the response.',
        ),
      ),
    ),
    estimated_amount_after_exchange: v.optional(
      v.pipe(
        MoneySchema,
        v.description(
          "Amount of the money converted to the sender's currency.\n\nFor same-currency transfers, this field is omitted from the response.",
        ),
      ),
    ),
    estimated_arrival: v.optional(IndicativeQuoteEstimatedArrivalSchema),
    warnings: v.optional(
      v.pipe(
        v.array(v.literal('volatile_fx_rate')),
        v.description(
          'Potential warnings regarding the quote:\n\n| Value | Description |\n| --- | --- |\n| **`volatile_fx_rate`** | Returned when the specified FX rate is volatile. |',
        ),
      ),
    ),
  }),
  v.description('The expected processing attributes for a potential transfer.'),
)

export type IndicativeQuoteResponse = v.InferOutput<typeof IndicativeQuoteResponseSchema>

export const LabelGroupResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique ID of the label group.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description('The name of the label group.'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the label group was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the label group was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type LabelGroupResponse = v.InferOutput<typeof LabelGroupResponseSchema>

export const LabelResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique ID of the label.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description('The name of the label.'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the label was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the label was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type LabelResponse = v.InferOutput<typeof LabelResponseSchema>

export const PaymentStateSchema = v.pipe(
  v.picklist([
    'CREATED',
    'PENDING',
    'COMPLETED',
    'REVERTED',
    'DECLINED',
    'CANCELLED',
    'FAILED',
    'DELETED',
  ]),
  v.description('Indicates the state of the transaction.'),
)

export type PaymentState = v.InferOutput<typeof PaymentStateSchema>

export const PaymentInfoSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ID of the payment.\n\nDo not confuse it with the [payment draft ID](https://developer.revolut.com/docs/api/business#get-payment-drafts#response) or [transaction ID](https://developer.revolut.com/docs/api/business#get-transaction).',
      ),
    ),
    amount: AmountWithCurrencySchema,
    currency: v.optional(CurrencySchema),
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the account to pay from.'),
    ),
    receiver: v.optional(PaymentReceiverSchema),
    state: PaymentStateSchema,
    reason: v.optional(v.pipe(v.string(), v.description('The reason for the current state.'))),
    error_message: v.optional(
      v.pipe(v.string(), v.description('The description of the error message.')),
    ),
    current_charge_options: v.pipe(
      v.object({
        from: AmountWithCurrencySchema,
        to: AmountWithCurrencySchema,
        rate: v.optional(v.string()),
        fee: v.optional(AmountWithCurrencySchema),
      }),
      v.description('The explanation of conversion process.'),
    ),
    reference: v.optional(v.pipe(v.string(), v.description('The description of the transaction.'))),
    transfer_reason_code: v.optional(TransferReasonCodeSchema),
  }),
  v.description('The details of the payment draft.'),
)

export type PaymentInfo = v.InferOutput<typeof PaymentInfoSchema>

export const PaymentDraftResponseSchema = v.object({
  scheduled_for: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    ),
  ),
  title: v.optional(v.pipe(v.string(), v.description('The title of the payment draft.'))),
  payments: v.pipe(v.array(PaymentInfoSchema), v.description('The list of payments in the bulk.')),
  source: v.optional(
    v.pipe(
      v.picklist(['api', 'integration', 'email', 'business_app']),
      v.description('The source from which the payment draft was created.'),
    ),
  ),
})

export type PaymentDraftResponse = v.InferOutput<typeof PaymentDraftResponseSchema>

export const PageTokenSchema = v.pipe(
  v.string(),
  v.description(
    'Cursor for the next page. \nUsed for pagination when the total number of results exceeds the maximum number per page.\n\nTo get the next page of results, make a new request and set `page_token` to the `next_page_token` value returned in the previous response.\nOmit this parameter to fetch the first page.\n:::note\nIf there are no more results to fetch, `next_page_token` is not returned in the response.\n:::',
  ),
  v.metadata({
    examples: [
      'MjAyNi0wMS0wMVQwOToxMzoxNS40MDZaN2RhNTFjZGY0LTZiYjctNDRkNi04OWU1LTc2OWEzZGYxZDc5ZA',
    ],
  }),
)

export type PageToken = v.InferOutput<typeof PageTokenSchema>

export const PaymentOrderInfoSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the payment draft.'),
    ),
    scheduled_for: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
        ),
      ),
    ),
    title: v.optional(v.pipe(v.string(), v.description('The title of the payment draft.'))),
    payments_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of payments in the payment draft.'),
    ),
    source: v.optional(
      v.pipe(
        v.picklist(['api', 'integration', 'email', 'business_app']),
        v.description('The source from which the payment draft was created.'),
      ),
    ),
  }),
  v.description('A list of payments.'),
)

export type PaymentOrderInfo = v.InferOutput<typeof PaymentOrderInfoSchema>

export const PaymentDraftsResponseSchema = v.object({
  payment_orders: v.pipe(
    v.array(PaymentOrderInfoSchema),
    v.description("The list of payment drafts that haven't been sent for processing."),
  ),
})

export type PaymentDraftsResponse = v.InferOutput<typeof PaymentDraftsResponseSchema>

export const PaymentRequirementsRequestSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the account from which the transfer will be made.'),
    ),
    receiver: PaymentReceiverSchema,
  }),
  v.description('The request details to evaluate payment requirements.'),
)

export type PaymentRequirementsRequest = v.InferOutput<typeof PaymentRequirementsRequestSchema>

export const PaymentRequirementsFieldRegexSchema = v.pipe(
  v.object({
    pattern: v.pipe(v.string(), v.description('The regex pattern the field value must match.')),
    description: v.pipe(
      v.string(),
      v.description('A human-readable description of the regex constraint.'),
    ),
  }),
  v.description('Regular expression validation rules.'),
)

export type PaymentRequirementsFieldRegex = v.InferOutput<
  typeof PaymentRequirementsFieldRegexSchema
>

export const PaymentRequirementsFieldValidationSchema = v.pipe(
  v.partial(
    v.object({
      min_length: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The minimum allowed character length for the field value.'),
      ),
      max_length: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum allowed character length for the field value.'),
      ),
      regex: PaymentRequirementsFieldRegexSchema,
    }),
  ),
  v.description('Validation rules applied to the field.'),
)

export type PaymentRequirementsFieldValidation = v.InferOutput<
  typeof PaymentRequirementsFieldValidationSchema
>

export const PaymentRequirementsFieldOptionSchema = v.pipe(
  v.object({
    value: v.pipe(v.string(), v.description('The accepted value to be passed to the API.')),
    default: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates the default option for the field if there is one.'),
      ),
    ),
  }),
  v.description('An allowed value option for the field.'),
)

export type PaymentRequirementsFieldOption = v.InferOutput<
  typeof PaymentRequirementsFieldOptionSchema
>

export const PaymentRequirementsFieldSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the field to be provided in the [`/pay` endpoint](https://developer.revolut.com/docs/business#create-payment) request body.\nMatches the field names in the `/pay` endpoint exactly.\n\nE.g. `reference`, `charge_bearer`, `transfer_reason_code`, `exchange_reason_code`, `fiscal_code`.\n\nUniversally required fields (such as `amount`, `account_id`, `receiver`, and `request_id`) are always required and are intentionally excluded from this response.\nFor field descriptions, see the [`/pay` endpoint](https://developer.revolut.com/docs/business#create-payment) request body.',
      ),
    ),
    required: v.pipe(
      v.boolean(),
      v.description('Indicates whether this field must be provided for the given transfer.'),
    ),
    validation: v.optional(PaymentRequirementsFieldValidationSchema),
    options: v.optional(
      v.pipe(
        v.array(PaymentRequirementsFieldOptionSchema),
        v.description(
          'A list of allowed values for the field (enum).\nIf provided, the field value must be one of these options.',
        ),
      ),
    ),
  }),
  v.description('Represents a contextual field and its rules.'),
)

export type PaymentRequirementsField = v.InferOutput<typeof PaymentRequirementsFieldSchema>

export const PaymentRequirementsResponseSchema = v.pipe(
  v.object({
    fields: v.pipe(
      v.array(PaymentRequirementsFieldSchema),
      v.description(
        'A list of applicable and conditionally required fields for the specific payment context.',
      ),
    ),
  }),
  v.description('The response containing applicable payment fields and their validation rules.'),
)

export type PaymentRequirementsResponse = v.InferOutput<typeof PaymentRequirementsResponseSchema>

export const PayoutLinkStateSchema = v.pipe(
  v.picklist([
    'created',
    'failed',
    'awaiting',
    'active',
    'expired',
    'cancelled',
    'processing',
    'processed',
  ]),
  v.description(
    "The state that the payout link is in.\nPossible states are:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | The payout link has been created, but the amount has not yet been [blocked](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links#sender-link-generation). |\n| **`failed`** | The payout link couldn't be generated due to a failure during transaction booking. |\n| **`awaiting`** | The payout link is awaiting approval. |\n| **`active`** | The payout link can be redeemed. |\n| **`expired`** | The payout link cannot be redeemed because it wasn't claimed before its expiry date. |\n| **`cancelled`** | The payout link cannot be redeemed because it was cancelled. |\n| **`processing`** | The payout link has been redeemed and is being processed. |\n| **`processed`** | The payout link has been redeemed and the money has been transferred to the recipient. |",
  ),
)

export type PayoutLinkState = v.InferOutput<typeof PayoutLinkStateSchema>

export const PayoutLinkExpiryDateSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    'now + 7 days',
  ),
  v.description(
    "The date and time after which the payout link expires in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).\nIf the recipient doesn't claim the money before then, the payout link expires and is no longer available.\n\nThe default and maximum value is the date and time of creating the link + 7 days.",
  ),
  v.metadata({ examples: ['2023‐07‐20T15:09:24Z'] }),
)

export type PayoutLinkExpiryDate = v.InferOutput<typeof PayoutLinkExpiryDateSchema>

export const PayoutLinkReferenceSchema = v.pipe(
  v.string(),
  v.description('The reference for the payout transaction, provided by the sender.'),
  v.metadata({ examples: ['Rent'] }),
)

export type PayoutLinkReference = v.InferOutput<typeof PayoutLinkReferenceSchema>

export const PayoutLinkInitialPropsSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the payout link.'),
  ),
  state: PayoutLinkStateSchema,
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the payout link was created in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).',
    ),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the payout link was last updated in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).',
    ),
  ),
  counterparty_name: PayoutLinkCounterpartyNameSchema,
  save_counterparty: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "Indicates whether you chose to save the recipient as your counterparty upon link claim. \nIf `false` then the counterparty will not show up on your counterparties list, for example, when you [retrieve your counterparties](https://developer.revolut.com/docs/api/business#get-counterparties). \nHowever, you can still [retrieve this counterparty by its ID](https://developer.revolut.com/docs/api/business#get-counterparty).\n\nIf you didn't choose to save the counterparty on link creation, you can still do it from your transactions list in the Business app.",
    ),
  ),
  request_id: PayoutLinkRequestIdSchema,
  expiry_date: v.optional(PayoutLinkExpiryDateSchema),
  payout_methods: PayoutLinkPayoutMethodsSchema,
  account_id: PayoutLinkAccountIdSchema,
  amount: PayoutLinkAmountSchema,
  currency: CurrencySchema,
  url: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The URL of the payout link. Returned only for active payout links.'),
    ),
  ),
  reference: PayoutLinkReferenceSchema,
  transfer_reason_code: v.optional(TransferReasonCodeSchema),
})

export type PayoutLinkInitialProps = v.InferOutput<typeof PayoutLinkInitialPropsSchema>

export const PayoutLinkAdditionalPropsSchema = v.partial(
  v.object({
    counterparty_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "The ID of the counterparty created based on the recipient's details. \n\n:::note\nBy default, the newly created counterparty is hidden from your counterparties list. \n\nTo automatically save it when the link is claimed, pass the `save_counterparty` parameter set to `true`. \n\nAlternatively, you can add the recipient to your counterparties later from the list of transactions in the Business app.\n:::",
      ),
    ),
    transaction_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ID of the created transaction. Returned only if the payout has been claimed.',
      ),
    ),
    cancellation_reason: v.pipe(
      v.literal('too_many_name_check_attempts'),
      v.description('The reason for which the payout link was cancelled.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type PayoutLinkAdditionalProps = v.InferOutput<typeof PayoutLinkAdditionalPropsSchema>

export const PayoutLinkSchema = v.intersect([
  PayoutLinkInitialPropsSchema,
  PayoutLinkAdditionalPropsSchema,
])

export type PayoutLink = v.InferOutput<typeof PayoutLinkSchema>

export const PayoutLinksSchema = v.pipe(
  v.array(PayoutLinkSchema),
  v.description('A list of payout links'),
)

export type PayoutLinks = v.InferOutput<typeof PayoutLinksSchema>

export const ResourceCreatedResponseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the created resource.'),
      ),
    }),
  ),
  v.description('Successfully created resource.'),
)

export type ResourceCreatedResponse = v.InferOutput<typeof ResourceCreatedResponseSchema>

export const RoleSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('The ID of the role. This can be a UUID or other default role such as `OWNER`.'),
  ),
  name: v.pipe(v.string(), v.description('The name of the role.')),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the role was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the role was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
  ),
})

export type Role = v.InferOutput<typeof RoleSchema>

export const TaxRateResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique ID of the tax rate.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
    v.description('The name of the tax.'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the tax rate was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the tax rate was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
    v.metadata({ readOnly: true }),
  ),
  percentage: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-100), v.maxValue(100)),
      v.description(
        'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.\n\n:::note\nYou cannot create negative tax rates manually. \nHowever, negative tax rates might be synced from your accounting software, if integrated. \n:::',
      ),
    ),
  ),
})

export type TaxRateResponse = v.InferOutput<typeof TaxRateResponseSchema>

export const TeamMemberStateSchema = v.pipe(
  v.picklist(['created', 'confirmed', 'waiting', 'active', 'locked', 'disabled']),
  v.description('The state that the team member is in.'),
)

export type TeamMemberState = v.InferOutput<typeof TeamMemberStateSchema>

export const TeamMemberSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the team member.'),
  ),
  email: v.pipe(v.pipe(v.string(), v.email()), v.description('The email of the team member.')),
  first_name: v.optional(v.pipe(v.string(), v.description("The team member's first name."))),
  last_name: v.optional(v.pipe(v.string(), v.description("The team member's last name."))),
  state: TeamMemberStateSchema,
  role_id: v.pipe(
    v.string(),
    v.description(
      "The ID of the team member's [role](https://developer.revolut.com/docs/api/business#get-roles). This can be a UUID or other default role such as `Owner`.",
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the team member was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the team member was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
  ),
  department_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ID of the [department](https://developer.revolut.com/docs/api/business#get-departments) the team member is assigned to.',
      ),
    ),
  ),
  manager_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("The ID of the team member's manager."),
    ),
  ),
})

export type TeamMember = v.InferOutput<typeof TeamMemberSchema>

export const TransactionTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Indicates the transaction type.'),
)

export type TransactionType = v.InferOutput<typeof TransactionTypeSchema>

export const TransactionMerchantSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the merchant.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the merchant. If `full_name` is available and merchant mapping applies, this is the cleaned, mapped name.',
        ),
        v.metadata({ examples: ['Acme Corp.'] }),
      ),
      full_name: v.pipe(
        v.string(),
        v.description('The original merchant name supplied by the card network.'),
        v.metadata({ examples: ['ACME*1234MN1HA2'] }),
      ),
      city: v.pipe(v.string(), v.description('The city of the merchant.')),
      category_code: v.pipe(v.string(), v.description('The category code of the merchant.')),
      country: CountryCodeMerchantSchema,
    }),
  ),
  v.description('The information about the merchant (only for card transactions).'),
)

export type TransactionMerchant = v.InferOutput<typeof TransactionMerchantSchema>

export const TransactionCounterpartyAccountTypeSchema = v.pipe(
  v.picklist(['self', 'revolut', 'external']),
  v.description('Indicates the type of the account.'),
)

export type TransactionCounterpartyAccountType = v.InferOutput<
  typeof TransactionCounterpartyAccountTypeSchema
>

export const TransactionCounterpartySchema = v.object({
  account_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the counterparty account.'),
    ),
  ),
  account_type: TransactionCounterpartyAccountTypeSchema,
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the counterparty.'),
    ),
  ),
})

export type TransactionCounterparty = v.InferOutput<typeof TransactionCounterpartySchema>

export const TransactionLegSchema = v.pipe(
  v.object({
    leg_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the leg.'),
    ),
    amount: v.pipe(v.number(), v.description('The amount of the transaction.')),
    fee: v.optional(v.pipe(v.number(), v.description('The amount of the transaction fee.'))),
    currency: CurrencySchema,
    bill_amount: v.optional(
      v.pipe(v.number(), v.description('The billing amount for cross-currency payments.')),
    ),
    bill_currency: v.optional(CurrencySchema),
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the account that the transaction is associated with.'),
    ),
    counterparty: v.optional(TransactionCounterpartySchema),
    description: v.optional(v.pipe(v.string(), v.description('The transaction leg purpose.'))),
    balance: v.optional(
      v.pipe(
        v.number(),
        v.description('The total balance of the account that the transaction is associated with.'),
      ),
    ),
  }),
  v.description(
    'The legs of the transaction:\n- For transactions between your Revolut accounts, there can be 2 legs, for example, an internal transfer made out of the BGP account and into the EUR account.\n- For transactions in other cases, there is only 1 leg.',
  ),
)

export type TransactionLeg = v.InferOutput<typeof TransactionLegSchema>

export const TransactionCardSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the card.'),
      ),
      card_number: v.pipe(v.string(), v.description('The masked card number.')),
      first_name: v.pipe(v.string(), v.description('The first name of the cardholder.')),
      last_name: v.pipe(v.string(), v.description('The last name of the cardholder.')),
      phone: v.pipe(
        v.string(),
        v.description(
          'The phone number of the cardholder in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
        ),
      ),
      references: v.pipe(
        v.pipe(v.array(CardReferenceSchema), v.minLength(1), v.maxLength(5)),
        v.description(
          'Card references ([`references`](https://developer.revolut.com/docs/api/business#get-card#response)).\n\n:::note\nThese are the references that were assigned to the card at the time the transaction was made.\nAny [update](https://developer.revolut.com/docs/api/business#update-card-references) to card references does not affect existing transactions.\n:::',
        ),
      ),
    }),
  ),
  v.description('The details of the card associated with the transaction.'),
)

export type TransactionCard = v.InferOutput<typeof TransactionCardSchema>

export const TransactionSchema = v.object({
  id: v.pipe(v.string(), v.description('The ID of the transaction.')),
  type: TransactionTypeSchema,
  request_id: v.optional(
    v.pipe(v.string(), v.description('The request ID that you provided previously.')),
  ),
  state: TransactionStateSchema,
  reason_code: v.optional(
    v.pipe(
      v.string(),
      v.description('The reason code when the transaction `state` is `declined` or `failed`.'),
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the transaction was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
  ),
  completed_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. \nThis is required when the transaction `state` is `completed`.',
      ),
    ),
  ),
  scheduled_for: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The scheduled date of the payment, if applicable.\nProvided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    ),
  ),
  related_transaction_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ID of the original transaction to which this transaction is related. \nReturned, for example, when this transaction is a refund of the related transaction, or for transactions related to cashback.',
      ),
    ),
  ),
  merchant: v.optional(TransactionMerchantSchema),
  reference: v.optional(v.pipe(v.string(), v.description('The payment reference.'))),
  legs: v.pipe(
    v.array(TransactionLegSchema),
    v.description(
      'The legs of the transaction:\n- For transactions between your Revolut accounts, there can be 2 legs, for example, an internal transfer made out of the GBP account and into the EUR account.\n- For transactions in other cases, there is only 1 leg.',
    ),
  ),
  card: v.optional(TransactionCardSchema),
  auth_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The authorization code from the card network.\nReturned for card transactions when the authorization code is available.',
      ),
    ),
  ),
})

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const TransactionsSchema = v.array(TransactionSchema)

export type Transactions = v.InferOutput<typeof TransactionsSchema>

export const TransactionPaymentRequestSchema = v.object({
  request_id: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(40)),
    v.description(
      'A unique identifier for the transaction, provided by you.  \nThis is used for idempotency to prevent duplicate payments. \nThere are no strict format requirements, but we recommend using UUID v4 values.\n\n:::tip[Retrying requests safely with idempotency]\nIf you do not receive a response (for example, due to a network error or timeout), you can safely retry the request using the same `request_id`. \n\nIf a transaction with the same `request_id` was already created, the API will not create a duplicate transaction.\n\n:::warning[Idempotency expiry]\nIdempotency checks apply only to transactions created **within the last 2 weeks**. \nReusing a `request_id` **after this period** may result in a **new transaction being created**.\n:::',
    ),
  ),
  account_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the account that you send the funds from.'),
  ),
  receiver: PaymentReceiverSchema,
  amount: v.pipe(v.number(), v.description('The amount to transfer.')),
  currency: CurrencySchema,
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(140)),
      v.description(
        'The reference for the payment.\n\n- For **BRL**/**KRW**/**VND**/**COP**/**LKR**/**CLP**/**NPR** company transfers, and all **INR** transfers:\n          \n  This field must specify the commercial invoice number.\n\n- For other corridors:\n\n  A piece of text or number you provide to help identify what the payment relates to.\n  It can be used, for example, for reconciliation or tracking purposes.\n\n  You might include an invoice number, account or transaction ID, or any other reference meaningful to you.\n\nIf the provided reference is longer than 140 characters, it will be truncated.\nNote that some recipient banks might truncate the reference even further.',
      ),
    ),
  ),
  charge_bearer: v.optional(ChargeBearerSchema),
  transfer_reason_code: v.optional(TransferReasonCodeSchema),
  exchange_reason_code: v.optional(ExchangeReasonCodeSchema),
  fiscal_code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.maxCodePoints(50)),
      v.description(
        "Fiscal code of the payer, required for payments to Romanian tax authority beneficiaries (counterparty BIC: `TREZROBUXXX`).\n\nThe business's own tax identification number (TIN) is attached automatically from the business profile.",
      ),
      v.metadata({ examples: ['RO12345678'] }),
    ),
  ),
  name_validation_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The identifier returned by a preceding [account name validation (CoP)](https://developer.revolut.com/docs/api/business#validate-account-name) check.\n\nPass this to link the CoP check to the payment, preventing rate-limiting issues in regions like Romania, where CoP queries are limited to 3 per 24 hours without an initiated payment.',
      ),
      v.metadata({ examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'] }),
    ),
  ),
})

export type TransactionPaymentRequest = v.InferOutput<typeof TransactionPaymentRequestSchema>

export const TransferReasonSchema = v.object({
  country: CountryCodeSchema,
  currency: CurrencySchema,
  code: v.pipe(
    v.picklist([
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
    ]),
    v.description('Category name of the transfer reason.'),
  ),
  description: v.pipe(v.string(), v.description('The description of the given transfer reason.')),
})

export type TransferReason = v.InferOutput<typeof TransferReasonSchema>

export const TransferReasonsSchema = v.array(TransferReasonSchema)

export type TransferReasons = v.InferOutput<typeof TransferReasonsSchema>

export const TransferRequestSchema = v.pipe(
  v.object({
    request_id: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(40)),
      v.description(
        'The ID of the request, provided by you.\nIt helps you identify the transaction in your system.\n\n:::warning\nTo ensure that a transfer is not processed multiple times if there are network or system errors,\nthe same `request_id` should be used for requests related to the same transfer.\n:::',
      ),
    ),
    source_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the source account that you transfer the funds from.'),
    ),
    target_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the target account that you transfer the funds to.'),
    ),
    amount: v.pipe(v.number(), v.description('The amount of the funds to be transferred.')),
    currency: CurrencySchema,
    reference: v.optional(
      v.pipe(v.string(), v.description('The reference for the funds transfer.')),
    ),
  }),
  v.description('Transfer the funds between accounts of the business in the same currency.'),
)

export type TransferRequest = v.InferOutput<typeof TransferRequestSchema>

export const TransferResponseSchema = v.object({
  id: v.pipe(v.string(), v.description('The ID of the transaction created.')),
  state: TransactionStateSchema,
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
  ),
  completed_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    ),
  ),
})

export type TransferResponse = v.InferOutput<typeof TransferResponseSchema>

export const UpdateAccountingCategoryRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(60)),
          v.description('The new full name for the accounting category.'),
          v.metadata({ examples: ['Work From Home equipment'] }),
        ),
        code: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('The new code name for the accounting category.'),
          v.metadata({ examples: ['WFH'] }),
        ),
        default_tax_rate_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'The ID of the new default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
          ),
          v.metadata({ examples: ['f93f6c3e-bf95-4b58-bfcd-e642c4fc098e'] }),
        ),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description('The new settings for the accounting category.'),
)

export type UpdateAccountingCategoryRequest = v.InferOutput<
  typeof UpdateAccountingCategoryRequestSchema
>

export const UpdateDraftPaymentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        receiver: PaymentReceiverSchema,
        amount: v.pipe(
          v.pipe(v.number(), v.gtValue(0)),
          v.description('The amount of the payment.'),
        ),
        currency: CurrencySchema,
        reference: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.',
          ),
        ),
        charge_bearer: v.pipe(
          v.nullable(v.picklist(['shared', 'debtor'])),
          v.description(
            'The party that should bear the transaction fees related to the selected transaction route if applied.\n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |',
          ),
        ),
        transfer_reason_code: TransferReasonCodeSchema,
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description('The updated details of a single payment in a payment draft.'),
)

export type UpdateDraftPaymentRequest = v.InferOutput<typeof UpdateDraftPaymentRequestSchema>

export const UpdateLabelGroupRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description('The new name for the label group.'),
    ),
  }),
  v.description('The new name for the label group.'),
)

export type UpdateLabelGroupRequest = v.InferOutput<typeof UpdateLabelGroupRequestSchema>

export const UpdateLabelRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description('The new name for the label.'),
    ),
  }),
  v.description('The new name for the label.'),
)

export type UpdateLabelRequest = v.InferOutput<typeof UpdateLabelRequestSchema>

export const UpdatePaymentDraftRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        title: v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
          v.description('The title of the payment draft. To clear the title, provide `null`.'),
        ),
        schedule_for: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description(
            'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\n:::note\nThe date must be in the future.\n:::\n\nTo clear the scheduled date, provide `null`.',
          ),
        ),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description('The updated metadata of a payment draft.'),
)

export type UpdatePaymentDraftRequest = v.InferOutput<typeof UpdatePaymentDraftRequestSchema>

export const UpdateTaxRateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
          v.description('The new name for the tax rate.'),
        ),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description('The new setting for the tax rate.'),
)

export type UpdateTaxRateRequest = v.InferOutput<typeof UpdateTaxRateRequestSchema>

export const UpdateWebhookRequestSchema = v.partial(
  v.object({
    url: v.pipe(
      UrlSchema,
      v.description(
        'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
      ),
    ),
    events: v.pipe(
      v.array(WebhookEventTypeSchema),
      v.description('A list of event types to subscribe to.'),
    ),
  }),
)

export type UpdateWebhookRequest = v.InferOutput<typeof UpdateWebhookRequestSchema>

export const AccountNameValidationIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description(
    'The unique identifier of a CoP (Confirmation of Payee) check.\n\nPass this as `name_validation_id` on a subsequent [`POST /pay`](https://developer.revolut.com/docs/api/business#create-payment) request to link the check to the payment.\nThis prevents rate-limiting issues in regions like Romania, where CoP queries are limited to 3 per 24 hours without an initiated payment.',
  ),
  v.metadata({ examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'] }),
)

export type AccountNameValidationId = v.InferOutput<typeof AccountNameValidationIdSchema>

export const ValidateAccountNameRequestSchema = v.any()

export type ValidateAccountNameRequest = v.InferOutput<typeof ValidateAccountNameRequestSchema>

export const ValidateAccountNameRequestUKSchema = v.object({
  account_no: v.pipe(v.string(), v.description('The account number of the counterparty.')),
  sort_code: v.pipe(v.string(), v.description("The sort code of the counterparty's account.")),
  company_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
      ),
    ),
  ),
  individual_name: v.optional(
    v.pipe(
      v.object({
        first_name: v.pipe(v.string(), v.description('The first name of the recipient.')),
        last_name: v.pipe(v.string(), v.description('The last name of the recipient.')),
      }),
      v.description(
        "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
      ),
    ),
  ),
})

export type ValidateAccountNameRequestUK = v.InferOutput<typeof ValidateAccountNameRequestUKSchema>

export const ValidateAccountNameRequestAUSchema = v.object({
  account_no: v.pipe(v.string(), v.description('The account number of the counterparty.')),
  bsb: v.pipe(
    v.string(),
    v.description(
      "The BSB (Bank-State-Branch) number for the counterparty's account.\nUsed to identify the bank and branch in Australia.",
    ),
  ),
  company_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
      ),
    ),
  ),
  individual_name: v.optional(
    v.pipe(
      v.object({
        first_name: v.pipe(v.string(), v.description('The first name of the recipient.')),
        last_name: v.pipe(v.string(), v.description('The last name of the recipient.')),
      }),
      v.description(
        "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
      ),
    ),
  ),
})

export type ValidateAccountNameRequestAU = v.InferOutput<typeof ValidateAccountNameRequestAUSchema>

export const ValidateAccountNameRequestROSchema = v.object({
  iban: v.pipe(
    v.string(),
    v.description("The IBAN (International Bank Account Number) for the counterparty's account."),
  ),
  bic: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The BIC (Bank Identifier Code) for the counterparty's account.\nAlso known as the SWIFT code.\nThis value is optional. \nIt can be provided, for example, when the automatic BIC detection fails and the check is unsuccessful.",
      ),
    ),
  ),
  recipient_country: v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
    v.description(
      "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.\n\nFor RO CoP, the **possible value** is `RO`.",
    ),
    v.metadata({ examples: ['RO'] }),
  ),
  recipient_currency: v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Z]{3}$/)),
    v.description(
      'The counterparty account’s currency, provided as a 3-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code.\n\nFor RO CoP, the **possible value** is `RON`.\n',
    ),
    v.metadata({ examples: ['RON'] }),
  ),
  company_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n\nⓘ Note that for [RO](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services), the name you provide helps identify the request, but is **not** used for the actual check.\nThe API simply returns the partially masked name associated with the IBAN for you to validate.\nTherefore, the returned name may differ from the one you provide.\n',
      ),
    ),
  ),
  individual_name: v.optional(
    v.pipe(
      v.object({
        first_name: v.pipe(v.string(), v.description('The first name of the recipient.')),
        last_name: v.pipe(v.string(), v.description('The last name of the recipient.')),
      }),
      v.description(
        "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n\nⓘ Note that for [RO](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services), the name you provide helps identify the request, but is **not** used for the actual check.\nThe API simply returns the partially masked name associated with the IBAN for you to validate.\nTherefore, the returned name may differ from the one you provide.\n",
      ),
    ),
  ),
})

export type ValidateAccountNameRequestRO = v.InferOutput<typeof ValidateAccountNameRequestROSchema>

export const ValidateAccountNameRequestEURSchema = v.object({
  iban: v.pipe(
    v.string(),
    v.description("The IBAN (International Bank Account Number) for the counterparty's account."),
  ),
  bic: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The BIC (Bank Identifier Code) for the counterparty's account.\nAlso known as the SWIFT code.\nIt can be provided, for example, when the automatic BIC detection fails and the check is unsuccessful.",
      ),
    ),
  ),
  recipient_country: v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
    v.description(
      "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.",
    ),
    v.metadata({ examples: ['FR'] }),
  ),
  recipient_currency: v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Z]{3}$/)),
    v.description(
      'The counterparty account’s currency, provided as a 3-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code.\n\nFor VoP, the **possible value** is `EUR`.\n',
    ),
    v.metadata({ examples: ['EUR'] }),
  ),
  company_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
      ),
    ),
  ),
  individual_name: v.optional(
    v.pipe(
      v.object({
        first_name: v.pipe(v.string(), v.description('The first name of the recipient.')),
        last_name: v.pipe(v.string(), v.description('The last name of the recipient.')),
      }),
      v.description(
        "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
      ),
    ),
  ),
})

export type ValidateAccountNameRequestEUR = v.InferOutput<
  typeof ValidateAccountNameRequestEURSchema
>

export const ValidateAccountNameResponseSchema = v.any()

export type ValidateAccountNameResponse = v.InferOutput<typeof ValidateAccountNameResponseSchema>

export const ValidateAccountNameResponseUKSchema = v.object({
  result_code: v.pipe(
    v.picklist([
      'matched',
      'close_match',
      'not_matched',
      'cannot_be_checked',
      'temporarily_unavailable',
    ]),
    v.description(
      "The result of the check. \n\nPossible values for UK:\n\n| Result code       | Description |\n|-------------------|-------------|\n| **`matched`**     | The name and account type match the provided details. |\n| **`close_match`** | The name and/or account type are similar to the provided values: <ul><li>The name is a match, but the account type is incorrect. For example, an individual recipient's name was provided under `company_name`. The **actual account type** is returned.</li><li>The name is similar to the provided values. Account type is correct. The **actual name** is returned.</li><li>The name is similar to the provided values, and the account type is incorrect. The **actual values** are returned.</li></ul>The actual values are returned. |\n| **`not_matched`** | The name and account type don't match the provided values. |\n| **`cannot_be_checked`** | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
    ),
  ),
  reason: v.optional(AccountNameValidationReasonUKSchema),
  company_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual full name is returned, otherwise, the name you provided is returned.',
      ),
    ),
  ),
  individual_name: v.optional(
    v.pipe(
      v.object({
        first_name: v.pipe(v.string(), v.description('The first name of the recipient.')),
        last_name: v.pipe(v.string(), v.description('The last name of the recipient.')),
      }),
      v.description(
        'The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual first and last names are returned in full.',
      ),
    ),
  ),
  name_validation_id: v.optional(AccountNameValidationIdSchema),
})

export type ValidateAccountNameResponseUK = v.InferOutput<
  typeof ValidateAccountNameResponseUKSchema
>

export const ValidateAccountNameResponseAUSchema = v.object({
  result_code: v.pipe(
    v.picklist([
      'matched',
      'close_match',
      'not_matched',
      'cannot_be_checked',
      'temporarily_unavailable',
    ]),
    v.description(
      "The result of the check. \n\nPossible values for AU:\n\n| Result code                        | Description |\n|------------------------------------|-------------|\n| **`matched`**                      | The name matches the provided details. For personal accounts, this also covers **close matches**, in which case the **actual name** is returned. |\n| **`close_match` (business account)** | The name is similar to the provided value. |\n| **`not_matched`**                  | The name doesn't match the provided values. |\n| **`cannot_be_checked`**            | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`**      | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
    ),
  ),
  reason: v.optional(AccountNameValidationReasonAUSchema),
  company_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual full name is returned.\nOtherwise, the name you provided is returned.\n\n:::tip[Mismatched name type is corrected]\nThe mismatched name type in the request is corrected in the response.\nThis means that, for example, if an individual recipient's name was provided under `company_name`, in the response it is returned under `individual_name`.\n:::",
      ),
    ),
  ),
  individual_name: v.optional(
    v.pipe(
      v.object({
        first_name: v.pipe(v.string(), v.description('The first name of the recipient.')),
        last_name: v.pipe(v.string(), v.description('The last name of the recipient.')),
      }),
      v.description(
        "The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual first and last names are returned.\nOtherwise, the name you provided is returned.\n\n:::tip[Mismatched name type is corrected]\nThe mismatched name type in the request is corrected in the response.\nThis means that, for example, if an individual recipient's name was provided under `company_name`, in the response it is returned under `individual_name`.\n:::",
      ),
    ),
  ),
  name_validation_id: v.optional(AccountNameValidationIdSchema),
})

export type ValidateAccountNameResponseAU = v.InferOutput<
  typeof ValidateAccountNameResponseAUSchema
>

export const ValidateAccountNameResponseROSchema = v.object({
  result_code: v.pipe(
    v.picklist([
      'matched',
      'close_match',
      'not_matched',
      'cannot_be_checked',
      'temporarily_unavailable',
    ]),
    v.description(
      "The result of the check. \n\nFor RO CoP, the API **checks if an account exists for the provided IBAN**.\nPossible results are:\n\n| Result code                 | Description |\n|-----------------------------|-------------|\n| **`matched`**               | An account with the provided IBAN was found. When this status is returned, the API also returns a partial name of the account holder. Use this returned name to validate your recipient's details. |\n| **`cannot_be_checked`**     | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
    ),
  ),
  reason: v.optional(AccountNameValidationReasonROSchema),
  company_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The **partially masked** name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\n:::warning[Name considerations]\n- The name you provide helps identify the request, but is not used for the actual check.\n  The API simply returns the partial name associated with the IBAN for you to validate.\n  Therefore, the **returned name may differ** from the one you provided.\n- **Mismatched name type is not corrected**.\n  This means that the name type in the response is returned as it was provided in the request.\n  For example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
      ),
      v.metadata({ examples: ['Rodri**** SA'] }),
    ),
  ),
  individual_name: v.optional(
    v.pipe(
      v.object({
        first_name: v.pipe(
          v.string(),
          v.description('The first name of the recipient.'),
          v.metadata({ examples: ['Alexandru'] }),
        ),
        last_name: v.pipe(
          v.string(),
          v.description('The initial of the last name of the recipient.'),
          v.metadata({ examples: ['I.'] }),
        ),
      }),
      v.description(
        "The partial name of the recipient when the account type is personal, that is, the first name and the last name's initial.\nProvided only if `company_name` is not specified.\n\n:::warning[Name considerations]\n- The name you provide helps identify the request, but is not used for the actual check.\n  The API simply returns the partial name associated with the IBAN for you to validate.\n  Therefore, the **returned name may differ** from the one you provided.\n- **Mismatched name type is not corrected**.\n  This means that the name type in the response is returned as it was provided in the request.\n  For example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
      ),
    ),
  ),
  name_validation_id: v.optional(AccountNameValidationIdSchema),
})

export type ValidateAccountNameResponseRO = v.InferOutput<
  typeof ValidateAccountNameResponseROSchema
>

export const ValidateAccountNameResponseEURSchema = v.object({
  result_code: v.pipe(
    v.picklist([
      'matched',
      'close_match',
      'not_matched',
      'cannot_be_checked',
      'temporarily_unavailable',
    ]),
    v.description(
      "The result of the check. \n\nPossible values for EUR:\n\n| Result code                 | Description |\n|-----------------------------|-------------|\n| **`matched`**               | The name matches the provided details. |\n| **`close_match`**           | The recipient's name is similar to the provided value. The **actual name** is returned. |\n| **`not_matched`**           | The name and account type don't match the provided values. The **name provided in the request** is returned. |\n| **`cannot_be_checked`**     | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support VoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
    ),
  ),
  reason: v.optional(AccountNameValidationReasonEURSchema),
  company_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual name is returned.\nOtherwise, the name you provided is returned.\n\n:::warning[Mismatched name type is not corrected]\nThe name type in the response is returned as it was provided in the request.\nFor example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
      ),
    ),
  ),
  individual_name: v.optional(
    v.pipe(
      v.object({
        first_name: v.pipe(v.string(), v.description('The first name of the recipient.')),
        last_name: v.pipe(v.string(), v.description('The last name of the recipient.')),
      }),
      v.description(
        "The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual name is returned.\nOtherwise, the name you provided is returned.\n\n:::warning[Mismatched name type is not corrected]\nThe name type in the response is returned as it was provided in the request.\nFor example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
      ),
    ),
  ),
  name_validation_id: v.optional(AccountNameValidationIdSchema),
})

export type ValidateAccountNameResponseEUR = v.InferOutput<
  typeof ValidateAccountNameResponseEURSchema
>

export const WebhookV1Schema = v.object({
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description(
      'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
    ),
  ),
})

export type WebhookV1 = v.InferOutput<typeof WebhookV1Schema>

export const WebhookV2BasicSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the webhook.'),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
      ),
    ),
    events: v.pipe(
      v.array(WebhookEventTypeSchema),
      v.description('The list of event types that you are subscribed to.'),
    ),
  }),
  v.metadata({
    examples: [
      {
        id: '6fc346be-5cb5-4c14-aadc-e8aba6a655d7',
        url: 'https://www.example.com/',
        events: ['TransactionCreated'],
      },
    ],
  }),
)

export type WebhookV2Basic = v.InferOutput<typeof WebhookV2BasicSchema>

export const WebhookV2Schema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the webhook.'),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
      ),
    ),
    events: v.pipe(
      v.array(WebhookEventTypeSchema),
      v.description('The list of event types that you are subscribed to.'),
    ),
    signing_secret: v.pipe(v.string(), v.description('The signing secret for the webhook.')),
  }),
  v.metadata({
    examples: [
      {
        id: '6fc346be-5cb5-4c14-aadc-e8aba6a655d7',
        url: 'https://www.example.com/',
        events: ['TransactionCreated'],
        signing_secret: 'wsk_4jETWMz1g1b37gCONjNp84t2KSSIT7dK',
      },
    ],
  }),
)

export type WebhookV2 = v.InferOutput<typeof WebhookV2Schema>

export const WebhooksSchema = v.array(WebhookV2BasicSchema)

export type Webhooks = v.InferOutput<typeof WebhooksSchema>

export const WebhookEventSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the webhook event.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time the event was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time the event was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    ),
    webhook_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the webhook for which the event failed.'),
    ),
    webhook_url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
      ),
    ),
    payload: v.pipe(v.object({}), v.description('The details of the failed event.')),
    last_sent_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the last attempt at the event delivery occurred in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
        ),
      ),
    ),
  }),
  v.description('A webhook event'),
)

export type WebhookEvent = v.InferOutput<typeof WebhookEventSchema>

export const WebhookEventsSchema = v.array(WebhookEventSchema)

export type WebhookEvents = v.InferOutput<typeof WebhookEventsSchema>

export const WebhookSigningSecretRotateRequestSchema = v.object({
  expiration_period: v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        ),
      ),
      'P0D',
    ),
    v.description(
      'The expiration period for the signing secret in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations). If set, when you rotate the secret, it continues to be valid until the expiration period has passed. Otherwise, on rotation, the secret is invalidated immediately. The maximum value is 7 days.',
    ),
    v.metadata({ examples: ['PT5H30M'] }),
  ),
})

export type WebhookSigningSecretRotateRequest = v.InferOutput<
  typeof WebhookSigningSecretRotateRequestSchema
>

export const AnalyticsAggregationCycleSchema = v.pipe(
  v.picklist(['day', 'week', 'month', 'quarter', 'year']),
  v.description(
    'The length of the interval that each returned data point covers, for example `month` returns one data point per month in the requested period.',
  ),
  v.metadata({ examples: ['month'] }),
)

export type AnalyticsAggregationCycle = v.InferOutput<typeof AnalyticsAggregationCycleSchema>

export const AnalyticsAssetTypeSchema = v.pipe(
  v.picklist(['cash', 'savings_deposits', 'savings_mmf', 'merchant', 'crypto']),
  v.description(
    "The type of the asset contributing to the total wealth:\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Funds in the business's cash accounts. |\n| **`savings_deposits`** | Funds in savings accounts and deposits. |\n| **`savings_mmf`** | Funds in savings money market funds. |\n| **`merchant`** | Funds held with merchants. |\n| **`crypto`** | Cryptocurrency holdings. |",
  ),
  v.metadata({ examples: ['cash'] }),
)

export type AnalyticsAssetType = v.InferOutput<typeof AnalyticsAssetTypeSchema>

export const AnalyticsAssetGroupSchema = v.pipe(
  v.picklist(['cash', 'treasury', 'merchant']),
  v.description(
    'A group of asset types:\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Cash accounts. |\n| **`treasury`** | Combines `savings_deposits`, `savings_mmf`, and `crypto`. |\n| **`merchant`** | Merchant balances. |',
  ),
  v.metadata({ examples: ['treasury'] }),
)

export type AnalyticsAssetGroup = v.InferOutput<typeof AnalyticsAssetGroupSchema>

export const AnalyticsCurrencySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{3}$/)),
  v.description(
    'The currency of the amount, provided as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code or a standard cryptocurrency code such as `BTC` or `ETH`.',
  ),
  v.metadata({ examples: ['GBP'] }),
)

export type AnalyticsCurrency = v.InferOutput<typeof AnalyticsCurrencySchema>

export const AnalyticsMoneySchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(v.string(), v.regex(/^-?\d+(\.\d+)?$/)),
      v.description('The monetary amount as a decimal string.'),
      v.metadata({ examples: ['1099.72'] }),
    ),
    currency: AnalyticsCurrencySchema,
  }),
  v.description('A monetary amount and the currency it is expressed in.'),
)

export type AnalyticsMoney = v.InferOutput<typeof AnalyticsMoneySchema>

export const AnalyticsTransactionTypeSchema = v.pipe(
  v.string(),
  v.description(
    'The transaction type. For example:\n\n| Transaction direction | Example values |\n| --------------------- | -------------- |\n| Money in | `cashback`, `refund`, `card_refund`, `topup`, `merchant_withdrawal`, `reward`, `rev_payment_refund` |\n| Money out | `atm`, `fee`, `physical_card`, `rev_payment`, `tax`, `virtual_card` |\n| Either direction | `transfer`, `other` |\n\nNew transaction types may be added.',
  ),
  v.metadata({ examples: ['topup'] }),
)

export type AnalyticsTransactionType = v.InferOutput<typeof AnalyticsTransactionTypeSchema>

export const AnalyticsTransactionTypesSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        AnalyticsTransactionTypeSchema,
        v.description(
          '**Array item:** The transaction type. For example:\n\n| Transaction direction | Example values |\n| --------------------- | -------------- |\n| Money in | `cashback`, `refund`, `card_refund`, `topup`, `merchant_withdrawal`, `reward`, `rev_payment_refund` |\n| Money out | `atm`, `fee`, `physical_card`, `rev_payment`, `tax`, `virtual_card` |\n| Either direction | `transfer`, `other` |\n\nNew transaction types may be added.',
        ),
      ),
    ),
    v.maxLength(100),
  ),
  v.description('Restricts the analytics to transactions of the given types.'),
  v.metadata({ examples: [['topup', 'transfer']] }),
)

export type AnalyticsTransactionTypes = v.InferOutput<typeof AnalyticsTransactionTypesSchema>

export const AnalyticsPageTokenSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(4096)),
  v.description(
    'An opaque cursor taken from `next_page_token` in a previous response.\nOmit it to retrieve the first page.',
  ),
  v.metadata({ examples: ['eyJvZmZzZXQiOjJ9'] }),
)

export type AnalyticsPageToken = v.InferOutput<typeof AnalyticsPageTokenSchema>

export const AnalyticsLimitSchema = v.pipe(
  v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
  v.description('The maximum number of rows to return per page.'),
  v.metadata({ examples: [20] }),
)

export type AnalyticsLimit = v.InferOutput<typeof AnalyticsLimitSchema>

export const AnalyticsReportingPeriodStartSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description(
    "The start date of the reporting period (inclusive).\nInterpreted in the business's timezone.\nCannot be in the future.",
  ),
  v.metadata({ examples: ['2025-01-01'] }),
)

export type AnalyticsReportingPeriodStart = v.InferOutput<
  typeof AnalyticsReportingPeriodStartSchema
>

export const AnalyticsReportingPeriodEndSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description(
    "The end date of the reporting period (exclusive).\nInterpreted in the business's timezone.\nMust be 1-365 days after `from`.\nCannot be in the future.\nFor example, to cover all of January 2025, set the dates as follows: `from` -> `2025-01-01`, `to` -> `2025-02-01`.",
  ),
  v.metadata({ examples: ['2025-02-01'] }),
)

export type AnalyticsReportingPeriodEnd = v.InferOutput<typeof AnalyticsReportingPeriodEndSchema>

export const AnalyticsAccountIdsSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('**Array item:** The ID of an account to include in the analytics.'),
      ),
    ),
    v.maxLength(100),
  ),
  v.description(
    'Restricts the analytics to transactions on the given accounts. If not provided, the analytics cover all accounts of the business.',
  ),
  v.metadata({
    examples: [['9d2b4c1e-7a34-4f5a-9b0c-1e6f8a7b2c3d', 'b3d9e7f1-4c2a-4b8e-9d5f-6a7b8c9d0e1f']],
  }),
)

export type AnalyticsAccountIds = v.InferOutput<typeof AnalyticsAccountIdsSchema>

export const AnalyticsCurrenciesSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        AnalyticsCurrencySchema,
        v.description(
          '**Array item:** An [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code or a standard cryptocurrency code such as `BTC` or `ETH`.',
        ),
      ),
    ),
    v.maxLength(100),
  ),
  v.description('Restricts the analytics to transactions in the given currencies.'),
  v.metadata({ examples: [['GBP', 'EUR']] }),
)

export type AnalyticsCurrencies = v.InferOutput<typeof AnalyticsCurrenciesSchema>

export const AnalyticsMerchantIdsSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('**Array item:** The ID of a merchant to include in the analytics.'),
      ),
    ),
    v.maxLength(100),
  ),
  v.description('Restricts the analytics to transactions made with the given merchants.'),
  v.metadata({ examples: [['5e8a9f2b-3c1d-4e6f-8a7b-2c3d4e5f6a7b']] }),
)

export type AnalyticsMerchantIds = v.InferOutput<typeof AnalyticsMerchantIdsSchema>

export const AnalyticsBrandIdsSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('**Array item:** The ID of a brand to include in the analytics.'),
      ),
    ),
    v.maxLength(100),
  ),
  v.description(
    'Restricts the analytics to transactions made with the given brands.\nA brand groups multiple merchants.\nFor example, `Amazon UK` and `Amazon PL` are merchants, and `Amazon` is their brand.',
  ),
  v.metadata({ examples: [['1f2e3d4c-5b6a-4c9d-8e7f-6a5b4c3d2e1f']] }),
)

export type AnalyticsBrandIds = v.InferOutput<typeof AnalyticsBrandIdsSchema>

export const AnalyticsSpendProgramIdsSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('**Array item:** The ID of a spend program to include in the analytics.'),
      ),
    ),
    v.maxLength(100),
  ),
  v.description('Restricts the analytics to transactions made under the given spend programs.'),
  v.metadata({
    examples: [['a1b2c3d4-e5f6-4789-aabb-001122334455', 'b2c3d4e5-f6a7-4898-9abb-112233445566']],
  }),
)

export type AnalyticsSpendProgramIds = v.InferOutput<typeof AnalyticsSpendProgramIdsSchema>

export const AnalyticsTeamMemberIdsSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('**Array item:** The ID of a team member to include in the analytics.'),
      ),
    ),
    v.maxLength(100),
  ),
  v.description('Restricts the analytics to transactions made by the given team members.'),
  v.metadata({
    examples: [['77c3e5a1-9b8d-4f2e-a6c4-3d5e7f9a1b2c', '88d4f6b2-0c9e-4039-b7d5-4e6f80a2c3d4']],
  }),
)

export type AnalyticsTeamMemberIds = v.InferOutput<typeof AnalyticsTeamMemberIdsSchema>

export const AnalyticsMerchantCategoriesSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.description('**Array item:** A merchant category to include in the analytics.'),
        v.metadata({ examples: ['food'] }),
      ),
    ),
    v.maxLength(100),
  ),
  v.description('Restricts the analytics to transactions with merchants in the given categories.'),
  v.metadata({ examples: [['food', 'software']] }),
)

export type AnalyticsMerchantCategories = v.InferOutput<typeof AnalyticsMerchantCategoriesSchema>

export const AnalyticsMerchantCountriesSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
        v.description(
          '**Array item:** The country of a merchant to include in the analytics, an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
        ),
        v.metadata({ examples: ['GB'] }),
      ),
    ),
    v.maxLength(100),
  ),
  v.description('Restricts the analytics to transactions with merchants in the given countries.'),
  v.metadata({ examples: [['GB', 'US']] }),
)

export type AnalyticsMerchantCountries = v.InferOutput<typeof AnalyticsMerchantCountriesSchema>

export const AnalyticsSpendingFilterSchema = v.pipe(
  v.partial(
    v.object({
      account_id: AnalyticsAccountIdsSchema,
      merchant_id: AnalyticsMerchantIdsSchema,
      brand_id: AnalyticsBrandIdsSchema,
      spend_program_id: AnalyticsSpendProgramIdsSchema,
      team_member_id: AnalyticsTeamMemberIdsSchema,
      currency: AnalyticsCurrenciesSchema,
      merchant_category: AnalyticsMerchantCategoriesSchema,
      merchant_country: AnalyticsMerchantCountriesSchema,
      transaction_type: AnalyticsTransactionTypesSchema,
    }),
  ),
  v.description('Filters for the spending report.'),
)

export type AnalyticsSpendingFilter = v.InferOutput<typeof AnalyticsSpendingFilterSchema>

export const AnalyticsSpendingSearchRequestSchema = v.object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  filter: v.optional(AnalyticsSpendingFilterSchema),
})

export type AnalyticsSpendingSearchRequest = v.InferOutput<
  typeof AnalyticsSpendingSearchRequestSchema
>

export const AnalyticsSpendingBreakdownSearchRequestSchema = v.object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: v.pipe(
    v.picklist([
      'transaction_type',
      'merchant_category',
      'merchant_country',
      'merchant_group',
      'team_member',
      'currency',
      'spend_program',
    ]),
    v.description('The dimension to group spending by.'),
    v.metadata({ examples: ['merchant_category'] }),
  ),
  filter: v.optional(AnalyticsSpendingFilterSchema),
  limit: v.optional(AnalyticsLimitSchema),
  page_token: v.optional(AnalyticsPageTokenSchema),
})

export type AnalyticsSpendingBreakdownSearchRequest = v.InferOutput<
  typeof AnalyticsSpendingBreakdownSearchRequestSchema
>

export const AnalyticsIncomeFilterSchema = v.pipe(
  v.partial(
    v.object({
      account_id: AnalyticsAccountIdsSchema,
      currency: AnalyticsCurrenciesSchema,
      transaction_type: AnalyticsTransactionTypesSchema,
    }),
  ),
  v.description('Filters for the income report.'),
)

export type AnalyticsIncomeFilter = v.InferOutput<typeof AnalyticsIncomeFilterSchema>

export const AnalyticsIncomeSearchRequestSchema = v.object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  filter: v.optional(AnalyticsIncomeFilterSchema),
})

export type AnalyticsIncomeSearchRequest = v.InferOutput<typeof AnalyticsIncomeSearchRequestSchema>

export const AnalyticsIncomeBreakdownSearchRequestSchema = v.object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: v.pipe(
    v.picklist(['transaction_type', 'currency']),
    v.description('The dimension to group income by.'),
    v.metadata({ examples: ['transaction_type'] }),
  ),
  filter: v.optional(AnalyticsIncomeFilterSchema),
  limit: v.optional(AnalyticsLimitSchema),
  page_token: v.optional(AnalyticsPageTokenSchema),
})

export type AnalyticsIncomeBreakdownSearchRequest = v.InferOutput<
  typeof AnalyticsIncomeBreakdownSearchRequestSchema
>

export const AnalyticsCashflowFilterSchema = v.pipe(
  v.partial(v.object({ account_id: AnalyticsAccountIdsSchema })),
  v.description('Filters for the cashflow report.'),
)

export type AnalyticsCashflowFilter = v.InferOutput<typeof AnalyticsCashflowFilterSchema>

export const AnalyticsCashflowSearchRequestSchema = v.object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  filter: v.optional(AnalyticsCashflowFilterSchema),
})

export type AnalyticsCashflowSearchRequest = v.InferOutput<
  typeof AnalyticsCashflowSearchRequestSchema
>

export const AnalyticsTotalWealthFilterSchema = v.pipe(
  v.partial(
    v.object({
      asset_type: v.pipe(
        v.picklist(['cash', 'savings_deposits', 'savings_mmf', 'merchant', 'crypto']),
        v.description(
          "Restricts the report to the given asset type.\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Funds in the business's cash accounts. |\n| **`savings_deposits`** | Funds in savings accounts and deposits. |\n| **`savings_mmf`** | Funds in savings money market funds. |\n| **`merchant`** | Funds held with merchants. |\n| **`crypto`** | Cryptocurrency holdings. |\n\nOmit it to include all asset types.",
        ),
        v.metadata({ examples: ['crypto'] }),
      ),
    }),
  ),
  v.description('Filters for the total wealth report.'),
)

export type AnalyticsTotalWealthFilter = v.InferOutput<typeof AnalyticsTotalWealthFilterSchema>

export const AnalyticsTotalWealthSearchRequestSchema = v.object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  filter: v.optional(AnalyticsTotalWealthFilterSchema),
})

export type AnalyticsTotalWealthSearchRequest = v.InferOutput<
  typeof AnalyticsTotalWealthSearchRequestSchema
>

export const AnalyticsTotalWealthBreakdownSearchRequestSchema = v.object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: v.pipe(
    v.picklist(['asset_type', 'asset_group']),
    v.description(
      'The dimension to group wealth by:\n\n| Dimension value | Example groupings |\n| --- | --- |\n| **`asset_type`** | `cash`, `savings_deposits`, `savings_mmf`, `merchant`, `crypto` |\n| **`asset_group`** | `cash`, `treasury`, `merchant` |',
    ),
    v.metadata({ examples: ['asset_type'] }),
  ),
})

export type AnalyticsTotalWealthBreakdownSearchRequest = v.InferOutput<
  typeof AnalyticsTotalWealthBreakdownSearchRequestSchema
>

export const AnalyticsTimeSeriesDataPointSchema = v.pipe(
  v.object({
    from: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        "The start date of this data point (inclusive). Interpreted in the business's timezone.",
      ),
      v.metadata({ examples: ['2025-08-01'] }),
    ),
    to: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        "The end date of this data point (exclusive). Interpreted in the business's timezone.",
      ),
      v.metadata({ examples: ['2025-08-02'] }),
    ),
    total: v.pipe(
      AnalyticsMoneySchema,
      v.description(
        "The total for this data point's interval, i.e. the sum of the transactions in this interval.\nExpressed in the business's base currency.",
      ),
    ),
  }),
  v.description('A single data point of a time series.'),
)

export type AnalyticsTimeSeriesDataPoint = v.InferOutput<typeof AnalyticsTimeSeriesDataPointSchema>

export const AnalyticsSpendingSearchResponseSchema = v.pipe(
  v.object({
    total: v.pipe(
      AnalyticsMoneySchema,
      v.description(
        "The total spending for the whole requested period.\nEquals the sum of all data point totals.\nExpressed in the business's base currency.",
      ),
    ),
    data_points: v.pipe(
      v.array(
        v.pipe(
          AnalyticsTimeSeriesDataPointSchema,
          v.description('**Array item:** A single data point of the spending time series.'),
        ),
      ),
      v.description('Data points for the requested aggregation cycle.'),
    ),
  }),
  v.description('A spending time series report with the period total.'),
)

export type AnalyticsSpendingSearchResponse = v.InferOutput<
  typeof AnalyticsSpendingSearchResponseSchema
>

export const AnalyticsIncomeSearchResponseSchema = v.pipe(
  v.object({
    total: v.pipe(
      AnalyticsMoneySchema,
      v.description(
        "The total income for the whole requested period.\nEquals the sum of all data point totals.\nExpressed in the business's base currency.",
      ),
    ),
    data_points: v.pipe(
      v.array(
        v.pipe(
          AnalyticsTimeSeriesDataPointSchema,
          v.description('**Array item:** A single data point of the income time series.'),
        ),
      ),
      v.description('Data points for the requested aggregation cycle.'),
    ),
  }),
  v.description('An income time series report with the period total.'),
)

export type AnalyticsIncomeSearchResponse = v.InferOutput<
  typeof AnalyticsIncomeSearchResponseSchema
>

export const AnalyticsTotalWealthDataPointSchema = v.pipe(
  v.object({
    from: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        "The start date of this data point (inclusive). Interpreted in the business's timezone.",
      ),
      v.metadata({ examples: ['2026-08-01'] }),
    ),
    to: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        "The end date of this data point (exclusive). Interpreted in the business's timezone.",
      ),
      v.metadata({ examples: ['2026-08-02'] }),
    ),
    total: v.pipe(
      AnalyticsMoneySchema,
      v.description(
        "The total value of the business's assets.\nExpressed in the business's base currency.",
      ),
    ),
  }),
  v.description('A single data point of a total wealth time series.'),
)

export type AnalyticsTotalWealthDataPoint = v.InferOutput<
  typeof AnalyticsTotalWealthDataPointSchema
>

export const AnalyticsTotalWealthSearchResponseSchema = v.pipe(
  v.object({
    total: v.pipe(
      AnalyticsMoneySchema,
      v.description(
        "The total wealth of the business.\nExpressed in the business's base currency.",
      ),
    ),
    data_points: v.pipe(
      v.array(
        v.pipe(
          AnalyticsTotalWealthDataPointSchema,
          v.description('**Array item:** A single data point of the total wealth time series.'),
        ),
      ),
      v.description('Daily data points over the requested period.'),
    ),
  }),
  v.description('A total wealth time series report with the period total.'),
)

export type AnalyticsTotalWealthSearchResponse = v.InferOutput<
  typeof AnalyticsTotalWealthSearchResponseSchema
>

export const AnalyticsTimeSeriesSchema = v.pipe(
  v.object({
    data_points: v.pipe(
      v.array(
        v.pipe(
          AnalyticsTimeSeriesDataPointSchema,
          v.description('**Array item:** A single data point of the cashflow time series.'),
        ),
      ),
      v.description('Data points for the requested aggregation cycle.'),
    ),
  }),
  v.description('A time series of a cashflow side.'),
)

export type AnalyticsTimeSeries = v.InferOutput<typeof AnalyticsTimeSeriesSchema>

export const AnalyticsCashflowSummarySchema = v.pipe(
  v.object({
    total: v.pipe(
      AnalyticsMoneySchema,
      v.description(
        "The net cashflow, calculated as income minus spending.\nExpressed in the business's base currency.",
      ),
    ),
    total_income: v.pipe(
      AnalyticsMoneySchema,
      v.description(
        "The total income for the requested period.\nExpressed in the business's base currency.",
      ),
    ),
    total_spent: v.pipe(
      AnalyticsMoneySchema,
      v.description(
        "The total spending for the requested period.\nExpressed in the business's base currency.",
      ),
    ),
  }),
  v.description('The period totals of a cashflow report.'),
)

export type AnalyticsCashflowSummary = v.InferOutput<typeof AnalyticsCashflowSummarySchema>

export const AnalyticsCashflowResponseSchema = v.pipe(
  v.object({
    summary: AnalyticsCashflowSummarySchema,
    income: v.pipe(AnalyticsTimeSeriesSchema, v.description('The income time series.')),
    spent: v.pipe(AnalyticsTimeSeriesSchema, v.description('The spending time series.')),
  }),
  v.description('A cashflow report with income and spending time series and the period totals.'),
)

export type AnalyticsCashflowResponse = v.InferOutput<typeof AnalyticsCashflowResponseSchema>

export const AnalyticsExcludedSummarySchema = v.pipe(
  v.object({
    total: v.pipe(
      AnalyticsMoneySchema,
      v.description(
        "The total amount of the excluded transactions.\nExpressed in the business's base currency.",
      ),
    ),
    transaction_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The number of excluded transactions.'),
      v.metadata({ examples: [2] }),
    ),
  }),
  v.description('Summary of the transactions that a user excluded from analytics.'),
)

export type AnalyticsExcludedSummary = v.InferOutput<typeof AnalyticsExcludedSummarySchema>

export const AnalyticsMerchantCategoryRecordInfoSchema = v.object({
  type: v.literal('merchant_category'),
  name: v.pipe(
    v.string(),
    v.description('Merchant category display name.'),
    v.metadata({ examples: ['software'] }),
  ),
})

export type AnalyticsMerchantCategoryRecordInfo = v.InferOutput<
  typeof AnalyticsMerchantCategoryRecordInfoSchema
>

export const AnalyticsMerchantCountryRecordInfoSchema = v.object({
  type: v.literal('merchant_country'),
  country: v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
    v.description(
      'Merchant country, an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
    ),
    v.metadata({ examples: ['GB'] }),
  ),
})

export type AnalyticsMerchantCountryRecordInfo = v.InferOutput<
  typeof AnalyticsMerchantCountryRecordInfoSchema
>

export const AnalyticsMerchantGroupRecordInfoSchema = v.object({
  type: v.literal('merchant_group'),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'The merchant UUID for the `merchant` group, or the brand UUID for the `brand` group.',
    ),
  ),
  group: v.pipe(
    v.picklist(['merchant', 'brand']),
    v.description(
      "Whether the record represents a merchant or a brand.\n\n| Value | Meaning | Example |\n|-------|---------|---------|\n| `merchant` | The merchant doesn't belong to any brand. | Joe's Café |\n| `brand` | The merchant belongs to a brand. | Amazon |",
    ),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('Display name of the merchant or brand.'),
      v.metadata({ examples: ['Software Ltd'] }),
    ),
  ),
})

export type AnalyticsMerchantGroupRecordInfo = v.InferOutput<
  typeof AnalyticsMerchantGroupRecordInfoSchema
>

export const AnalyticsTeamMemberRecordInfoSchema = v.object({
  type: v.literal('team_member'),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The team member UUID.'),
  ),
})

export type AnalyticsTeamMemberRecordInfo = v.InferOutput<
  typeof AnalyticsTeamMemberRecordInfoSchema
>

export const AnalyticsTransactionTypeRecordInfoSchema = v.object({
  type: v.literal('transaction_type'),
  transaction_type: AnalyticsTransactionTypeSchema,
})

export type AnalyticsTransactionTypeRecordInfo = v.InferOutput<
  typeof AnalyticsTransactionTypeRecordInfoSchema
>

export const AnalyticsCurrencyRecordInfoSchema = v.object({
  type: v.literal('currency'),
  currency: AnalyticsCurrencySchema,
})

export type AnalyticsCurrencyRecordInfo = v.InferOutput<typeof AnalyticsCurrencyRecordInfoSchema>

export const AnalyticsSpendProgramRecordInfoSchema = v.object({
  type: v.literal('spend_program'),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The spend program UUID.'),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('Display name of the spend program.'),
      v.metadata({ examples: ['Team budget'] }),
    ),
  ),
})

export type AnalyticsSpendProgramRecordInfo = v.InferOutput<
  typeof AnalyticsSpendProgramRecordInfoSchema
>

export const AnalyticsSpendingRecordInfoSchema = v.pipe(
  v.union([
    v.intersect([
      AnalyticsMerchantCategoryRecordInfoSchema,
      v.object({ type: v.literal('merchant_category') }),
    ]),
    v.intersect([
      AnalyticsMerchantCountryRecordInfoSchema,
      v.object({ type: v.literal('merchant_country') }),
    ]),
    v.intersect([
      AnalyticsMerchantGroupRecordInfoSchema,
      v.object({ type: v.literal('merchant_group') }),
    ]),
    v.intersect([
      AnalyticsTeamMemberRecordInfoSchema,
      v.object({ type: v.literal('team_member') }),
    ]),
    v.intersect([
      AnalyticsTransactionTypeRecordInfoSchema,
      v.object({ type: v.literal('transaction_type') }),
    ]),
    v.intersect([AnalyticsCurrencyRecordInfoSchema, v.object({ type: v.literal('currency') })]),
    v.intersect([
      AnalyticsSpendProgramRecordInfoSchema,
      v.object({ type: v.literal('spend_program') }),
    ]),
  ]),
  v.description(
    'The dimension value that a spending breakdown row represents, for example a merchant category name or a team member ID.',
  ),
)

export type AnalyticsSpendingRecordInfo = v.InferOutput<typeof AnalyticsSpendingRecordInfoSchema>

export const AnalyticsIncomeRecordInfoSchema = v.pipe(
  v.union([
    v.intersect([
      AnalyticsTransactionTypeRecordInfoSchema,
      v.object({ type: v.literal('transaction_type') }),
    ]),
    v.intersect([AnalyticsCurrencyRecordInfoSchema, v.object({ type: v.literal('currency') })]),
  ]),
  v.description(
    'The dimension value that an income breakdown row represents, for example a currency code or transaction type.',
  ),
)

export type AnalyticsIncomeRecordInfo = v.InferOutput<typeof AnalyticsIncomeRecordInfoSchema>

export const AnalyticsAssetTypeRecordInfoSchema = v.object({
  type: v.literal('asset_type'),
  asset_type: AnalyticsAssetTypeSchema,
})

export type AnalyticsAssetTypeRecordInfo = v.InferOutput<typeof AnalyticsAssetTypeRecordInfoSchema>

export const AnalyticsAssetGroupRecordInfoSchema = v.object({
  type: v.literal('asset_group'),
  asset_group: AnalyticsAssetGroupSchema,
})

export type AnalyticsAssetGroupRecordInfo = v.InferOutput<
  typeof AnalyticsAssetGroupRecordInfoSchema
>

export const AnalyticsSpendingAggregationRecordSchema = v.pipe(
  v.object({
    record_type: v.pipe(
      v.picklist(['default', 'other', 'excluded']),
      v.description(
        'The type of this record:\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of transactions sharing a dimension value. |\n| **`other`** | Transactions that have no value for the requested dimension. |\n| **`excluded`** | Transactions that a user excluded from analytics. |',
      ),
      v.metadata({ examples: ['default'] }),
    ),
    record_info: v.optional(
      v.pipe(
        AnalyticsSpendingRecordInfoSchema,
        v.description(
          'The dimension value of this row. Present only for `default` records; omitted for `other` and `excluded` records.',
        ),
      ),
    ),
    total: v.pipe(
      AnalyticsMoneySchema,
      v.description(
        "The total of the transactions in this group, in the business's base currency.",
      ),
    ),
    percentage: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
      v.description('The share of the overall total that this group represents, on a 0-100 scale.'),
      v.metadata({ examples: [27.4] }),
    ),
    transaction_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The number of transactions in this group.'),
      v.metadata({ examples: [42] }),
    ),
  }),
  v.description(
    'A single row of a spending breakdown, i.e. one group of transactions that share the value of the requested dimension.',
  ),
)

export type AnalyticsSpendingAggregationRecord = v.InferOutput<
  typeof AnalyticsSpendingAggregationRecordSchema
>

export const AnalyticsIncomeAggregationRecordSchema = v.pipe(
  v.object({
    record_type: v.pipe(
      v.picklist(['default', 'other', 'excluded']),
      v.description(
        'The type of this record:\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of transactions sharing a dimension value. |\n| **`other`** | Transactions that have no value for the requested dimension. |\n| **`excluded`** | Transactions that a user excluded from analytics. |',
      ),
      v.metadata({ examples: ['default'] }),
    ),
    record_info: v.optional(
      v.pipe(
        AnalyticsIncomeRecordInfoSchema,
        v.description(
          'The dimension value of this row. Present only for `default` records; omitted for `other` and `excluded` records.',
        ),
      ),
    ),
    total: v.pipe(
      AnalyticsMoneySchema,
      v.description(
        "The total of the transactions in this group, in the business's base currency.",
      ),
    ),
    percentage: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
      v.description('The share of the overall total that this group represents, on a 0-100 scale.'),
      v.metadata({ examples: [27.4] }),
    ),
    transaction_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The number of transactions in this group.'),
      v.metadata({ examples: [42] }),
    ),
  }),
  v.description(
    'A single row of a income breakdown, i.e. one group of transactions that share the value of the requested dimension.',
  ),
)

export type AnalyticsIncomeAggregationRecord = v.InferOutput<
  typeof AnalyticsIncomeAggregationRecordSchema
>

export const AnalyticsSpendingBreakdownResponseSchema = v.pipe(
  v.object({
    total: v.pipe(
      AnalyticsMoneySchema,
      v.description(
        "The total spending for the whole requested period, across all aggregation groups.\nExpressed in the business's base currency.",
      ),
    ),
    aggregations: v.pipe(
      v.array(
        v.pipe(
          AnalyticsSpendingAggregationRecordSchema,
          v.description('**Array item:** A single row of the breakdown.'),
        ),
      ),
      v.description(
        "Rows grouped by the requested dimension, ordered by total in the business's base currency in descending order.",
      ),
    ),
    next_page_token: v.optional(
      v.pipe(
        v.string(),
        v.description('An opaque cursor for the next page. Omitted when no further pages exist.'),
      ),
    ),
    excluded: v.optional(
      v.pipe(
        AnalyticsExcludedSummarySchema,
        v.description(
          'Summary of the transactions excluded from analytics by the user. Returned only on the first page, only when relevant.',
        ),
      ),
    ),
  }),
  v.description(
    'A spending breakdown report with the period total and one row per dimension value.',
  ),
)

export type AnalyticsSpendingBreakdownResponse = v.InferOutput<
  typeof AnalyticsSpendingBreakdownResponseSchema
>

export const AnalyticsIncomeBreakdownResponseSchema = v.pipe(
  v.object({
    total: v.pipe(
      AnalyticsMoneySchema,
      v.description(
        "The total income for the whole requested period, across all aggregation groups.\nExpressed in the business's base currency.",
      ),
    ),
    aggregations: v.pipe(
      v.array(
        v.pipe(
          AnalyticsIncomeAggregationRecordSchema,
          v.description('**Array item:** A single row of the breakdown.'),
        ),
      ),
      v.description(
        "Rows grouped by the requested dimension, ordered by total in the business's base currency in descending order.",
      ),
    ),
    next_page_token: v.optional(
      v.pipe(
        v.string(),
        v.description('An opaque cursor for the next page. Omitted when no further pages exist.'),
      ),
    ),
    excluded: v.optional(
      v.pipe(
        AnalyticsExcludedSummarySchema,
        v.description(
          'Summary of the transactions excluded from analytics by the user. Returned only on the first page, only when relevant.',
        ),
      ),
    ),
  }),
  v.description(
    'An income breakdown report with the period total and one row per dimension value.',
  ),
)

export type AnalyticsIncomeBreakdownResponse = v.InferOutput<
  typeof AnalyticsIncomeBreakdownResponseSchema
>

export const AnalyticsTotalWealthAggregationRecordSchema = v.pipe(
  v.object({
    record_type: v.pipe(
      v.literal('default'),
      v.description(
        'The type of this record.\nTotal wealth breakdowns contain only `default` records.\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of assets sharing the requested dimension value. |',
      ),
      v.metadata({ examples: ['default'] }),
    ),
    record_info: v.pipe(
      v.union([
        v.intersect([
          AnalyticsAssetTypeRecordInfoSchema,
          v.object({ type: v.literal('asset_type') }),
        ]),
        v.intersect([
          AnalyticsAssetGroupRecordInfoSchema,
          v.object({ type: v.literal('asset_group') }),
        ]),
      ]),
      v.description('The asset type or group of this row.'),
    ),
    total: v.pipe(
      AnalyticsMoneySchema,
      v.description(
        "The total value of the assets in this group, in the business's base currency.",
      ),
    ),
    percentage: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
      v.description('The share of the overall total that this group represents, on a 0-100 scale.'),
      v.metadata({ examples: [60] }),
    ),
    account_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The number of accounts included in this group.'),
      v.metadata({ examples: [3] }),
    ),
  }),
  v.description('A single row of a total wealth breakdown, i.e. one asset type or asset group.'),
)

export type AnalyticsTotalWealthAggregationRecord = v.InferOutput<
  typeof AnalyticsTotalWealthAggregationRecordSchema
>

export const AnalyticsTotalWealthBreakdownResponseSchema = v.pipe(
  v.object({
    total: v.pipe(
      AnalyticsMoneySchema,
      v.description(
        "The total wealth of the business.\nExpressed in the business's base currency.",
      ),
    ),
    aggregations: v.pipe(
      v.array(
        v.pipe(
          AnalyticsTotalWealthAggregationRecordSchema,
          v.description('**Array item:** A single row of the total wealth breakdown.'),
        ),
      ),
      v.description(
        "Rows for the requested dimension, ordered by total in the business's base currency in descending order.\nRows with the same total keep the order in which the values are listed in the enum - see `record_info.asset_type` and `record_info.asset_group`.\nGroup totals and account counts are combined before percentages are calculated.",
      ),
    ),
  }),
  v.description('A total wealth breakdown by asset type or asset group.'),
)

export type AnalyticsTotalWealthBreakdownResponse = v.InferOutput<
  typeof AnalyticsTotalWealthBreakdownResponseSchema
>

export const ErrorV2Schema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('The error code.')),
    message: v.pipe(v.string(), v.description('The description of the error.')),
    error_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the specific error instance. Used for traceability.'),
    ),
  }),
  v.description('An error response.'),
)

export type ErrorV2 = v.InferOutput<typeof ErrorV2Schema>

export const PageTokenParamsSchema = PageTokenSchema
export const AuthorizationParamsSchema = v.pipe(
  v.string(),
  v.metadata({
    examples: ['Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ'],
  }),
)
export const RevolutApiTimestampParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['1783616701644'] }),
)
export const RevolutApiSignatureParamsSchema = v.pipe(
  v.string(),
  v.metadata({
    examples: [
      'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
    ],
  }),
)

export const RequestIdHeaderSchema = v.pipe(v.string(), v.metadata({ examples: ['19NKYQ7EBT9ZX'] }))
export const RetryAfterHeaderSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ examples: [120] }),
)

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
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ examples: [10], default: 100 }),
    ),
    page_token: v.optional(PageTokenSchema),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: v.object({
    next_page_token: v.optional(PageTokenSchema),
    accounting_categories: v.pipe(
      v.array(AccountingCategoryResponseSchema),
      v.description('The list of accounting categories.'),
    ),
  }),
})

export const postAccountingCategoriesHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: CreateAccountingCategoryRequestSchema,
  response: ResourceCreatedResponseSchema,
})

export const getAccountingCategoriesAccountingCategoryIdHandler = defineHandler({
  param: v.object({
    accounting_category_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['64a2d310-e2a0-43c2-872f-969098141ebb'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: AccountingCategoryResponseSchema,
})

export const deleteAccountingCategoriesAccountingCategoryIdHandler = defineHandler({
  param: v.object({
    accounting_category_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['64a2d310-e2a0-43c2-872f-969098141ebb'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const patchAccountingCategoriesAccountingCategoryIdHandler = defineHandler({
  param: v.object({
    accounting_category_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['64a2d310-e2a0-43c2-872f-969098141ebb'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: UpdateAccountingCategoryRequestSchema,
})

export const postAccountNameValidationHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: ValidateAccountNameRequestSchema,
  response: ValidateAccountNameResponseSchema,
})

export const getAccountsHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: AccountsSchema,
})

export const getAccountsAccountIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: AccountSchema,
})

export const getAccountsAccountIdBankDetailsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: AccountBankDetailsItemsSchema,
})

export const postAnalyticsSpendingSearchHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: AnalyticsSpendingSearchRequestSchema,
  response: AnalyticsSpendingSearchResponseSchema,
})

export const postAnalyticsSpendingBreakdownSearchHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: AnalyticsSpendingBreakdownSearchRequestSchema,
  response: AnalyticsSpendingBreakdownResponseSchema,
})

export const postAnalyticsIncomeSearchHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: AnalyticsIncomeSearchRequestSchema,
  response: AnalyticsIncomeSearchResponseSchema,
})

export const postAnalyticsIncomeBreakdownSearchHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: AnalyticsIncomeBreakdownSearchRequestSchema,
  response: AnalyticsIncomeBreakdownResponseSchema,
})

export const postAnalyticsCashflowSearchHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: AnalyticsCashflowSearchRequestSchema,
  response: AnalyticsCashflowResponseSchema,
})

export const postAnalyticsTotalWealthSearchHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: AnalyticsTotalWealthSearchRequestSchema,
  response: AnalyticsTotalWealthSearchResponseSchema,
})

export const postAnalyticsTotalWealthBreakdownSearchHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: AnalyticsTotalWealthBreakdownSearchRequestSchema,
  response: AnalyticsTotalWealthBreakdownResponseSchema,
})

export const getCardInvitationsHandler = defineHandler({
  query: v.object({
    created_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'the date-time at which the request is made',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(CardInvitationStateSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: v.array(CardInvitationsResponseSchema),
})

export const postCardInvitationsHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: v.object({
    request_id: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(40)),
      v.description(
        'A unique ID of the request that you provide.\n\nThere is no strict requirement on the format of this ID, but we suggest using v4 UUIDs.\n\n:::warning\nThis ID is used to prevent duplicate card creation requests in case of a lost connection or client error, so make sure you use the same `request_id` for requests related to the same card invitation.\nThe deduplication is limited to 24 hours counting from the first request using a given ID.\n:::\nFor more information, see the guides: [Manage card invitations - Idempotency](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#idempotency).',
      ),
    ),
    expiry_period: v.pipe(
      v.optional(v.pipe(v.string(), v.regex(/^P\d+D$/)), 'P90D'),
      v.description(
        "The period after which the card invitation expires if it hasn't been claimed or cancelled. \nMust be specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) duration format.\nThe duration is counted from the card invitation creation.\n- **Minimum duration:** 1 day (`P1D`)\n- **Maximum duration:** 90 days (`P90D`)\n- **Default duration:** 90 days (`P90D`)",
      ),
      v.metadata({ examples: ['P3D'] }),
    ),
    holder_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "The ID of the team member who will be assigned as the holder of the card after the invitation is claimed.\n\n:::tip\nTo retrieve a team member's ID, use the [`GET /team-members` operation](https://developer.revolut.com/docs/api/business#get-team-members).\n:::",
      ),
    ),
    virtual: v.pipe(
      v.literal(true),
      v.description(
        'Specifies the type of the card. \nMust be set to `true`, as with the API, you can create only virtual cards.\n\n:::tip\nTo create physical cards, use the [Revolut Business app](https://business.revolut.com).\n:::',
      ),
    ),
    label: v.pipe(
      v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)), 'Virtual'),
      v.description(
        "The label for the card to be issued, displayed in the UI to help distinguish between cards.\nIf not specified, the default label will be set according to the card's type.\nFor card invitations created via API, it's always `Virtual`.",
      ),
    ),
    spending_limits: v.optional(
      v.pipe(
        SpendingLimitsSchemaSchema,
        v.description(
          'All spending limits set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.',
        ),
      ),
    ),
    spending_period: v.optional(
      v.pipe(
        SpendingPeriodSchemaSchema,
        v.description(
          "The controls for the card's spending period.\n\nThey let you set the dates when the card becomes available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe dates provided must be in the future.",
        ),
      ),
    ),
    categories: v.optional(
      v.pipe(
        v.array(BusinessMerchantCategorySchema),
        v.description(
          'The list of merchant categories to be available for card spending.\nIf not specified, all categories will be allowed.',
        ),
      ),
    ),
    merchant_controls: v.optional(
      v.pipe(
        MerchantControlsSchemaSchema,
        v.description(
          'The merchant-level controls for card spending.\nThey let you block or allow the card to only transact with specific merchants.',
        ),
      ),
    ),
    mcc_controls: v.optional(
      v.pipe(
        MccControlsSchemaSchema,
        v.description(
          'Restricts card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
        ),
      ),
    ),
    countries: v.optional(
      v.pipe(
        v.array(
          v.pipe(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)), v.metadata({ examples: ['GB'] })),
        ),
        v.description(
          'Restricts card use to specified countries, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
        ),
      ),
    ),
    accounts: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
        ),
      ),
    ),
  }),
  response: CardInvitationCreatedResponseSchema,
})

export const getCardInvitationsCardInvitationIdHandler = defineHandler({
  param: v.object({
    card_invitation_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: CardInvitationResponseSchema,
})

export const patchCardInvitationsCardInvitationIdHandler = defineHandler({
  param: v.object({
    card_invitation_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: v.object({
    label: v.pipe(
      v.optional(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
        "Default label according to card's type",
      ),
      v.description(
        "The label of the card.\n\nCards without labels are not allowed.\nIf set to `null`, the default label will be set according to the card's type.\n\n:::tip[Default labels]\nFor virtual cards, the default label is `Virtual`.\nFor physical cards, depending on the type, it can be, for example, `Standard` or `Metal`. \n\nAs these values depend on available card types, they are subject to change over time.\n:::",
      ),
    ),
    spending_limits: v.optional(
      v.pipe(
        SpendingLimitsSchemaSchema,
        v.description(
          'All spending limits to be set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.\n\nUse `null` as the value for a specific limit to erase that limit.\nUse `null` as the value for the `spending_limits` object to erase all limits.',
        ),
      ),
    ),
    spending_period: v.optional(
      v.pipe(
        SpendingPeriodSchemaSchema,
        v.description(
          "The controls for the card's spending period.\n\nThey let you set or modify the dates when the card should become available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe spending period dates must be in the future.\n\nThe dates are inclusive.\nThis means that:\n- If you set the `start_date` to `2026-03-31`, the card will become active on that day.\n- If you set the `end_date` to `2027-12-31`, the card will be active through that day, and will be locked/terminated starting on 1st Jan 2028.\n\n:::note\nYou can update the spending period settings in a few ways, depending on your use case:\n- To remove the start date, but keep the end date settings, provide the current `spending_period` settings without the `start_date`.\n- To remove the start date when no end date is set, provide the `spending_period.start_date` set to `null`.\n- To remove **all** spending period settings, provide `spending_period` set to `null`.\n\nIf you wish to erase a spending period end date, you can do this in a similar way, applying the steps to `spending_period.end_date` and `spending_period.end_date_action`.\n:::",
        ),
      ),
    ),
    categories: v.optional(
      v.pipe(
        v.array(BusinessMerchantCategorySchema),
        v.description(
          'The list of merchant categories to be available for card spending.\nUse `null` to erase the value and reset to empty (all categories will be allowed).',
        ),
      ),
    ),
    merchant_controls: v.optional(
      v.pipe(
        MerchantControlsSchemaSchema,
        v.description(
          'The merchant-level controls for card spending.\n\nThey let you block or allow the card to only transact with specific merchants.',
        ),
      ),
    ),
    mcc_controls: v.optional(
      v.pipe(
        v.nullable(MccControlsSchemaSchema),
        v.description(
          'The MCC controls for card spending.\nSet to `null` to remove MCC controls.\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
        ),
      ),
    ),
    countries: v.optional(
      v.pipe(
        v.array(
          v.pipe(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)), v.metadata({ examples: ['GB'] })),
        ),
        v.description(
          'The list of countries where the card can be used, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
        ),
      ),
    ),
    accounts: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
        ),
      ),
    ),
  }),
  response: CardInvitationUpdatedResponseSchema,
})

export const postCardInvitationsCardInvitationIdCancelHandler = defineHandler({
  param: v.object({
    card_invitation_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const getCardsHandler = defineHandler({
  query: v.object({
    created_after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'the date-time at which the request is made',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: CardsResponseSchema,
})

export const postCardsHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: v.object({
    request_id: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(40)),
      v.description(
        'A unique ID of the request that you provide.\n\nThere is no strict requirement on the format of this ID, but we suggest using v4 UUIDs.\n\n:::warning\nThis ID is used to prevent duplicate card creation requests in case of a lost connection or client error, so make sure you use the same `request_id` for requests related to the same card.\nThe deduplication is limited to 24 hours counting from the first request using a given ID.\nFor more information, see the guides: [Manage cards - Idempotency](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#idempotency).\n:::',
      ),
    ),
    holder_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          "The ID of the team member to assign as the holder of the card.\n\n:::tip\nTo retrieve a team member's ID, use the [`GET /team-members` operation](https://developer.revolut.com/docs/api/business#get-team-members).\n:::\n\nFor virtual cards (`virtual=true`), this field is optional.                    \nIf not provided, the type of the issued card depends on `contact_ids`:\n  - `contact_ids` provided → [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)\n  - `contact_ids` not specified → [auto-issued card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)",
        ),
      ),
    ),
    contact_ids: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.minLength(1),
          v.maxLength(5),
        ),
        v.description(
          'The list of [contacts](https://help.revolut.com/business/help/cards/more-on-cards/company-cards/) for the card.\nUp to 5 team members sharing the card, much like co-holders.\nCan be [edited](https://developer.revolut.com/docs/api/business#update-card-contacts).\n\nAllowed only for [company cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`virtual=true`, `holder_id` not specified).',
        ),
      ),
    ),
    product: v.optional(
      v.pipe(
        v.object({
          code: v.pipe(
            v.string(),
            v.description('The code of the card product.'),
            v.metadata({ examples: ['MBJ'] }),
          ),
        }),
        v.description(
          'The card product offered by the card provider for this card.\nIn other words, the program that the card is issued under.\n\nProvided only for virtual cards with no holder ID (`virtual=true`, and `holder_id` not specified):\n- **Required** for [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`contact_ids` not specified)\n- Optional for [company cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`contact_ids` specified)\n\nNot allowed for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`holder_id` present).\n\n:::note\nThis property is only available to travel intermediaries using our travel solution.\nTo use it, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
        ),
      ),
    ),
    virtual: v.pipe(
      v.literal(true),
      v.description(
        'Specifies the type of the card. \nMust be set to `true`, as with the API, you can create only virtual cards.\n\n:::tip\nTo create a physical card, use the [Revolut Business app](https://business.revolut.com).\n:::',
      ),
    ),
    label: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(30)),
        v.description(
          'The label for the issued card, displayed in the UI to help distinguish between cards.\nIf not specified, no label will be added.',
        ),
      ),
    ),
    references: v.optional(
      v.pipe(
        CardReferencesSchema,
        v.description(
          'References for the card.\nUp to 5 name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\n\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present). \n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, they will only be applied to future transactions. \nExisting transaction are not affected.\n:::',
        ),
      ),
    ),
    spending_limits: v.optional(
      v.pipe(
        SpendingLimitsSchemaSchema,
        v.description(
          'All spending limits set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.',
        ),
      ),
    ),
    spending_period: v.optional(
      v.pipe(
        SpendingPeriodSchemaSchema,
        v.description(
          "The controls for the card's spending period.\n\nThey let you set the dates when the card becomes available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe dates provided must be in the future.",
        ),
      ),
    ),
    categories: v.optional(
      v.pipe(
        v.array(BusinessMerchantCategorySchema),
        v.description(
          'The list of merchant categories to be available for card spending.\nIf not specified, all categories will be allowed.',
        ),
      ),
    ),
    merchant_controls: v.optional(
      v.pipe(
        MerchantControlsSchemaSchema,
        v.description(
          'The merchant-level controls for card spending.\n\nThey let you block or allow the card to only transact with specific merchants.',
        ),
      ),
    ),
    mcc_controls: v.optional(
      v.pipe(
        MccControlsSchemaSchema,
        v.description(
          'Restricts card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
        ),
      ),
    ),
    countries: v.optional(
      v.pipe(
        v.array(
          v.pipe(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)), v.metadata({ examples: ['GB'] })),
        ),
        v.description(
          'Restricts card use to specified countries, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
        ),
      ),
    ),
    accounts: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
        ),
      ),
    ),
  }),
  response: CardCreatedResponseSchema,
})

export const getCardsCardIdHandler = defineHandler({
  param: v.object({
    card_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: CardResponseWithTerminatedSchema,
})

export const deleteCardsCardIdHandler = defineHandler({
  param: v.object({
    card_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const patchCardsCardIdHandler = defineHandler({
  param: v.object({
    card_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: v.partial(
    v.object({
      label: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(30)),
        v.description('The label of the card.'),
      ),
      spending_limits: v.pipe(
        SpendingLimitsSchemaSchema,
        v.description(
          'All spending limits set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.\n\nUse `null` as the value for a specific limit to erase that limit.\nUse `null` as the value for the `spending_limits` object to erase all limits.\n\n:::note\nUpdating a spending limit does not reset the spending counter.\nFor more information, see the guides: [Manage cards - Update a card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#update-a-card).\n:::',
        ),
      ),
      spending_period: v.pipe(
        SpendingPeriodSchemaSchema,
        v.description(
          "The controls for the card's spending period.\n\nThey let you set or modify the dates when the card becomes available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe spending period dates must be in the future.\n\nThe dates are inclusive.\nThis means that:\n- If you set the `start_date` to `2025-12-31`, the card will become active on that day.\n- If you set the `end_date` to `2026-06-01`, the card will be active through that day, and will be locked/terminated starting on 2nd June 2026.\n\n:::note []\nIf you wish to unlock a card with a spending period starting in the future and make it available for spending right away, you can do it in a few ways, depending on your use case:\n- To remove the start date, but keep the end date settings, provide the current `spending_period` settings without the `start_date`.\n- To remove the start date when no end date is set, provide the `spending_period.start_date` set to `null`.\n- To remove **all** spending period settings, either provide `spending_period` set to `null`, or use the dedicated endpoint to [unlock](https://developer.revolut.com/docs/api/business#unlock-card) the card.\n\nIf you wish to erase a spending period end date, you can do this in a similar way, applying the steps to `spending_period.end_date` and `spending_period.end_date_action`.\n:::",
        ),
      ),
      categories: v.pipe(
        v.array(BusinessMerchantCategorySchema),
        v.description(
          'The list of merchant categories that will be available for card spending.\nUse `null` to erase the value and reset to empty (all categories will be allowed).',
        ),
      ),
      merchant_controls: v.pipe(
        MerchantControlsSchemaSchema,
        v.description(
          'The merchant-level controls for card spending.\n\nThey let you block or allow the card to only transact with specific merchants.',
        ),
      ),
      mcc_controls: v.pipe(
        v.nullable(MccControlsSchemaSchema),
        v.description(
          'The MCC controls for card spending.\nSet to `null` to remove MCC controls.\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
        ),
      ),
      countries: v.pipe(
        v.array(
          v.pipe(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)), v.metadata({ examples: ['GB'] })),
        ),
        v.description(
          'The list of countries where the card can be used, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
        ),
      ),
      accounts: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
        ),
      ),
    }),
  ),
  response: CardResponseSchema,
})

export const putCardsCardIdContactsHandler = defineHandler({
  param: v.object({
    card_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: CardContactsSchema,
  response: CardContactsSchema,
})

export const putCardsCardIdReferencesHandler = defineHandler({
  param: v.object({
    card_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: CardReferencesSchema,
  response: v.pipe(
    CardReferencesSchema,
    v.description(
      'References for the card.\nUp to 5 name-value pairs assigned to the card for tracking.\n\nThe names must be unique.\nThe references can be amended up to 10 times.',
    ),
  ),
})

export const postCardsCardIdFreezeHandler = defineHandler({
  param: v.object({
    card_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const postCardsCardIdUnfreezeHandler = defineHandler({
  param: v.object({
    card_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const postCardsCardIdLockHandler = defineHandler({
  param: v.object({
    card_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const postCardsCardIdUnlockHandler = defineHandler({
  param: v.object({
    card_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const getCardsCardIdSensitiveDetailsHandler = defineHandler({
  param: v.object({
    card_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: v.object({
    pan: v.pipe(v.string(), v.description('The PAN (Primary Account Number) of the card.')),
    cvv: v.pipe(v.string(), v.description('The CVV (Card Verification Value) of the card.')),
    expiry: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{2}\/[0-9]{4}$/)),
      v.description('The card expiration date.'),
    ),
  }),
})

export const getCounterpartiesHandler = defineHandler({
  query: v.object({
    name: v.optional(v.string()),
    account_no: v.optional(v.string()),
    sort_code: v.optional(v.string()),
    iban: v.optional(v.string()),
    bic: v.optional(v.string()),
    created_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'the date-time at which the request is made',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: CounterpartiesSchema,
})

export const getCounterpartiesCountriesHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: CounterpartyCountriesResponseSchema,
})

export const getCounterpartiesFieldsHandler = defineHandler({
  query: v.object({
    country: BankCountryCodeSchema,
    currency: CurrencySchema,
    recipient_type: v.picklist(['personal', 'business']),
    route: v.optional(v.string()),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: CounterpartyRequirementsResponseSchema,
})

export const patchCounterpartiesCounterpartyIdPaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: v.object({
    counterparty_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    payment_method_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: UpdateCounterpartyPaymentMethodRequestSchema,
})

export const postCounterpartyHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: CreateCounterpartyRequestSchema,
  response: CounterpartySchema,
})

export const getCounterpartyCounterpartyIdHandler = defineHandler({
  param: v.object({
    counterparty_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: CounterpartySchema,
})

export const deleteCounterpartyCounterpartyIdHandler = defineHandler({
  param: v.object({
    counterparty_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const getRateHandler = defineHandler({
  query: v.object({
    from: CurrencySchema,
    amount: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    to: CurrencySchema,
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: ExchangeRateResponseSchema,
})

export const postExchangeHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: ExchangeRequestSchema,
  response: ExchangeResponseSchema,
})

export const getExchangeReasonsHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: ExchangeReasonsSchema,
})

export const getExpensesHandler = defineHandler({
  query: v.object({
    from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    state: v.optional(
      v.picklist([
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
    transaction_type: v.optional(
      v.picklist([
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
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: ExpensesSchema,
})

export const getExpensesExpenseIdHandler = defineHandler({
  param: v.object({
    expense_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: ExpenseSchema,
})

export const getExpensesExpenseIdReceiptsReceiptIdContentHandler = defineHandler({
  param: v.object({
    expense_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    receipt_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const getLabelGroupsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ examples: [10], default: 100 }),
    ),
    page_token: v.optional(PageTokenSchema),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: v.object({
    next_page_token: v.optional(PageTokenSchema),
    label_groups: v.pipe(v.array(LabelGroupResponseSchema), v.description('List of label groups.')),
  }),
})

export const postLabelGroupsHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: CreateLabelGroupRequestSchema,
  response: ResourceCreatedResponseSchema,
})

export const getLabelGroupsGroupIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: LabelGroupResponseSchema,
})

export const deleteLabelGroupsGroupIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const patchLabelGroupsGroupIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: UpdateLabelGroupRequestSchema,
})

export const getLabelGroupsGroupIdLabelsHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ examples: [10], default: 100 }),
    ),
    page_token: v.optional(PageTokenSchema),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: v.object({
    next_page_token: v.optional(PageTokenSchema),
    labels: v.pipe(
      v.array(LabelResponseSchema),
      v.description('List of labels in the specified group'),
    ),
  }),
})

export const postLabelGroupsGroupIdLabelsHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: CreateLabelRequestSchema,
  response: ResourceCreatedResponseSchema,
})

export const deleteLabelGroupsGroupIdLabelsLabelIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
    ),
    label_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['33279b4f-97ac-4a6f-8932-c6a3b0974060'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const patchLabelGroupsGroupIdLabelsLabelIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
    ),
    label_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['33279b4f-97ac-4a6f-8932-c6a3b0974060'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: UpdateLabelRequestSchema,
})

export const getPaymentDraftsHandler = defineHandler({
  query: v.partial(v.object({ source: v.picklist(['api', 'integration', 'email', 'all']) })),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: PaymentDraftsResponseSchema,
})

export const postPaymentDraftsHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: CreatePaymentDraftRequestSchema,
  response: CreatePaymentDraftResponseSchema,
})

export const getPaymentDraftsPaymentDraftIdHandler = defineHandler({
  param: v.object({
    payment_draft_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: PaymentDraftResponseSchema,
})

export const deletePaymentDraftsPaymentDraftIdHandler = defineHandler({
  param: v.object({
    payment_draft_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const patchPaymentDraftsPaymentDraftIdHandler = defineHandler({
  param: v.object({
    payment_draft_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: UpdatePaymentDraftRequestSchema,
})

export const postPaymentDraftsPaymentDraftIdPaymentsHandler = defineHandler({
  param: v.object({
    payment_draft_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: PaymentRequestSchema,
  response: CreatePaymentDraftPaymentResponseSchema,
})

export const deletePaymentDraftsPaymentDraftIdPaymentsPaymentIdHandler = defineHandler({
  param: v.object({
    payment_draft_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    payment_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const patchPaymentDraftsPaymentDraftIdPaymentsPaymentIdHandler = defineHandler({
  param: v.object({
    payment_draft_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    payment_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: UpdateDraftPaymentRequestSchema,
})

export const getPayoutLinksHandler = defineHandler({
  query: v.object({
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(PayoutLinkStateSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    created_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'the date-time at which the request is made',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: PayoutLinksSchema,
})

export const postPayoutLinksHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: CreatePayoutLinkRequestSchema,
  response: PayoutLinkInitialPropsSchema,
})

export const getPayoutLinksPayoutLinkIdHandler = defineHandler({
  param: v.object({
    payout_link_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: PayoutLinkSchema,
})

export const postPayoutLinksPayoutLinkIdCancelHandler = defineHandler({
  param: v.object({
    payout_link_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const postSandboxTransactionsIdActionHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    action: v.pipe(
      v.picklist(['complete', 'revert', 'decline', 'fail']),
      v.description(
        'Indicates the transaction state update. Possible values:\n- `complete` - Transaction is successfully processed.\n- `revert` - Transaction is reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible.\n- `decline` - Transaction is declined to the user for a good reason, such as insufficient account balance, wrong receiver information, etc.\n- `fail` - Transaction fails during initiation or completion. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc.',
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the transfer whose state was updated.'),
    ),
    state: v.pipe(
      v.picklist(['completed', 'reverted', 'declined', 'failed']),
      v.description(
        'Indicates the simulated transaction state. Possible values:\n- `completed` - Transaction was successfully processed.\n- `reverted` - Transaction was reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible.\n- `declined` - Transaction was declined to the user for a good reason, such as insufficient account balance, wrong receiver information, etc.\n- `failed` - Transaction failed during initiation or completion. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc.',
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time the transfer was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    ),
    completed_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the transfer was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
        ),
      ),
    ),
  }),
})

export const postSandboxTopupHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the account that you want to top up.'),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.maxValue(10000)),
      v.description('The amount with which you want to top up the account.'),
    ),
    currency: v.pipe(
      CurrencySchema,
      v.description('The currency of the account that you want to top up.'),
    ),
    reference: v.pipe(
      v.optional(v.string(), 'Test Top-up'),
      v.description('A short description for your top up.'),
    ),
    state: v.pipe(
      v.optional(v.picklist(['pending', 'completed', 'reverted', 'failed']), 'completed'),
      v.description('The state to which you want to set the top-up transaction.'),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the account that was topped up.'),
    ),
    state: v.pipe(
      v.picklist(['pending', 'completed', 'reverted', 'failed']),
      v.description('The state of the top-up transaction.'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    ),
    completed_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
        ),
      ),
    ),
  }),
})

export const getTaxRatesHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ examples: [10], default: 100 }),
    ),
    page_token: v.optional(PageTokenSchema),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: v.object({
    next_page_token: v.optional(PageTokenSchema),
    tax_rates: v.array(TaxRateResponseSchema),
  }),
})

export const postTaxRatesHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: CreateTaxRateRequestSchema,
  response: ResourceCreatedResponseSchema,
})

export const getTaxRatesTaxRateIdHandler = defineHandler({
  param: v.object({
    tax_rate_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: TaxRateResponseSchema,
})

export const deleteTaxRatesTaxRateIdHandler = defineHandler({
  param: v.object({
    tax_rate_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const patchTaxRatesTaxRateIdHandler = defineHandler({
  param: v.object({
    tax_rate_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: UpdateTaxRateRequestSchema,
})

export const getTeamMembersHandler = defineHandler({
  query: v.object({
    created_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'the date-time at which the request is made',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: v.array(TeamMemberSchema),
})

export const postTeamMembersHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: v.object({
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('The email address of the invited member.'),
    ),
    role_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) to assign to the new member.',
      ),
    ),
  }),
  response: v.object({
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('The email address of the invited member.'),
    ),
    id: v.pipe(v.string(), v.description('The ID of the invited member.')),
    role_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) assigned to the member.',
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the member was created.'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the member was last updated.'),
    ),
  }),
})

export const getTeamMembersTeamMemberIdHandler = defineHandler({
  param: v.object({
    team_member_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: TeamMemberSchema,
})

export const deleteTeamMembersTeamMemberIdHandler = defineHandler({
  param: v.object({
    team_member_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const putTeamMembersTeamMemberIdDepartmentHandler = defineHandler({
  param: v.object({
    team_member_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: v.object({
    department_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the department to assign to the team member.'),
    ),
  }),
})

export const deleteTeamMembersTeamMemberIdDepartmentHandler = defineHandler({
  param: v.object({
    team_member_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const putTeamMembersTeamMemberIdManagerHandler = defineHandler({
  param: v.object({
    team_member_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: v.object({
    manager_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the manager to assign to the team member.'),
    ),
  }),
})

export const deleteTeamMembersTeamMemberIdManagerHandler = defineHandler({
  param: v.object({
    team_member_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const putTeamMembersTeamMemberIdRoleHandler = defineHandler({
  param: v.object({
    team_member_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: v.object({
    role_id: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(40)),
      v.description(
        'The ID of the role to assign to the team member.\n\nFor default roles (such as `Owner`, `Admin`, `Member`), the ID is the same as the role name.\nFor custom roles, use the UUID returned by the [`GET /roles` operation](#get-roles).',
      ),
    ),
  }),
})

export const postTeamMembersTeamMemberIdSuspendHandler = defineHandler({
  param: v.object({
    team_member_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const postTeamMembersTeamMemberIdUnsuspendHandler = defineHandler({
  param: v.object({
    team_member_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const getRolesHandler = defineHandler({
  query: v.object({
    created_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'the date-time at which the request is made',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: v.array(RoleSchema),
})

export const getDepartmentsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    page_token: v.optional(PageTokenSchema),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: v.object({
    departments: v.array(DepartmentSchema),
    next_page_token: v.optional(
      v.pipe(
        v.string(),
        v.description('Token to fetch the next page.\n\nOmitted when there are no more results.'),
      ),
    ),
  }),
})

export const postDepartmentsHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('The name of the department.'),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the created department.'),
    ),
  }),
})

export const getDepartmentsDepartmentIdHandler = defineHandler({
  param: v.object({
    department_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: DepartmentSchema,
})

export const deleteDepartmentsDepartmentIdHandler = defineHandler({
  param: v.object({
    department_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const patchDepartmentsDepartmentIdHandler = defineHandler({
  param: v.object({
    department_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'] }),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('The new name for the department.'),
    ),
  }),
})

export const getTransactionsHandler = defineHandler({
  query: v.object({
    from: v.optional(v.string()),
    to: v.optional(v.string(), 'the date-time at which the request is made'),
    account: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    type: v.optional(TransactionTypeSchema),
    request_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['invoice00912345'] }))),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['created', 'pending', 'completed', 'declined', 'failed', 'reverted'])),
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: TransactionsSchema,
})

export const getTransactionIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ id_type: v.literal('request_id') })),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: TransactionSchema,
})

export const postPayHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: TransactionPaymentRequestSchema,
  response: TransferResponseSchema,
})

export const postPayIndicativeQuoteHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: IndicativeQuoteRequestSchema,
  response: IndicativeQuoteResponseSchema,
})

export const postPayFieldsHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: PaymentRequirementsRequestSchema,
  response: PaymentRequirementsResponseSchema,
})

export const postTransferHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: TransferRequestSchema,
  response: TransferResponseSchema,
})

export const getTransferReasonsHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: TransferReasonsSchema,
})

export const getWebhookHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: WebhookV1Schema,
})

export const postWebhookHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: WebhookV1Schema,
})

export const deleteWebhookHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const getWebhooksHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: WebhooksSchema,
})

export const postWebhooksHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: CreateWebhookRequestSchema,
  response: WebhookV2Schema,
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhook_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: WebhookV2Schema,
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhook_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
})

export const patchWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhook_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: UpdateWebhookRequestSchema,
  response: WebhookV2BasicSchema,
})

export const postWebhooksWebhookIdRotateSigningSecretHandler = defineHandler({
  param: v.object({
    webhook_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  json: WebhookSigningSecretRotateRequestSchema,
  response: WebhookV2Schema,
})

export const getWebhooksWebhookIdFailedEventsHandler = defineHandler({
  param: v.object({
    webhook_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    created_before: v.optional(v.string(), 'the date-time at which the request is made'),
  }),
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
    ),
    'revolut-api-timestamp': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
    ),
    'revolut-api-signature': v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    ),
  }),
  response: WebhookEventsSchema,
})
