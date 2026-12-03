import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountingCategoryResponseSchema = type({
  id: type('string.uuid').describe('The unique ID of the accounting category.'),
  name: type('string').describe('The name of the accounting category.'),
  'code?': type('string').describe('The code of the accounting category.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the accounting category was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the accounting category was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'default_tax_rate_id?': type('string.uuid').describe(
    'The ID of the default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) applied to items in this accounting category unless overridden for a specific item.',
  ),
})

export type AccountingCategoryResponse = typeof AccountingCategoryResponseSchema.infer

export const AccountingTaxRateSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The name of the tax.'),
  'percentage?': type('number >= 0 & number <= 100').describe(
    'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.',
  ),
}).describe('The tax rate that can be applied to financial records, such as expenses.')

export type AccountingTaxRate = typeof AccountingTaxRateSchema.infer

export const AccountCurrencySchema = type('string')
  .and(/^[A-Z]{3}$/)
  .describe('[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.')

export type AccountCurrency = typeof AccountCurrencySchema.infer

export const AccountSchema = type({
  id: type('string.uuid').describe('The account ID.'),
  'name?': type('string').describe('The account name.'),
  balance: type('number').describe('The current balance on the account.'),
  currency: AccountCurrencySchema,
  state: type("'active' | 'inactive'").describe('Indicates the state of the account.'),
  public: type('boolean').describe(
    'Indicates whether the account is visible to other businesses on Revolut.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the account was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the account was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  account_type: type(
    "'current' | 'merchant' | 'savings' | 'credit' | 'debt' | 'blocking' | 'other'",
  ).describe(
    "The type of the account.\n\n| Value | Description |\n| --- | --- |\n| **`current`** | Standard account for everyday spending and transfers. |\n| **`merchant`** | Account for receiving payments as a [merchant](https://developer.revolut.com/docs/guides/merchant/introduction), for example from sales, invoices, and payment requests. |\n| **`savings`** | Savings account, such as a vault or cashback account. |\n| **`credit`** | Account associated with a credit card. |\n| **`debt`** | Account holding funds blocked or collected on behalf of a government authority. The account holder can't use these funds, and they contribute to the total negative balance. |\n| **`blocking`** | Account holding funds temporarily blocked during a compliance review. |\n| **`other`** | Any account type not covered by the above categories. |",
  ),
}).describe('')

export type Account = typeof AccountSchema.infer

export const AccountsSchema = type(AccountSchema).array()

export type Accounts = typeof AccountsSchema.infer

export const BeneficiaryAddressSchema = type({
  'street_line1?': type('string').describe('Street line 1 information.'),
  'street_line2?': type('string').describe('Street line 2 information.'),
  'region?': type('string').describe(
    'The name of the region (state or province), for example, Ontario for Canada.',
  ),
  'city?': type('string').describe('The name of the city.'),
  country: type('string')
    .and(/^[A-Z]{2}$/)
    .describe(
      'The country of the counterparty, as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
    ),
  postcode: type('string').describe('The postcode of the counterparty address.'),
}).describe('The address of the counterparty.')

export type BeneficiaryAddress = typeof BeneficiaryAddressSchema.infer

export const BankCountryCodeSchema = type('string')
  .and(/^[A-Z]{2}$/)
  .describe(
    'The country of the bank, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
  )

export type BankCountryCode = typeof BankCountryCodeSchema.infer

export const PaymentSystemSchema = type(
  "'chaps' | 'bacs' | 'faster_payments' | 'sepa' | 'swift' | 'ach' | 'elixir' | 'sorbnet' | 'nics' | 'rix' | 'sumclearing'",
).describe('Indicates the payment scheme used to execute transactions.')

export type PaymentSystem = typeof PaymentSystemSchema.infer

export const EstimatedTimeSchema = type({
  unit: type("'days' | 'hours'").describe(
    'The estimated time unit of the inbound transfer of the funds.',
  ),
  'min?': type('number.integer').describe('The minimum time estimate.'),
  'max?': type('number.integer').describe('The maximum time estimate.'),
}).describe(
  'The estimated time of the inbound transfer of the funds, i.e. when we expect the recipient to receive the transfer.',
)

export type EstimatedTime = typeof EstimatedTimeSchema.infer

export const AccountBankDetailsItemSchema = type({
  'iban?': type('string').describe('The IBAN number.'),
  'bic?': type('string').describe('The BIC number, also known as SWIFT code.'),
  'account_no?': type('string').describe('The account number.'),
  'sort_code?': type('string').describe('The sort code of the account.'),
  'routing_number?': type('string').describe('The routing number of the account.'),
  beneficiary: type('string').describe('The name of the counterparty.'),
  beneficiary_address: BeneficiaryAddressSchema,
  'bank_country?': BankCountryCodeSchema,
  'pooled?': type('boolean').describe('Indicates whether the account address is pooled or unique.'),
  'unique_reference?': type('string').describe('The reference of the pooled account.'),
  schemes: type(PaymentSystemSchema)
    .array()
    .describe('The schemes that are available for this currency account.'),
  estimated_time: EstimatedTimeSchema,
}).describe('')

export type AccountBankDetailsItem = typeof AccountBankDetailsItemSchema.infer

export const AccountBankDetailsItemsSchema = type(AccountBankDetailsItemSchema)
  .array()
  .describe('Indicates the payment scheme used to execute transactions.')

export type AccountBankDetailsItems = typeof AccountBankDetailsItemsSchema.infer

export const AccountNameValidationReasonUKSchema = type({
  'type?': type("'uk_cop' | 'eu_cop' | 'ro_cop' | 'au_cop'").describe(
    'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor UK, the values is: `uk_cop`.',
  ),
  'code?': type(
    "'close_match' | 'individual_account_name_matched' | 'company_account_name_matched' | 'individual_account_close_match' | 'company_account_close_match' | 'not_matched' | 'account_does_not_exist' | 'account_switched' | 'cannot_be_checked'",
  ).describe(
    "The reason code.\nPossible values for UK:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** | The provided name is similar to the account name, the account type is correct. The actual name is returned. |\n| **`individual_account_name_matched`** | The names match but the counterparty is an individual, not a business. |\n| **`company_account_name_matched`** | The names match but the counterparty is a business, not an individual. |\n| **`individual_account_close_match`** | The provided name is similar to the account name, and the account type is incorrect – the counterparty is an individual, not a business. The actual name is returned. |\n| **`company_account_close_match`** | The provided name is similar to the account name, and the account type is incorrect - the counterparty is a business, not an individual. The actual name is returned. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
  ),
}).describe(
  'A code which explains why a given result was returned, and the service that returned it.\nFor example, it might happen that the details you provided match the account details, but you specified the counterparty as an individual, and the account type is business.',
)

export type AccountNameValidationReasonUK = typeof AccountNameValidationReasonUKSchema.infer

export const AccountNameValidationReasonAUSchema = type({
  'type?': type("'uk_cop' | 'eu_cop' | 'ro_cop' | 'au_cop'").describe(
    'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor AU, the value is: `au_cop`.',
  ),
  'code?': type(
    "'close_match' | 'individual_account_name_matched' | 'company_account_name_matched' | 'individual_account_close_match' | 'company_account_close_match' | 'not_matched' | 'account_does_not_exist' | 'account_switched' | 'cannot_be_checked'",
  ).describe(
    "The reason code.\nPossible values for AU:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** (business accounts): | The provided name is similar to the account name. The actual name is returned. Mismatched account type is corrected. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
  ),
}).describe(
  'A code which explains why a given result was returned, and the service that returned it.\nIn some cases, it may provide more details about the result.',
)

export type AccountNameValidationReasonAU = typeof AccountNameValidationReasonAUSchema.infer

export const AccountNameValidationReasonROSchema = type({
  'type?': type("'uk_cop' | 'eu_cop' | 'ro_cop' | 'au_cop'").describe(
    'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor RO, the value is: `ro_cop`.',
  ),
  'code?': type(
    "'close_match' | 'individual_account_name_matched' | 'company_account_name_matched' | 'individual_account_close_match' | 'company_account_close_match' | 'not_matched' | 'account_does_not_exist' | 'account_switched' | 'cannot_be_checked'",
  ).describe(
    'The reason code.\nPossible values for RO:\n\n| Value | Description |\n| --- | --- |\n| **`cannot_be_checked`** | The account cannot be checked. |',
  ),
}).describe(
  'A code which explains why a given result was returned, and the service that returned it.',
)

export type AccountNameValidationReasonRO = typeof AccountNameValidationReasonROSchema.infer

export const AccountNameValidationReasonEURSchema = type({
  'type?': type("'uk_cop' | 'eu_cop' | 'ro_cop' | 'au_cop'").describe(
    'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor EUR, the value is: `eu_cop`.',
  ),
  'code?': type(
    "'close_match' | 'individual_account_name_matched' | 'company_account_name_matched' | 'individual_account_close_match' | 'company_account_close_match' | 'not_matched' | 'account_does_not_exist' | 'account_switched' | 'cannot_be_checked'",
  ).describe(
    "The reason code.\nPossible values for EUR:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** | The provided name is similar to the account name. The actual name is returned. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
  ),
}).describe(
  'A code which explains why a given result was returned, and the service that returned it.\nFor example, it might happen that the details you provided match the account details, but you specified the counterparty as an individual, and the account type is business.',
)

export type AccountNameValidationReasonEUR = typeof AccountNameValidationReasonEURSchema.infer

export const AmountSchema = type('number').describe('The amount of money.')

export type Amount = typeof AmountSchema.infer

export const CurrencySchema = type('string')
  .and(/^[A-Z]{3}$/)
  .describe('[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.')

export type Currency = typeof CurrencySchema.infer

export const AmountWithCurrencySchema = type({
  'amount?': type('number').describe('The amount of the transaction.'),
  'currency?': CurrencySchema,
}).describe('')

export type AmountWithCurrency = typeof AmountWithCurrencySchema.infer

export const UpdateCounterpartyPaymentMethodAddressSchema = type({
  street_line1: type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Street line 1 information.'),
  'street_line2?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Street line 2 information.'),
  'region?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the region (state or province), for example, Ontario for Canada.'),
  city: type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the city.'),
  country: type('string')
    .and(/^[A-Z]{2}$/)
    .describe(
      'The country of the counterparty, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
    ),
  postcode: type('string')
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe('The postcode of the counterparty address.'),
}).describe(
  "The updated address for the counterparty's payment method. All required fields must be provided.",
)

export type UpdateCounterpartyPaymentMethodAddress =
  typeof UpdateCounterpartyPaymentMethodAddressSchema.infer

export const UpdateCounterpartyPaymentMethodRequestSchema = type({
  address: UpdateCounterpartyPaymentMethodAddressSchema,
}).describe("The request body for updating a counterparty's payment method address.")

export type UpdateCounterpartyPaymentMethodRequest =
  typeof UpdateCounterpartyPaymentMethodRequestSchema.infer

export const BusinessMerchantCategorySchema = type.enumerated(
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
)

export type BusinessMerchantCategory = typeof BusinessMerchantCategorySchema.infer

export const CardInvitationIdSchema = type('string.uuid').describe('The ID of the card invitation.')

export type CardInvitationId = typeof CardInvitationIdSchema.infer

export const CardInvitationStateSchema = type(
  "'created' | 'expired' | 'failed' | 'redeemed'",
).describe(
  'The current state of the card invitation:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | Invitation has been created but not yet claimed. |\n| **`expired`** | Invitation has expired due to expiry date being reached or manual cancellation. |\n| **`failed`** | Invitation claim attempt failed. |\n| **`redeemed`** | Invitation has been successfully claimed. |\n\nTo learn more about card invitation lifecycle, see the guide: [Manage card invitations → Card invitation state](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#card-invitation-state).',
)

export type CardInvitationState = typeof CardInvitationStateSchema.infer

export const CardInvitationCreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date and time the card invitation was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
)

export type CardInvitationCreatedAt = typeof CardInvitationCreatedAtSchema.infer

export const CardInvitationUpdatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date and time the card invitation was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
)

export type CardInvitationUpdatedAt = typeof CardInvitationUpdatedAtSchema.infer

export const CardInvitationExpiryDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date and time after which this card invitation expires if not claimed or cancelled before then.\nSpecified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n:::note\nOnly returned for invitations in state `created`.\n:::tip\nFor other states, to find out when a card invitation transitioned to its [final state](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#card-invitation-state), check the `updated_at` value. \n:::',
)

export type CardInvitationExpiryDate = typeof CardInvitationExpiryDateSchema.infer

export const CardInvitationCardIdSchema = type('string.uuid').describe(
  'The ID of the card issued after this invitation was claimed. \n:::note\nOnly returned for invitations in state `redeemed`.\n:::\n',
)

export type CardInvitationCardId = typeof CardInvitationCardIdSchema.infer

export const CardInvitationCreatedHolderIdSchema = type('string.uuid').describe(
  'The ID of the team member to be assigned as the holder of the card after the invitation is claimed.',
)

export type CardInvitationCreatedHolderId = typeof CardInvitationCreatedHolderIdSchema.infer

export const CardInvitationHolderIdSchema = type('string.uuid').describe(
  'The ID of the team member to be assigned as the holder of the card after the invitation is claimed.\n\n:::note\nIf the team member has been deleted since the invitation was created, the `holder_id` is not returned.\n:::',
)

export type CardInvitationHolderId = typeof CardInvitationHolderIdSchema.infer

export const CardInvitationVirtualSchema = type('boolean').describe(
  'Specifies whether the issued card will be a virtual (`true`) or physical (`false`) one.',
)

export type CardInvitationVirtual = typeof CardInvitationVirtualSchema.infer

export const CardInvitationLabelSchema = type('string').describe('The label of the card.')

export type CardInvitationLabel = typeof CardInvitationLabelSchema.infer

export const SpendingPeriodSchemaSchema = type('unknown | unknown')

export type SpendingPeriodSchema = typeof SpendingPeriodSchemaSchema.infer

export const CardInvitationSpendingPeriodSchema = SpendingPeriodSchemaSchema.describe(
  "The controls for the card's spending period.\n\nThey specify the dates when the card will become available or unavailable for spending, and define what happens after the end date.",
)

export type CardInvitationSpendingPeriod = typeof CardInvitationSpendingPeriodSchema.infer

export const CardInvitationCategoriesSchema = type(BusinessMerchantCategorySchema)
  .array()
  .describe(
    'The list of merchant categories that will be available for card spending.             \nIf this parameter is not specified, categories are not restricted.',
  )

export type CardInvitationCategories = typeof CardInvitationCategoriesSchema.infer

export const CardInvitationCountriesSchema = type(type('string').and(/^[A-Z]{2}$/))
  .array()
  .describe(
    'The list of countries where the team member will be able to use the card.\nSpecified as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
  )

export type CardInvitationCountries = typeof CardInvitationCountriesSchema.infer

export const CardInvitationAccountsSchema = type('string.uuid[]').describe(
  'The list of accounts that will be linked to the card.',
)

export type CardInvitationAccounts = typeof CardInvitationAccountsSchema.infer

export const TransactionLimitCurrencySchema = type('string')
  .and(/^[A-Z]{3}$/)
  .describe(
    'The currency of the spending limit, provided as [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code in upper case.',
  )

export type TransactionLimitCurrency = typeof TransactionLimitCurrencySchema.infer

export const SpendingLimitSingleTransactionSchema = type({
  amount: type('number').describe('The value of the spending limit.'),
  currency: TransactionLimitCurrencySchema,
}).describe('The limit for a single transaction.')

export type SpendingLimitSingleTransaction = typeof SpendingLimitSingleTransactionSchema.infer

export const SpendingLimitPeriodicSchema = type({
  amount: type('number').describe('The value of the spending limit.'),
  currency: TransactionLimitCurrencySchema,
}).describe('The limit for transactions within a given period.')

export type SpendingLimitPeriodic = typeof SpendingLimitPeriodicSchema.infer

export const SpendingLimitsSchemaSchema = type({
  'single?': SpendingLimitSingleTransactionSchema.describe('The limit for a single transaction.'),
  'day?': SpendingLimitPeriodicSchema.describe('The daily limit for transactions.'),
  'week?': SpendingLimitPeriodicSchema.describe('The weekly limit for transactions.'),
  'month?': SpendingLimitPeriodicSchema.describe('The monthly limit for transactions.'),
  'quarter?': SpendingLimitPeriodicSchema.describe('The quarterly limit for transactions.'),
  'year?': SpendingLimitPeriodicSchema.describe('The yearly limit for transactions.'),
  'all_time?': SpendingLimitPeriodicSchema.describe('The all-time limit for transactions.'),
})

export type SpendingLimitsSchema = typeof SpendingLimitsSchemaSchema.infer

export const MerchantControlsSchemaSchema = type({
  control_type: type("'block' | 'allow'").describe(
    'The type of control to apply.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`allow`** | Permits only the specified merchants. |\n| **`block`** | Blocks the specified merchants. |',
  ),
  merchant_ids: type('string.uuid[]')
    .and(type('1 <= unknown[] <= 20'))
    .describe(
      'The list of IDs of merchants to which the control applies.\n\n:::tip\nTo find merchant IDs, check transaction details (→ `merchant.id`).\nYou can fetch transaction details for a [specific transaction](https://developer.revolut.com/docs/api/business#get-transaction#response) or for [all transactions](https://developer.revolut.com/docs/api/business#get-transactions#response).\n:::',
    ),
}).describe('The merchant-level controls for card spending.')

export type MerchantControlsSchema = typeof MerchantControlsSchemaSchema.infer

export const MccControlTypeSchema = type("'allow'").describe('The type of control to apply.')

export type MccControlType = typeof MccControlTypeSchema.infer

export const MccsSchema = type(
  type(
    type('string')
      .and(/^[0-9]{4}$/)
      .describe(
        'A 4-digit [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category code.',
      ),
  ).array(),
)
  .and(type('1 <= unknown[] <= 100'))
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
  .describe(
    'The list of [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes to which the control applies.',
  )

export type Mccs = typeof MccsSchema.infer

export const MccControlsSchemaSchema = type({
  control_type: MccControlTypeSchema,
  mccs: MccsSchema,
}).describe(
  'The MCC controls for card spending.\nThey restrict card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
)

export type MccControlsSchema = typeof MccControlsSchemaSchema.infer

export const CardInvitationCreatedResponseSchema = type({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  'expiry_date?': CardInvitationExpiryDateSchema,
  'holder_id?': CardInvitationCreatedHolderIdSchema,
  virtual: CardInvitationVirtualSchema,
  'label?': CardInvitationLabelSchema,
  'spending_limits?': SpendingLimitsSchemaSchema,
  'spending_period?': CardInvitationSpendingPeriodSchema,
  'categories?': CardInvitationCategoriesSchema,
  'merchant_controls?': MerchantControlsSchemaSchema,
  'mcc_controls?': MccControlsSchemaSchema,
  'countries?': CardInvitationCountriesSchema,
  accounts: CardInvitationAccountsSchema,
})

export type CardInvitationCreatedResponse = typeof CardInvitationCreatedResponseSchema.infer

export const SpendProgramSchema = type({
  label: type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The name of the spend program.'),
}).describe(
  'The [spend program](https://help.revolut.com/business/help/making-paymentsbusiness/spend-controls/setting-card-presets-for-my-team-members/) assigned to the card.\n:::note\nTo use this property, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
)

export type SpendProgram = typeof SpendProgramSchema.infer

export const CardInvitationUpdatedResponseSchema = type({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  'expiry_date?': CardInvitationExpiryDateSchema,
  'holder_id?': CardInvitationCreatedHolderIdSchema,
  virtual: CardInvitationVirtualSchema,
  'label?': CardInvitationLabelSchema,
  'spend_program?': SpendProgramSchema,
  'spending_limits?': SpendingLimitsSchemaSchema,
  'spending_period?': CardInvitationSpendingPeriodSchema,
  'categories?': CardInvitationCategoriesSchema,
  'merchant_controls?': MerchantControlsSchemaSchema,
  'mcc_controls?': MccControlsSchemaSchema,
  'countries?': CardInvitationCountriesSchema,
  accounts: CardInvitationAccountsSchema,
})

export type CardInvitationUpdatedResponse = typeof CardInvitationUpdatedResponseSchema.infer

export const CardInvitationResponseSchema = type({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  'expiry_date?': CardInvitationExpiryDateSchema,
  'card_id?': CardInvitationCardIdSchema,
  'holder_id?': CardInvitationHolderIdSchema,
  virtual: CardInvitationVirtualSchema,
  'label?': CardInvitationLabelSchema,
  'spend_program?': SpendProgramSchema,
  'spending_limits?': SpendingLimitsSchemaSchema,
  'spending_period?': CardInvitationSpendingPeriodSchema,
  'categories?': CardInvitationCategoriesSchema,
  'merchant_controls?': MerchantControlsSchemaSchema,
  'mcc_controls?': MccControlsSchemaSchema,
  'countries?': CardInvitationCountriesSchema,
  accounts: CardInvitationAccountsSchema,
})

export type CardInvitationResponse = typeof CardInvitationResponseSchema.infer

export const CardInvitationsResponseSchema = type(CardInvitationResponseSchema)
  .array()
  .describe('A list of card invitations')

export type CardInvitationsResponse = typeof CardInvitationsResponseSchema.infer

export const CardIdSchema = type('string.uuid').describe('The ID of the card.')

export type CardId = typeof CardIdSchema.infer

export const CardHolderIdSchema = type('string.uuid').describe(
  'The ID of the team member who is the holder of the card.\nIf the card belongs to the business, this will be empty.\n\nFor more information, see the guides: [Manage Cards - Create a virtual card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#create-a-virtual-card).',
)

export type CardHolderId = typeof CardHolderIdSchema.infer

export const CardContactSchema = type('string.uuid').describe("One of the card's contacts.")

export type CardContact = typeof CardContactSchema.infer

export const CardContactsSchema = type(type(CardContactSchema).array())
  .and(type('1 <= unknown[] <= 5'))
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
  .describe(
    'The list of contacts for a [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards).',
  )

export type CardContacts = typeof CardContactsSchema.infer

export const CardCreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date and time the card was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
)

export type CardCreatedAt = typeof CardCreatedAtSchema.infer

export const CardUpdatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date and time the card was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
)

export type CardUpdatedAt = typeof CardUpdatedAtSchema.infer

export const CardProductSchema = type({
  code: type('string').describe('The code of the card product.'),
}).describe(
  'The card product offered by the card provider for this card.\nIn other words, the program that the card was issued under.\n\n:::note\nThis property is only available to travel intermediaries using our travel solution.\nTo use it, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
)

export type CardProduct = typeof CardProductSchema.infer

export const CardVirtualSchema = type('boolean').describe(
  'Specifies whether the card is virtual (`true`) or physical (`false`).',
)

export type CardVirtual = typeof CardVirtualSchema.infer

export const CardLastDigitsSchema = type('string')
  .and(/^[0-9]{4}$/)
  .describe("The last 4 digits of the card's PAN.")

export type CardLastDigits = typeof CardLastDigitsSchema.infer

export const CardExpirySchema = type('string')
  .and(/^(0[1-9]|1[0-2])\/[0-9]{4}$/)
  .describe('The card expiration date.')

export type CardExpiry = typeof CardExpirySchema.infer

export const CardLabelSchema = type('string').describe('The label of the card.')

export type CardLabel = typeof CardLabelSchema.infer

export const CardReferenceSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The name of the card reference.\nMust be unique.'),
  value: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The value for this reference.'),
}).describe(
  'Reference for the card.\nOne of the name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present). \n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, the new references are only applied to future transactions.\nExisting transaction are not affected.\n:::',
)

export type CardReference = typeof CardReferenceSchema.infer

export const CardReferencesSchema = type(type(CardReferenceSchema).array())
  .and(type('1 <= unknown[] <= 5'))
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
  .describe(
    'References for the card.\nUp to 5 name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\n\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present).\n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, they will only be applied to future transactions.\nExisting transaction are not affected.\n:::',
  )

export type CardReferences = typeof CardReferencesSchema.infer

export const CardStateSchema = type(
  "'created' | 'pending' | 'active' | 'frozen' | 'locked'",
).describe(
  "The state that the card is in.\n\nPossible values:\n| Value | Description |\n| --- | --- |\n| **`active`** | The card is available for spending. Newly created cards typically go into `active` unless subject to certain conditions, for example, spending period starting in the future. |\n| **`frozen`** | The card has been frozen and is temporarily unavailable for spending. |\n| **`locked`** | The card is locked, typically due to an [admin lock](https://developer.revolut.com/docs/api/business#lock-card) or spending period settings, i.e. when its `spending_period.start_date` is in the future or `spending_period.end_date` is in the past. A locked card is unavailable for spending until it's [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) and active. |\n| **`created`** | The card has been created but is not yet active. Used only for a specific type of cards. |\n| **`pending`** | This status is currently not in use. |\n\n:::tip[Card locked?]\nTo see if the card can be unlocked, check the `can_be_unlocked` parameter.\nNote that you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock it.\n:::",
)

export type CardState = typeof CardStateSchema.infer

export const CardCanBeUnlockedSchema = type('boolean').describe(
  "Returned for locked cards (`state=locked`).\nIndicates whether the card can be [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) manually (via API or in-app).\nIf `true`, you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock the card.\n\n:::info\nCards can be locked for various reasons.\nFor example, a card can be locked by the user, due to spending period settings, or automatically by the system.\nOnly certain types of lock can be lifted manually.\n:::",
)

export type CardCanBeUnlocked = typeof CardCanBeUnlockedSchema.infer

export const CardSpendingPeriodSchema = SpendingPeriodSchemaSchema.describe(
  "The controls for the card's spending period.\n\nThey specify the dates when the card becomes available or unavailable for spending, and define what happens after the end date.",
)

export type CardSpendingPeriod = typeof CardSpendingPeriodSchema.infer

export const CardBusinessMerchantCategoriesSchema = type(BusinessMerchantCategorySchema)
  .array()
  .describe(
    'The list of merchant categories that are available for card spending. If not specified, categories are not restricted.',
  )

export type CardBusinessMerchantCategories = typeof CardBusinessMerchantCategoriesSchema.infer

export const CardMerchantControlsSchema = MerchantControlsSchemaSchema.describe(
  'The merchant-level controls for card spending.\n\nThey block or allow the card to only transact with specific merchants.',
)

export type CardMerchantControls = typeof CardMerchantControlsSchema.infer

export const CardCountriesSchema = type(type('string').and(/^[A-Z]{2}$/))
  .array()
  .describe(
    'The list of countries where the card can be used, specified as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
  )

export type CardCountries = typeof CardCountriesSchema.infer

export const CardAccountsSchema = type('string.uuid[]').describe('The list of linked accounts.')

export type CardAccounts = typeof CardAccountsSchema.infer

export const CardCreatedResponseSchema = type({
  id: CardIdSchema,
  'holder_id?': CardHolderIdSchema,
  'contact_ids?': CardContactsSchema,
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  'product?': CardProductSchema,
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  'label?': CardLabelSchema,
  'references?': CardReferencesSchema,
  state: CardStateSchema.describe('The state that the card is in.'),
  'can_be_unlocked?': CardCanBeUnlockedSchema,
  'spending_limits?': SpendingLimitsSchemaSchema,
  'spending_period?': CardSpendingPeriodSchema,
  'categories?': CardBusinessMerchantCategoriesSchema,
  'merchant_controls?': CardMerchantControlsSchema,
  'mcc_controls?': MccControlsSchemaSchema,
  'countries?': CardCountriesSchema,
  accounts: CardAccountsSchema,
})

export type CardCreatedResponse = typeof CardCreatedResponseSchema.infer

export const CardResponseSchema = type({
  id: CardIdSchema,
  'holder_id?': CardHolderIdSchema,
  'contact_ids?': CardContactsSchema,
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  'product?': CardProductSchema,
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  'label?': CardLabelSchema,
  'references?': CardReferencesSchema,
  state: CardStateSchema,
  'can_be_unlocked?': CardCanBeUnlockedSchema,
  'spend_program?': SpendProgramSchema,
  'spending_limits?': SpendingLimitsSchemaSchema,
  'spending_period?': CardSpendingPeriodSchema,
  'categories?': CardBusinessMerchantCategoriesSchema,
  'merchant_controls?': CardMerchantControlsSchema,
  'mcc_controls?': MccControlsSchemaSchema,
  'countries?': CardCountriesSchema,
  accounts: CardAccountsSchema,
})

export type CardResponse = typeof CardResponseSchema.infer

export const CardsResponseSchema = type(CardResponseSchema).array().describe('A list of cards.')

export type CardsResponse = typeof CardsResponseSchema.infer

export const CardTerminatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date and time the card was terminated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Only returned for cards in the `terminated` state. This is distinct from `updated_at`, as a terminated card can still have updates after termination.',
)

export type CardTerminatedAt = typeof CardTerminatedAtSchema.infer

export const CardStateWithTerminatedSchema = type(
  "'created' | 'pending' | 'active' | 'frozen' | 'locked' | 'terminated'",
).describe(
  "The state that the card is in.\n\nPossible values:\n| Value | Description |\n| --- | --- |\n| **`active`** | The card is available for spending. Newly created cards typically go into `active` unless subject to certain conditions, for example, spending period starting in the future. |\n| **`frozen`** | The card has been frozen and is temporarily unavailable for spending. |\n| **`locked`** | The card is locked, typically due to an [admin lock](https://developer.revolut.com/docs/api/business#lock-card) or spending period settings, i.e. when its `spending_period.start_date` is in the future or `spending_period.end_date` is in the past. A locked card is unavailable for spending until it's [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) and active. |\n| **`created`** | The card has been created but is not yet active. Used only for a specific type of cards. |\n| **`pending`** | This status is currently not in use. |\n| **`terminated`** | The card is terminated and cannot be used. This is a final state and cannot be reversed. |\n\n:::tip[Card locked?]\nTo see if the card can be unlocked, check the `can_be_unlocked` parameter.\nNote that you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock it.\n:::",
)

export type CardStateWithTerminated = typeof CardStateWithTerminatedSchema.infer

export const SpendingLimitPeriodicWithUsageSchema = type(SpendingLimitPeriodicSchema)
  .and(
    type({
      'usage?': type('number >= 0').describe(
        'The amount used within the current spending-limit period, in the same currency and decimal representation as `amount`. Returned only when usage data is available.',
      ),
    }),
  )
  .describe(
    'The limit for transactions within a given period, including spending limit utilisation.',
  )

export type SpendingLimitPeriodicWithUsage = typeof SpendingLimitPeriodicWithUsageSchema.infer

export const SpendingLimitsWithUsageSchema = type({
  'single?': SpendingLimitSingleTransactionSchema.describe('The limit for a single transaction.'),
  'day?': SpendingLimitPeriodicWithUsageSchema.describe('The daily limit for transactions.'),
  'week?': SpendingLimitPeriodicWithUsageSchema.describe('The weekly limit for transactions.'),
  'month?': SpendingLimitPeriodicWithUsageSchema.describe('The monthly limit for transactions.'),
  'quarter?': SpendingLimitPeriodicWithUsageSchema.describe(
    'The quarterly limit for transactions.',
  ),
  'year?': SpendingLimitPeriodicWithUsageSchema.describe('The yearly limit for transactions.'),
  'all_time?': SpendingLimitPeriodicWithUsageSchema.describe(
    'The all-time limit for transactions.',
  ),
}).describe(
  'All spending limits set for the card, including spending limit utilisation for periodic limits.',
)

export type SpendingLimitsWithUsage = typeof SpendingLimitsWithUsageSchema.infer

export const CardResponseWithTerminatedSchema = type({
  id: CardIdSchema,
  'holder_id?': CardHolderIdSchema,
  'contact_ids?': CardContactsSchema,
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  'terminated_at?': CardTerminatedAtSchema,
  'product?': CardProductSchema,
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  'label?': CardLabelSchema,
  'references?': CardReferencesSchema,
  state: CardStateWithTerminatedSchema,
  'can_be_unlocked?': CardCanBeUnlockedSchema,
  'spend_program?': SpendProgramSchema,
  'spending_limits?': SpendingLimitsWithUsageSchema,
  'spending_period?': CardSpendingPeriodSchema,
  'categories?': CardBusinessMerchantCategoriesSchema,
  'merchant_controls?': CardMerchantControlsSchema,
  'mcc_controls?': MccControlsSchemaSchema,
  'countries?': CardCountriesSchema,
  accounts: CardAccountsSchema,
})

export type CardResponseWithTerminated = typeof CardResponseWithTerminatedSchema.infer

export const CategorySchema = type({
  id: type('string.uuid').describe('The ID of the accounting category.'),
  name: type('string').describe('The name of the accounting category.'),
  'code?': type('string').describe('The code of the accounting category.'),
}).describe(
  'The [accounting category](https://developer.revolut.com/docs/api/business#delete-accounting-category) of the expense split.',
)

export type Category = typeof CategorySchema.infer

export const ChargeBearerSchema = type("'shared' | 'debtor' | 'prefer_debtor'").describe(
  "The party to which any transaction fees are charged if the resulting transaction route has associated fees: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n| **`prefer_debtor`** | Selects the SWIFT **OUR** option when available. If the payment doesn't offer the OUR option, this value is ignored and the default fee handling applies — no error `3287` is returned. |\n\n:::note\nSome transactions with fees might not support forced charge bearer selection.\nIf this is the case, the request will return an error.\nThis does **not** apply to `prefer_debtor`, which falls back to default if `debtor` is not available.\n:::",
)

export type ChargeBearer = typeof ChargeBearerSchema.infer

export const ProfileTypeSchema = type("'personal' | 'business'").describe(
  'The type of the counterparty.\nIndicates whether the recipient is an individual or a company.',
)

export type ProfileType = typeof ProfileTypeSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^[A-Z]{2}$/)
  .describe(
    "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.",
  )

export type CountryCode = typeof CountryCodeSchema.infer

export const CounterpartyAddressSchema = type({
  'street_line1?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Street line 1 information.'),
  'street_line2?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Street line 2 information.'),
  'region?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the region (state or province), for example, Ontario for Canada.'),
  'city?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the city.'),
  country: type('string')
    .and(/^[A-Z]{2}$/)
    .describe(
      'The country of the counterparty, as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
    ),
  'postcode?': type('string')
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe('The postcode of the counterparty address.'),
}).describe("The address of the counterparty's account.")

export type CounterpartyAddress = typeof CounterpartyAddressSchema.infer

export const CounterpartyAccountSchema = type({
  id: type('string.uuid').describe("The ID of the counterparty's account."),
  'name?': type('string').describe('The name of the counterparty.'),
  'bank_country?': BankCountryCodeSchema,
  currency: AccountCurrencySchema,
  type: type("'revolut' | 'external'").describe('Indicates the type of account.'),
  'account_no?': type('string').describe('The bank account number of the counterparty.'),
  'iban?': type('string').describe("The IBAN number of the counterparty's account if applicable."),
  'sort_code?': type('string').describe(
    "The sort code of the counterparty's account if applicable.",
  ),
  'routing_number?': type('string').describe(
    "The routing number of the counterparty's account if applicable.",
  ),
  'bic?': type('string').describe("The BIC number of the counterparty's account if applicable."),
  'clabe?': type('string').describe(
    "The CLABE number of the counterparty's account if applicable.",
  ),
  'ifsc?': type('string').describe("The IFSC number of the counterparty's account if applicable."),
  'bsb_code?': type('string').describe(
    "The BSB number of the counterparty's account if applicable.",
  ),
  'route?': type("'ach' | 'fedwire' | 'swift'").describe(
    'Routing method for US/USD transfers. Defaults to `ach` for US-registered businesses and `fedwire` for non-US businesses.',
  ),
  'bank_number?': type('string').describe(
    'Brazilian bank identification code (COMPE). Returned for BR counterparties.',
  ),
  'branch_code?': type('string').describe(
    'Brazilian branch (agência) code. Returned for BR counterparties.',
  ),
  'account_type?': type("'checking' | 'savings'").describe(
    'Bank account type. Returned for BR, CO, and CL counterparties. Defaults to `checking` for US ACH transfers.',
  ),
  'tax_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      'Tax identification number.\nRouted based on `bank_country` and recipient type:\n\n| Country   | Recipient type                   | Tax ID type                                   | Format                                              | Example                                  |\n|-----------|----------------------------------|-----------------------------------------------|-----------------------------------------------------|------------------------------------------|\n| **BR**    | **Individual**                   | CPF (Cadastro de Pessoas Físicas)             | `^\\d{11}$` or `^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$`         | `52998224725` or `529.982.247-25`        |\n| **BR**    | **Company**                      | CNPJ (Cadastro Nacional da Pessoa Jurídica)   | `^\\d{14}$` or `^\\d{2}\\.\\d{3}\\.\\d{3}/\\d{4}-\\d{2}$`   | `12345678000195` or `12.345.678/0001-95` |\n| **CO**    | **Company**                      | NIT (Número de Identificación Tributaria)     | `^\\d{10}$`                                          | `9012345678`                             |\n| **CL**    | **Individual**, **Company**      | RUT (Rol Único Tributario)                    | `^\\d{7,8}[0-9Kk]$`                                  | `12345678K`                              |',
    ),
  'national_id?': type('string').describe(
    'National identification number.\nSpecifies Colombian Cédula de Ciudadanía when `bank_country` is `CO` and `profile_type` is `personal`.',
  ),
  'phone?': type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      'The phone number of the counterparty in [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\nCountry-specific formats:\n\n| Country | Format description          | Format          | Example         |\n|---------|-----------------------------|-----------------|-----------------|\n| **CO**  | `+57` followed by 10 digits | `^\\+?57\\d{10}$` | `+573001234567` |\n| **LK**  | `+94` followed by 10 digits | `^\\+?94\\d{10}$` | `+941234567890` |\n| **KR**  | `+82` followed by 10 digits | `^\\+?82\\d{10}$` | `+821012345678` |',
    ),
  'business_registration_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Company registration number. Used for business LK counterparties.'),
  'recipient_charges?': type("'no' | 'expected'").describe(
    'Indicates the possibility of the recipient charges.\n\n:::warning\nThis field is deprecated and should be disregarded.\nIt is returned for legacy purposes only.\n:::',
  ),
  'address?': CounterpartyAddressSchema,
})

export type CounterpartyAccount = typeof CounterpartyAccountSchema.infer

export const CountryCodeCardSchema = type('string')
  .and(/^[A-Z]{2}$/)
  .describe(
    'The country of the card issuer, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
  )

export type CountryCodeCard = typeof CountryCodeCardSchema.infer

export const CounterpartyCardSchema = type({
  id: type('string.uuid').describe("The ID of the counterparty's card."),
  name: type('string').describe('The name of the counterparty.'),
  last_digits: type('string').describe('The last four digits of the card number.'),
  scheme: type("'visa' | 'mastercard'").describe('The card brand.'),
  country: CountryCodeCardSchema,
  currency: CurrencySchema,
})

export type CounterpartyCard = typeof CounterpartyCardSchema.infer

export const CounterpartySchema = type({
  id: type('string.uuid').describe('The ID of the counterparty.'),
  name: type('string').describe('The name of the counterparty.'),
  'revtag?': type('string').describe(
    'The [Revtag](https://help.revolut.com/help/transfers/internal-transfers/username-payments/revtags/) of the counterparty.',
  ),
  'profile_type?': ProfileTypeSchema,
  'country?': CountryCodeSchema,
  state: type("'created' | 'draft' | 'deleted'").describe(
    'Indicates the state of the counterparty.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the counterparty was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the counterparty was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'accounts?': type(CounterpartyAccountSchema)
    .array()
    .describe('The list of public accounts associated with this counterparty.'),
  'cards?': type(CounterpartyCardSchema)
    .array()
    .describe('The list of cards associated with this counterparty.'),
})

export type Counterparty = typeof CounterpartySchema.infer

export const CounterpartiesSchema = type(CounterpartySchema).array()

export type Counterparties = typeof CounterpartiesSchema.infer

export const CounterpartyErrorParamsSchema = type({
  'counterparty_id?': type('string.uuid').describe(
    'The ID of the Revolut counterparty (i.e. internal counterparty) that already exists.',
  ),
}).describe('Additional parameters related to the error.')

export type CounterpartyErrorParams = typeof CounterpartyErrorParamsSchema.infer

export const CounterpartyErrorSchema = type({
  code: type('number.integer').describe('The error code.'),
  message: type('string').describe('The description of the error.'),
  'params?': CounterpartyErrorParamsSchema,
})

export type CounterpartyError = typeof CounterpartyErrorSchema.infer

export const CountryCodeMerchantSchema = type('string')
  .and(/^[A-Z]{2,3}$/)
  .describe(
    'The bank country of the merchant, provided as an [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.\nTypically 3 letters, though in some cases, card networks might provide it as a 2-letter code.',
  )

export type CountryCodeMerchant = typeof CountryCodeMerchantSchema.infer

export const CreateAccountingCategoryRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The full name for the accounting category.'),
  code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The code name for the accounting category.'),
  'default_tax_rate_id?': type('string.uuid').describe(
    'The ID of the default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
  ),
}).describe('The accounting category to create.')

export type CreateAccountingCategoryRequest = typeof CreateAccountingCategoryRequestSchema.infer

export const CounterpartyCountrySchema = type({
  country: BankCountryCodeSchema,
  currencies: type(CurrencySchema)
    .array()
    .describe('The currencies available for counterparty creation in this country.'),
}).describe('A supported bank country with its available currencies.')

export type CounterpartyCountry = typeof CounterpartyCountrySchema.infer

export const CounterpartyCountriesResponseSchema = type({
  countries: type(CounterpartyCountrySchema)
    .array()
    .describe('A list of supported bank countries.'),
}).describe('The response containing supported bank countries and their available currencies.')

export type CounterpartyCountriesResponse = typeof CounterpartyCountriesResponseSchema.infer

export const CounterpartyRequirementsFieldRegexSchema = type({
  pattern: type('string').describe('The regex pattern the field value must match.'),
  description: type('string').describe('A human-readable description of the regex constraint.'),
}).describe('Regular expression validation rules.')

export type CounterpartyRequirementsFieldRegex =
  typeof CounterpartyRequirementsFieldRegexSchema.infer

export const CounterpartyRequirementsFieldOptionSchema = type({
  value: type('string').describe('The accepted value to be passed to the API.'),
  'default?': type('boolean').describe(
    'Indicates the default option for the field if there is one.',
  ),
}).describe('An allowed value option for the field.')

export type CounterpartyRequirementsFieldOption =
  typeof CounterpartyRequirementsFieldOptionSchema.infer

export const CounterpartyRequirementsFieldSchema = type({
  name: type('string').describe(
    'The name of the field to be provided in the [Create a counterparty endpoint](https://developer.revolut.com/docs/api/business#add-counterparty) request body. \nMatches the field names in the Create a counterparty endpoint exactly (e.g. `first_name`, `last_name`, `tax_id`, `route`, `account_type`).',
  ),
  required: type('boolean').describe(
    'Indicates whether this field must be provided when creating the counterparty.',
  ),
  'regex?': CounterpartyRequirementsFieldRegexSchema,
  'options?': type(CounterpartyRequirementsFieldOptionSchema)
    .array()
    .describe(
      'A list of allowed values for the field (enum).\nIf provided, the field value must be one of these options.',
    ),
}).describe('Represents a contextual field and its rules.')

export type CounterpartyRequirementsField = typeof CounterpartyRequirementsFieldSchema.infer

export const CounterpartyRequirementsResponseSchema = type({
  fields: type(CounterpartyRequirementsFieldSchema)
    .array()
    .describe(
      'A list of applicable and conditionally required fields for the specific counterparty context.',
    ),
}).describe('The response containing applicable counterparty fields and their validation rules.')

export type CounterpartyRequirementsResponse = typeof CounterpartyRequirementsResponseSchema.infer

export const IndividualNameSchema = type({
  'first_name?': type('string').describe('The first name of the individual counterparty.'),
  'last_name?': type('string').describe('The last name of the individual counterparty.'),
}).describe(
  'The name of the counterparty, provided when the counterparty is an **individual** (personal account type) and is **not** being added via Revtag.\n\nIf specified, `company_name` and `name` must be empty.',
)

export type IndividualName = typeof IndividualNameSchema.infer

export const CreateCounterpartyRequestSchema = type({
  'profile_type?': type("'personal' | 'business'").describe(
    'The type of the Revolut profile.\nIndicates whether the counterparty is a personal or business account.\nProvide it when adding a Revolut counterparty via Revtag.',
  ),
  'revtag?': type('string').describe(
    'The [Revtag](https://help.revolut.com/help/transfers/internal-transfers/username-payments/revtags/) of the counterparty to add.',
  ),
  'name?': type('string').describe(
    "The name of the counterparty, provided when the counterparty is being added via **Revtag**.\n\nIf specified, `individual_name` and `company_name` must be empty.\n\n:::note\nThe name that you provide must match or closely match the actual name associated with the account that you're trying to add.\nOtherwise, the creation fails and a `404` error is returned.\n:::\n",
  ),
  'company_name?': type('string').describe(
    'The name of the counterparty, provided when the counterparty is a **company** (business account type) and is **not** being added via Revtag.\n\nIf specified, `individual_name` and `name` must be empty.\n\n:::warning\nThe `company_name` must contain at least 2 letters (not just characters).\nFor example, names like `12` will fail validation because they are two characters but not two letters.\n:::',
  ),
  'individual_name?': IndividualNameSchema,
  'bank_country?': BankCountryCodeSchema,
  'currency?': CurrencySchema,
  'account_no?': type('string').describe('The bank account number of the counterparty.'),
  'iban?': type('string').describe(
    "The IBAN number of the counterparty's account. This field is displayed for IBAN countries.",
  ),
  'sort_code?': type('string').describe(
    "The sort code of the counterparty's account. This field is required for GBP accounts.",
  ),
  'routing_number?': type('string').describe(
    "The routing number of the counterparty's account. This field is required for USD accounts.",
  ),
  'bic?': type('string').describe(
    "The BIC number of the counterparty's account. This field is required for non-SEPA IBAN/SWIFT.",
  ),
  'clabe?': type('string').describe(
    "The CLABE number of the counterparty's account. This field is required for SWIFT MX.",
  ),
  'ifsc?': type('string').describe(
    "The IFSC number of the counterparty's account. This field is required for INR accounts.",
  ),
  'bsb_code?': type('string').describe(
    "The BSB number of the counterparty's account. This field is required for AUD accounts.",
  ),
  'address?': BeneficiaryAddressSchema,
  'route?': type("'ach' | 'fedwire' | 'swift'").describe(
    'Routing method for US USD transfers. When omitted, defaults to `ach` for US-registered businesses and `fedwire` for non-US businesses. \n\nRequired when `bank_country` is `US` and the desired routing method differs from the default.',
  ),
  'bank_number?': type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe('Brazilian bank identification code (COMPE). Required for BR counterparties.'),
  'branch_code?': type('string')
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe('Brazilian branch (agência) code. Required for BR counterparties.'),
  'account_type?': type("'checking' | 'savings'").describe(
    'Bank account type. Defaults to `checking` for US ACH transfers when omitted. \n\nRequired for BR, CO, and CL counterparties.',
  ),
  'tax_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      'Tax identification number.\n\nRequired and routed based on `bank_country` and recipient type:\n\n| Country   | Recipient type                   | Tax ID type                                   | Format                                              | Example                                  |\n|-----------|----------------------------------|-----------------------------------------------|-----------------------------------------------------|------------------------------------------|\n| **BR**    | **Individual**                   | CPF (Cadastro de Pessoas Físicas)             | `^\\d{11}$` or `^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$`         | `52998224725` or `529.982.247-25`        |\n| **BR**    | **Company**                      | CNPJ (Cadastro Nacional da Pessoa Jurídica)   | `^\\d{14}$` or `^\\d{2}\\.\\d{3}\\.\\d{3}/\\d{4}-\\d{2}$`   | `12345678000195` or `12.345.678/0001-95` |\n| **CO**    | **Company**                      | NIT (Número de Identificación Tributaria)     | `^\\d{10}$`                                          | `9012345678`                             |\n| **CL**    | **Individual**, **Company**      | RUT (Rol Único Tributario)                    | `^\\d{7,8}[0-9Kk]$`                                  | `12345678K`                              |',
    ),
  'national_id?': type('string').describe(
    'National identification number. Required  when `bank_country` is `CO` and `profile_type` is `personal`, must specify Colombian Cédula de Ciudadanía.',
  ),
  'phone?': type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      "The phone number of the counterparty in [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\n- For internal (Revolut) counterparties: the recipient's Revolut phone number used to look them up.\n- For external counterparties in CO, KR, and LK: the bank account phone number. Required when `bank_country` is `CO`, `KR`, or `LK`.\n\nCountry-specific formats:\n\n| Country | Format description          | Format          | Example         |\n|---------|-----------------------------|-----------------|-----------------|\n| **CO**  | `+57` followed by 10 digits | `^\\+?57\\d{10}$` | `+573001234567` |\n| **KR**  | `+82` followed by 10 digits | `^\\+?82\\d{10}$` | `+821012345678` |\n| **LK**  | `+94` followed by 10 digits | `^\\+?94\\d{10}$` | `+941234567890` |",
    ),
  'business_registration_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'Company registration number. Required for business LK counterparties (`profile_type`: `business`).',
    ),
})

export type CreateCounterpartyRequest = typeof CreateCounterpartyRequestSchema.infer

export const CreateLabelRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name for the new label.'),
})

export type CreateLabelRequest = typeof CreateLabelRequestSchema.infer

export const CreateLabelGroupRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name for the new label group.'),
  labels: type(type(CreateLabelRequestSchema).array())
    .and(type('1 <= unknown[] <= 200'))
    .describe(
      'The labels to create in the new group.\n\nThe maximum number of labels you can create for a new group is 200.\nIf you need to add more, you can add them later by [creating new labels individually](https://developer.revolut.com/docs/api/business#create-label).',
    ),
})

export type CreateLabelGroupRequest = typeof CreateLabelGroupRequestSchema.infer

export const PaymentReceiverSchema = type({
  counterparty_id: type('string.uuid').describe('The ID of the receiving counterparty.'),
  'account_id?': type('string.uuid').describe(
    "The ID of the receiving counterparty's account. Used for bank transfers.\n\nIf the counterparty has multiple payment methods available, use it to specify the account to which you want to send the money.",
  ),
  'card_id?': type('string.uuid').describe(
    "The ID of the receiving counterparty's card.\nUsed for card transfers.\n\nIf the counterparty has multiple payment methods available, use it to specify the card to which you want to send the money.",
  ),
}).describe(
  'The details of the transfer recipient.\n\nIf the counterparty has multiple payment methods available (e.g. 2 accounts, or 1 account and 1 card), you must specify the account (`account_id`) or card (`card_id`) to which you want to transfer the money.',
)

export type PaymentReceiver = typeof PaymentReceiverSchema.infer

export const TransferReasonCodeSchema = type('string').describe(
  'The reason code for the transaction. Transactions to certain countries and currencies might require you to provide a transfer reason. \nYou can check available reason codes with the [`GET /transfer-reasons` operation](https://developer.revolut.com/docs/api/business#get-transfer-reasons).\n\nIf a transfer reason is not required for the given currency and country, this field is ignored.',
)

export type TransferReasonCode = typeof TransferReasonCodeSchema.infer

export const PaymentRequestSchema = type({
  account_id: type('string.uuid').describe(
    'The ID of the account to pay from. \n\n:::note\nYou can specify only one account ID for multiple payments in the same payment draft.\n:::',
  ),
  receiver: PaymentReceiverSchema,
  amount: type('number > 0').describe('The amount of the payment.'),
  currency: CurrencySchema,
  reference: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you.',
    ),
  'charge_bearer?': type("'shared' | 'debtor'").describe(
    'The party that should bear the transaction fees related to the selected transaction route if applied.\nPossible options are: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n\n:::note\n- This field is not supported for [bulk payments](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#use-cases).\n- Some transactions with fees might not support charge bearer selection.\n  If this is the case, the request will return an error.\n  To proceed with the default fee handling, remove this field from your request and try again.\n:::',
  ),
  'transfer_reason_code?': TransferReasonCodeSchema,
}).describe('The details of the draft payment.')

export type PaymentRequest = typeof PaymentRequestSchema.infer

export const CreatePaymentDraftRequestSchema = type({
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title of the payment draft.'),
  'schedule_for?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  payments: type(PaymentRequestSchema)
    .array()
    .describe('The details of the payment(s) to be made.'),
})

export type CreatePaymentDraftRequest = typeof CreatePaymentDraftRequestSchema.infer

export const CreatePaymentDraftResponseSchema = type({
  id: type('string').describe('The ID of the payment draft created.'),
})

export type CreatePaymentDraftResponse = typeof CreatePaymentDraftResponseSchema.infer

export const CreatePaymentDraftPaymentResponseSchema = type({
  id: type('string.uuid').describe('The ID of the payment added to the draft.'),
})

export type CreatePaymentDraftPaymentResponse = typeof CreatePaymentDraftPaymentResponseSchema.infer

export const PayoutLinkCounterpartyNameSchema = type('string').describe(
  'The name of the counterparty provided by the sender.',
)

export type PayoutLinkCounterpartyName = typeof PayoutLinkCounterpartyNameSchema.infer

export const PayoutLinkRequestIdSchema = type('string').describe(
  'The ID of the request, provided by the sender.',
)

export type PayoutLinkRequestId = typeof PayoutLinkRequestIdSchema.infer

export const PayoutLinkAccountIdSchema = type('string.uuid').describe(
  "The ID of the sender's account.",
)

export type PayoutLinkAccountId = typeof PayoutLinkAccountIdSchema.infer

export const PayoutLinkAmountSchema = type('number').describe(
  'The amount of money to be transferred.\n\n:::note\nThe amount must be between £1 and £2,500, or equivalent in the selected currency.\n:::',
)

export type PayoutLinkAmount = typeof PayoutLinkAmountSchema.infer

export const PayoutMethodSchema = type("'revolut' | 'bank_account' | 'card'").describe(
  'The payout method that the recipient can use to claim the payout.\n\n| Value | Description |\n| --- | --- |\n| **`revolut`** | Revolut peer-to-peer (P2P) transfer |\n| **`bank_account`** | External bank transfer |\n| **`card`** | Card transfer <br /> **Note:** <ul><li>This payout method is available in the UK and the EEA. </li><li>This payout method is not available in Sandbox.</li></ul> |',
)

export type PayoutMethod = typeof PayoutMethodSchema.infer

export const PayoutLinkPayoutMethodsSchema = type(PayoutMethodSchema)
  .array()
  .describe('The list of payout methods that the recipient can use to claim the payout.')

export type PayoutLinkPayoutMethods = typeof PayoutLinkPayoutMethodsSchema.infer

export const PayoutLinkExpiryPeriodSchema = type(
  /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
).describe(
  'The period after which the payout link expires if not claimed before, provided in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).\n\nThe default and maximum value is 7 days from the link creation.',
)

export type PayoutLinkExpiryPeriod = typeof PayoutLinkExpiryPeriodSchema.infer

export const CreatePayoutLinkRequestSchema = type({
  counterparty_name: PayoutLinkCounterpartyNameSchema,
  'save_counterparty?': type('boolean').describe(
    "Indicates whether to save the recipient as your counterparty upon link claim.\nIf `false` then the counterparty will not show up on your counterparties list, for example, when you retrieve your counterparties. \nHowever, you will still be able to retrieve this counterparty by its ID.\n\nIf you don't choose to save the counterparty on link creation, you can do it later from your transactions list in the Business app.",
  ),
  request_id: PayoutLinkRequestIdSchema.describe(
    'The ID of the request, provided by the sender.\n\n:::warning\nTo ensure that a link payment is not processed multiple times if there are network or system errors, the same `request_id` should be used for requests related to the same link.\n:::',
  ),
  account_id: PayoutLinkAccountIdSchema,
  amount: PayoutLinkAmountSchema,
  currency: CurrencySchema,
  reference: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The reference for the payout link.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you or the recipient.',
    ),
  'payout_methods?': PayoutLinkPayoutMethodsSchema,
  'expiry_period?': PayoutLinkExpiryPeriodSchema,
  'transfer_reason_code?': TransferReasonCodeSchema,
})

export type CreatePayoutLinkRequest = typeof CreatePayoutLinkRequestSchema.infer

export const CreateTaxRateRequestSchema = type(AccountingTaxRateSchema).and(
  type('unknown').describe('The tax rate to create.'),
)

export type CreateTaxRateRequest = typeof CreateTaxRateRequestSchema.infer

export const UrlSchema = type('string.url').describe(
  'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
)

export type Url = typeof UrlSchema.infer

export const WebhookEventTypeSchema = type(
  "'TransactionCreated' | 'TransactionStateChanged' | 'PayoutLinkCreated' | 'PayoutLinkStateChanged'",
).describe('The type of the webhook event to subscribe to.')

export type WebhookEventType = typeof WebhookEventTypeSchema.infer

export const CreateWebhookRequestSchema = type({
  url: UrlSchema.describe(
    'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
  ),
  'events?': type(WebhookEventTypeSchema)
    .array()
    .describe(
      "A list of event types to subscribe to.\nIf you don't provide it, you're automatically subscribed to the [default event types](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks#default-event-types).",
    ),
})

export type CreateWebhookRequest = typeof CreateWebhookRequestSchema.infer

export const DepartmentSchema = type({
  id: type('string.uuid').describe('The ID of the department.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name of the department.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the department was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the department was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
})

export type Department = typeof DepartmentSchema.infer

export const ErrorSchema = type({
  code: type('number.integer').describe('The error code.'),
  message: type('string').describe('The description of the error.'),
})

export type Error = typeof ErrorSchema.infer

export const ErrorWithIdSchema = type({
  error_id: type('string').describe(
    'The ID of the specific error instance. Used for traceability.',
  ),
  code: type('number.integer').describe('The error code.'),
  message: type('string').describe('The description of the error.'),
})

export type ErrorWithId = typeof ErrorWithIdSchema.infer

export const ErrorWithStatusSchema = type({
  status: type('number.integer').describe('The error code.'),
  message: type('string').describe('The description of the error.'),
}).describe('Error returning a status instead of code.')

export type ErrorWithStatus = typeof ErrorWithStatusSchema.infer

export const ErrorUnauthorizedSchema = ErrorWithStatusSchema.describe(
  'Unauthorised\n\nReturned, for example, when the credentials you used to make the request are invalid.\nFor more information, see the **Authorization** section.',
)

export type ErrorUnauthorized = typeof ErrorUnauthorizedSchema.infer

export const ErrorUnprocessableEntitySchema = type({
  'code?': type('number.integer').describe('The error code.'),
  message: type('string').describe('The description of the error.'),
}).describe(
  'Unprocessable entity\n\nReturned, for example, when you try to modify a resource which is not a in state that would allow for modifications, e.g. a card invitation in state `failed`.',
)

export type ErrorUnprocessableEntity = typeof ErrorUnprocessableEntitySchema.infer

export const ExchangePartFromSchema = type({
  account_id: type('string.uuid').describe('The ID of the account to sell currency from.'),
  currency: CurrencySchema,
  'amount?': type('number').describe(
    'The amount of currency.\nSpecify **only** if you want to sell currency.',
  ),
}).describe('The details of the currency to exchange from.')

export type ExchangePartFrom = typeof ExchangePartFromSchema.infer

export const ExchangePartToSchema = type({
  account_id: type('string.uuid').describe(
    'The ID of the account to receive exchanged currency into.',
  ),
  currency: CurrencySchema,
  'amount?': type('number').describe(
    'The amount of currency.\nSpecify **only** if you want to buy currency.',
  ),
}).describe('The details of the currency to exchange to.')

export type ExchangePartTo = typeof ExchangePartToSchema.infer

export const FeeSchema = type({
  'amount?': type('number').describe('The fee amount.'),
  'currency?': CurrencySchema,
})

export type Fee = typeof FeeSchema.infer

export const ExchangeRateResponseSchema = type({
  from: AmountWithCurrencySchema.describe('The money to sell.'),
  to: AmountWithCurrencySchema.describe('The money to receive.'),
  rate: type('number').describe('The proposed exchange rate.'),
  fee: FeeSchema.describe('The expected fee for the transaction.'),
  rate_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of the proposed exchange rate in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
})

export type ExchangeRateResponse = typeof ExchangeRateResponseSchema.infer

export const ExchangeReasonSchema = type({
  code: type
    .enumerated(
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
    )
    .describe('Category code of the reason for the exchange.'),
  name: type('string').describe('Category name of the reason for the exchange.'),
})

export type ExchangeReason = typeof ExchangeReasonSchema.infer

export const ExchangeReasonsSchema = type(ExchangeReasonSchema)
  .array()
  .describe('The list of available exchange reasons.')

export type ExchangeReasons = typeof ExchangeReasonsSchema.infer

export const ExchangeReasonCodeSchema = type('string').describe(
  'The reason code for the exchange.\nDepending on the country and the amount of funds to be exchanged, you might be required to provide an exchange reason. \nYou can check available reason codes with the [`GET /exchange-reasons` operation](https://developer.revolut.com/docs/api/business#get-exchange-reasons).\n\nIf an exchange reason is not required, this field is ignored.',
)

export type ExchangeReasonCode = typeof ExchangeReasonCodeSchema.infer

export const ExchangeRequestSchema = type({
  from: ExchangePartFromSchema,
  to: ExchangePartToSchema,
  'reference?': type('string').describe(
    'The reference for the exchange transaction, provided by you.\nIt helps you to identify the transaction if you want to look it up later.',
  ),
  request_id: type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'The ID of the request, provided by you.\nIt helps you identify the transaction in your system.\n\n:::warning\nTo ensure that an exchange transaction is not processed multiple times if there are network or system errors,\nthe same `request_id` should be used for requests related to the same transaction.\n:::',
    ),
  'exchange_reason_code?': ExchangeReasonCodeSchema,
}).describe('The exchange information.')

export type ExchangeRequest = typeof ExchangeRequestSchema.infer

export const TransactionStateSchema = type(
  "'created' | 'pending' | 'completed' | 'declined' | 'failed' | 'reverted'",
).describe(
  "Indicates the transaction state.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | The transaction has been created and is either processed asynchronously or scheduled for a later time. |\n| **`pending`** | The transaction is pending until it's being processed. If the transfer is made between Revolut accounts, this state is skipped and the transaction is executed instantly. |\n| **`completed`** | The transaction was successful. |\n| **`declined`** | The transaction was unsuccessful. This can happen for a variety of reasons, for example, insufficient account balance, wrong receiver information, etc. |\n| **`failed`** | The transaction was unsuccessful. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc. |\n| **`reverted`** | The transaction was reverted. This can happen for a variety of reasons, for example, the receiver being inaccessible. |",
)

export type TransactionState = typeof TransactionStateSchema.infer

export const ExchangeResponseSchema = type({
  'id?': type('string.uuid').describe('The ID of the created transaction.'),
  'type?': type('string').describe(
    'The type of the transaction. For money exchange, it is `exchange`.',
  ),
  'reason_code?': type('string').describe(
    'The reason why the transaction was failed or declined.\n\nPresent only when the `state` parameter of the transaction is `declined` or `failed`.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'state?': TransactionStateSchema,
})

export type ExchangeResponse = typeof ExchangeResponseSchema.infer

export const ExpenseStateSchema = type(
  "'missing_info' | 'awaiting_review' | 'rejected' | 'pending_reimbursement' | 'refund_requested' | 'refunded' | 'approved' | 'reverted'",
).describe(
  "Indicates the state of the expense.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`missing_info`** | The expense is missing some required information. This is the initial state of the expense when it's first created. Once the missing information is provided, the expense is ready to be submitted. |\n| **`awaiting_review`** | The expense is awaiting approval before it can be completed. The approver can approve, reject, or request repayment for the expense. It is also possible for the submitter to undo the submission at this stage. |\n| **`rejected`** | The expense has been rejected by the approver. The expense submitter (typically, the payer) should fix the issue that was the reason for the rejection and resubmit the expense. |\n| **`pending_reimbursement`** | The reimbursement request has been approved, and the expense is awaiting reimbursement. This state is possible for reimbursements (transaction type = `External`). |\n| **`refund_requested`** | The expense has been rejected and repayment has been requested.* This state is possible for card transactions. It indicates that following the review, the approver rejected the expense and requested that it be paid back to the business account. This can happen, for example, if an employee accidentally makes a personal purchase with their business card. Once the money has been returned, the **admin** can mark this expense as repaid. |\n| **`refunded`** | The expense has been repaid.* This state indicates that the admin has marked the expense as repaid. |\n| **`approved`** | The expense has been approved and is now completed.* |\n| **`reverted`** | The expense has been reverted. This status indicates that the transaction related to the expense has been reverted. In such a case, the expense status is automatically set to `reverted`, and the expense is completed. This can happen, for example, when the transaction has been reverted by the merchant. |\n\n_*Additionally, if an admin has previously approved the expense, marked it as repaid/completed, or requested repayment, they can revert their decision.\nIn such a case, the expense goes back to the initial `missing_info` state._\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses#expense-state).",
)

export type ExpenseState = typeof ExpenseStateSchema.infer

export const ExpenseTransactionTypeSchema = type(
  "'atm' | 'card_payment' | 'fee' | 'transfer' | 'external' | 'mileage_reimbursement' | 'rev_payment'",
).describe(
  'The type of the [transaction](https://developer.revolut.com/docs/api/business#get-transaction) related to the expense.',
)

export type ExpenseTransactionType = typeof ExpenseTransactionTypeSchema.infer

export const LabelGroupSchema = type(
  type(type('string').describe('The name of the selected label.')).array(),
)
  .and(type('unknown[] == 1'))
  .describe(
    'A label group with the selected label from that group.\n\nFor example, you might have a label group called **Department**, and the label you select from that group might be **HR**: `"Department": [ "HR" ]`.',
  )

export type LabelGroup = typeof LabelGroupSchema.infer

export const TaxRateSchema = type({
  id: type('string.uuid').describe('The ID of the tax rate.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The name of the tax.'),
  'percentage?': type('number >= 0 & number <= 100').describe(
    'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.',
  ),
}).describe(
  'The [tax rate](https://developer.revolut.com/docs/api/business#delete-tax-rate) applied to the expense split.',
)

export type TaxRate = typeof TaxRateSchema.infer

export const ExpenseSplitSchema = type({
  amount: type({ 'amount?': AmountSchema, 'currency?': CurrencySchema }).describe(
    'The original amount of the expense split.',
  ),
  category: CategorySchema,
  labels: type({ '[string]': LabelGroupSchema }).describe(
    ':::note\nThis field replaces the expense-level `labels` field, which is now deprecated.\nDuring the deprecation period, the labels are filled as follows:\n- For expenses created before the migration, the expense-level label is copied to all splits of the expense.\n- For new expenses, the labels are set at the split level, and the expense-level label is populated with the first label from the first split.\n:::\n\nThe [labels](https://developer.revolut.com/docs/api/business#delete-label) assigned to the split, organised in groups.\n\nYou can have up to 5 label groups, with max. 1 label per group.\nEach split can have a different set of labels.\n\nThe labels are provided as an object, where each key is the name of a label group, and each value is a single-element array containing the selected label from that group.\n\nThis field is always returned, but it can be an empty object (`{}`) when the split has no labels.',
  ),
  tax_rate: TaxRateSchema,
})

export type ExpenseSplit = typeof ExpenseSplitSchema.infer

export const ExpenseSchema = type({
  id: type('string.uuid').describe('The ID of the expense.'),
  state: ExpenseStateSchema,
  transaction_type: ExpenseTransactionTypeSchema,
  'description?': type('string').describe('The description of the expense.'),
  'submitted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the expense was submitted in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the expense was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'payer?': type('string').describe(
    'The name of the [team member](https://developer.revolut.com/docs/api/business#delete-team-member) who made the transaction, refund request, or ATM withdrawal, or the name of the business if the related transaction is of type `fee`.',
  ),
  'merchant?': type('string').describe('The name of the merchant.'),
  'transaction_id?': type('string.uuid').describe(
    'The ID of the [transaction](https://developer.revolut.com/docs/api/business#get-transaction) related to the expense. Not available for transactions of type `external`.',
  ),
  expense_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The expense data depends on the type of the expense and whether it has been completed.\n\nTypically, it's the date and time of the expense [transaction](https://developer.revolut.com/docs/api/business#get-transaction) in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n- If the transaction related to the expense is completed, it is the date and time of its completion ([`completed_at`](https://developer.revolut.com/docs/api/business#get-transaction#response)).\n- Otherwise, it is the date and time of its creation ([`created_at`](https://developer.revolut.com/docs/api/business#get-transaction#response)).\n\nFor reimbursements, it's the payment date provided in the reimbursement request.",
  ),
  labels: type({ '[string]': LabelGroupSchema }).describe(
    ':::warning [Deprecated]\nThis field is deprecated.\nLabels are now assigned per split and returned in `splits[].labels`.\nDuring the deprecation period, this field is still returned for backwards compatibility, and the labels are filled as follows:\n- For expenses created before the migration, the expense-level label is copied to all splits of the expense.\n- For new expenses, the labels are set at the split level, and the expense-level label is populated with the label from the first split.\nThis field will be removed in a future release.\n:::\n\nThe [labels](https://developer.revolut.com/docs/api/business#delete-label) added to the expense, organised in groups.\n\nYou can have up to 5 label groups, with max. 1 label per group.\n\nThe labels are provided as an object, where each key is the name of a label group, and each value is a single-element array containing the selected label from that group.\n\nThis field is always returned, but it can be an empty object (`{}`) if no label is assigned.',
  ),
  splits: type(ExpenseSplitSchema)
    .array()
    .describe(
      'The splits of the expense.\n\nA single expense can be divided into multiple parts (splits), for example, to allocate different portions of the expense to different categories.',
    ),
  receipt_ids: type('string.uuid[]').describe('The IDs of the receipts related to the expense.'),
  spent_amount: type({ amount: AmountSchema, currency: CurrencySchema }).describe(
    'The expense amount in billed currency.\n\nIf the expense involves FX, this currency can differ from the currency of the splits.',
  ),
})

export type Expense = typeof ExpenseSchema.infer

export const ExpensesSchema = type(ExpenseSchema).array()

export type Expenses = typeof ExpensesSchema.infer

export const IndicativeQuoteEstimatedArrivalSchema = type({
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The estimated arrival date provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  speed: type("'instant' | 'in_seconds' | 'today' | 'tomorrow' | 'by_date'").describe(
    'The expected speed of the transfer.\n\nPossible values are:\n| Value | Description |\n| --- | --- |\n| **`instant`** | The funds are expected to reach the recipient **immediately** after the transfer is created. |\n| **`in_seconds`** | The funds are expected to reach the recipient **within 5 minutes** after the transfer is created. |\n| **`today`** | The funds are expected to reach the recipient by the end of the **same day** the transfer is created. |\n| **`tomorrow`** | The funds are expected to reach the recipient by the end of the **day after** the transfer is created. |\n| **`by_date`** | The funds are expected to reach the recipient by the end of the **day specified** in the `date` parameter. |',
  ),
}).describe(
  'Estimated time and speed of funds arrival in relation to the current date and time.\nPresent if such information is available.',
)

export type IndicativeQuoteEstimatedArrival = typeof IndicativeQuoteEstimatedArrivalSchema.infer

export const SimpleFeeSchema = type({
  amount: type('number').describe('Fee amount in major units.'),
  currency: CurrencySchema,
}).describe('A specific fee component.')

export type SimpleFee = typeof SimpleFeeSchema.infer

export const IndicativeQuoteFeeBreakdownSchema = type({
  'transfer_fee?': SimpleFeeSchema,
  'exchange_fee?': SimpleFeeSchema,
}).describe(
  'Breakdown of transfer and exchange fees.\n\nWhen the total `fee` is zero, this field is omitted from the response.',
)

export type IndicativeQuoteFeeBreakdown = typeof IndicativeQuoteFeeBreakdownSchema.infer

export const IndicativeQuoteFeeSchema = type({
  amount: type('number').describe('Fee amount in major units.'),
  currency: CurrencySchema,
  'breakdown?': IndicativeQuoteFeeBreakdownSchema,
}).describe('Details of the total fee for the transfer.')

export type IndicativeQuoteFee = typeof IndicativeQuoteFeeSchema.infer

export const IndicativeQuoteRequestSchema = type({
  account_id: type('string.uuid').describe(
    'The ID of the account from which the transfer will be made.',
  ),
  receiver: PaymentReceiverSchema,
  amount: type('number').describe('The transfer amount in major units.'),
  currency: CurrencySchema,
  'charge_bearer?': ChargeBearerSchema,
  'transfer_reason_code?': TransferReasonCodeSchema,
  'exchange_reason_code?': ExchangeReasonCodeSchema,
}).describe('The request details for an indicative quote.')

export type IndicativeQuoteRequest = typeof IndicativeQuoteRequestSchema.infer

export const MoneySchema = type({
  amount: type('number').describe('Amount in major units.'),
  currency: CurrencySchema,
}).describe('A monetary amount and its associated currency.')

export type Money = typeof MoneySchema.infer

export const IndicativeQuoteResponseSchema = type({
  amount: MoneySchema.describe(
    'Amount the recipient receives before fees are deducted, in major units.',
  ),
  fee: IndicativeQuoteFeeSchema.describe(
    'Total fee for the transfer (in source or target currency).',
  ),
  estimated_total: MoneySchema.describe(
    "Total amount of money which will be charged on the sender's account.",
  ),
  'estimated_exchange_rate?': type('string').describe(
    'Exchange rate for the transfer.\n\nFor same-currency transfers, this field is omitted from the response.',
  ),
  'estimated_amount_after_exchange?': MoneySchema.describe(
    "Amount of the money converted to the sender's currency.\n\nFor same-currency transfers, this field is omitted from the response.",
  ),
  'estimated_arrival?': IndicativeQuoteEstimatedArrivalSchema,
  'warnings?': type("'volatile_fx_rate'[]").describe(
    'Potential warnings regarding the quote:\n\n| Value | Description |\n| --- | --- |\n| **`volatile_fx_rate`** | Returned when the specified FX rate is volatile. |',
  ),
}).describe('The expected processing attributes for a potential transfer.')

export type IndicativeQuoteResponse = typeof IndicativeQuoteResponseSchema.infer

export const LabelGroupResponseSchema = type({
  id: type('string.uuid').describe('The unique ID of the label group.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name of the label group.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the label group was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the label group was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
})

export type LabelGroupResponse = typeof LabelGroupResponseSchema.infer

export const LabelResponseSchema = type({
  id: type('string.uuid').describe('The unique ID of the label.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name of the label.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the label was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the label was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
})

export type LabelResponse = typeof LabelResponseSchema.infer

export const PaymentStateSchema = type(
  "'CREATED' | 'PENDING' | 'COMPLETED' | 'REVERTED' | 'DECLINED' | 'CANCELLED' | 'FAILED' | 'DELETED'",
).describe('Indicates the state of the transaction.')

export type PaymentState = typeof PaymentStateSchema.infer

export const PaymentInfoSchema = type({
  id: type('string.uuid').describe(
    'The ID of the payment.\n\nDo not confuse it with the [payment draft ID](https://developer.revolut.com/docs/api/business#get-payment-drafts#response) or [transaction ID](https://developer.revolut.com/docs/api/business#get-transaction).',
  ),
  amount: AmountWithCurrencySchema,
  'currency?': CurrencySchema,
  account_id: type('string.uuid').describe('The ID of the account to pay from.'),
  'receiver?': PaymentReceiverSchema,
  state: PaymentStateSchema,
  'reason?': type('string').describe('The reason for the current state.'),
  'error_message?': type('string').describe('The description of the error message.'),
  current_charge_options: type({
    from: AmountWithCurrencySchema,
    to: AmountWithCurrencySchema,
    'rate?': 'string',
    'fee?': AmountWithCurrencySchema,
  }).describe('The explanation of conversion process.'),
  'reference?': type('string').describe('The description of the transaction.'),
  'transfer_reason_code?': TransferReasonCodeSchema,
}).describe('The details of the payment draft.')

export type PaymentInfo = typeof PaymentInfoSchema.infer

export const PaymentDraftResponseSchema = type({
  'scheduled_for?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'title?': type('string').describe('The title of the payment draft.'),
  payments: type(PaymentInfoSchema).array().describe('The list of payments in the bulk.'),
  'source?': type("'api' | 'integration' | 'email' | 'business_app'").describe(
    'The source from which the payment draft was created.',
  ),
})

export type PaymentDraftResponse = typeof PaymentDraftResponseSchema.infer

export const PageTokenSchema = type('string').describe(
  'Cursor for the next page. \nUsed for pagination when the total number of results exceeds the maximum number per page.\n\nTo get the next page of results, make a new request and set `page_token` to the `next_page_token` value returned in the previous response.\nOmit this parameter to fetch the first page.\n:::note\nIf there are no more results to fetch, `next_page_token` is not returned in the response.\n:::',
)

export type PageToken = typeof PageTokenSchema.infer

export const PaymentOrderInfoSchema = type({
  id: type('string.uuid').describe('The ID of the payment draft.'),
  'scheduled_for?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'title?': type('string').describe('The title of the payment draft.'),
  payments_count: type('number.integer').describe('The number of payments in the payment draft.'),
  'source?': type("'api' | 'integration' | 'email' | 'business_app'").describe(
    'The source from which the payment draft was created.',
  ),
}).describe('A list of payments.')

export type PaymentOrderInfo = typeof PaymentOrderInfoSchema.infer

export const PaymentDraftsResponseSchema = type({
  payment_orders: type(PaymentOrderInfoSchema)
    .array()
    .describe("The list of payment drafts that haven't been sent for processing."),
})

export type PaymentDraftsResponse = typeof PaymentDraftsResponseSchema.infer

export const PaymentRequirementsRequestSchema = type({
  account_id: type('string.uuid').describe(
    'The ID of the account from which the transfer will be made.',
  ),
  receiver: PaymentReceiverSchema,
}).describe('The request details to evaluate payment requirements.')

export type PaymentRequirementsRequest = typeof PaymentRequirementsRequestSchema.infer

export const PaymentRequirementsFieldRegexSchema = type({
  pattern: type('string').describe('The regex pattern the field value must match.'),
  description: type('string').describe('A human-readable description of the regex constraint.'),
}).describe('Regular expression validation rules.')

export type PaymentRequirementsFieldRegex = typeof PaymentRequirementsFieldRegexSchema.infer

export const PaymentRequirementsFieldValidationSchema = type({
  'min_length?': type('number.integer').describe(
    'The minimum allowed character length for the field value.',
  ),
  'max_length?': type('number.integer').describe(
    'The maximum allowed character length for the field value.',
  ),
  'regex?': PaymentRequirementsFieldRegexSchema,
}).describe('Validation rules applied to the field.')

export type PaymentRequirementsFieldValidation =
  typeof PaymentRequirementsFieldValidationSchema.infer

export const PaymentRequirementsFieldOptionSchema = type({
  value: type('string').describe('The accepted value to be passed to the API.'),
  'default?': type('boolean').describe(
    'Indicates the default option for the field if there is one.',
  ),
}).describe('An allowed value option for the field.')

export type PaymentRequirementsFieldOption = typeof PaymentRequirementsFieldOptionSchema.infer

export const PaymentRequirementsFieldSchema = type({
  name: type('string').describe(
    'The name of the field to be provided in the [`/pay` endpoint](https://developer.revolut.com/docs/business#create-payment) request body.\nMatches the field names in the `/pay` endpoint exactly.\n\nE.g. `reference`, `charge_bearer`, `transfer_reason_code`, `exchange_reason_code`, `fiscal_code`.\n\nUniversally required fields (such as `amount`, `account_id`, `receiver`, and `request_id`) are always required and are intentionally excluded from this response.\nFor field descriptions, see the [`/pay` endpoint](https://developer.revolut.com/docs/business#create-payment) request body.',
  ),
  required: type('boolean').describe(
    'Indicates whether this field must be provided for the given transfer.',
  ),
  'validation?': PaymentRequirementsFieldValidationSchema,
  'options?': type(PaymentRequirementsFieldOptionSchema)
    .array()
    .describe(
      'A list of allowed values for the field (enum).\nIf provided, the field value must be one of these options.',
    ),
}).describe('Represents a contextual field and its rules.')

export type PaymentRequirementsField = typeof PaymentRequirementsFieldSchema.infer

export const PaymentRequirementsResponseSchema = type({
  fields: type(PaymentRequirementsFieldSchema)
    .array()
    .describe(
      'A list of applicable and conditionally required fields for the specific payment context.',
    ),
}).describe('The response containing applicable payment fields and their validation rules.')

export type PaymentRequirementsResponse = typeof PaymentRequirementsResponseSchema.infer

export const PayoutLinkStateSchema = type(
  "'created' | 'failed' | 'awaiting' | 'active' | 'expired' | 'cancelled' | 'processing' | 'processed'",
).describe(
  "The state that the payout link is in.\nPossible states are:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | The payout link has been created, but the amount has not yet been [blocked](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links#sender-link-generation). |\n| **`failed`** | The payout link couldn't be generated due to a failure during transaction booking. |\n| **`awaiting`** | The payout link is awaiting approval. |\n| **`active`** | The payout link can be redeemed. |\n| **`expired`** | The payout link cannot be redeemed because it wasn't claimed before its expiry date. |\n| **`cancelled`** | The payout link cannot be redeemed because it was cancelled. |\n| **`processing`** | The payout link has been redeemed and is being processed. |\n| **`processed`** | The payout link has been redeemed and the money has been transferred to the recipient. |",
)

export type PayoutLinkState = typeof PayoutLinkStateSchema.infer

export const PayoutLinkExpiryDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  "The date and time after which the payout link expires in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).\nIf the recipient doesn't claim the money before then, the payout link expires and is no longer available.\n\nThe default and maximum value is the date and time of creating the link + 7 days.",
)

export type PayoutLinkExpiryDate = typeof PayoutLinkExpiryDateSchema.infer

export const PayoutLinkReferenceSchema = type('string').describe(
  'The reference for the payout transaction, provided by the sender.',
)

export type PayoutLinkReference = typeof PayoutLinkReferenceSchema.infer

export const PayoutLinkInitialPropsSchema = type({
  id: type('string.uuid').describe('The ID of the payout link.'),
  state: PayoutLinkStateSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the payout link was created in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the payout link was last updated in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  counterparty_name: PayoutLinkCounterpartyNameSchema,
  save_counterparty: type('boolean').describe(
    "Indicates whether you chose to save the recipient as your counterparty upon link claim. \nIf `false` then the counterparty will not show up on your counterparties list, for example, when you [retrieve your counterparties](https://developer.revolut.com/docs/api/business#get-counterparties). \nHowever, you can still [retrieve this counterparty by its ID](https://developer.revolut.com/docs/api/business#get-counterparty).\n\nIf you didn't choose to save the counterparty on link creation, you can still do it from your transactions list in the Business app.",
  ),
  request_id: PayoutLinkRequestIdSchema,
  'expiry_date?': PayoutLinkExpiryDateSchema,
  payout_methods: PayoutLinkPayoutMethodsSchema,
  account_id: PayoutLinkAccountIdSchema,
  amount: PayoutLinkAmountSchema,
  currency: CurrencySchema,
  'url?': type('string.url').describe(
    'The URL of the payout link. Returned only for active payout links.',
  ),
  reference: PayoutLinkReferenceSchema,
  'transfer_reason_code?': TransferReasonCodeSchema,
})

export type PayoutLinkInitialProps = typeof PayoutLinkInitialPropsSchema.infer

export const PayoutLinkAdditionalPropsSchema = type({
  'counterparty_id?': type('string.uuid').describe(
    "The ID of the counterparty created based on the recipient's details. \n\n:::note\nBy default, the newly created counterparty is hidden from your counterparties list. \n\nTo automatically save it when the link is claimed, pass the `save_counterparty` parameter set to `true`. \n\nAlternatively, you can add the recipient to your counterparties later from the list of transactions in the Business app.\n:::",
  ),
  'transaction_id?': type('string.uuid').describe(
    'The ID of the created transaction. Returned only if the payout has been claimed.',
  ),
  'cancellation_reason?': type("'too_many_name_check_attempts'").describe(
    'The reason for which the payout link was cancelled.',
  ),
})

export type PayoutLinkAdditionalProps = typeof PayoutLinkAdditionalPropsSchema.infer

export const PayoutLinkSchema = type(PayoutLinkInitialPropsSchema).and(
  PayoutLinkAdditionalPropsSchema,
)

export type PayoutLink = typeof PayoutLinkSchema.infer

export const PayoutLinksSchema = type(PayoutLinkSchema).array().describe('A list of payout links')

export type PayoutLinks = typeof PayoutLinksSchema.infer

export const ResourceCreatedResponseSchema = type({
  'id?': type('string.uuid').describe('The ID of the created resource.'),
}).describe('Successfully created resource.')

export type ResourceCreatedResponse = typeof ResourceCreatedResponseSchema.infer

export const RoleSchema = type({
  id: type('string').describe(
    'The ID of the role. This can be a UUID or other default role such as `OWNER`.',
  ),
  name: type('string').describe('The name of the role.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the role was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the role was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
})

export type Role = typeof RoleSchema.infer

export const TaxRateResponseSchema = type({
  id: type('string.uuid').describe('The unique ID of the tax rate.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The name of the tax.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the tax rate was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the tax rate was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'percentage?': type('number >= -100 & number <= 100').describe(
    'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.\n\n:::note\nYou cannot create negative tax rates manually. \nHowever, negative tax rates might be synced from your accounting software, if integrated. \n:::',
  ),
})

export type TaxRateResponse = typeof TaxRateResponseSchema.infer

export const TeamMemberStateSchema = type(
  "'created' | 'confirmed' | 'waiting' | 'active' | 'locked' | 'disabled'",
).describe('The state that the team member is in.')

export type TeamMemberState = typeof TeamMemberStateSchema.infer

export const TeamMemberSchema = type({
  id: type('string.uuid').describe('The ID of the team member.'),
  email: type('string.email').describe('The email of the team member.'),
  'first_name?': type('string').describe("The team member's first name."),
  'last_name?': type('string').describe("The team member's last name."),
  state: TeamMemberStateSchema,
  role_id: type('string').describe(
    "The ID of the team member's [role](https://developer.revolut.com/docs/api/business#get-roles). This can be a UUID or other default role such as `Owner`.",
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the team member was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the team member was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'department_id?': type('string.uuid').describe(
    'The ID of the [department](https://developer.revolut.com/docs/api/business#get-departments) the team member is assigned to.',
  ),
  'manager_id?': type('string.uuid').describe("The ID of the team member's manager."),
})

export type TeamMember = typeof TeamMemberSchema.infer

export const TransactionTypeSchema = type
  .enumerated(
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
  )
  .describe('Indicates the transaction type.')

export type TransactionType = typeof TransactionTypeSchema.infer

export const TransactionMerchantSchema = type({
  'id?': type('string.uuid').describe('The ID of the merchant.'),
  'name?': type('string').describe(
    'The name of the merchant. If `full_name` is available and merchant mapping applies, this is the cleaned, mapped name.',
  ),
  'full_name?': type('string').describe('The original merchant name supplied by the card network.'),
  'city?': type('string').describe('The city of the merchant.'),
  'category_code?': type('string').describe('The category code of the merchant.'),
  'country?': CountryCodeMerchantSchema,
}).describe('The information about the merchant (only for card transactions).')

export type TransactionMerchant = typeof TransactionMerchantSchema.infer

export const TransactionCounterpartyAccountTypeSchema = type(
  "'self' | 'revolut' | 'external'",
).describe('Indicates the type of the account.')

export type TransactionCounterpartyAccountType =
  typeof TransactionCounterpartyAccountTypeSchema.infer

export const TransactionCounterpartySchema = type({
  'account_id?': type('string.uuid').describe('The ID of the counterparty account.'),
  account_type: TransactionCounterpartyAccountTypeSchema,
  'id?': type('string.uuid').describe('The ID of the counterparty.'),
})

export type TransactionCounterparty = typeof TransactionCounterpartySchema.infer

export const TransactionLegSchema = type({
  leg_id: type('string.uuid').describe('The ID of the leg.'),
  amount: type('number').describe('The amount of the transaction.'),
  'fee?': type('number').describe('The amount of the transaction fee.'),
  currency: CurrencySchema,
  'bill_amount?': type('number').describe('The billing amount for cross-currency payments.'),
  'bill_currency?': CurrencySchema,
  account_id: type('string.uuid').describe(
    'The ID of the account that the transaction is associated with.',
  ),
  'counterparty?': TransactionCounterpartySchema,
  'description?': type('string').describe('The transaction leg purpose.'),
  'balance?': type('number').describe(
    'The total balance of the account that the transaction is associated with.',
  ),
}).describe(
  'The legs of the transaction:\n- For transactions between your Revolut accounts, there can be 2 legs, for example, an internal transfer made out of the BGP account and into the EUR account.\n- For transactions in other cases, there is only 1 leg.',
)

export type TransactionLeg = typeof TransactionLegSchema.infer

export const TransactionCardSchema = type({
  'id?': type('string.uuid').describe('The ID of the card.'),
  'card_number?': type('string').describe('The masked card number.'),
  'first_name?': type('string').describe('The first name of the cardholder.'),
  'last_name?': type('string').describe('The last name of the cardholder.'),
  'phone?': type('string').describe(
    'The phone number of the cardholder in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
  ),
  'references?': type(type(CardReferenceSchema).array())
    .and(type('1 <= unknown[] <= 5'))
    .describe(
      'Card references ([`references`](https://developer.revolut.com/docs/api/business#get-card#response)).\n\n:::note\nThese are the references that were assigned to the card at the time the transaction was made.\nAny [update](https://developer.revolut.com/docs/api/business#update-card-references) to card references does not affect existing transactions.\n:::',
    ),
}).describe('The details of the card associated with the transaction.')

export type TransactionCard = typeof TransactionCardSchema.infer

export const TransactionSchema = type({
  id: type('string').describe('The ID of the transaction.'),
  type: TransactionTypeSchema,
  'request_id?': type('string').describe('The request ID that you provided previously.'),
  state: TransactionStateSchema,
  'reason_code?': type('string').describe(
    'The reason code when the transaction `state` is `declined` or `failed`.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the transaction was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. \nThis is required when the transaction `state` is `completed`.',
  ),
  'scheduled_for?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The scheduled date of the payment, if applicable.\nProvided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'related_transaction_id?': type('string.uuid').describe(
    'The ID of the original transaction to which this transaction is related. \nReturned, for example, when this transaction is a refund of the related transaction, or for transactions related to cashback.',
  ),
  'merchant?': TransactionMerchantSchema,
  'reference?': type('string').describe('The payment reference.'),
  legs: type(TransactionLegSchema)
    .array()
    .describe(
      'The legs of the transaction:\n- For transactions between your Revolut accounts, there can be 2 legs, for example, an internal transfer made out of the GBP account and into the EUR account.\n- For transactions in other cases, there is only 1 leg.',
    ),
  'card?': TransactionCardSchema,
  'auth_code?': type('string').describe(
    'The authorization code from the card network.\nReturned for card transactions when the authorization code is available.',
  ),
})

export type Transaction = typeof TransactionSchema.infer

export const TransactionsSchema = type(TransactionSchema).array()

export type Transactions = typeof TransactionsSchema.infer

export const TransactionPaymentRequestSchema = type({
  request_id: type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'A unique identifier for the transaction, provided by you.  \nThis is used for idempotency to prevent duplicate payments. \nThere are no strict format requirements, but we recommend using UUID v4 values.\n\n:::tip[Retrying requests safely with idempotency]\nIf you do not receive a response (for example, due to a network error or timeout), you can safely retry the request using the same `request_id`. \n\nIf a transaction with the same `request_id` was already created, the API will not create a duplicate transaction.\n\n:::warning[Idempotency expiry]\nIdempotency checks apply only to transactions created **within the last 2 weeks**. \nReusing a `request_id` **after this period** may result in a **new transaction being created**.\n:::',
    ),
  account_id: type('string.uuid').describe('The ID of the account that you send the funds from.'),
  receiver: PaymentReceiverSchema,
  amount: type('number').describe('The amount to transfer.'),
  currency: CurrencySchema,
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      'The reference for the payment.\n\n- For **BRL**/**KRW**/**VND**/**COP**/**LKR**/**CLP**/**NPR** company transfers, and all **INR** transfers:\n          \n  This field must specify the commercial invoice number.\n\n- For other corridors:\n\n  A piece of text or number you provide to help identify what the payment relates to.\n  It can be used, for example, for reconciliation or tracking purposes.\n\n  You might include an invoice number, account or transaction ID, or any other reference meaningful to you.\n\nIf the provided reference is longer than 140 characters, it will be truncated.\nNote that some recipient banks might truncate the reference even further.',
    ),
  'charge_bearer?': ChargeBearerSchema,
  'transfer_reason_code?': TransferReasonCodeSchema,
  'exchange_reason_code?': ExchangeReasonCodeSchema,
  'fiscal_code?': type('string')
    .and(/^[a-zA-Z0-9]+$/)
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      "Fiscal code of the payer, required for payments to Romanian tax authority beneficiaries (counterparty BIC: `TREZROBUXXX`).\n\nThe business's own tax identification number (TIN) is attached automatically from the business profile.",
    ),
  'name_validation_id?': type('string.uuid').describe(
    'The identifier returned by a preceding [account name validation (CoP)](https://developer.revolut.com/docs/api/business#validate-account-name) check.\n\nPass this to link the CoP check to the payment, preventing rate-limiting issues in regions like Romania, where CoP queries are limited to 3 per 24 hours without an initiated payment.',
  ),
})

export type TransactionPaymentRequest = typeof TransactionPaymentRequestSchema.infer

export const TransferReasonSchema = type({
  country: CountryCodeSchema,
  currency: CurrencySchema,
  code: type
    .enumerated(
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
    )
    .describe('Category name of the transfer reason.'),
  description: type('string').describe('The description of the given transfer reason.'),
})

export type TransferReason = typeof TransferReasonSchema.infer

export const TransferReasonsSchema = type(TransferReasonSchema).array()

export type TransferReasons = typeof TransferReasonsSchema.infer

export const TransferRequestSchema = type({
  request_id: type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'The ID of the request, provided by you.\nIt helps you identify the transaction in your system.\n\n:::warning\nTo ensure that a transfer is not processed multiple times if there are network or system errors,\nthe same `request_id` should be used for requests related to the same transfer.\n:::',
    ),
  source_account_id: type('string.uuid').describe(
    'The ID of the source account that you transfer the funds from.',
  ),
  target_account_id: type('string.uuid').describe(
    'The ID of the target account that you transfer the funds to.',
  ),
  amount: type('number').describe('The amount of the funds to be transferred.'),
  currency: CurrencySchema,
  'reference?': type('string').describe('The reference for the funds transfer.'),
}).describe('Transfer the funds between accounts of the business in the same currency.')

export type TransferRequest = typeof TransferRequestSchema.infer

export const TransferResponseSchema = type({
  id: type('string').describe('The ID of the transaction created.'),
  state: TransactionStateSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
})

export type TransferResponse = typeof TransferResponseSchema.infer

export const UpdateAccountingCategoryRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The new full name for the accounting category.'),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The new code name for the accounting category.'),
  'default_tax_rate_id?': type('string.uuid').describe(
    'The ID of the new default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
  ),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe('The new settings for the accounting category.')

export type UpdateAccountingCategoryRequest = typeof UpdateAccountingCategoryRequestSchema.infer

export const UpdateDraftPaymentRequestSchema = type({
  'receiver?': PaymentReceiverSchema,
  'amount?': type('number > 0').describe('The amount of the payment.'),
  'currency?': CurrencySchema,
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.',
    ),
  'charge_bearer?': type("'shared' | 'debtor' | null").describe(
    'The party that should bear the transaction fees related to the selected transaction route if applied.\n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |',
  ),
  'transfer_reason_code?': TransferReasonCodeSchema,
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe('The updated details of a single payment in a payment draft.')

export type UpdateDraftPaymentRequest = typeof UpdateDraftPaymentRequestSchema.infer

export const UpdateLabelGroupRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The new name for the label group.'),
}).describe('The new name for the label group.')

export type UpdateLabelGroupRequest = typeof UpdateLabelGroupRequestSchema.infer

export const UpdateLabelRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The new name for the label.'),
}).describe('The new name for the label.')

export type UpdateLabelRequest = typeof UpdateLabelRequestSchema.infer

export const UpdatePaymentDraftRequestSchema = type({
  'title?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  )
    .or('null')
    .describe('The title of the payment draft. To clear the title, provide `null`.'),
  'schedule_for?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\n:::note\nThe date must be in the future.\n:::\n\nTo clear the scheduled date, provide `null`.',
    ),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe('The updated metadata of a payment draft.')

export type UpdatePaymentDraftRequest = typeof UpdatePaymentDraftRequestSchema.infer

export const UpdateTaxRateRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The new name for the tax rate.'),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe('The new setting for the tax rate.')

export type UpdateTaxRateRequest = typeof UpdateTaxRateRequestSchema.infer

export const UpdateWebhookRequestSchema = type({
  'url?': UrlSchema.describe(
    'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
  ),
  'events?': type(WebhookEventTypeSchema)
    .array()
    .describe('A list of event types to subscribe to.'),
})

export type UpdateWebhookRequest = typeof UpdateWebhookRequestSchema.infer

export const AccountNameValidationIdSchema = type('string.uuid').describe(
  'The unique identifier of a CoP (Confirmation of Payee) check.\n\nPass this as `name_validation_id` on a subsequent [`POST /pay`](https://developer.revolut.com/docs/api/business#create-payment) request to link the check to the payment.\nThis prevents rate-limiting issues in regions like Romania, where CoP queries are limited to 3 per 24 hours without an initiated payment.',
)

export type AccountNameValidationId = typeof AccountNameValidationIdSchema.infer

export const ValidateAccountNameRequestSchema = type('unknown')

export type ValidateAccountNameRequest = typeof ValidateAccountNameRequestSchema.infer

export const ValidateAccountNameRequestUKSchema = type({
  account_no: type('string').describe('The account number of the counterparty.'),
  sort_code: type('string').describe("The sort code of the counterparty's account."),
  'company_name?': type('string').describe(
    'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
  ),
  'individual_name?': type({
    first_name: type('string').describe('The first name of the recipient.'),
    last_name: type('string').describe('The last name of the recipient.'),
  }).describe(
    "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
  ),
})

export type ValidateAccountNameRequestUK = typeof ValidateAccountNameRequestUKSchema.infer

export const ValidateAccountNameRequestAUSchema = type({
  account_no: type('string').describe('The account number of the counterparty.'),
  bsb: type('string').describe(
    "The BSB (Bank-State-Branch) number for the counterparty's account.\nUsed to identify the bank and branch in Australia.",
  ),
  'company_name?': type('string').describe(
    'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
  ),
  'individual_name?': type({
    first_name: type('string').describe('The first name of the recipient.'),
    last_name: type('string').describe('The last name of the recipient.'),
  }).describe(
    "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
  ),
})

export type ValidateAccountNameRequestAU = typeof ValidateAccountNameRequestAUSchema.infer

export const ValidateAccountNameRequestROSchema = type({
  iban: type('string').describe(
    "The IBAN (International Bank Account Number) for the counterparty's account.",
  ),
  'bic?': type('string').describe(
    "The BIC (Bank Identifier Code) for the counterparty's account.\nAlso known as the SWIFT code.\nThis value is optional. \nIt can be provided, for example, when the automatic BIC detection fails and the check is unsuccessful.",
  ),
  recipient_country: type('string')
    .and(/^[A-Z]{2}$/)
    .describe(
      "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.\n\nFor RO CoP, the **possible value** is `RO`.",
    ),
  recipient_currency: type('string')
    .and(/^[A-Z]{3}$/)
    .describe(
      'The counterparty account’s currency, provided as a 3-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code.\n\nFor RO CoP, the **possible value** is `RON`.\n',
    ),
  'company_name?': type('string').describe(
    'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n\nⓘ Note that for [RO](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services), the name you provide helps identify the request, but is **not** used for the actual check.\nThe API simply returns the partially masked name associated with the IBAN for you to validate.\nTherefore, the returned name may differ from the one you provide.\n',
  ),
  'individual_name?': type({
    first_name: type('string').describe('The first name of the recipient.'),
    last_name: type('string').describe('The last name of the recipient.'),
  }).describe(
    "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n\nⓘ Note that for [RO](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services), the name you provide helps identify the request, but is **not** used for the actual check.\nThe API simply returns the partially masked name associated with the IBAN for you to validate.\nTherefore, the returned name may differ from the one you provide.\n",
  ),
})

export type ValidateAccountNameRequestRO = typeof ValidateAccountNameRequestROSchema.infer

export const ValidateAccountNameRequestEURSchema = type({
  iban: type('string').describe(
    "The IBAN (International Bank Account Number) for the counterparty's account.",
  ),
  'bic?': type('string').describe(
    "The BIC (Bank Identifier Code) for the counterparty's account.\nAlso known as the SWIFT code.\nIt can be provided, for example, when the automatic BIC detection fails and the check is unsuccessful.",
  ),
  recipient_country: type('string')
    .and(/^[A-Z]{2}$/)
    .describe(
      "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.",
    ),
  recipient_currency: type('string')
    .and(/^[A-Z]{3}$/)
    .describe(
      'The counterparty account’s currency, provided as a 3-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code.\n\nFor VoP, the **possible value** is `EUR`.\n',
    ),
  'company_name?': type('string').describe(
    'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
  ),
  'individual_name?': type({
    first_name: type('string').describe('The first name of the recipient.'),
    last_name: type('string').describe('The last name of the recipient.'),
  }).describe(
    "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
  ),
})

export type ValidateAccountNameRequestEUR = typeof ValidateAccountNameRequestEURSchema.infer

export const ValidateAccountNameResponseSchema = type('unknown')

export type ValidateAccountNameResponse = typeof ValidateAccountNameResponseSchema.infer

export const ValidateAccountNameResponseUKSchema = type({
  result_code: type(
    "'matched' | 'close_match' | 'not_matched' | 'cannot_be_checked' | 'temporarily_unavailable'",
  ).describe(
    "The result of the check. \n\nPossible values for UK:\n\n| Result code       | Description |\n|-------------------|-------------|\n| **`matched`**     | The name and account type match the provided details. |\n| **`close_match`** | The name and/or account type are similar to the provided values: <ul><li>The name is a match, but the account type is incorrect. For example, an individual recipient's name was provided under `company_name`. The **actual account type** is returned.</li><li>The name is similar to the provided values. Account type is correct. The **actual name** is returned.</li><li>The name is similar to the provided values, and the account type is incorrect. The **actual values** are returned.</li></ul>The actual values are returned. |\n| **`not_matched`** | The name and account type don't match the provided values. |\n| **`cannot_be_checked`** | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
  ),
  'reason?': AccountNameValidationReasonUKSchema,
  'company_name?': type('string').describe(
    'The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual full name is returned, otherwise, the name you provided is returned.',
  ),
  'individual_name?': type({
    first_name: type('string').describe('The first name of the recipient.'),
    last_name: type('string').describe('The last name of the recipient.'),
  }).describe(
    'The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual first and last names are returned in full.',
  ),
  'name_validation_id?': AccountNameValidationIdSchema,
})

export type ValidateAccountNameResponseUK = typeof ValidateAccountNameResponseUKSchema.infer

export const ValidateAccountNameResponseAUSchema = type({
  result_code: type(
    "'matched' | 'close_match' | 'not_matched' | 'cannot_be_checked' | 'temporarily_unavailable'",
  ).describe(
    "The result of the check. \n\nPossible values for AU:\n\n| Result code                        | Description |\n|------------------------------------|-------------|\n| **`matched`**                      | The name matches the provided details. For personal accounts, this also covers **close matches**, in which case the **actual name** is returned. |\n| **`close_match` (business account)** | The name is similar to the provided value. |\n| **`not_matched`**                  | The name doesn't match the provided values. |\n| **`cannot_be_checked`**            | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`**      | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
  ),
  'reason?': AccountNameValidationReasonAUSchema,
  'company_name?': type('string').describe(
    "The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual full name is returned.\nOtherwise, the name you provided is returned.\n\n:::tip[Mismatched name type is corrected]\nThe mismatched name type in the request is corrected in the response.\nThis means that, for example, if an individual recipient's name was provided under `company_name`, in the response it is returned under `individual_name`.\n:::",
  ),
  'individual_name?': type({
    first_name: type('string').describe('The first name of the recipient.'),
    last_name: type('string').describe('The last name of the recipient.'),
  }).describe(
    "The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual first and last names are returned.\nOtherwise, the name you provided is returned.\n\n:::tip[Mismatched name type is corrected]\nThe mismatched name type in the request is corrected in the response.\nThis means that, for example, if an individual recipient's name was provided under `company_name`, in the response it is returned under `individual_name`.\n:::",
  ),
  'name_validation_id?': AccountNameValidationIdSchema,
})

export type ValidateAccountNameResponseAU = typeof ValidateAccountNameResponseAUSchema.infer

export const ValidateAccountNameResponseROSchema = type({
  result_code: type(
    "'matched' | 'close_match' | 'not_matched' | 'cannot_be_checked' | 'temporarily_unavailable'",
  ).describe(
    "The result of the check. \n\nFor RO CoP, the API **checks if an account exists for the provided IBAN**.\nPossible results are:\n\n| Result code                 | Description |\n|-----------------------------|-------------|\n| **`matched`**               | An account with the provided IBAN was found. When this status is returned, the API also returns a partial name of the account holder. Use this returned name to validate your recipient's details. |\n| **`cannot_be_checked`**     | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
  ),
  'reason?': AccountNameValidationReasonROSchema,
  'company_name?': type('string').describe(
    "The **partially masked** name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\n:::warning[Name considerations]\n- The name you provide helps identify the request, but is not used for the actual check.\n  The API simply returns the partial name associated with the IBAN for you to validate.\n  Therefore, the **returned name may differ** from the one you provided.\n- **Mismatched name type is not corrected**.\n  This means that the name type in the response is returned as it was provided in the request.\n  For example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
  ),
  'individual_name?': type({
    first_name: type('string').describe('The first name of the recipient.'),
    last_name: type('string').describe('The initial of the last name of the recipient.'),
  }).describe(
    "The partial name of the recipient when the account type is personal, that is, the first name and the last name's initial.\nProvided only if `company_name` is not specified.\n\n:::warning[Name considerations]\n- The name you provide helps identify the request, but is not used for the actual check.\n  The API simply returns the partial name associated with the IBAN for you to validate.\n  Therefore, the **returned name may differ** from the one you provided.\n- **Mismatched name type is not corrected**.\n  This means that the name type in the response is returned as it was provided in the request.\n  For example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
  ),
  'name_validation_id?': AccountNameValidationIdSchema,
})

export type ValidateAccountNameResponseRO = typeof ValidateAccountNameResponseROSchema.infer

export const ValidateAccountNameResponseEURSchema = type({
  result_code: type(
    "'matched' | 'close_match' | 'not_matched' | 'cannot_be_checked' | 'temporarily_unavailable'",
  ).describe(
    "The result of the check. \n\nPossible values for EUR:\n\n| Result code                 | Description |\n|-----------------------------|-------------|\n| **`matched`**               | The name matches the provided details. |\n| **`close_match`**           | The recipient's name is similar to the provided value. The **actual name** is returned. |\n| **`not_matched`**           | The name and account type don't match the provided values. The **name provided in the request** is returned. |\n| **`cannot_be_checked`**     | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support VoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
  ),
  'reason?': AccountNameValidationReasonEURSchema,
  'company_name?': type('string').describe(
    "The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual name is returned.\nOtherwise, the name you provided is returned.\n\n:::warning[Mismatched name type is not corrected]\nThe name type in the response is returned as it was provided in the request.\nFor example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
  ),
  'individual_name?': type({
    first_name: type('string').describe('The first name of the recipient.'),
    last_name: type('string').describe('The last name of the recipient.'),
  }).describe(
    "The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual name is returned.\nOtherwise, the name you provided is returned.\n\n:::warning[Mismatched name type is not corrected]\nThe name type in the response is returned as it was provided in the request.\nFor example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
  ),
  'name_validation_id?': AccountNameValidationIdSchema,
})

export type ValidateAccountNameResponseEUR = typeof ValidateAccountNameResponseEURSchema.infer

export const WebhookV1Schema = type({
  url: type('string.url').describe(
    'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
  ),
})

export type WebhookV1 = typeof WebhookV1Schema.infer

export const WebhookV2BasicSchema = type({
  id: type('string.uuid').describe('The ID of the webhook.'),
  url: type('string.url').describe(
    'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
  ),
  events: type(WebhookEventTypeSchema)
    .array()
    .describe('The list of event types that you are subscribed to.'),
})

export type WebhookV2Basic = typeof WebhookV2BasicSchema.infer

export const WebhookV2Schema = type({
  id: type('string.uuid').describe('The ID of the webhook.'),
  url: type('string.url').describe(
    'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
  ),
  events: type(WebhookEventTypeSchema)
    .array()
    .describe('The list of event types that you are subscribed to.'),
  signing_secret: type('string').describe('The signing secret for the webhook.'),
})

export type WebhookV2 = typeof WebhookV2Schema.infer

export const WebhooksSchema = type(WebhookV2BasicSchema).array()

export type Webhooks = typeof WebhooksSchema.infer

export const WebhookEventSchema = type({
  id: type('string.uuid').describe('The ID of the webhook event.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the event was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the event was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  webhook_id: type('string.uuid').describe('The ID of the webhook for which the event failed.'),
  webhook_url: type('string.url').describe(
    'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
  ),
  payload: type({}).describe('The details of the failed event.'),
  'last_sent_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the last attempt at the event delivery occurred in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
}).describe('A webhook event')

export type WebhookEvent = typeof WebhookEventSchema.infer

export const WebhookEventsSchema = type(WebhookEventSchema).array()

export type WebhookEvents = typeof WebhookEventsSchema.infer

export const WebhookSigningSecretRotateRequestSchema = type({
  'expiration_period?': type(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ).describe(
    'The expiration period for the signing secret in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations). If set, when you rotate the secret, it continues to be valid until the expiration period has passed. Otherwise, on rotation, the secret is invalidated immediately. The maximum value is 7 days.',
  ),
})

export type WebhookSigningSecretRotateRequest = typeof WebhookSigningSecretRotateRequestSchema.infer

export const AnalyticsAggregationCycleSchema = type(
  "'day' | 'week' | 'month' | 'quarter' | 'year'",
).describe(
  'The length of the interval that each returned data point covers, for example `month` returns one data point per month in the requested period.',
)

export type AnalyticsAggregationCycle = typeof AnalyticsAggregationCycleSchema.infer

export const AnalyticsAssetTypeSchema = type(
  "'cash' | 'savings_deposits' | 'savings_mmf' | 'merchant' | 'crypto'",
).describe(
  "The type of the asset contributing to the total wealth:\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Funds in the business's cash accounts. |\n| **`savings_deposits`** | Funds in savings accounts and deposits. |\n| **`savings_mmf`** | Funds in savings money market funds. |\n| **`merchant`** | Funds held with merchants. |\n| **`crypto`** | Cryptocurrency holdings. |",
)

export type AnalyticsAssetType = typeof AnalyticsAssetTypeSchema.infer

export const AnalyticsAssetGroupSchema = type("'cash' | 'treasury' | 'merchant'").describe(
  'A group of asset types:\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Cash accounts. |\n| **`treasury`** | Combines `savings_deposits`, `savings_mmf`, and `crypto`. |\n| **`merchant`** | Merchant balances. |',
)

export type AnalyticsAssetGroup = typeof AnalyticsAssetGroupSchema.infer

export const AnalyticsCurrencySchema = type('string')
  .and(/^[A-Z]{3}$/)
  .describe(
    'The currency of the amount, provided as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code or a standard cryptocurrency code such as `BTC` or `ETH`.',
  )

export type AnalyticsCurrency = typeof AnalyticsCurrencySchema.infer

export const AnalyticsMoneySchema = type({
  amount: type('string')
    .and(/^-?\d+(\.\d+)?$/)
    .describe('The monetary amount as a decimal string.'),
  currency: AnalyticsCurrencySchema,
}).describe('A monetary amount and the currency it is expressed in.')

export type AnalyticsMoney = typeof AnalyticsMoneySchema.infer

export const AnalyticsTransactionTypeSchema = type('string').describe(
  'The transaction type. For example:\n\n| Transaction direction | Example values |\n| --------------------- | -------------- |\n| Money in | `cashback`, `refund`, `card_refund`, `topup`, `merchant_withdrawal`, `reward`, `rev_payment_refund` |\n| Money out | `atm`, `fee`, `physical_card`, `rev_payment`, `tax`, `virtual_card` |\n| Either direction | `transfer`, `other` |\n\nNew transaction types may be added.',
)

export type AnalyticsTransactionType = typeof AnalyticsTransactionTypeSchema.infer

export const AnalyticsTransactionTypesSchema = type(
  type(
    AnalyticsTransactionTypeSchema.describe(
      '**Array item:** The transaction type. For example:\n\n| Transaction direction | Example values |\n| --------------------- | -------------- |\n| Money in | `cashback`, `refund`, `card_refund`, `topup`, `merchant_withdrawal`, `reward`, `rev_payment_refund` |\n| Money out | `atm`, `fee`, `physical_card`, `rev_payment`, `tax`, `virtual_card` |\n| Either direction | `transfer`, `other` |\n\nNew transaction types may be added.',
    ),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe('Restricts the analytics to transactions of the given types.')

export type AnalyticsTransactionTypes = typeof AnalyticsTransactionTypesSchema.infer

export const AnalyticsPageTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .describe(
    'An opaque cursor taken from `next_page_token` in a previous response.\nOmit it to retrieve the first page.',
  )

export type AnalyticsPageToken = typeof AnalyticsPageTokenSchema.infer

export const AnalyticsLimitSchema = type('number.integer >= 1 & number.integer <= 500').describe(
  'The maximum number of rows to return per page.',
)

export type AnalyticsLimit = typeof AnalyticsLimitSchema.infer

export const AnalyticsReportingPeriodStartSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe(
  "The start date of the reporting period (inclusive).\nInterpreted in the business's timezone.\nCannot be in the future.",
)

export type AnalyticsReportingPeriodStart = typeof AnalyticsReportingPeriodStartSchema.infer

export const AnalyticsReportingPeriodEndSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe(
  "The end date of the reporting period (exclusive).\nInterpreted in the business's timezone.\nMust be 1-365 days after `from`.\nCannot be in the future.\nFor example, to cover all of January 2025, set the dates as follows: `from` -> `2025-01-01`, `to` -> `2025-02-01`.",
)

export type AnalyticsReportingPeriodEnd = typeof AnalyticsReportingPeriodEndSchema.infer

export const AnalyticsAccountIdsSchema = type(
  type(
    type('string.uuid').describe(
      '**Array item:** The ID of an account to include in the analytics.',
    ),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe(
    'Restricts the analytics to transactions on the given accounts. If not provided, the analytics cover all accounts of the business.',
  )

export type AnalyticsAccountIds = typeof AnalyticsAccountIdsSchema.infer

export const AnalyticsCurrenciesSchema = type(
  type(
    AnalyticsCurrencySchema.describe(
      '**Array item:** An [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code or a standard cryptocurrency code such as `BTC` or `ETH`.',
    ),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe('Restricts the analytics to transactions in the given currencies.')

export type AnalyticsCurrencies = typeof AnalyticsCurrenciesSchema.infer

export const AnalyticsMerchantIdsSchema = type(
  type(
    type('string.uuid').describe(
      '**Array item:** The ID of a merchant to include in the analytics.',
    ),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe('Restricts the analytics to transactions made with the given merchants.')

export type AnalyticsMerchantIds = typeof AnalyticsMerchantIdsSchema.infer

export const AnalyticsBrandIdsSchema = type(
  type(
    type('string.uuid').describe('**Array item:** The ID of a brand to include in the analytics.'),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe(
    'Restricts the analytics to transactions made with the given brands.\nA brand groups multiple merchants.\nFor example, `Amazon UK` and `Amazon PL` are merchants, and `Amazon` is their brand.',
  )

export type AnalyticsBrandIds = typeof AnalyticsBrandIdsSchema.infer

export const AnalyticsSpendProgramIdsSchema = type(
  type(
    type('string.uuid').describe(
      '**Array item:** The ID of a spend program to include in the analytics.',
    ),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe('Restricts the analytics to transactions made under the given spend programs.')

export type AnalyticsSpendProgramIds = typeof AnalyticsSpendProgramIdsSchema.infer

export const AnalyticsTeamMemberIdsSchema = type(
  type(
    type('string.uuid').describe(
      '**Array item:** The ID of a team member to include in the analytics.',
    ),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe('Restricts the analytics to transactions made by the given team members.')

export type AnalyticsTeamMemberIds = typeof AnalyticsTeamMemberIdsSchema.infer

export const AnalyticsMerchantCategoriesSchema = type(
  type(
    type('string').describe('**Array item:** A merchant category to include in the analytics.'),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe('Restricts the analytics to transactions with merchants in the given categories.')

export type AnalyticsMerchantCategories = typeof AnalyticsMerchantCategoriesSchema.infer

export const AnalyticsMerchantCountriesSchema = type(
  type(
    type('string')
      .and(/^[A-Z]{2}$/)
      .describe(
        '**Array item:** The country of a merchant to include in the analytics, an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
      ),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .describe('Restricts the analytics to transactions with merchants in the given countries.')

export type AnalyticsMerchantCountries = typeof AnalyticsMerchantCountriesSchema.infer

export const AnalyticsSpendingFilterSchema = type({
  'account_id?': AnalyticsAccountIdsSchema,
  'merchant_id?': AnalyticsMerchantIdsSchema,
  'brand_id?': AnalyticsBrandIdsSchema,
  'spend_program_id?': AnalyticsSpendProgramIdsSchema,
  'team_member_id?': AnalyticsTeamMemberIdsSchema,
  'currency?': AnalyticsCurrenciesSchema,
  'merchant_category?': AnalyticsMerchantCategoriesSchema,
  'merchant_country?': AnalyticsMerchantCountriesSchema,
  'transaction_type?': AnalyticsTransactionTypesSchema,
}).describe('Filters for the spending report.')

export type AnalyticsSpendingFilter = typeof AnalyticsSpendingFilterSchema.infer

export const AnalyticsSpendingSearchRequestSchema = type({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  'filter?': AnalyticsSpendingFilterSchema,
})

export type AnalyticsSpendingSearchRequest = typeof AnalyticsSpendingSearchRequestSchema.infer

export const AnalyticsSpendingBreakdownSearchRequestSchema = type({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: type(
    "'transaction_type' | 'merchant_category' | 'merchant_country' | 'merchant_group' | 'team_member' | 'currency' | 'spend_program'",
  ).describe('The dimension to group spending by.'),
  'filter?': AnalyticsSpendingFilterSchema,
  'limit?': AnalyticsLimitSchema,
  'page_token?': AnalyticsPageTokenSchema,
})

export type AnalyticsSpendingBreakdownSearchRequest =
  typeof AnalyticsSpendingBreakdownSearchRequestSchema.infer

export const AnalyticsIncomeFilterSchema = type({
  'account_id?': AnalyticsAccountIdsSchema,
  'currency?': AnalyticsCurrenciesSchema,
  'transaction_type?': AnalyticsTransactionTypesSchema,
}).describe('Filters for the income report.')

export type AnalyticsIncomeFilter = typeof AnalyticsIncomeFilterSchema.infer

export const AnalyticsIncomeSearchRequestSchema = type({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  'filter?': AnalyticsIncomeFilterSchema,
})

export type AnalyticsIncomeSearchRequest = typeof AnalyticsIncomeSearchRequestSchema.infer

export const AnalyticsIncomeBreakdownSearchRequestSchema = type({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: type("'transaction_type' | 'currency'").describe('The dimension to group income by.'),
  'filter?': AnalyticsIncomeFilterSchema,
  'limit?': AnalyticsLimitSchema,
  'page_token?': AnalyticsPageTokenSchema,
})

export type AnalyticsIncomeBreakdownSearchRequest =
  typeof AnalyticsIncomeBreakdownSearchRequestSchema.infer

export const AnalyticsCashflowFilterSchema = type({
  'account_id?': AnalyticsAccountIdsSchema,
}).describe('Filters for the cashflow report.')

export type AnalyticsCashflowFilter = typeof AnalyticsCashflowFilterSchema.infer

export const AnalyticsCashflowSearchRequestSchema = type({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  'filter?': AnalyticsCashflowFilterSchema,
})

export type AnalyticsCashflowSearchRequest = typeof AnalyticsCashflowSearchRequestSchema.infer

export const AnalyticsTotalWealthFilterSchema = type({
  'asset_type?': type(
    "'cash' | 'savings_deposits' | 'savings_mmf' | 'merchant' | 'crypto'",
  ).describe(
    "Restricts the report to the given asset type.\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Funds in the business's cash accounts. |\n| **`savings_deposits`** | Funds in savings accounts and deposits. |\n| **`savings_mmf`** | Funds in savings money market funds. |\n| **`merchant`** | Funds held with merchants. |\n| **`crypto`** | Cryptocurrency holdings. |\n\nOmit it to include all asset types.",
  ),
}).describe('Filters for the total wealth report.')

export type AnalyticsTotalWealthFilter = typeof AnalyticsTotalWealthFilterSchema.infer

export const AnalyticsTotalWealthSearchRequestSchema = type({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  'filter?': AnalyticsTotalWealthFilterSchema,
})

export type AnalyticsTotalWealthSearchRequest = typeof AnalyticsTotalWealthSearchRequestSchema.infer

export const AnalyticsTotalWealthBreakdownSearchRequestSchema = type({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: type("'asset_type' | 'asset_group'").describe(
    'The dimension to group wealth by:\n\n| Dimension value | Example groupings |\n| --- | --- |\n| **`asset_type`** | `cash`, `savings_deposits`, `savings_mmf`, `merchant`, `crypto` |\n| **`asset_group`** | `cash`, `treasury`, `merchant` |',
  ),
})

export type AnalyticsTotalWealthBreakdownSearchRequest =
  typeof AnalyticsTotalWealthBreakdownSearchRequestSchema.infer

export const AnalyticsTimeSeriesDataPointSchema = type({
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The start date of this data point (inclusive). Interpreted in the business's timezone.",
  ),
  to: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The end date of this data point (exclusive). Interpreted in the business's timezone.",
  ),
  total: AnalyticsMoneySchema.describe(
    "The total for this data point's interval, i.e. the sum of the transactions in this interval.\nExpressed in the business's base currency.",
  ),
}).describe('A single data point of a time series.')

export type AnalyticsTimeSeriesDataPoint = typeof AnalyticsTimeSeriesDataPointSchema.infer

export const AnalyticsSpendingSearchResponseSchema = type({
  total: AnalyticsMoneySchema.describe(
    "The total spending for the whole requested period.\nEquals the sum of all data point totals.\nExpressed in the business's base currency.",
  ),
  data_points: type(
    AnalyticsTimeSeriesDataPointSchema.describe(
      '**Array item:** A single data point of the spending time series.',
    ),
  )
    .array()
    .describe('Data points for the requested aggregation cycle.'),
}).describe('A spending time series report with the period total.')

export type AnalyticsSpendingSearchResponse = typeof AnalyticsSpendingSearchResponseSchema.infer

export const AnalyticsIncomeSearchResponseSchema = type({
  total: AnalyticsMoneySchema.describe(
    "The total income for the whole requested period.\nEquals the sum of all data point totals.\nExpressed in the business's base currency.",
  ),
  data_points: type(
    AnalyticsTimeSeriesDataPointSchema.describe(
      '**Array item:** A single data point of the income time series.',
    ),
  )
    .array()
    .describe('Data points for the requested aggregation cycle.'),
}).describe('An income time series report with the period total.')

export type AnalyticsIncomeSearchResponse = typeof AnalyticsIncomeSearchResponseSchema.infer

export const AnalyticsTotalWealthDataPointSchema = type({
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The start date of this data point (inclusive). Interpreted in the business's timezone.",
  ),
  to: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The end date of this data point (exclusive). Interpreted in the business's timezone.",
  ),
  total: AnalyticsMoneySchema.describe(
    "The total value of the business's assets.\nExpressed in the business's base currency.",
  ),
}).describe('A single data point of a total wealth time series.')

export type AnalyticsTotalWealthDataPoint = typeof AnalyticsTotalWealthDataPointSchema.infer

export const AnalyticsTotalWealthSearchResponseSchema = type({
  total: AnalyticsMoneySchema.describe(
    "The total wealth of the business.\nExpressed in the business's base currency.",
  ),
  data_points: type(
    AnalyticsTotalWealthDataPointSchema.describe(
      '**Array item:** A single data point of the total wealth time series.',
    ),
  )
    .array()
    .describe('Daily data points over the requested period.'),
}).describe('A total wealth time series report with the period total.')

export type AnalyticsTotalWealthSearchResponse =
  typeof AnalyticsTotalWealthSearchResponseSchema.infer

export const AnalyticsTimeSeriesSchema = type({
  data_points: type(
    AnalyticsTimeSeriesDataPointSchema.describe(
      '**Array item:** A single data point of the cashflow time series.',
    ),
  )
    .array()
    .describe('Data points for the requested aggregation cycle.'),
}).describe('A time series of a cashflow side.')

export type AnalyticsTimeSeries = typeof AnalyticsTimeSeriesSchema.infer

export const AnalyticsCashflowSummarySchema = type({
  total: AnalyticsMoneySchema.describe(
    "The net cashflow, calculated as income minus spending.\nExpressed in the business's base currency.",
  ),
  total_income: AnalyticsMoneySchema.describe(
    "The total income for the requested period.\nExpressed in the business's base currency.",
  ),
  total_spent: AnalyticsMoneySchema.describe(
    "The total spending for the requested period.\nExpressed in the business's base currency.",
  ),
}).describe('The period totals of a cashflow report.')

export type AnalyticsCashflowSummary = typeof AnalyticsCashflowSummarySchema.infer

export const AnalyticsCashflowResponseSchema = type({
  summary: AnalyticsCashflowSummarySchema,
  income: AnalyticsTimeSeriesSchema.describe('The income time series.'),
  spent: AnalyticsTimeSeriesSchema.describe('The spending time series.'),
}).describe('A cashflow report with income and spending time series and the period totals.')

export type AnalyticsCashflowResponse = typeof AnalyticsCashflowResponseSchema.infer

export const AnalyticsExcludedSummarySchema = type({
  total: AnalyticsMoneySchema.describe(
    "The total amount of the excluded transactions.\nExpressed in the business's base currency.",
  ),
  transaction_count: type('number.integer >= 0').describe('The number of excluded transactions.'),
}).describe('Summary of the transactions that a user excluded from analytics.')

export type AnalyticsExcludedSummary = typeof AnalyticsExcludedSummarySchema.infer

export const AnalyticsMerchantCategoryRecordInfoSchema = type({
  type: "'merchant_category'",
  name: type('string').describe('Merchant category display name.'),
})

export type AnalyticsMerchantCategoryRecordInfo =
  typeof AnalyticsMerchantCategoryRecordInfoSchema.infer

export const AnalyticsMerchantCountryRecordInfoSchema = type({
  type: "'merchant_country'",
  country: type('string')
    .and(/^[A-Z]{2}$/)
    .describe(
      'Merchant country, an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
    ),
})

export type AnalyticsMerchantCountryRecordInfo =
  typeof AnalyticsMerchantCountryRecordInfoSchema.infer

export const AnalyticsMerchantGroupRecordInfoSchema = type({
  type: "'merchant_group'",
  id: type('string.uuid').describe(
    'The merchant UUID for the `merchant` group, or the brand UUID for the `brand` group.',
  ),
  group: type("'merchant' | 'brand'").describe(
    "Whether the record represents a merchant or a brand.\n\n| Value | Meaning | Example |\n|-------|---------|---------|\n| `merchant` | The merchant doesn't belong to any brand. | Joe's Café |\n| `brand` | The merchant belongs to a brand. | Amazon |",
  ),
  'name?': type('string').describe('Display name of the merchant or brand.'),
})

export type AnalyticsMerchantGroupRecordInfo = typeof AnalyticsMerchantGroupRecordInfoSchema.infer

export const AnalyticsTeamMemberRecordInfoSchema = type({
  type: "'team_member'",
  id: type('string.uuid').describe('The team member UUID.'),
})

export type AnalyticsTeamMemberRecordInfo = typeof AnalyticsTeamMemberRecordInfoSchema.infer

export const AnalyticsTransactionTypeRecordInfoSchema = type({
  type: "'transaction_type'",
  transaction_type: AnalyticsTransactionTypeSchema,
})

export type AnalyticsTransactionTypeRecordInfo =
  typeof AnalyticsTransactionTypeRecordInfoSchema.infer

export const AnalyticsCurrencyRecordInfoSchema = type({
  type: "'currency'",
  currency: AnalyticsCurrencySchema,
})

export type AnalyticsCurrencyRecordInfo = typeof AnalyticsCurrencyRecordInfoSchema.infer

export const AnalyticsSpendProgramRecordInfoSchema = type({
  type: "'spend_program'",
  id: type('string.uuid').describe('The spend program UUID.'),
  'name?': type('string').describe('Display name of the spend program.'),
})

export type AnalyticsSpendProgramRecordInfo = typeof AnalyticsSpendProgramRecordInfoSchema.infer

export const AnalyticsSpendingRecordInfoSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(AnalyticsMerchantCategoryRecordInfoSchema).and({ type: "'merchant_category'" }),
          ).or(type(AnalyticsMerchantCountryRecordInfoSchema).and({ type: "'merchant_country'" })),
        ).or(type(AnalyticsMerchantGroupRecordInfoSchema).and({ type: "'merchant_group'" })),
      ).or(type(AnalyticsTeamMemberRecordInfoSchema).and({ type: "'team_member'" })),
    ).or(type(AnalyticsTransactionTypeRecordInfoSchema).and({ type: "'transaction_type'" })),
  ).or(type(AnalyticsCurrencyRecordInfoSchema).and({ type: "'currency'" })),
)
  .or(type(AnalyticsSpendProgramRecordInfoSchema).and({ type: "'spend_program'" }))
  .describe(
    'The dimension value that a spending breakdown row represents, for example a merchant category name or a team member ID.',
  )

export type AnalyticsSpendingRecordInfo = typeof AnalyticsSpendingRecordInfoSchema.infer

export const AnalyticsIncomeRecordInfoSchema = type(
  type(AnalyticsTransactionTypeRecordInfoSchema).and({ type: "'transaction_type'" }),
)
  .or(type(AnalyticsCurrencyRecordInfoSchema).and({ type: "'currency'" }))
  .describe(
    'The dimension value that an income breakdown row represents, for example a currency code or transaction type.',
  )

export type AnalyticsIncomeRecordInfo = typeof AnalyticsIncomeRecordInfoSchema.infer

export const AnalyticsAssetTypeRecordInfoSchema = type({
  type: "'asset_type'",
  asset_type: AnalyticsAssetTypeSchema,
})

export type AnalyticsAssetTypeRecordInfo = typeof AnalyticsAssetTypeRecordInfoSchema.infer

export const AnalyticsAssetGroupRecordInfoSchema = type({
  type: "'asset_group'",
  asset_group: AnalyticsAssetGroupSchema,
})

export type AnalyticsAssetGroupRecordInfo = typeof AnalyticsAssetGroupRecordInfoSchema.infer

export const AnalyticsSpendingAggregationRecordSchema = type({
  record_type: type("'default' | 'other' | 'excluded'").describe(
    'The type of this record:\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of transactions sharing a dimension value. |\n| **`other`** | Transactions that have no value for the requested dimension. |\n| **`excluded`** | Transactions that a user excluded from analytics. |',
  ),
  'record_info?': AnalyticsSpendingRecordInfoSchema.describe(
    'The dimension value of this row. Present only for `default` records; omitted for `other` and `excluded` records.',
  ),
  total: AnalyticsMoneySchema.describe(
    "The total of the transactions in this group, in the business's base currency.",
  ),
  percentage: type('number >= 0 & number <= 100').describe(
    'The share of the overall total that this group represents, on a 0-100 scale.',
  ),
  transaction_count: type('number.integer >= 0').describe(
    'The number of transactions in this group.',
  ),
}).describe(
  'A single row of a spending breakdown, i.e. one group of transactions that share the value of the requested dimension.',
)

export type AnalyticsSpendingAggregationRecord =
  typeof AnalyticsSpendingAggregationRecordSchema.infer

export const AnalyticsIncomeAggregationRecordSchema = type({
  record_type: type("'default' | 'other' | 'excluded'").describe(
    'The type of this record:\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of transactions sharing a dimension value. |\n| **`other`** | Transactions that have no value for the requested dimension. |\n| **`excluded`** | Transactions that a user excluded from analytics. |',
  ),
  'record_info?': AnalyticsIncomeRecordInfoSchema.describe(
    'The dimension value of this row. Present only for `default` records; omitted for `other` and `excluded` records.',
  ),
  total: AnalyticsMoneySchema.describe(
    "The total of the transactions in this group, in the business's base currency.",
  ),
  percentage: type('number >= 0 & number <= 100').describe(
    'The share of the overall total that this group represents, on a 0-100 scale.',
  ),
  transaction_count: type('number.integer >= 0').describe(
    'The number of transactions in this group.',
  ),
}).describe(
  'A single row of a income breakdown, i.e. one group of transactions that share the value of the requested dimension.',
)

export type AnalyticsIncomeAggregationRecord = typeof AnalyticsIncomeAggregationRecordSchema.infer

export const AnalyticsSpendingBreakdownResponseSchema = type({
  total: AnalyticsMoneySchema.describe(
    "The total spending for the whole requested period, across all aggregation groups.\nExpressed in the business's base currency.",
  ),
  aggregations: type(
    AnalyticsSpendingAggregationRecordSchema.describe(
      '**Array item:** A single row of the breakdown.',
    ),
  )
    .array()
    .describe(
      "Rows grouped by the requested dimension, ordered by total in the business's base currency in descending order.",
    ),
  'next_page_token?': type('string').describe(
    'An opaque cursor for the next page. Omitted when no further pages exist.',
  ),
  'excluded?': AnalyticsExcludedSummarySchema.describe(
    'Summary of the transactions excluded from analytics by the user. Returned only on the first page, only when relevant.',
  ),
}).describe('A spending breakdown report with the period total and one row per dimension value.')

export type AnalyticsSpendingBreakdownResponse =
  typeof AnalyticsSpendingBreakdownResponseSchema.infer

export const AnalyticsIncomeBreakdownResponseSchema = type({
  total: AnalyticsMoneySchema.describe(
    "The total income for the whole requested period, across all aggregation groups.\nExpressed in the business's base currency.",
  ),
  aggregations: type(
    AnalyticsIncomeAggregationRecordSchema.describe(
      '**Array item:** A single row of the breakdown.',
    ),
  )
    .array()
    .describe(
      "Rows grouped by the requested dimension, ordered by total in the business's base currency in descending order.",
    ),
  'next_page_token?': type('string').describe(
    'An opaque cursor for the next page. Omitted when no further pages exist.',
  ),
  'excluded?': AnalyticsExcludedSummarySchema.describe(
    'Summary of the transactions excluded from analytics by the user. Returned only on the first page, only when relevant.',
  ),
}).describe('An income breakdown report with the period total and one row per dimension value.')

export type AnalyticsIncomeBreakdownResponse = typeof AnalyticsIncomeBreakdownResponseSchema.infer

export const AnalyticsTotalWealthAggregationRecordSchema = type({
  record_type: type("'default'").describe(
    'The type of this record.\nTotal wealth breakdowns contain only `default` records.\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of assets sharing the requested dimension value. |',
  ),
  record_info: type(type(AnalyticsAssetTypeRecordInfoSchema).and({ type: "'asset_type'" }))
    .or(type(AnalyticsAssetGroupRecordInfoSchema).and({ type: "'asset_group'" }))
    .describe('The asset type or group of this row.'),
  total: AnalyticsMoneySchema.describe(
    "The total value of the assets in this group, in the business's base currency.",
  ),
  percentage: type('number >= 0 & number <= 100').describe(
    'The share of the overall total that this group represents, on a 0-100 scale.',
  ),
  account_count: type('number.integer >= 0').describe(
    'The number of accounts included in this group.',
  ),
}).describe('A single row of a total wealth breakdown, i.e. one asset type or asset group.')

export type AnalyticsTotalWealthAggregationRecord =
  typeof AnalyticsTotalWealthAggregationRecordSchema.infer

export const AnalyticsTotalWealthBreakdownResponseSchema = type({
  total: AnalyticsMoneySchema.describe(
    "The total wealth of the business.\nExpressed in the business's base currency.",
  ),
  aggregations: type(
    AnalyticsTotalWealthAggregationRecordSchema.describe(
      '**Array item:** A single row of the total wealth breakdown.',
    ),
  )
    .array()
    .describe(
      "Rows for the requested dimension, ordered by total in the business's base currency in descending order.\nRows with the same total keep the order in which the values are listed in the enum - see `record_info.asset_type` and `record_info.asset_group`.\nGroup totals and account counts are combined before percentages are calculated.",
    ),
}).describe('A total wealth breakdown by asset type or asset group.')

export type AnalyticsTotalWealthBreakdownResponse =
  typeof AnalyticsTotalWealthBreakdownResponseSchema.infer

export const ErrorV2Schema = type({
  code: type('string').describe('The error code.'),
  message: type('string').describe('The description of the error.'),
  error_id: type('string.uuid').describe(
    'The ID of the specific error instance. Used for traceability.',
  ),
}).describe('An error response.')

export type ErrorV2 = typeof ErrorV2Schema.infer

export const PageTokenParamsSchema = PageTokenSchema
export const AuthorizationParamsSchema = type('string')
export const RevolutApiTimestampParamsSchema = type('string')
export const RevolutApiSignatureParamsSchema = type('string')

export const RequestIdHeaderSchema = type('string')
export const RetryAfterHeaderSchema = type('number.integer')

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
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'page_token?': PageTokenSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_page_token?': PageTokenSchema,
      accounting_categories: type(AccountingCategoryResponseSchema)
        .array()
        .describe('The list of accounting categories.'),
    })['~standard'],
  },
})

export const postAccountingCategoriesHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateAccountingCategoryRequestSchema['~standard'] },
  response: { '~standard': ResourceCreatedResponseSchema['~standard'] },
})

export const getAccountingCategoriesAccountingCategoryIdHandler = defineHandler({
  param: { '~standard': type({ accounting_category_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountingCategoryResponseSchema['~standard'] },
})

export const deleteAccountingCategoriesAccountingCategoryIdHandler = defineHandler({
  param: { '~standard': type({ accounting_category_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const patchAccountingCategoriesAccountingCategoryIdHandler = defineHandler({
  param: { '~standard': type({ accounting_category_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateAccountingCategoryRequestSchema['~standard'] },
})

export const postAccountNameValidationHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': ValidateAccountNameRequestSchema['~standard'] },
  response: { '~standard': ValidateAccountNameResponseSchema['~standard'] },
})

export const getAccountsHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountsSchema['~standard'] },
})

export const getAccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getAccountsAccountIdBankDetailsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountBankDetailsItemsSchema['~standard'] },
})

export const postAnalyticsSpendingSearchHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnalyticsSpendingSearchRequestSchema['~standard'] },
  response: { '~standard': AnalyticsSpendingSearchResponseSchema['~standard'] },
})

export const postAnalyticsSpendingBreakdownSearchHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnalyticsSpendingBreakdownSearchRequestSchema['~standard'] },
  response: { '~standard': AnalyticsSpendingBreakdownResponseSchema['~standard'] },
})

export const postAnalyticsIncomeSearchHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnalyticsIncomeSearchRequestSchema['~standard'] },
  response: { '~standard': AnalyticsIncomeSearchResponseSchema['~standard'] },
})

export const postAnalyticsIncomeBreakdownSearchHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnalyticsIncomeBreakdownSearchRequestSchema['~standard'] },
  response: { '~standard': AnalyticsIncomeBreakdownResponseSchema['~standard'] },
})

export const postAnalyticsCashflowSearchHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnalyticsCashflowSearchRequestSchema['~standard'] },
  response: { '~standard': AnalyticsCashflowResponseSchema['~standard'] },
})

export const postAnalyticsTotalWealthSearchHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnalyticsTotalWealthSearchRequestSchema['~standard'] },
  response: { '~standard': AnalyticsTotalWealthSearchResponseSchema['~standard'] },
})

export const postAnalyticsTotalWealthBreakdownSearchHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnalyticsTotalWealthBreakdownSearchRequestSchema['~standard'] },
  response: { '~standard': AnalyticsTotalWealthBreakdownResponseSchema['~standard'] },
})

export const getCardInvitationsHandler = defineHandler({
  query: {
    '~standard': type({
      'created_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 100'),
      'state?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CardInvitationStateSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(CardInvitationsResponseSchema).array()['~standard'] },
})

export const postCardInvitationsHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      request_id: type('string')
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe(
          'A unique ID of the request that you provide.\n\nThere is no strict requirement on the format of this ID, but we suggest using v4 UUIDs.\n\n:::warning\nThis ID is used to prevent duplicate card creation requests in case of a lost connection or client error, so make sure you use the same `request_id` for requests related to the same card invitation.\nThe deduplication is limited to 24 hours counting from the first request using a given ID.\n:::\nFor more information, see the guides: [Manage card invitations - Idempotency](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#idempotency).',
        ),
      'expiry_period?': type('string')
        .and(/^P\d+D$/)
        .describe(
          "The period after which the card invitation expires if it hasn't been claimed or cancelled. \nMust be specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) duration format.\nThe duration is counted from the card invitation creation.\n- **Minimum duration:** 1 day (`P1D`)\n- **Maximum duration:** 90 days (`P90D`)\n- **Default duration:** 90 days (`P90D`)",
        ),
      holder_id: type('string.uuid').describe(
        "The ID of the team member who will be assigned as the holder of the card after the invitation is claimed.\n\n:::tip\nTo retrieve a team member's ID, use the [`GET /team-members` operation](https://developer.revolut.com/docs/api/business#get-team-members).\n:::",
      ),
      virtual: type('true').describe(
        'Specifies the type of the card. \nMust be set to `true`, as with the API, you can create only virtual cards.\n\n:::tip\nTo create physical cards, use the [Revolut Business app](https://business.revolut.com).\n:::',
      ),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe(
          "The label for the card to be issued, displayed in the UI to help distinguish between cards.\nIf not specified, the default label will be set according to the card's type.\nFor card invitations created via API, it's always `Virtual`.",
        ),
      'spending_limits?': SpendingLimitsSchemaSchema.describe(
        'All spending limits set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.',
      ),
      'spending_period?': SpendingPeriodSchemaSchema.describe(
        "The controls for the card's spending period.\n\nThey let you set the dates when the card becomes available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe dates provided must be in the future.",
      ),
      'categories?': type(BusinessMerchantCategorySchema)
        .array()
        .describe(
          'The list of merchant categories to be available for card spending.\nIf not specified, all categories will be allowed.',
        ),
      'merchant_controls?': MerchantControlsSchemaSchema.describe(
        'The merchant-level controls for card spending.\nThey let you block or allow the card to only transact with specific merchants.',
      ),
      'mcc_controls?': MccControlsSchemaSchema.describe(
        'Restricts card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
      ),
      'countries?': type(type('string').and(/^[A-Z]{2}$/))
        .array()
        .describe(
          'Restricts card use to specified countries, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
        ),
      'accounts?': type('string.uuid[]').describe(
        'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
      ),
    })['~standard'],
  },
  response: { '~standard': CardInvitationCreatedResponseSchema['~standard'] },
})

export const getCardInvitationsCardInvitationIdHandler = defineHandler({
  param: { '~standard': type({ card_invitation_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': CardInvitationResponseSchema['~standard'] },
})

export const patchCardInvitationsCardInvitationIdHandler = defineHandler({
  param: { '~standard': type({ card_invitation_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'label?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe(
          "The label of the card.\n\nCards without labels are not allowed.\nIf set to `null`, the default label will be set according to the card's type.\n\n:::tip[Default labels]\nFor virtual cards, the default label is `Virtual`.\nFor physical cards, depending on the type, it can be, for example, `Standard` or `Metal`. \n\nAs these values depend on available card types, they are subject to change over time.\n:::",
        ),
      'spending_limits?': SpendingLimitsSchemaSchema.describe(
        'All spending limits to be set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.\n\nUse `null` as the value for a specific limit to erase that limit.\nUse `null` as the value for the `spending_limits` object to erase all limits.',
      ),
      'spending_period?': SpendingPeriodSchemaSchema.describe(
        "The controls for the card's spending period.\n\nThey let you set or modify the dates when the card should become available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe spending period dates must be in the future.\n\nThe dates are inclusive.\nThis means that:\n- If you set the `start_date` to `2026-03-31`, the card will become active on that day.\n- If you set the `end_date` to `2027-12-31`, the card will be active through that day, and will be locked/terminated starting on 1st Jan 2028.\n\n:::note\nYou can update the spending period settings in a few ways, depending on your use case:\n- To remove the start date, but keep the end date settings, provide the current `spending_period` settings without the `start_date`.\n- To remove the start date when no end date is set, provide the `spending_period.start_date` set to `null`.\n- To remove **all** spending period settings, provide `spending_period` set to `null`.\n\nIf you wish to erase a spending period end date, you can do this in a similar way, applying the steps to `spending_period.end_date` and `spending_period.end_date_action`.\n:::",
      ),
      'categories?': type(BusinessMerchantCategorySchema)
        .array()
        .describe(
          'The list of merchant categories to be available for card spending.\nUse `null` to erase the value and reset to empty (all categories will be allowed).',
        ),
      'merchant_controls?': MerchantControlsSchemaSchema.describe(
        'The merchant-level controls for card spending.\n\nThey let you block or allow the card to only transact with specific merchants.',
      ),
      'mcc_controls?': type(MccControlsSchemaSchema)
        .or('null')
        .describe(
          'The MCC controls for card spending.\nSet to `null` to remove MCC controls.\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
        ),
      'countries?': type(type('string').and(/^[A-Z]{2}$/))
        .array()
        .describe(
          'The list of countries where the card can be used, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
        ),
      'accounts?': type('string.uuid[]').describe(
        'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
      ),
    })['~standard'],
  },
  response: { '~standard': CardInvitationUpdatedResponseSchema['~standard'] },
})

export const postCardInvitationsCardInvitationIdCancelHandler = defineHandler({
  param: { '~standard': type({ card_invitation_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const getCardsHandler = defineHandler({
  query: {
    '~standard': type({
      'created_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 100'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': CardsResponseSchema['~standard'] },
})

export const postCardsHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      request_id: type('string')
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe(
          'A unique ID of the request that you provide.\n\nThere is no strict requirement on the format of this ID, but we suggest using v4 UUIDs.\n\n:::warning\nThis ID is used to prevent duplicate card creation requests in case of a lost connection or client error, so make sure you use the same `request_id` for requests related to the same card.\nThe deduplication is limited to 24 hours counting from the first request using a given ID.\nFor more information, see the guides: [Manage cards - Idempotency](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#idempotency).\n:::',
        ),
      'holder_id?': type('string.uuid').describe(
        "The ID of the team member to assign as the holder of the card.\n\n:::tip\nTo retrieve a team member's ID, use the [`GET /team-members` operation](https://developer.revolut.com/docs/api/business#get-team-members).\n:::\n\nFor virtual cards (`virtual=true`), this field is optional.                    \nIf not provided, the type of the issued card depends on `contact_ids`:\n  - `contact_ids` provided → [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)\n  - `contact_ids` not specified → [auto-issued card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)",
      ),
      'contact_ids?': type('string.uuid[]')
        .and(type('1 <= unknown[] <= 5'))
        .describe(
          'The list of [contacts](https://help.revolut.com/business/help/cards/more-on-cards/company-cards/) for the card.\nUp to 5 team members sharing the card, much like co-holders.\nCan be [edited](https://developer.revolut.com/docs/api/business#update-card-contacts).\n\nAllowed only for [company cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`virtual=true`, `holder_id` not specified).',
        ),
      'product?': type({ code: type('string').describe('The code of the card product.') }).describe(
        'The card product offered by the card provider for this card.\nIn other words, the program that the card is issued under.\n\nProvided only for virtual cards with no holder ID (`virtual=true`, and `holder_id` not specified):\n- **Required** for [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`contact_ids` not specified)\n- Optional for [company cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`contact_ids` specified)\n\nNot allowed for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`holder_id` present).\n\n:::note\nThis property is only available to travel intermediaries using our travel solution.\nTo use it, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
      ),
      virtual: type('true').describe(
        'Specifies the type of the card. \nMust be set to `true`, as with the API, you can create only virtual cards.\n\n:::tip\nTo create a physical card, use the [Revolut Business app](https://business.revolut.com).\n:::',
      ),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe(
          'The label for the issued card, displayed in the UI to help distinguish between cards.\nIf not specified, no label will be added.',
        ),
      'references?': CardReferencesSchema.describe(
        'References for the card.\nUp to 5 name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\n\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present). \n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, they will only be applied to future transactions. \nExisting transaction are not affected.\n:::',
      ),
      'spending_limits?': SpendingLimitsSchemaSchema.describe(
        'All spending limits set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.',
      ),
      'spending_period?': SpendingPeriodSchemaSchema.describe(
        "The controls for the card's spending period.\n\nThey let you set the dates when the card becomes available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe dates provided must be in the future.",
      ),
      'categories?': type(BusinessMerchantCategorySchema)
        .array()
        .describe(
          'The list of merchant categories to be available for card spending.\nIf not specified, all categories will be allowed.',
        ),
      'merchant_controls?': MerchantControlsSchemaSchema.describe(
        'The merchant-level controls for card spending.\n\nThey let you block or allow the card to only transact with specific merchants.',
      ),
      'mcc_controls?': MccControlsSchemaSchema.describe(
        'Restricts card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
      ),
      'countries?': type(type('string').and(/^[A-Z]{2}$/))
        .array()
        .describe(
          'Restricts card use to specified countries, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
        ),
      'accounts?': type('string.uuid[]').describe(
        'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
      ),
    })['~standard'],
  },
  response: { '~standard': CardCreatedResponseSchema['~standard'] },
})

export const getCardsCardIdHandler = defineHandler({
  param: { '~standard': type({ card_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': CardResponseWithTerminatedSchema['~standard'] },
})

export const deleteCardsCardIdHandler = defineHandler({
  param: { '~standard': type({ card_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const patchCardsCardIdHandler = defineHandler({
  param: { '~standard': type({ card_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('The label of the card.'),
      'spending_limits?': SpendingLimitsSchemaSchema.describe(
        'All spending limits set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.\n\nUse `null` as the value for a specific limit to erase that limit.\nUse `null` as the value for the `spending_limits` object to erase all limits.\n\n:::note\nUpdating a spending limit does not reset the spending counter.\nFor more information, see the guides: [Manage cards - Update a card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#update-a-card).\n:::',
      ),
      'spending_period?': SpendingPeriodSchemaSchema.describe(
        "The controls for the card's spending period.\n\nThey let you set or modify the dates when the card becomes available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe spending period dates must be in the future.\n\nThe dates are inclusive.\nThis means that:\n- If you set the `start_date` to `2025-12-31`, the card will become active on that day.\n- If you set the `end_date` to `2026-06-01`, the card will be active through that day, and will be locked/terminated starting on 2nd June 2026.\n\n:::note []\nIf you wish to unlock a card with a spending period starting in the future and make it available for spending right away, you can do it in a few ways, depending on your use case:\n- To remove the start date, but keep the end date settings, provide the current `spending_period` settings without the `start_date`.\n- To remove the start date when no end date is set, provide the `spending_period.start_date` set to `null`.\n- To remove **all** spending period settings, either provide `spending_period` set to `null`, or use the dedicated endpoint to [unlock](https://developer.revolut.com/docs/api/business#unlock-card) the card.\n\nIf you wish to erase a spending period end date, you can do this in a similar way, applying the steps to `spending_period.end_date` and `spending_period.end_date_action`.\n:::",
      ),
      'categories?': type(BusinessMerchantCategorySchema)
        .array()
        .describe(
          'The list of merchant categories that will be available for card spending.\nUse `null` to erase the value and reset to empty (all categories will be allowed).',
        ),
      'merchant_controls?': MerchantControlsSchemaSchema.describe(
        'The merchant-level controls for card spending.\n\nThey let you block or allow the card to only transact with specific merchants.',
      ),
      'mcc_controls?': type(MccControlsSchemaSchema)
        .or('null')
        .describe(
          'The MCC controls for card spending.\nSet to `null` to remove MCC controls.\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
        ),
      'countries?': type(type('string').and(/^[A-Z]{2}$/))
        .array()
        .describe(
          'The list of countries where the card can be used, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
        ),
      'accounts?': type('string.uuid[]').describe(
        'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
      ),
    })['~standard'],
  },
  response: { '~standard': CardResponseSchema['~standard'] },
})

export const putCardsCardIdContactsHandler = defineHandler({
  param: { '~standard': type({ card_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': CardContactsSchema['~standard'] },
  response: { '~standard': CardContactsSchema['~standard'] },
})

export const putCardsCardIdReferencesHandler = defineHandler({
  param: { '~standard': type({ card_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': CardReferencesSchema['~standard'] },
  response: {
    '~standard': CardReferencesSchema.describe(
      'References for the card.\nUp to 5 name-value pairs assigned to the card for tracking.\n\nThe names must be unique.\nThe references can be amended up to 10 times.',
    )['~standard'],
  },
})

export const postCardsCardIdFreezeHandler = defineHandler({
  param: { '~standard': type({ card_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const postCardsCardIdUnfreezeHandler = defineHandler({
  param: { '~standard': type({ card_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const postCardsCardIdLockHandler = defineHandler({
  param: { '~standard': type({ card_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const postCardsCardIdUnlockHandler = defineHandler({
  param: { '~standard': type({ card_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const getCardsCardIdSensitiveDetailsHandler = defineHandler({
  param: { '~standard': type({ card_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      pan: type('string').describe('The PAN (Primary Account Number) of the card.'),
      cvv: type('string').describe('The CVV (Card Verification Value) of the card.'),
      expiry: type('string')
        .and(/^[0-9]{2}\/[0-9]{4}$/)
        .describe('The card expiration date.'),
    })['~standard'],
  },
})

export const getCounterpartiesHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'account_no?': 'string',
      'sort_code?': 'string',
      'iban?': 'string',
      'bic?': 'string',
      'created_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': CounterpartiesSchema['~standard'] },
})

export const getCounterpartiesCountriesHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': CounterpartyCountriesResponseSchema['~standard'] },
})

export const getCounterpartiesFieldsHandler = defineHandler({
  query: {
    '~standard': type({
      country: BankCountryCodeSchema,
      currency: CurrencySchema,
      recipient_type: "'personal' | 'business'",
      'route?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': CounterpartyRequirementsResponseSchema['~standard'] },
})

export const patchCounterpartiesCounterpartyIdPaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: {
    '~standard': type({ counterparty_id: 'string.uuid', payment_method_id: 'string.uuid' })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateCounterpartyPaymentMethodRequestSchema['~standard'] },
})

export const postCounterpartyHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateCounterpartyRequestSchema['~standard'] },
  response: { '~standard': CounterpartySchema['~standard'] },
})

export const getCounterpartyCounterpartyIdHandler = defineHandler({
  param: { '~standard': type({ counterparty_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': CounterpartySchema['~standard'] },
})

export const deleteCounterpartyCounterpartyIdHandler = defineHandler({
  param: { '~standard': type({ counterparty_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const getRateHandler = defineHandler({
  query: {
    '~standard': type({
      from: CurrencySchema,
      'amount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      to: CurrencySchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': ExchangeRateResponseSchema['~standard'] },
})

export const postExchangeHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': ExchangeRequestSchema['~standard'] },
  response: { '~standard': ExchangeResponseSchema['~standard'] },
})

export const getExchangeReasonsHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': ExchangeReasonsSchema['~standard'] },
})

export const getExpensesHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'state?':
        "'missing_info' | 'awaiting_review' | 'reverted' | 'pending_reimbursement' | 'refund_requested' | 'refunded' | 'approved' | 'rejected'",
      'transaction_type?':
        "'atm' | 'card_payment' | 'fee' | 'transfer' | 'external' | 'mileage_reimbursement' | 'rev_payment'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': ExpensesSchema['~standard'] },
})

export const getExpensesExpenseIdHandler = defineHandler({
  param: { '~standard': type({ expense_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': ExpenseSchema['~standard'] },
})

export const getExpensesExpenseIdReceiptsReceiptIdContentHandler = defineHandler({
  param: {
    '~standard': type({ expense_id: 'string.uuid', receipt_id: 'string.uuid' })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const getLabelGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'page_token?': PageTokenSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_page_token?': PageTokenSchema,
      label_groups: type(LabelGroupResponseSchema).array().describe('List of label groups.'),
    })['~standard'],
  },
})

export const postLabelGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateLabelGroupRequestSchema['~standard'] },
  response: { '~standard': ResourceCreatedResponseSchema['~standard'] },
})

export const getLabelGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': LabelGroupResponseSchema['~standard'] },
})

export const deleteLabelGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const patchLabelGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateLabelGroupRequestSchema['~standard'] },
})

export const getLabelGroupsGroupIdLabelsHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'page_token?': PageTokenSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_page_token?': PageTokenSchema,
      labels: type(LabelResponseSchema).array().describe('List of labels in the specified group'),
    })['~standard'],
  },
})

export const postLabelGroupsGroupIdLabelsHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateLabelRequestSchema['~standard'] },
  response: { '~standard': ResourceCreatedResponseSchema['~standard'] },
})

export const deleteLabelGroupsGroupIdLabelsLabelIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string.uuid', label_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const patchLabelGroupsGroupIdLabelsLabelIdHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string.uuid', label_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateLabelRequestSchema['~standard'] },
})

export const getPaymentDraftsHandler = defineHandler({
  query: {
    '~standard': type({ 'source?': "'api' | 'integration' | 'email' | 'all'" })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaymentDraftsResponseSchema['~standard'] },
})

export const postPaymentDraftsHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreatePaymentDraftRequestSchema['~standard'] },
  response: { '~standard': CreatePaymentDraftResponseSchema['~standard'] },
})

export const getPaymentDraftsPaymentDraftIdHandler = defineHandler({
  param: { '~standard': type({ payment_draft_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaymentDraftResponseSchema['~standard'] },
})

export const deletePaymentDraftsPaymentDraftIdHandler = defineHandler({
  param: { '~standard': type({ payment_draft_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const patchPaymentDraftsPaymentDraftIdHandler = defineHandler({
  param: { '~standard': type({ payment_draft_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdatePaymentDraftRequestSchema['~standard'] },
})

export const postPaymentDraftsPaymentDraftIdPaymentsHandler = defineHandler({
  param: { '~standard': type({ payment_draft_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': PaymentRequestSchema['~standard'] },
  response: { '~standard': CreatePaymentDraftPaymentResponseSchema['~standard'] },
})

export const deletePaymentDraftsPaymentDraftIdPaymentsPaymentIdHandler = defineHandler({
  param: {
    '~standard': type({ payment_draft_id: 'string.uuid', payment_id: 'string.uuid' })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const patchPaymentDraftsPaymentDraftIdPaymentsPaymentIdHandler = defineHandler({
  param: {
    '~standard': type({ payment_draft_id: 'string.uuid', payment_id: 'string.uuid' })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateDraftPaymentRequestSchema['~standard'] },
})

export const getPayoutLinksHandler = defineHandler({
  query: {
    '~standard': type({
      'state?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PayoutLinkStateSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'created_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': PayoutLinksSchema['~standard'] },
})

export const postPayoutLinksHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreatePayoutLinkRequestSchema['~standard'] },
  response: { '~standard': PayoutLinkInitialPropsSchema['~standard'] },
})

export const getPayoutLinksPayoutLinkIdHandler = defineHandler({
  param: { '~standard': type({ payout_link_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': PayoutLinkSchema['~standard'] },
})

export const postPayoutLinksPayoutLinkIdCancelHandler = defineHandler({
  param: { '~standard': type({ payout_link_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const postSandboxTransactionsIdActionHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string.uuid',
      action: type("'complete' | 'revert' | 'decline' | 'fail'").describe(
        'Indicates the transaction state update. Possible values:\n- `complete` - Transaction is successfully processed.\n- `revert` - Transaction is reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible.\n- `decline` - Transaction is declined to the user for a good reason, such as insufficient account balance, wrong receiver information, etc.\n- `fail` - Transaction fails during initiation or completion. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc.',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('string.uuid').describe('The ID of the transfer whose state was updated.'),
      state: type("'completed' | 'reverted' | 'declined' | 'failed'").describe(
        'Indicates the simulated transaction state. Possible values:\n- `completed` - Transaction was successfully processed.\n- `reverted` - Transaction was reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible.\n- `declined` - Transaction was declined to the user for a good reason, such as insufficient account balance, wrong receiver information, etc.\n- `failed` - Transaction failed during initiation or completion. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc.',
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date and time the transfer was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
      'completed_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date and time the transfer was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    })['~standard'],
  },
})

export const postSandboxTopupHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      account_id: type('string.uuid').describe('The ID of the account that you want to top up.'),
      amount: type('number <= 10000').describe(
        'The amount with which you want to top up the account.',
      ),
      currency: CurrencySchema.describe('The currency of the account that you want to top up.'),
      'reference?': type('string').describe('A short description for your top up.'),
      'state?': type("'pending' | 'completed' | 'reverted' | 'failed'").describe(
        'The state to which you want to set the top-up transaction.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('string.uuid').describe('The ID of the account that was topped up.'),
      state: type("'pending' | 'completed' | 'reverted' | 'failed'").describe(
        'The state of the top-up transaction.',
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
      'completed_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
    })['~standard'],
  },
})

export const getTaxRatesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'page_token?': PageTokenSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_page_token?': PageTokenSchema,
      tax_rates: type(TaxRateResponseSchema).array(),
    })['~standard'],
  },
})

export const postTaxRatesHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateTaxRateRequestSchema['~standard'] },
  response: { '~standard': ResourceCreatedResponseSchema['~standard'] },
})

export const getTaxRatesTaxRateIdHandler = defineHandler({
  param: { '~standard': type({ tax_rate_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': TaxRateResponseSchema['~standard'] },
})

export const deleteTaxRatesTaxRateIdHandler = defineHandler({
  param: { '~standard': type({ tax_rate_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const patchTaxRatesTaxRateIdHandler = defineHandler({
  param: { '~standard': type({ tax_rate_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateTaxRateRequestSchema['~standard'] },
})

export const getTeamMembersHandler = defineHandler({
  query: {
    '~standard': type({
      'created_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 1000'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(TeamMemberSchema).array()['~standard'] },
})

export const postTeamMembersHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      email: type('string.email').describe('The email address of the invited member.'),
      role_id: type('string').describe(
        'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) to assign to the new member.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      email: type('string.email').describe('The email address of the invited member.'),
      id: type('string').describe('The ID of the invited member.'),
      role_id: type('string').describe(
        'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) assigned to the member.',
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the member was created.'),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the member was last updated.'),
    })['~standard'],
  },
})

export const getTeamMembersTeamMemberIdHandler = defineHandler({
  param: { '~standard': type({ team_member_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': TeamMemberSchema['~standard'] },
})

export const deleteTeamMembersTeamMemberIdHandler = defineHandler({
  param: { '~standard': type({ team_member_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const putTeamMembersTeamMemberIdDepartmentHandler = defineHandler({
  param: { '~standard': type({ team_member_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      department_id: type('string.uuid').describe(
        'The ID of the department to assign to the team member.',
      ),
    })['~standard'],
  },
})

export const deleteTeamMembersTeamMemberIdDepartmentHandler = defineHandler({
  param: { '~standard': type({ team_member_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const putTeamMembersTeamMemberIdManagerHandler = defineHandler({
  param: { '~standard': type({ team_member_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      manager_id: type('string.uuid').describe(
        'The ID of the manager to assign to the team member.',
      ),
    })['~standard'],
  },
})

export const deleteTeamMembersTeamMemberIdManagerHandler = defineHandler({
  param: { '~standard': type({ team_member_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const putTeamMembersTeamMemberIdRoleHandler = defineHandler({
  param: { '~standard': type({ team_member_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      role_id: type('string')
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe(
          'The ID of the role to assign to the team member.\n\nFor default roles (such as `Owner`, `Admin`, `Member`), the ID is the same as the role name.\nFor custom roles, use the UUID returned by the [`GET /roles` operation](#get-roles).',
        ),
    })['~standard'],
  },
})

export const postTeamMembersTeamMemberIdSuspendHandler = defineHandler({
  param: { '~standard': type({ team_member_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const postTeamMembersTeamMemberIdUnsuspendHandler = defineHandler({
  param: { '~standard': type({ team_member_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const getRolesHandler = defineHandler({
  query: {
    '~standard': type({
      'created_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 1000'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(RoleSchema).array()['~standard'] },
})

export const getDepartmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 500'),
      'page_token?': PageTokenSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      departments: type(DepartmentSchema).array(),
      'next_page_token?': type('string').describe(
        'Token to fetch the next page.\n\nOmitted when there are no more results.',
      ),
    })['~standard'],
  },
})

export const postDepartmentsHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the department.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ id: type('string.uuid').describe('The ID of the created department.') })[
      '~standard'
    ],
  },
})

export const getDepartmentsDepartmentIdHandler = defineHandler({
  param: { '~standard': type({ department_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': DepartmentSchema['~standard'] },
})

export const deleteDepartmentsDepartmentIdHandler = defineHandler({
  param: { '~standard': type({ department_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const patchDepartmentsDepartmentIdHandler = defineHandler({
  param: { '~standard': type({ department_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The new name for the department.'),
    })['~standard'],
  },
})

export const getTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': 'string',
      'to?': 'string',
      'account?': 'string.uuid',
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 1000'),
      'type?': TransactionTypeSchema,
      'request_id?': 'string',
      'state?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'created' | 'pending' | 'completed' | 'declined' | 'failed' | 'reverted'").array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': TransactionsSchema['~standard'] },
})

export const getTransactionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'id_type?': "'request_id'" })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const postPayHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': TransactionPaymentRequestSchema['~standard'] },
  response: { '~standard': TransferResponseSchema['~standard'] },
})

export const postPayIndicativeQuoteHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': IndicativeQuoteRequestSchema['~standard'] },
  response: { '~standard': IndicativeQuoteResponseSchema['~standard'] },
})

export const postPayFieldsHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': PaymentRequirementsRequestSchema['~standard'] },
  response: { '~standard': PaymentRequirementsResponseSchema['~standard'] },
})

export const postTransferHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': TransferRequestSchema['~standard'] },
  response: { '~standard': TransferResponseSchema['~standard'] },
})

export const getTransferReasonsHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': TransferReasonsSchema['~standard'] },
})

export const getWebhookHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': WebhookV1Schema['~standard'] },
})

export const postWebhookHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': WebhookV1Schema['~standard'] },
})

export const deleteWebhookHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const getWebhooksHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': WebhooksSchema['~standard'] },
})

export const postWebhooksHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateWebhookRequestSchema['~standard'] },
  response: { '~standard': WebhookV2Schema['~standard'] },
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': WebhookV2Schema['~standard'] },
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
})

export const patchWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateWebhookRequestSchema['~standard'] },
  response: { '~standard': WebhookV2BasicSchema['~standard'] },
})

export const postWebhooksWebhookIdRotateSigningSecretHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  json: { '~standard': WebhookSigningSecretRotateRequestSchema['~standard'] },
  response: { '~standard': WebhookV2Schema['~standard'] },
})

export const getWebhooksWebhookIdFailedEventsHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'created_before?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    })['~standard'],
  },
  response: { '~standard': WebhookEventsSchema['~standard'] },
})
