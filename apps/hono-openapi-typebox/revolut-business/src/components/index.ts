import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccountingCategoryResponseSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The unique ID of the accounting category.',
      examples: ['8d831292-f950-4c5a-83f9-030df8cacd3f'],
    }),
    name: Type.String({
      description: 'The name of the accounting category.',
      examples: ['Transportation'],
    }),
    code: Type.Optional(
      Type.String({ description: 'The code of the accounting category.', examples: ['305'] }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the accounting category was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      examples: ['2025-10-20T15:09:24Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the accounting category was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      examples: ['2025-10-20T15:09:24Z'],
    }),
    default_tax_rate_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ID of the default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) applied to items in this accounting category unless overridden for a specific item.',
        examples: ['2a3520af-e6f7-416c-821e-0e83ffac1dfa'],
      }),
    ),
  },
  { ref: 'AccountingCategoryResponse' },
)

export type AccountingCategoryResponse = Static<typeof AccountingCategoryResponseSchema>

export const AccountingTaxRateSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 20, description: 'The name of the tax.' }),
    percentage: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description:
          'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.',
      }),
    ),
  },
  {
    ref: 'AccountingTaxRate',
    description: 'The tax rate that can be applied to financial records, such as expenses.',
  },
)

export type AccountingTaxRate = Static<typeof AccountingTaxRateSchema>

export const AccountCurrencySchema = Type.String({
  ref: 'AccountCurrency',
  pattern: '^[A-Z]{3}$',
  description: '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.',
})

export type AccountCurrency = Static<typeof AccountCurrencySchema>

export const AccountSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The account ID.' }),
    name: Type.Optional(Type.String({ description: 'The account name.' })),
    balance: Type.Number({ description: 'The current balance on the account.' }),
    currency: AccountCurrencySchema,
    state: Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
      description: 'Indicates the state of the account.',
    }),
    public: Type.Boolean({
      description: 'Indicates whether the account is visible to other businesses on Revolut.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the account was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the account was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    account_type: Type.Union(
      [
        Type.Literal('current'),
        Type.Literal('merchant'),
        Type.Literal('savings'),
        Type.Literal('credit'),
        Type.Literal('debt'),
        Type.Literal('blocking'),
        Type.Literal('other'),
      ],
      {
        description:
          "The type of the account.\n\n| Value | Description |\n| --- | --- |\n| **`current`** | Standard account for everyday spending and transfers. |\n| **`merchant`** | Account for receiving payments as a [merchant](https://developer.revolut.com/docs/guides/merchant/introduction), for example from sales, invoices, and payment requests. |\n| **`savings`** | Savings account, such as a vault or cashback account. |\n| **`credit`** | Account associated with a credit card. |\n| **`debt`** | Account holding funds blocked or collected on behalf of a government authority. The account holder can't use these funds, and they contribute to the total negative balance. |\n| **`blocking`** | Account holding funds temporarily blocked during a compliance review. |\n| **`other`** | Any account type not covered by the above categories. |",
      },
    ),
  },
  { ref: 'Account', description: '' },
)

export type Account = Static<typeof AccountSchema>

export const AccountsSchema = Type.Array(AccountSchema, { ref: 'Accounts' })

export type Accounts = Static<typeof AccountsSchema>

export const BeneficiaryAddressSchema = Type.Object(
  {
    street_line1: Type.Optional(
      Type.String({ description: 'Street line 1 information.', examples: ['Revolut LTD'] }),
    ),
    street_line2: Type.Optional(
      Type.String({ description: 'Street line 2 information.', examples: ['1 Canada Square'] }),
    ),
    region: Type.Optional(
      Type.String({
        description: 'The name of the region (state or province), for example, Ontario for Canada.',
        examples: ['Ontario'],
      }),
    ),
    city: Type.Optional(
      Type.String({ description: 'The name of the city.', examples: ['London'] }),
    ),
    country: Type.String({
      pattern: '^[A-Z]{2}$',
      description:
        'The country of the counterparty, as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
      examples: ['GB'],
    }),
    postcode: Type.String({
      description: 'The postcode of the counterparty address.',
      examples: ['E14 5AB'],
    }),
  },
  { ref: 'BeneficiaryAddress', description: 'The address of the counterparty.' },
)

export type BeneficiaryAddress = Static<typeof BeneficiaryAddressSchema>

export const BankCountryCodeSchema = Type.String({
  ref: 'BankCountryCode',
  pattern: '^[A-Z]{2}$',
  description:
    'The country of the bank, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
  examples: ['GB'],
})

export type BankCountryCode = Static<typeof BankCountryCodeSchema>

export const PaymentSystemSchema = Type.Union(
  [
    Type.Literal('chaps'),
    Type.Literal('bacs'),
    Type.Literal('faster_payments'),
    Type.Literal('sepa'),
    Type.Literal('swift'),
    Type.Literal('ach'),
    Type.Literal('elixir'),
    Type.Literal('sorbnet'),
    Type.Literal('nics'),
    Type.Literal('rix'),
    Type.Literal('sumclearing'),
  ],
  {
    ref: 'PaymentSystem',
    description: 'Indicates the payment scheme used to execute transactions.',
    examples: ['swift'],
  },
)

export type PaymentSystem = Static<typeof PaymentSystemSchema>

export const EstimatedTimeSchema = Type.Object(
  {
    unit: Type.Union([Type.Literal('days'), Type.Literal('hours')], {
      description: 'The estimated time unit of the inbound transfer of the funds.',
      examples: ['days'],
    }),
    min: Type.Optional(Type.Integer({ description: 'The minimum time estimate.', examples: [1] })),
    max: Type.Optional(Type.Integer({ description: 'The maximum time estimate.', examples: [3] })),
  },
  {
    ref: 'EstimatedTime',
    description:
      'The estimated time of the inbound transfer of the funds, i.e. when we expect the recipient to receive the transfer.',
  },
)

export type EstimatedTime = Static<typeof EstimatedTimeSchema>

export const AccountBankDetailsItemSchema = Type.Object(
  {
    iban: Type.Optional(Type.String({ description: 'The IBAN number.' })),
    bic: Type.Optional(Type.String({ description: 'The BIC number, also known as SWIFT code.' })),
    account_no: Type.Optional(Type.String({ description: 'The account number.' })),
    sort_code: Type.Optional(Type.String({ description: 'The sort code of the account.' })),
    routing_number: Type.Optional(
      Type.String({ description: 'The routing number of the account.' }),
    ),
    beneficiary: Type.String({ description: 'The name of the counterparty.' }),
    beneficiary_address: BeneficiaryAddressSchema,
    bank_country: Type.Optional(BankCountryCodeSchema),
    pooled: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the account address is pooled or unique.' }),
    ),
    unique_reference: Type.Optional(
      Type.String({ description: 'The reference of the pooled account.' }),
    ),
    schemes: Type.Array(PaymentSystemSchema, {
      description: 'The schemes that are available for this currency account.',
    }),
    estimated_time: EstimatedTimeSchema,
  },
  { ref: 'AccountBankDetailsItem', description: '' },
)

export type AccountBankDetailsItem = Static<typeof AccountBankDetailsItemSchema>

export const AccountBankDetailsItemsSchema = Type.Array(AccountBankDetailsItemSchema, {
  ref: 'AccountBankDetailsItems',
  description: 'Indicates the payment scheme used to execute transactions.',
})

export type AccountBankDetailsItems = Static<typeof AccountBankDetailsItemsSchema>

export const AccountNameValidationReasonUKSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('uk_cop'),
          Type.Literal('eu_cop'),
          Type.Literal('ro_cop'),
          Type.Literal('au_cop'),
        ],
        {
          description:
            'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor UK, the values is: `uk_cop`.',
        },
      ),
    ),
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('close_match'),
          Type.Literal('individual_account_name_matched'),
          Type.Literal('company_account_name_matched'),
          Type.Literal('individual_account_close_match'),
          Type.Literal('company_account_close_match'),
          Type.Literal('not_matched'),
          Type.Literal('account_does_not_exist'),
          Type.Literal('account_switched'),
          Type.Literal('cannot_be_checked'),
        ],
        {
          description:
            "The reason code.\nPossible values for UK:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** | The provided name is similar to the account name, the account type is correct. The actual name is returned. |\n| **`individual_account_name_matched`** | The names match but the counterparty is an individual, not a business. |\n| **`company_account_name_matched`** | The names match but the counterparty is a business, not an individual. |\n| **`individual_account_close_match`** | The provided name is similar to the account name, and the account type is incorrect – the counterparty is an individual, not a business. The actual name is returned. |\n| **`company_account_close_match`** | The provided name is similar to the account name, and the account type is incorrect - the counterparty is a business, not an individual. The actual name is returned. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
        },
      ),
    ),
  },
  {
    ref: 'AccountNameValidationReasonUK',
    description:
      'A code which explains why a given result was returned, and the service that returned it.\nFor example, it might happen that the details you provided match the account details, but you specified the counterparty as an individual, and the account type is business.',
  },
)

export type AccountNameValidationReasonUK = Static<typeof AccountNameValidationReasonUKSchema>

export const AccountNameValidationReasonAUSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('uk_cop'),
          Type.Literal('eu_cop'),
          Type.Literal('ro_cop'),
          Type.Literal('au_cop'),
        ],
        {
          description:
            'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor AU, the value is: `au_cop`.',
        },
      ),
    ),
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('close_match'),
          Type.Literal('individual_account_name_matched'),
          Type.Literal('company_account_name_matched'),
          Type.Literal('individual_account_close_match'),
          Type.Literal('company_account_close_match'),
          Type.Literal('not_matched'),
          Type.Literal('account_does_not_exist'),
          Type.Literal('account_switched'),
          Type.Literal('cannot_be_checked'),
        ],
        {
          description:
            "The reason code.\nPossible values for AU:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** (business accounts): | The provided name is similar to the account name. The actual name is returned. Mismatched account type is corrected. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
        },
      ),
    ),
  },
  {
    ref: 'AccountNameValidationReasonAU',
    description:
      'A code which explains why a given result was returned, and the service that returned it.\nIn some cases, it may provide more details about the result.',
  },
)

export type AccountNameValidationReasonAU = Static<typeof AccountNameValidationReasonAUSchema>

export const AccountNameValidationReasonROSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('uk_cop'),
          Type.Literal('eu_cop'),
          Type.Literal('ro_cop'),
          Type.Literal('au_cop'),
        ],
        {
          description:
            'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor RO, the value is: `ro_cop`.',
        },
      ),
    ),
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('close_match'),
          Type.Literal('individual_account_name_matched'),
          Type.Literal('company_account_name_matched'),
          Type.Literal('individual_account_close_match'),
          Type.Literal('company_account_close_match'),
          Type.Literal('not_matched'),
          Type.Literal('account_does_not_exist'),
          Type.Literal('account_switched'),
          Type.Literal('cannot_be_checked'),
        ],
        {
          description:
            'The reason code.\nPossible values for RO:\n\n| Value | Description |\n| --- | --- |\n| **`cannot_be_checked`** | The account cannot be checked. |',
        },
      ),
    ),
  },
  {
    ref: 'AccountNameValidationReasonRO',
    description:
      'A code which explains why a given result was returned, and the service that returned it.',
  },
)

export type AccountNameValidationReasonRO = Static<typeof AccountNameValidationReasonROSchema>

export const AccountNameValidationReasonEURSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('uk_cop'),
          Type.Literal('eu_cop'),
          Type.Literal('ro_cop'),
          Type.Literal('au_cop'),
        ],
        {
          description:
            'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor EUR, the value is: `eu_cop`.',
        },
      ),
    ),
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('close_match'),
          Type.Literal('individual_account_name_matched'),
          Type.Literal('company_account_name_matched'),
          Type.Literal('individual_account_close_match'),
          Type.Literal('company_account_close_match'),
          Type.Literal('not_matched'),
          Type.Literal('account_does_not_exist'),
          Type.Literal('account_switched'),
          Type.Literal('cannot_be_checked'),
        ],
        {
          description:
            "The reason code.\nPossible values for EUR:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** | The provided name is similar to the account name. The actual name is returned. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
        },
      ),
    ),
  },
  {
    ref: 'AccountNameValidationReasonEUR',
    description:
      'A code which explains why a given result was returned, and the service that returned it.\nFor example, it might happen that the details you provided match the account details, but you specified the counterparty as an individual, and the account type is business.',
  },
)

export type AccountNameValidationReasonEUR = Static<typeof AccountNameValidationReasonEURSchema>

export const AmountSchema = Type.Number({ ref: 'Amount', description: 'The amount of money.' })

export type Amount = Static<typeof AmountSchema>

export const CurrencySchema = Type.String({
  ref: 'Currency',
  pattern: '^[A-Z]{3}$',
  description: '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.',
})

export type Currency = Static<typeof CurrencySchema>

export const AmountWithCurrencySchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'The amount of the transaction.' })),
    currency: Type.Optional(CurrencySchema),
  },
  { ref: 'AmountWithCurrency', description: '' },
)

export type AmountWithCurrency = Static<typeof AmountWithCurrencySchema>

export const UpdateCounterpartyPaymentMethodAddressSchema = Type.Object(
  {
    street_line1: Type.String({
      maxLength: 100,
      description: 'Street line 1 information.',
      examples: ['7 Revolut Street'],
    }),
    street_line2: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'Street line 2 information.',
        examples: ['Floor 3'],
      }),
    ),
    region: Type.Optional(
      Type.String({
        maxLength: 50,
        description: 'The name of the region (state or province), for example, Ontario for Canada.',
        examples: ['Greater London'],
      }),
    ),
    city: Type.String({
      maxLength: 50,
      description: 'The name of the city.',
      examples: ['London'],
    }),
    country: Type.String({
      pattern: '^[A-Z]{2}$',
      description:
        'The country of the counterparty, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
      examples: ['GB'],
    }),
    postcode: Type.String({
      maxLength: 15,
      description: 'The postcode of the counterparty address.',
      examples: ['EC2V 8PH'],
    }),
  },
  {
    ref: 'UpdateCounterpartyPaymentMethodAddress',
    description:
      "The updated address for the counterparty's payment method. All required fields must be provided.",
  },
)

export type UpdateCounterpartyPaymentMethodAddress = Static<
  typeof UpdateCounterpartyPaymentMethodAddressSchema
>

export const UpdateCounterpartyPaymentMethodRequestSchema = Type.Object(
  { address: UpdateCounterpartyPaymentMethodAddressSchema },
  {
    ref: 'UpdateCounterpartyPaymentMethodRequest',
    description: "The request body for updating a counterparty's payment method address.",
  },
)

export type UpdateCounterpartyPaymentMethodRequest = Static<
  typeof UpdateCounterpartyPaymentMethodRequestSchema
>

export const BusinessMerchantCategorySchema = Type.Union(
  [
    Type.Literal('health'),
    Type.Literal('general'),
    Type.Literal('services'),
    Type.Literal('airlines'),
    Type.Literal('transport'),
    Type.Literal('accommodation'),
    Type.Literal('utilities'),
    Type.Literal('shopping'),
    Type.Literal('financial'),
    Type.Literal('furniture'),
    Type.Literal('hardware'),
    Type.Literal('groceries'),
    Type.Literal('fuel'),
    Type.Literal('entertainment'),
    Type.Literal('software'),
    Type.Literal('restaurants'),
    Type.Literal('advertising'),
    Type.Literal('cash'),
    Type.Literal('education'),
    Type.Literal('government'),
  ],
  { ref: 'BusinessMerchantCategory' },
)

export type BusinessMerchantCategory = Static<typeof BusinessMerchantCategorySchema>

export const CardInvitationIdSchema = Type.String({
  ref: 'CardInvitationId',
  format: 'uuid',
  description: 'The ID of the card invitation.',
})

export type CardInvitationId = Static<typeof CardInvitationIdSchema>

export const CardInvitationStateSchema = Type.Union(
  [
    Type.Literal('created'),
    Type.Literal('expired'),
    Type.Literal('failed'),
    Type.Literal('redeemed'),
  ],
  {
    ref: 'CardInvitationState',
    description:
      'The current state of the card invitation:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | Invitation has been created but not yet claimed. |\n| **`expired`** | Invitation has expired due to expiry date being reached or manual cancellation. |\n| **`failed`** | Invitation claim attempt failed. |\n| **`redeemed`** | Invitation has been successfully claimed. |\n\nTo learn more about card invitation lifecycle, see the guide: [Manage card invitations → Card invitation state](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#card-invitation-state).',
  },
)

export type CardInvitationState = Static<typeof CardInvitationStateSchema>

export const CardInvitationCreatedAtSchema = Type.String({
  ref: 'CardInvitationCreatedAt',
  format: 'date-time',
  description:
    'The date and time the card invitation was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type CardInvitationCreatedAt = Static<typeof CardInvitationCreatedAtSchema>

export const CardInvitationUpdatedAtSchema = Type.String({
  ref: 'CardInvitationUpdatedAt',
  format: 'date-time',
  description:
    'The date and time the card invitation was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type CardInvitationUpdatedAt = Static<typeof CardInvitationUpdatedAtSchema>

export const CardInvitationExpiryDateSchema = Type.String({
  ref: 'CardInvitationExpiryDate',
  format: 'date-time',
  description:
    'The date and time after which this card invitation expires if not claimed or cancelled before then.\nSpecified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n:::note\nOnly returned for invitations in state `created`.\n:::tip\nFor other states, to find out when a card invitation transitioned to its [final state](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#card-invitation-state), check the `updated_at` value. \n:::',
  examples: ['2025-10-20T15:09:24Z'],
})

export type CardInvitationExpiryDate = Static<typeof CardInvitationExpiryDateSchema>

export const CardInvitationCardIdSchema = Type.String({
  ref: 'CardInvitationCardId',
  format: 'uuid',
  description:
    'The ID of the card issued after this invitation was claimed. \n:::note\nOnly returned for invitations in state `redeemed`.\n:::\n',
})

export type CardInvitationCardId = Static<typeof CardInvitationCardIdSchema>

export const CardInvitationCreatedHolderIdSchema = Type.String({
  ref: 'CardInvitationCreatedHolderId',
  format: 'uuid',
  description:
    'The ID of the team member to be assigned as the holder of the card after the invitation is claimed.',
})

export type CardInvitationCreatedHolderId = Static<typeof CardInvitationCreatedHolderIdSchema>

export const CardInvitationHolderIdSchema = Type.String({
  ref: 'CardInvitationHolderId',
  format: 'uuid',
  description:
    'The ID of the team member to be assigned as the holder of the card after the invitation is claimed.\n\n:::note\nIf the team member has been deleted since the invitation was created, the `holder_id` is not returned.\n:::',
})

export type CardInvitationHolderId = Static<typeof CardInvitationHolderIdSchema>

export const CardInvitationVirtualSchema = Type.Boolean({
  ref: 'CardInvitationVirtual',
  description:
    'Specifies whether the issued card will be a virtual (`true`) or physical (`false`) one.',
})

export type CardInvitationVirtual = Static<typeof CardInvitationVirtualSchema>

export const CardInvitationLabelSchema = Type.String({
  ref: 'CardInvitationLabel',
  description: 'The label of the card.',
})

export type CardInvitationLabel = Static<typeof CardInvitationLabelSchema>

export const SpendingPeriodSchemaSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'SpendingPeriodSchema',
})

export type SpendingPeriodSchema = Static<typeof SpendingPeriodSchemaSchema>

export const CardInvitationSpendingPeriodSchema = SpendingPeriodSchemaSchema

export type CardInvitationSpendingPeriod = Static<typeof CardInvitationSpendingPeriodSchema>

export const CardInvitationCategoriesSchema = Type.Array(BusinessMerchantCategorySchema, {
  ref: 'CardInvitationCategories',
  description:
    'The list of merchant categories that will be available for card spending.             \nIf this parameter is not specified, categories are not restricted.',
})

export type CardInvitationCategories = Static<typeof CardInvitationCategoriesSchema>

export const CardInvitationCountriesSchema = Type.Array(
  Type.String({ pattern: '^[A-Z]{2}$', examples: ['GB'] }),
  {
    ref: 'CardInvitationCountries',
    description:
      'The list of countries where the team member will be able to use the card.\nSpecified as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
  },
)

export type CardInvitationCountries = Static<typeof CardInvitationCountriesSchema>

export const CardInvitationAccountsSchema = Type.Array(Type.String({ format: 'uuid' }), {
  ref: 'CardInvitationAccounts',
  description: 'The list of accounts that will be linked to the card.',
})

export type CardInvitationAccounts = Static<typeof CardInvitationAccountsSchema>

export const TransactionLimitCurrencySchema = Type.String({
  ref: 'TransactionLimitCurrency',
  pattern: '^[A-Z]{3}$',
  description:
    'The currency of the spending limit, provided as [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code in upper case.',
})

export type TransactionLimitCurrency = Static<typeof TransactionLimitCurrencySchema>

export const SpendingLimitSingleTransactionSchema = Type.Object(
  {
    amount: Type.Number({ description: 'The value of the spending limit.' }),
    currency: TransactionLimitCurrencySchema,
  },
  { ref: 'SpendingLimitSingleTransaction', description: 'The limit for a single transaction.' },
)

export type SpendingLimitSingleTransaction = Static<typeof SpendingLimitSingleTransactionSchema>

export const SpendingLimitPeriodicSchema = Type.Object(
  {
    amount: Type.Number({ description: 'The value of the spending limit.' }),
    currency: TransactionLimitCurrencySchema,
  },
  {
    ref: 'SpendingLimitPeriodic',
    description: 'The limit for transactions within a given period.',
  },
)

export type SpendingLimitPeriodic = Static<typeof SpendingLimitPeriodicSchema>

export const SpendingLimitsSchemaSchema = Type.Object(
  {
    single: Type.Optional(SpendingLimitSingleTransactionSchema),
    day: Type.Optional(SpendingLimitPeriodicSchema),
    week: Type.Optional(SpendingLimitPeriodicSchema),
    month: Type.Optional(SpendingLimitPeriodicSchema),
    quarter: Type.Optional(SpendingLimitPeriodicSchema),
    year: Type.Optional(SpendingLimitPeriodicSchema),
    all_time: Type.Optional(SpendingLimitPeriodicSchema),
  },
  {
    ref: 'SpendingLimitsSchema',
    examples: [
      { single: { amount: 200.22, currency: 'GBP' }, week: { amount: 200.44, currency: 'GBP' } },
    ],
  },
)

export type SpendingLimitsSchema = Static<typeof SpendingLimitsSchemaSchema>

export const MerchantControlsSchemaSchema = Type.Object(
  {
    control_type: Type.Union([Type.Literal('block'), Type.Literal('allow')], {
      description:
        'The type of control to apply.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`allow`** | Permits only the specified merchants. |\n| **`block`** | Blocks the specified merchants. |',
    }),
    merchant_ids: Type.Array(Type.String({ format: 'uuid' }), {
      minItems: 1,
      maxItems: 20,
      description:
        'The list of IDs of merchants to which the control applies.\n\n:::tip\nTo find merchant IDs, check transaction details (→ `merchant.id`).\nYou can fetch transaction details for a [specific transaction](https://developer.revolut.com/docs/api/business#get-transaction#response) or for [all transactions](https://developer.revolut.com/docs/api/business#get-transactions#response).\n:::',
    }),
  },
  { ref: 'MerchantControlsSchema', description: 'The merchant-level controls for card spending.' },
)

export type MerchantControlsSchema = Static<typeof MerchantControlsSchemaSchema>

export const MccControlTypeSchema = Type.Literal('allow', {
  ref: 'MccControlType',
  description: 'The type of control to apply.',
})

export type MccControlType = Static<typeof MccControlTypeSchema>

export const MccsSchema = Type.Array(
  Type.String({
    pattern: '^[0-9]{4}$',
    description:
      'A 4-digit [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category code.',
    examples: ['7033'],
  }),
  {
    ref: 'Mccs',
    minItems: 1,
    maxItems: 100,
    uniqueItems: true,
    description:
      'The list of [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes to which the control applies.',
  },
)

export type Mccs = Static<typeof MccsSchema>

export const MccControlsSchemaSchema = Type.Object(
  { control_type: MccControlTypeSchema, mccs: MccsSchema },
  {
    ref: 'MccControlsSchema',
    description:
      'The MCC controls for card spending.\nThey restrict card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
  },
)

export type MccControlsSchema = Static<typeof MccControlsSchemaSchema>

export const CardInvitationCreatedResponseSchema = Type.Object(
  {
    id: CardInvitationIdSchema,
    state: CardInvitationStateSchema,
    created_at: CardInvitationCreatedAtSchema,
    updated_at: CardInvitationUpdatedAtSchema,
    expiry_date: Type.Optional(CardInvitationExpiryDateSchema),
    holder_id: Type.Optional(CardInvitationCreatedHolderIdSchema),
    virtual: CardInvitationVirtualSchema,
    label: Type.Optional(CardInvitationLabelSchema),
    spending_limits: Type.Optional(SpendingLimitsSchemaSchema),
    spending_period: Type.Optional(CardInvitationSpendingPeriodSchema),
    categories: Type.Optional(CardInvitationCategoriesSchema),
    merchant_controls: Type.Optional(MerchantControlsSchemaSchema),
    mcc_controls: Type.Optional(MccControlsSchemaSchema),
    countries: Type.Optional(CardInvitationCountriesSchema),
    accounts: CardInvitationAccountsSchema,
  },
  { ref: 'CardInvitationCreatedResponse' },
)

export type CardInvitationCreatedResponse = Static<typeof CardInvitationCreatedResponseSchema>

export const SpendProgramSchema = Type.Object(
  { label: Type.String({ maxLength: 30, description: 'The name of the spend program.' }) },
  {
    ref: 'SpendProgram',
    description:
      'The [spend program](https://help.revolut.com/business/help/making-paymentsbusiness/spend-controls/setting-card-presets-for-my-team-members/) assigned to the card.\n:::note\nTo use this property, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
    readOnly: true,
  },
)

export type SpendProgram = Static<typeof SpendProgramSchema>

export const CardInvitationUpdatedResponseSchema = Type.Object(
  {
    id: CardInvitationIdSchema,
    state: CardInvitationStateSchema,
    created_at: CardInvitationCreatedAtSchema,
    updated_at: CardInvitationUpdatedAtSchema,
    expiry_date: Type.Optional(CardInvitationExpiryDateSchema),
    holder_id: Type.Optional(CardInvitationCreatedHolderIdSchema),
    virtual: CardInvitationVirtualSchema,
    label: Type.Optional(CardInvitationLabelSchema),
    spend_program: Type.Optional(SpendProgramSchema),
    spending_limits: Type.Optional(SpendingLimitsSchemaSchema),
    spending_period: Type.Optional(CardInvitationSpendingPeriodSchema),
    categories: Type.Optional(CardInvitationCategoriesSchema),
    merchant_controls: Type.Optional(MerchantControlsSchemaSchema),
    mcc_controls: Type.Optional(MccControlsSchemaSchema),
    countries: Type.Optional(CardInvitationCountriesSchema),
    accounts: CardInvitationAccountsSchema,
  },
  { ref: 'CardInvitationUpdatedResponse' },
)

export type CardInvitationUpdatedResponse = Static<typeof CardInvitationUpdatedResponseSchema>

export const CardInvitationResponseSchema = Type.Object(
  {
    id: CardInvitationIdSchema,
    state: CardInvitationStateSchema,
    created_at: CardInvitationCreatedAtSchema,
    updated_at: CardInvitationUpdatedAtSchema,
    expiry_date: Type.Optional(CardInvitationExpiryDateSchema),
    card_id: Type.Optional(CardInvitationCardIdSchema),
    holder_id: Type.Optional(CardInvitationHolderIdSchema),
    virtual: CardInvitationVirtualSchema,
    label: Type.Optional(CardInvitationLabelSchema),
    spend_program: Type.Optional(SpendProgramSchema),
    spending_limits: Type.Optional(SpendingLimitsSchemaSchema),
    spending_period: Type.Optional(CardInvitationSpendingPeriodSchema),
    categories: Type.Optional(CardInvitationCategoriesSchema),
    merchant_controls: Type.Optional(MerchantControlsSchemaSchema),
    mcc_controls: Type.Optional(MccControlsSchemaSchema),
    countries: Type.Optional(CardInvitationCountriesSchema),
    accounts: CardInvitationAccountsSchema,
  },
  { ref: 'CardInvitationResponse' },
)

export type CardInvitationResponse = Static<typeof CardInvitationResponseSchema>

export const CardInvitationsResponseSchema = Type.Array(CardInvitationResponseSchema, {
  ref: 'CardInvitationsResponse',
  description: 'A list of card invitations',
})

export type CardInvitationsResponse = Static<typeof CardInvitationsResponseSchema>

export const CardIdSchema = Type.String({
  ref: 'CardId',
  format: 'uuid',
  description: 'The ID of the card.',
})

export type CardId = Static<typeof CardIdSchema>

export const CardHolderIdSchema = Type.String({
  ref: 'CardHolderId',
  format: 'uuid',
  description:
    'The ID of the team member who is the holder of the card.\nIf the card belongs to the business, this will be empty.\n\nFor more information, see the guides: [Manage Cards - Create a virtual card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#create-a-virtual-card).',
})

export type CardHolderId = Static<typeof CardHolderIdSchema>

export const CardContactSchema = Type.String({
  ref: 'CardContact',
  format: 'uuid',
  description: "One of the card's contacts.",
})

export type CardContact = Static<typeof CardContactSchema>

export const CardContactsSchema = Type.Array(CardContactSchema, {
  ref: 'CardContacts',
  minItems: 1,
  maxItems: 5,
  uniqueItems: true,
  description:
    'The list of contacts for a [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards).',
})

export type CardContacts = Static<typeof CardContactsSchema>

export const CardCreatedAtSchema = Type.String({
  ref: 'CardCreatedAt',
  format: 'date-time',
  description:
    'The date and time the card was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type CardCreatedAt = Static<typeof CardCreatedAtSchema>

export const CardUpdatedAtSchema = Type.String({
  ref: 'CardUpdatedAt',
  format: 'date-time',
  description:
    'The date and time the card was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type CardUpdatedAt = Static<typeof CardUpdatedAtSchema>

export const CardProductSchema = Type.Object(
  { code: Type.String({ description: 'The code of the card product.' }) },
  {
    ref: 'CardProduct',
    description:
      'The card product offered by the card provider for this card.\nIn other words, the program that the card was issued under.\n\n:::note\nThis property is only available to travel intermediaries using our travel solution.\nTo use it, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
  },
)

export type CardProduct = Static<typeof CardProductSchema>

export const CardVirtualSchema = Type.Boolean({
  ref: 'CardVirtual',
  description: 'Specifies whether the card is virtual (`true`) or physical (`false`).',
})

export type CardVirtual = Static<typeof CardVirtualSchema>

export const CardLastDigitsSchema = Type.String({
  ref: 'CardLastDigits',
  pattern: '^[0-9]{4}$',
  description: "The last 4 digits of the card's PAN.",
})

export type CardLastDigits = Static<typeof CardLastDigitsSchema>

export const CardExpirySchema = Type.String({
  ref: 'CardExpiry',
  pattern: '^(0[1-9]|1[0-2])/[0-9]{4}$',
  description: 'The card expiration date.',
})

export type CardExpiry = Static<typeof CardExpirySchema>

export const CardLabelSchema = Type.String({
  ref: 'CardLabel',
  description: 'The label of the card.',
})

export type CardLabel = Static<typeof CardLabelSchema>

export const CardReferenceSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 30,
      description: 'The name of the card reference.\nMust be unique.',
    }),
    value: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'The value for this reference.',
    }),
  },
  {
    ref: 'CardReference',
    description:
      'Reference for the card.\nOne of the name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present). \n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, the new references are only applied to future transactions.\nExisting transaction are not affected.\n:::',
    examples: [{ name: 'PNR', value: 'RT12345' }],
  },
)

export type CardReference = Static<typeof CardReferenceSchema>

export const CardReferencesSchema = Type.Array(CardReferenceSchema, {
  ref: 'CardReferences',
  minItems: 1,
  maxItems: 5,
  uniqueItems: true,
  description:
    'References for the card.\nUp to 5 name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\n\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present).\n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, they will only be applied to future transactions.\nExisting transaction are not affected.\n:::',
  examples: [
    [
      { name: 'PNR', value: 'RT12345' },
      { name: 'Traveller', value: 'John Smith' },
    ],
  ],
})

export type CardReferences = Static<typeof CardReferencesSchema>

export const CardStateSchema = Type.Union(
  [
    Type.Literal('created'),
    Type.Literal('pending'),
    Type.Literal('active'),
    Type.Literal('frozen'),
    Type.Literal('locked'),
  ],
  {
    ref: 'CardState',
    description:
      "The state that the card is in.\n\nPossible values:\n| Value | Description |\n| --- | --- |\n| **`active`** | The card is available for spending. Newly created cards typically go into `active` unless subject to certain conditions, for example, spending period starting in the future. |\n| **`frozen`** | The card has been frozen and is temporarily unavailable for spending. |\n| **`locked`** | The card is locked, typically due to an [admin lock](https://developer.revolut.com/docs/api/business#lock-card) or spending period settings, i.e. when its `spending_period.start_date` is in the future or `spending_period.end_date` is in the past. A locked card is unavailable for spending until it's [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) and active. |\n| **`created`** | The card has been created but is not yet active. Used only for a specific type of cards. |\n| **`pending`** | This status is currently not in use. |\n\n:::tip[Card locked?]\nTo see if the card can be unlocked, check the `can_be_unlocked` parameter.\nNote that you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock it.\n:::",
  },
)

export type CardState = Static<typeof CardStateSchema>

export const CardCanBeUnlockedSchema = Type.Boolean({
  ref: 'CardCanBeUnlocked',
  description:
    "Returned for locked cards (`state=locked`).\nIndicates whether the card can be [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) manually (via API or in-app).\nIf `true`, you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock the card.\n\n:::info\nCards can be locked for various reasons.\nFor example, a card can be locked by the user, due to spending period settings, or automatically by the system.\nOnly certain types of lock can be lifted manually.\n:::",
})

export type CardCanBeUnlocked = Static<typeof CardCanBeUnlockedSchema>

export const CardSpendingPeriodSchema = SpendingPeriodSchemaSchema

export type CardSpendingPeriod = Static<typeof CardSpendingPeriodSchema>

export const CardBusinessMerchantCategoriesSchema = Type.Array(BusinessMerchantCategorySchema, {
  ref: 'CardBusinessMerchantCategories',
  description:
    'The list of merchant categories that are available for card spending. If not specified, categories are not restricted.',
})

export type CardBusinessMerchantCategories = Static<typeof CardBusinessMerchantCategoriesSchema>

export const CardMerchantControlsSchema = MerchantControlsSchemaSchema

export type CardMerchantControls = Static<typeof CardMerchantControlsSchema>

export const CardCountriesSchema = Type.Array(
  Type.String({ pattern: '^[A-Z]{2}$', examples: ['GB'] }),
  {
    ref: 'CardCountries',
    description:
      'The list of countries where the card can be used, specified as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
  },
)

export type CardCountries = Static<typeof CardCountriesSchema>

export const CardAccountsSchema = Type.Array(Type.String({ format: 'uuid' }), {
  ref: 'CardAccounts',
  description: 'The list of linked accounts.',
})

export type CardAccounts = Static<typeof CardAccountsSchema>

export const CardCreatedResponseSchema = Type.Object(
  {
    id: CardIdSchema,
    holder_id: Type.Optional(CardHolderIdSchema),
    contact_ids: Type.Optional(CardContactsSchema),
    created_at: CardCreatedAtSchema,
    updated_at: CardUpdatedAtSchema,
    product: Type.Optional(CardProductSchema),
    virtual: CardVirtualSchema,
    last_digits: CardLastDigitsSchema,
    expiry: CardExpirySchema,
    label: Type.Optional(CardLabelSchema),
    references: Type.Optional(CardReferencesSchema),
    state: CardStateSchema,
    can_be_unlocked: Type.Optional(CardCanBeUnlockedSchema),
    spending_limits: Type.Optional(SpendingLimitsSchemaSchema),
    spending_period: Type.Optional(CardSpendingPeriodSchema),
    categories: Type.Optional(CardBusinessMerchantCategoriesSchema),
    merchant_controls: Type.Optional(CardMerchantControlsSchema),
    mcc_controls: Type.Optional(MccControlsSchemaSchema),
    countries: Type.Optional(CardCountriesSchema),
    accounts: CardAccountsSchema,
  },
  { ref: 'CardCreatedResponse' },
)

export type CardCreatedResponse = Static<typeof CardCreatedResponseSchema>

export const CardResponseSchema = Type.Object(
  {
    id: CardIdSchema,
    holder_id: Type.Optional(CardHolderIdSchema),
    contact_ids: Type.Optional(CardContactsSchema),
    created_at: CardCreatedAtSchema,
    updated_at: CardUpdatedAtSchema,
    product: Type.Optional(CardProductSchema),
    virtual: CardVirtualSchema,
    last_digits: CardLastDigitsSchema,
    expiry: CardExpirySchema,
    label: Type.Optional(CardLabelSchema),
    references: Type.Optional(CardReferencesSchema),
    state: CardStateSchema,
    can_be_unlocked: Type.Optional(CardCanBeUnlockedSchema),
    spend_program: Type.Optional(SpendProgramSchema),
    spending_limits: Type.Optional(SpendingLimitsSchemaSchema),
    spending_period: Type.Optional(CardSpendingPeriodSchema),
    categories: Type.Optional(CardBusinessMerchantCategoriesSchema),
    merchant_controls: Type.Optional(CardMerchantControlsSchema),
    mcc_controls: Type.Optional(MccControlsSchemaSchema),
    countries: Type.Optional(CardCountriesSchema),
    accounts: CardAccountsSchema,
  },
  { ref: 'CardResponse' },
)

export type CardResponse = Static<typeof CardResponseSchema>

export const CardsResponseSchema = Type.Array(CardResponseSchema, {
  ref: 'CardsResponse',
  description: 'A list of cards.',
})

export type CardsResponse = Static<typeof CardsResponseSchema>

export const CardTerminatedAtSchema = Type.String({
  ref: 'CardTerminatedAt',
  format: 'date-time',
  description:
    'The date and time the card was terminated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Only returned for cards in the `terminated` state. This is distinct from `updated_at`, as a terminated card can still have updates after termination.',
  examples: ['2026-07-22T11:15:41.113202Z'],
})

export type CardTerminatedAt = Static<typeof CardTerminatedAtSchema>

export const CardStateWithTerminatedSchema = Type.Union(
  [
    Type.Literal('created'),
    Type.Literal('pending'),
    Type.Literal('active'),
    Type.Literal('frozen'),
    Type.Literal('locked'),
    Type.Literal('terminated'),
  ],
  {
    ref: 'CardStateWithTerminated',
    description:
      "The state that the card is in.\n\nPossible values:\n| Value | Description |\n| --- | --- |\n| **`active`** | The card is available for spending. Newly created cards typically go into `active` unless subject to certain conditions, for example, spending period starting in the future. |\n| **`frozen`** | The card has been frozen and is temporarily unavailable for spending. |\n| **`locked`** | The card is locked, typically due to an [admin lock](https://developer.revolut.com/docs/api/business#lock-card) or spending period settings, i.e. when its `spending_period.start_date` is in the future or `spending_period.end_date` is in the past. A locked card is unavailable for spending until it's [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) and active. |\n| **`created`** | The card has been created but is not yet active. Used only for a specific type of cards. |\n| **`pending`** | This status is currently not in use. |\n| **`terminated`** | The card is terminated and cannot be used. This is a final state and cannot be reversed. |\n\n:::tip[Card locked?]\nTo see if the card can be unlocked, check the `can_be_unlocked` parameter.\nNote that you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock it.\n:::",
  },
)

export type CardStateWithTerminated = Static<typeof CardStateWithTerminatedSchema>

export const SpendingLimitPeriodicWithUsageSchema = Type.Intersect(
  [
    SpendingLimitPeriodicSchema,
    Type.Object({
      usage: Type.Optional(
        Type.Number({
          minimum: 0,
          description:
            'The amount used within the current spending-limit period, in the same currency and decimal representation as `amount`. Returned only when usage data is available.',
        }),
      ),
    }),
  ],
  {
    ref: 'SpendingLimitPeriodicWithUsage',
    description:
      'The limit for transactions within a given period, including spending limit utilisation.',
  },
)

export type SpendingLimitPeriodicWithUsage = Static<typeof SpendingLimitPeriodicWithUsageSchema>

export const SpendingLimitsWithUsageSchema = Type.Object(
  {
    single: Type.Optional(SpendingLimitSingleTransactionSchema),
    day: Type.Optional(SpendingLimitPeriodicWithUsageSchema),
    week: Type.Optional(SpendingLimitPeriodicWithUsageSchema),
    month: Type.Optional(SpendingLimitPeriodicWithUsageSchema),
    quarter: Type.Optional(SpendingLimitPeriodicWithUsageSchema),
    year: Type.Optional(SpendingLimitPeriodicWithUsageSchema),
    all_time: Type.Optional(SpendingLimitPeriodicWithUsageSchema),
  },
  {
    ref: 'SpendingLimitsWithUsage',
    description:
      'All spending limits set for the card, including spending limit utilisation for periodic limits.',
  },
)

export type SpendingLimitsWithUsage = Static<typeof SpendingLimitsWithUsageSchema>

export const CardResponseWithTerminatedSchema = Type.Object(
  {
    id: CardIdSchema,
    holder_id: Type.Optional(CardHolderIdSchema),
    contact_ids: Type.Optional(CardContactsSchema),
    created_at: CardCreatedAtSchema,
    updated_at: CardUpdatedAtSchema,
    terminated_at: Type.Optional(CardTerminatedAtSchema),
    product: Type.Optional(CardProductSchema),
    virtual: CardVirtualSchema,
    last_digits: CardLastDigitsSchema,
    expiry: CardExpirySchema,
    label: Type.Optional(CardLabelSchema),
    references: Type.Optional(CardReferencesSchema),
    state: CardStateWithTerminatedSchema,
    can_be_unlocked: Type.Optional(CardCanBeUnlockedSchema),
    spend_program: Type.Optional(SpendProgramSchema),
    spending_limits: Type.Optional(SpendingLimitsWithUsageSchema),
    spending_period: Type.Optional(CardSpendingPeriodSchema),
    categories: Type.Optional(CardBusinessMerchantCategoriesSchema),
    merchant_controls: Type.Optional(CardMerchantControlsSchema),
    mcc_controls: Type.Optional(MccControlsSchemaSchema),
    countries: Type.Optional(CardCountriesSchema),
    accounts: CardAccountsSchema,
  },
  { ref: 'CardResponseWithTerminated' },
)

export type CardResponseWithTerminated = Static<typeof CardResponseWithTerminatedSchema>

export const CategorySchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The ID of the accounting category.' }),
    name: Type.String({ description: 'The name of the accounting category.' }),
    code: Type.Optional(Type.String({ description: 'The code of the accounting category.' })),
  },
  {
    ref: 'Category',
    description:
      'The [accounting category](https://developer.revolut.com/docs/api/business#delete-accounting-category) of the expense split.',
  },
)

export type Category = Static<typeof CategorySchema>

export const ChargeBearerSchema = Type.Union(
  [Type.Literal('shared'), Type.Literal('debtor'), Type.Literal('prefer_debtor')],
  {
    ref: 'ChargeBearer',
    description:
      "The party to which any transaction fees are charged if the resulting transaction route has associated fees: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n| **`prefer_debtor`** | Selects the SWIFT **OUR** option when available. If the payment doesn't offer the OUR option, this value is ignored and the default fee handling applies — no error `3287` is returned. |\n\n:::note\nSome transactions with fees might not support forced charge bearer selection.\nIf this is the case, the request will return an error.\nThis does **not** apply to `prefer_debtor`, which falls back to default if `debtor` is not available.\n:::",
  },
)

export type ChargeBearer = Static<typeof ChargeBearerSchema>

export const ProfileTypeSchema = Type.Union([Type.Literal('personal'), Type.Literal('business')], {
  ref: 'ProfileType',
  description:
    'The type of the counterparty.\nIndicates whether the recipient is an individual or a company.',
})

export type ProfileType = Static<typeof ProfileTypeSchema>

export const CountryCodeSchema = Type.String({
  ref: 'CountryCode',
  pattern: '^[A-Z]{2}$',
  description:
    "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.",
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const CounterpartyAddressSchema = Type.Object(
  {
    street_line1: Type.Optional(
      Type.String({ maxLength: 100, description: 'Street line 1 information.' }),
    ),
    street_line2: Type.Optional(
      Type.String({ maxLength: 100, description: 'Street line 2 information.' }),
    ),
    region: Type.Optional(
      Type.String({
        maxLength: 50,
        description: 'The name of the region (state or province), for example, Ontario for Canada.',
      }),
    ),
    city: Type.Optional(Type.String({ maxLength: 50, description: 'The name of the city.' })),
    country: Type.String({
      pattern: '^[A-Z]{2}$',
      description:
        'The country of the counterparty, as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
    }),
    postcode: Type.Optional(
      Type.String({ maxLength: 15, description: 'The postcode of the counterparty address.' }),
    ),
  },
  { ref: 'CounterpartyAddress', description: "The address of the counterparty's account." },
)

export type CounterpartyAddress = Static<typeof CounterpartyAddressSchema>

export const CounterpartyAccountSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: "The ID of the counterparty's account." }),
    name: Type.Optional(Type.String({ description: 'The name of the counterparty.' })),
    bank_country: Type.Optional(BankCountryCodeSchema),
    currency: AccountCurrencySchema,
    type: Type.Union([Type.Literal('revolut'), Type.Literal('external')], {
      description: 'Indicates the type of account.',
    }),
    account_no: Type.Optional(
      Type.String({ description: 'The bank account number of the counterparty.' }),
    ),
    iban: Type.Optional(
      Type.String({ description: "The IBAN number of the counterparty's account if applicable." }),
    ),
    sort_code: Type.Optional(
      Type.String({ description: "The sort code of the counterparty's account if applicable." }),
    ),
    routing_number: Type.Optional(
      Type.String({
        description: "The routing number of the counterparty's account if applicable.",
      }),
    ),
    bic: Type.Optional(
      Type.String({ description: "The BIC number of the counterparty's account if applicable." }),
    ),
    clabe: Type.Optional(
      Type.String({ description: "The CLABE number of the counterparty's account if applicable." }),
    ),
    ifsc: Type.Optional(
      Type.String({ description: "The IFSC number of the counterparty's account if applicable." }),
    ),
    bsb_code: Type.Optional(
      Type.String({ description: "The BSB number of the counterparty's account if applicable." }),
    ),
    route: Type.Optional(
      Type.Union([Type.Literal('ach'), Type.Literal('fedwire'), Type.Literal('swift')], {
        description:
          'Routing method for US/USD transfers. Defaults to `ach` for US-registered businesses and `fedwire` for non-US businesses.',
        examples: ['ach'],
      }),
    ),
    bank_number: Type.Optional(
      Type.String({
        description: 'Brazilian bank identification code (COMPE). Returned for BR counterparties.',
        examples: ['033'],
      }),
    ),
    branch_code: Type.Optional(
      Type.String({
        description: 'Brazilian branch (agência) code. Returned for BR counterparties.',
        examples: ['0001'],
      }),
    ),
    account_type: Type.Optional(
      Type.Union([Type.Literal('checking'), Type.Literal('savings')], {
        description:
          'Bank account type. Returned for BR, CO, and CL counterparties. Defaults to `checking` for US ACH transfers.',
        examples: ['checking'],
      }),
    ),
    tax_id: Type.Optional(
      Type.String({
        maxLength: 20,
        description:
          'Tax identification number.\nRouted based on `bank_country` and recipient type:\n\n| Country   | Recipient type                   | Tax ID type                                   | Format                                              | Example                                  |\n|-----------|----------------------------------|-----------------------------------------------|-----------------------------------------------------|------------------------------------------|\n| **BR**    | **Individual**                   | CPF (Cadastro de Pessoas Físicas)             | `^\\d{11}$` or `^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$`         | `52998224725` or `529.982.247-25`        |\n| **BR**    | **Company**                      | CNPJ (Cadastro Nacional da Pessoa Jurídica)   | `^\\d{14}$` or `^\\d{2}\\.\\d{3}\\.\\d{3}/\\d{4}-\\d{2}$`   | `12345678000195` or `12.345.678/0001-95` |\n| **CO**    | **Company**                      | NIT (Número de Identificación Tributaria)     | `^\\d{10}$`                                          | `9012345678`                             |\n| **CL**    | **Individual**, **Company**      | RUT (Rol Único Tributario)                    | `^\\d{7,8}[0-9Kk]$`                                  | `12345678K`                              |',
      }),
    ),
    national_id: Type.Optional(
      Type.String({
        description:
          'National identification number.\nSpecifies Colombian Cédula de Ciudadanía when `bank_country` is `CO` and `profile_type` is `personal`.',
      }),
    ),
    phone: Type.Optional(
      Type.String({
        maxLength: 20,
        description:
          'The phone number of the counterparty in [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\nCountry-specific formats:\n\n| Country | Format description          | Format          | Example         |\n|---------|-----------------------------|-----------------|-----------------|\n| **CO**  | `+57` followed by 10 digits | `^\\+?57\\d{10}$` | `+573001234567` |\n| **LK**  | `+94` followed by 10 digits | `^\\+?94\\d{10}$` | `+941234567890` |\n| **KR**  | `+82` followed by 10 digits | `^\\+?82\\d{10}$` | `+821012345678` |',
        examples: ['+573001234567'],
      }),
    ),
    business_registration_id: Type.Optional(
      Type.String({
        maxLength: 64,
        description: 'Company registration number. Used for business LK counterparties.',
        examples: ['PV12345'],
      }),
    ),
    recipient_charges: Type.Optional(
      Type.Union([Type.Literal('no'), Type.Literal('expected')], {
        description:
          'Indicates the possibility of the recipient charges.\n\n:::warning\nThis field is deprecated and should be disregarded.\nIt is returned for legacy purposes only.\n:::',
        deprecated: true,
      }),
    ),
    address: Type.Optional(CounterpartyAddressSchema),
  },
  { ref: 'CounterpartyAccount' },
)

export type CounterpartyAccount = Static<typeof CounterpartyAccountSchema>

export const CountryCodeCardSchema = Type.String({
  ref: 'CountryCodeCard',
  pattern: '^[A-Z]{2}$',
  description:
    'The country of the card issuer, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
})

export type CountryCodeCard = Static<typeof CountryCodeCardSchema>

export const CounterpartyCardSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: "The ID of the counterparty's card." }),
    name: Type.String({ description: 'The name of the counterparty.' }),
    last_digits: Type.String({ description: 'The last four digits of the card number.' }),
    scheme: Type.Union([Type.Literal('visa'), Type.Literal('mastercard')], {
      description: 'The card brand.',
    }),
    country: CountryCodeCardSchema,
    currency: CurrencySchema,
  },
  { ref: 'CounterpartyCard' },
)

export type CounterpartyCard = Static<typeof CounterpartyCardSchema>

export const CounterpartySchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The ID of the counterparty.' }),
    name: Type.String({ description: 'The name of the counterparty.' }),
    revtag: Type.Optional(
      Type.String({
        description:
          'The [Revtag](https://help.revolut.com/help/transfers/internal-transfers/username-payments/revtags/) of the counterparty.',
      }),
    ),
    profile_type: Type.Optional(ProfileTypeSchema),
    country: Type.Optional(CountryCodeSchema),
    state: Type.Union([Type.Literal('created'), Type.Literal('draft'), Type.Literal('deleted')], {
      description: 'Indicates the state of the counterparty.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the counterparty was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the counterparty was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    accounts: Type.Optional(
      Type.Array(CounterpartyAccountSchema, {
        description: 'The list of public accounts associated with this counterparty.',
      }),
    ),
    cards: Type.Optional(
      Type.Array(CounterpartyCardSchema, {
        description: 'The list of cards associated with this counterparty.',
      }),
    ),
  },
  { ref: 'Counterparty' },
)

export type Counterparty = Static<typeof CounterpartySchema>

export const CounterpartiesSchema = Type.Array(CounterpartySchema, { ref: 'Counterparties' })

export type Counterparties = Static<typeof CounterpartiesSchema>

export const CounterpartyErrorParamsSchema = Type.Object(
  {
    counterparty_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ID of the Revolut counterparty (i.e. internal counterparty) that already exists.',
      }),
    ),
  },
  { ref: 'CounterpartyErrorParams', description: 'Additional parameters related to the error.' },
)

export type CounterpartyErrorParams = Static<typeof CounterpartyErrorParamsSchema>

export const CounterpartyErrorSchema = Type.Object(
  {
    code: Type.Integer({ description: 'The error code.' }),
    message: Type.String({ description: 'The description of the error.' }),
    params: Type.Optional(CounterpartyErrorParamsSchema),
  },
  { ref: 'CounterpartyError' },
)

export type CounterpartyError = Static<typeof CounterpartyErrorSchema>

export const CountryCodeMerchantSchema = Type.String({
  ref: 'CountryCodeMerchant',
  pattern: '^[A-Z]{2,3}$',
  description:
    'The bank country of the merchant, provided as an [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.\nTypically 3 letters, though in some cases, card networks might provide it as a 2-letter code.',
})

export type CountryCodeMerchant = Static<typeof CountryCodeMerchantSchema>

export const CreateAccountingCategoryRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 60,
      description: 'The full name for the accounting category.',
      examples: ['Work From Home equipment'],
    }),
    code: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'The code name for the accounting category.',
      examples: ['WFH'],
    }),
    default_tax_rate_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ID of the default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
        examples: ['f93f6c3e-bf95-4b58-bfcd-e642c4fc098e'],
      }),
    ),
  },
  { ref: 'CreateAccountingCategoryRequest', description: 'The accounting category to create.' },
)

export type CreateAccountingCategoryRequest = Static<typeof CreateAccountingCategoryRequestSchema>

export const CounterpartyCountrySchema = Type.Object(
  {
    country: BankCountryCodeSchema,
    currencies: Type.Array(CurrencySchema, {
      description: 'The currencies available for counterparty creation in this country.',
    }),
  },
  {
    ref: 'CounterpartyCountry',
    description: 'A supported bank country with its available currencies.',
  },
)

export type CounterpartyCountry = Static<typeof CounterpartyCountrySchema>

export const CounterpartyCountriesResponseSchema = Type.Object(
  {
    countries: Type.Array(CounterpartyCountrySchema, {
      description: 'A list of supported bank countries.',
    }),
  },
  {
    ref: 'CounterpartyCountriesResponse',
    description: 'The response containing supported bank countries and their available currencies.',
  },
)

export type CounterpartyCountriesResponse = Static<typeof CounterpartyCountriesResponseSchema>

export const CounterpartyRequirementsFieldRegexSchema = Type.Object(
  {
    pattern: Type.String({ description: 'The regex pattern the field value must match.' }),
    description: Type.String({
      description: 'A human-readable description of the regex constraint.',
    }),
  },
  {
    ref: 'CounterpartyRequirementsFieldRegex',
    description: 'Regular expression validation rules.',
  },
)

export type CounterpartyRequirementsFieldRegex = Static<
  typeof CounterpartyRequirementsFieldRegexSchema
>

export const CounterpartyRequirementsFieldOptionSchema = Type.Object(
  {
    value: Type.String({ description: 'The accepted value to be passed to the API.' }),
    default: Type.Optional(
      Type.Boolean({ description: 'Indicates the default option for the field if there is one.' }),
    ),
  },
  {
    ref: 'CounterpartyRequirementsFieldOption',
    description: 'An allowed value option for the field.',
  },
)

export type CounterpartyRequirementsFieldOption = Static<
  typeof CounterpartyRequirementsFieldOptionSchema
>

export const CounterpartyRequirementsFieldSchema = Type.Object(
  {
    name: Type.String({
      description:
        'The name of the field to be provided in the [Create a counterparty endpoint](https://developer.revolut.com/docs/api/business#add-counterparty) request body. \nMatches the field names in the Create a counterparty endpoint exactly (e.g. `first_name`, `last_name`, `tax_id`, `route`, `account_type`).',
    }),
    required: Type.Boolean({
      description: 'Indicates whether this field must be provided when creating the counterparty.',
    }),
    regex: Type.Optional(CounterpartyRequirementsFieldRegexSchema),
    options: Type.Optional(
      Type.Array(CounterpartyRequirementsFieldOptionSchema, {
        description:
          'A list of allowed values for the field (enum).\nIf provided, the field value must be one of these options.',
      }),
    ),
  },
  {
    ref: 'CounterpartyRequirementsField',
    description: 'Represents a contextual field and its rules.',
  },
)

export type CounterpartyRequirementsField = Static<typeof CounterpartyRequirementsFieldSchema>

export const CounterpartyRequirementsResponseSchema = Type.Object(
  {
    fields: Type.Array(CounterpartyRequirementsFieldSchema, {
      description:
        'A list of applicable and conditionally required fields for the specific counterparty context.',
    }),
  },
  {
    ref: 'CounterpartyRequirementsResponse',
    description:
      'The response containing applicable counterparty fields and their validation rules.',
  },
)

export type CounterpartyRequirementsResponse = Static<typeof CounterpartyRequirementsResponseSchema>

export const IndividualNameSchema = Type.Object(
  {
    first_name: Type.Optional(
      Type.String({ description: 'The first name of the individual counterparty.' }),
    ),
    last_name: Type.Optional(
      Type.String({ description: 'The last name of the individual counterparty.' }),
    ),
  },
  {
    ref: 'IndividualName',
    description:
      'The name of the counterparty, provided when the counterparty is an **individual** (personal account type) and is **not** being added via Revtag.\n\nIf specified, `company_name` and `name` must be empty.',
  },
)

export type IndividualName = Static<typeof IndividualNameSchema>

export const CreateCounterpartyRequestSchema = Type.Object(
  {
    profile_type: Type.Optional(
      Type.Union([Type.Literal('personal'), Type.Literal('business')], {
        description:
          'The type of the Revolut profile.\nIndicates whether the counterparty is a personal or business account.\nProvide it when adding a Revolut counterparty via Revtag.',
      }),
    ),
    revtag: Type.Optional(
      Type.String({
        description:
          'The [Revtag](https://help.revolut.com/help/transfers/internal-transfers/username-payments/revtags/) of the counterparty to add.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The name of the counterparty, provided when the counterparty is being added via **Revtag**.\n\nIf specified, `individual_name` and `company_name` must be empty.\n\n:::note\nThe name that you provide must match or closely match the actual name associated with the account that you're trying to add.\nOtherwise, the creation fails and a `404` error is returned.\n:::\n",
      }),
    ),
    company_name: Type.Optional(
      Type.String({
        description:
          'The name of the counterparty, provided when the counterparty is a **company** (business account type) and is **not** being added via Revtag.\n\nIf specified, `individual_name` and `name` must be empty.\n\n:::warning\nThe `company_name` must contain at least 2 letters (not just characters).\nFor example, names like `12` will fail validation because they are two characters but not two letters.\n:::',
      }),
    ),
    individual_name: Type.Optional(IndividualNameSchema),
    bank_country: Type.Optional(BankCountryCodeSchema),
    currency: Type.Optional(CurrencySchema),
    account_no: Type.Optional(
      Type.String({ description: 'The bank account number of the counterparty.' }),
    ),
    iban: Type.Optional(
      Type.String({
        description:
          "The IBAN number of the counterparty's account. This field is displayed for IBAN countries.",
      }),
    ),
    sort_code: Type.Optional(
      Type.String({
        description:
          "The sort code of the counterparty's account. This field is required for GBP accounts.",
      }),
    ),
    routing_number: Type.Optional(
      Type.String({
        description:
          "The routing number of the counterparty's account. This field is required for USD accounts.",
      }),
    ),
    bic: Type.Optional(
      Type.String({
        description:
          "The BIC number of the counterparty's account. This field is required for non-SEPA IBAN/SWIFT.",
      }),
    ),
    clabe: Type.Optional(
      Type.String({
        description:
          "The CLABE number of the counterparty's account. This field is required for SWIFT MX.",
      }),
    ),
    ifsc: Type.Optional(
      Type.String({
        description:
          "The IFSC number of the counterparty's account. This field is required for INR accounts.",
      }),
    ),
    bsb_code: Type.Optional(
      Type.String({
        description:
          "The BSB number of the counterparty's account. This field is required for AUD accounts.",
      }),
    ),
    address: Type.Optional(BeneficiaryAddressSchema),
    route: Type.Optional(
      Type.Union([Type.Literal('ach'), Type.Literal('fedwire'), Type.Literal('swift')], {
        description:
          'Routing method for US USD transfers. When omitted, defaults to `ach` for US-registered businesses and `fedwire` for non-US businesses. \n\nRequired when `bank_country` is `US` and the desired routing method differs from the default.',
        examples: ['ach'],
      }),
    ),
    bank_number: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 3,
        description: 'Brazilian bank identification code (COMPE). Required for BR counterparties.',
        examples: ['033'],
      }),
    ),
    branch_code: Type.Optional(
      Type.String({
        minLength: 4,
        maxLength: 4,
        description: 'Brazilian branch (agência) code. Required for BR counterparties.',
        examples: ['0001'],
      }),
    ),
    account_type: Type.Optional(
      Type.Union([Type.Literal('checking'), Type.Literal('savings')], {
        description:
          'Bank account type. Defaults to `checking` for US ACH transfers when omitted. \n\nRequired for BR, CO, and CL counterparties.',
        examples: ['checking'],
      }),
    ),
    tax_id: Type.Optional(
      Type.String({
        maxLength: 20,
        description:
          'Tax identification number.\n\nRequired and routed based on `bank_country` and recipient type:\n\n| Country   | Recipient type                   | Tax ID type                                   | Format                                              | Example                                  |\n|-----------|----------------------------------|-----------------------------------------------|-----------------------------------------------------|------------------------------------------|\n| **BR**    | **Individual**                   | CPF (Cadastro de Pessoas Físicas)             | `^\\d{11}$` or `^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$`         | `52998224725` or `529.982.247-25`        |\n| **BR**    | **Company**                      | CNPJ (Cadastro Nacional da Pessoa Jurídica)   | `^\\d{14}$` or `^\\d{2}\\.\\d{3}\\.\\d{3}/\\d{4}-\\d{2}$`   | `12345678000195` or `12.345.678/0001-95` |\n| **CO**    | **Company**                      | NIT (Número de Identificación Tributaria)     | `^\\d{10}$`                                          | `9012345678`                             |\n| **CL**    | **Individual**, **Company**      | RUT (Rol Único Tributario)                    | `^\\d{7,8}[0-9Kk]$`                                  | `12345678K`                              |',
      }),
    ),
    national_id: Type.Optional(
      Type.String({
        description:
          'National identification number. Required  when `bank_country` is `CO` and `profile_type` is `personal`, must specify Colombian Cédula de Ciudadanía.',
      }),
    ),
    phone: Type.Optional(
      Type.String({
        maxLength: 20,
        description:
          "The phone number of the counterparty in [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\n- For internal (Revolut) counterparties: the recipient's Revolut phone number used to look them up.\n- For external counterparties in CO, KR, and LK: the bank account phone number. Required when `bank_country` is `CO`, `KR`, or `LK`.\n\nCountry-specific formats:\n\n| Country | Format description          | Format          | Example         |\n|---------|-----------------------------|-----------------|-----------------|\n| **CO**  | `+57` followed by 10 digits | `^\\+?57\\d{10}$` | `+573001234567` |\n| **KR**  | `+82` followed by 10 digits | `^\\+?82\\d{10}$` | `+821012345678` |\n| **LK**  | `+94` followed by 10 digits | `^\\+?94\\d{10}$` | `+941234567890` |",
        examples: ['+573001234567'],
      }),
    ),
    business_registration_id: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'Company registration number. Required for business LK counterparties (`profile_type`: `business`).',
        examples: ['PV12345'],
      }),
    ),
  },
  { ref: 'CreateCounterpartyRequest' },
)

export type CreateCounterpartyRequest = Static<typeof CreateCounterpartyRequestSchema>

export const CreateLabelRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 100, description: 'The name for the new label.' }),
  },
  { ref: 'CreateLabelRequest' },
)

export type CreateLabelRequest = Static<typeof CreateLabelRequestSchema>

export const CreateLabelGroupRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 100,
      description: 'The name for the new label group.',
    }),
    labels: Type.Array(CreateLabelRequestSchema, {
      minItems: 1,
      maxItems: 200,
      description:
        'The labels to create in the new group.\n\nThe maximum number of labels you can create for a new group is 200.\nIf you need to add more, you can add them later by [creating new labels individually](https://developer.revolut.com/docs/api/business#create-label).',
    }),
  },
  { ref: 'CreateLabelGroupRequest' },
)

export type CreateLabelGroupRequest = Static<typeof CreateLabelGroupRequestSchema>

export const PaymentReceiverSchema = Type.Object(
  {
    counterparty_id: Type.String({
      format: 'uuid',
      description: 'The ID of the receiving counterparty.',
    }),
    account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "The ID of the receiving counterparty's account. Used for bank transfers.\n\nIf the counterparty has multiple payment methods available, use it to specify the account to which you want to send the money.",
      }),
    ),
    card_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "The ID of the receiving counterparty's card.\nUsed for card transfers.\n\nIf the counterparty has multiple payment methods available, use it to specify the card to which you want to send the money.",
      }),
    ),
  },
  {
    ref: 'PaymentReceiver',
    description:
      'The details of the transfer recipient.\n\nIf the counterparty has multiple payment methods available (e.g. 2 accounts, or 1 account and 1 card), you must specify the account (`account_id`) or card (`card_id`) to which you want to transfer the money.',
  },
)

export type PaymentReceiver = Static<typeof PaymentReceiverSchema>

export const TransferReasonCodeSchema = Type.String({
  ref: 'TransferReasonCode',
  description:
    'The reason code for the transaction. Transactions to certain countries and currencies might require you to provide a transfer reason. \nYou can check available reason codes with the [`GET /transfer-reasons` operation](https://developer.revolut.com/docs/api/business#get-transfer-reasons).\n\nIf a transfer reason is not required for the given currency and country, this field is ignored.',
  examples: ['property_rental'],
})

export type TransferReasonCode = Static<typeof TransferReasonCodeSchema>

export const PaymentRequestSchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description:
        'The ID of the account to pay from. \n\n:::note\nYou can specify only one account ID for multiple payments in the same payment draft.\n:::',
    }),
    receiver: PaymentReceiverSchema,
    amount: Type.Number({ exclusiveMinimum: 0, description: 'The amount of the payment.' }),
    currency: CurrencySchema,
    reference: Type.String({
      maxLength: 255,
      description:
        'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you.',
    }),
    charge_bearer: Type.Optional(
      Type.Union([Type.Literal('shared'), Type.Literal('debtor')], {
        description:
          'The party that should bear the transaction fees related to the selected transaction route if applied.\nPossible options are: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n\n:::note\n- This field is not supported for [bulk payments](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#use-cases).\n- Some transactions with fees might not support charge bearer selection.\n  If this is the case, the request will return an error.\n  To proceed with the default fee handling, remove this field from your request and try again.\n:::',
      }),
    ),
    transfer_reason_code: Type.Optional(TransferReasonCodeSchema),
  },
  { ref: 'PaymentRequest', description: 'The details of the draft payment.' },
)

export type PaymentRequest = Static<typeof PaymentRequestSchema>

export const CreatePaymentDraftRequestSchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'The title of the payment draft.' }),
    ),
    schedule_for: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
    payments: Type.Array(PaymentRequestSchema, {
      description: 'The details of the payment(s) to be made.',
    }),
  },
  { ref: 'CreatePaymentDraftRequest' },
)

export type CreatePaymentDraftRequest = Static<typeof CreatePaymentDraftRequestSchema>

export const CreatePaymentDraftResponseSchema = Type.Object(
  { id: Type.String({ description: 'The ID of the payment draft created.' }) },
  { ref: 'CreatePaymentDraftResponse' },
)

export type CreatePaymentDraftResponse = Static<typeof CreatePaymentDraftResponseSchema>

export const CreatePaymentDraftPaymentResponseSchema = Type.Object(
  { id: Type.String({ format: 'uuid', description: 'The ID of the payment added to the draft.' }) },
  { ref: 'CreatePaymentDraftPaymentResponse' },
)

export type CreatePaymentDraftPaymentResponse = Static<
  typeof CreatePaymentDraftPaymentResponseSchema
>

export const PayoutLinkCounterpartyNameSchema = Type.String({
  ref: 'PayoutLinkCounterpartyName',
  description: 'The name of the counterparty provided by the sender.',
  examples: ['John Smith'],
})

export type PayoutLinkCounterpartyName = Static<typeof PayoutLinkCounterpartyNameSchema>

export const PayoutLinkRequestIdSchema = Type.String({
  ref: 'PayoutLinkRequestId',
  description: 'The ID of the request, provided by the sender.',
  examples: ['5a7fcb46-4be4-47d4-a56f-27a2e5b78dd1'],
})

export type PayoutLinkRequestId = Static<typeof PayoutLinkRequestIdSchema>

export const PayoutLinkAccountIdSchema = Type.String({
  ref: 'PayoutLinkAccountId',
  format: 'uuid',
  description: "The ID of the sender's account.",
  examples: ['85f515e4-588f-4496-a6a5-a7615a193e6b'],
})

export type PayoutLinkAccountId = Static<typeof PayoutLinkAccountIdSchema>

export const PayoutLinkAmountSchema = Type.Number({
  ref: 'PayoutLinkAmount',
  description:
    'The amount of money to be transferred.\n\n:::note\nThe amount must be between £1 and £2,500, or equivalent in the selected currency.\n:::',
  examples: [105.6],
})

export type PayoutLinkAmount = Static<typeof PayoutLinkAmountSchema>

export const PayoutMethodSchema = Type.Union(
  [Type.Literal('revolut'), Type.Literal('bank_account'), Type.Literal('card')],
  {
    ref: 'PayoutMethod',
    description:
      'The payout method that the recipient can use to claim the payout.\n\n| Value | Description |\n| --- | --- |\n| **`revolut`** | Revolut peer-to-peer (P2P) transfer |\n| **`bank_account`** | External bank transfer |\n| **`card`** | Card transfer <br /> **Note:** <ul><li>This payout method is available in the UK and the EEA. </li><li>This payout method is not available in Sandbox.</li></ul> |',
  },
)

export type PayoutMethod = Static<typeof PayoutMethodSchema>

export const PayoutLinkPayoutMethodsSchema = Type.Array(PayoutMethodSchema, {
  ref: 'PayoutLinkPayoutMethods',
  description: 'The list of payout methods that the recipient can use to claim the payout.',
  examples: [['revolut', 'bank_account', 'card']],
})

export type PayoutLinkPayoutMethods = Static<typeof PayoutLinkPayoutMethodsSchema>

export const PayoutLinkExpiryPeriodSchema = Type.Optional(
  Type.String({
    ref: 'PayoutLinkExpiryPeriod',
    description:
      'The period after which the payout link expires if not claimed before, provided in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).\n\nThe default and maximum value is 7 days from the link creation.',
    examples: ['P3D'],
    default: 'P7D',
  }),
)

export type PayoutLinkExpiryPeriod = Static<typeof PayoutLinkExpiryPeriodSchema>

export const CreatePayoutLinkRequestSchema = Type.Object(
  {
    counterparty_name: PayoutLinkCounterpartyNameSchema,
    save_counterparty: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether to save the recipient as your counterparty upon link claim.\nIf `false` then the counterparty will not show up on your counterparties list, for example, when you retrieve your counterparties. \nHowever, you will still be able to retrieve this counterparty by its ID.\n\nIf you don't choose to save the counterparty on link creation, you can do it later from your transactions list in the Business app.",
        default: false,
      }),
    ),
    request_id: PayoutLinkRequestIdSchema,
    account_id: PayoutLinkAccountIdSchema,
    amount: PayoutLinkAmountSchema,
    currency: CurrencySchema,
    reference: Type.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The reference for the payout link.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you or the recipient.',
    }),
    payout_methods: Type.Optional(
      Type.Intersect([PayoutLinkPayoutMethodsSchema], { default: ['revolut', 'bank_account'] }),
    ),
    expiry_period: Type.Optional(PayoutLinkExpiryPeriodSchema),
    transfer_reason_code: Type.Optional(TransferReasonCodeSchema),
  },
  { ref: 'CreatePayoutLinkRequest' },
)

export type CreatePayoutLinkRequest = Static<typeof CreatePayoutLinkRequestSchema>

export const CreateTaxRateRequestSchema = Type.Intersect(
  [AccountingTaxRateSchema, Type.Any({ description: 'The tax rate to create.' })],
  { ref: 'CreateTaxRateRequest' },
)

export type CreateTaxRateRequest = Static<typeof CreateTaxRateRequestSchema>

export const UrlSchema = Type.String({
  ref: 'Url',
  format: 'uri',
  description:
    'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
})

export type Url = Static<typeof UrlSchema>

export const WebhookEventTypeSchema = Type.Union(
  [
    Type.Literal('TransactionCreated'),
    Type.Literal('TransactionStateChanged'),
    Type.Literal('PayoutLinkCreated'),
    Type.Literal('PayoutLinkStateChanged'),
  ],
  { ref: 'WebhookEventType', description: 'The type of the webhook event to subscribe to.' },
)

export type WebhookEventType = Static<typeof WebhookEventTypeSchema>

export const CreateWebhookRequestSchema = Type.Object(
  {
    url: UrlSchema,
    events: Type.Optional(
      Type.Array(WebhookEventTypeSchema, {
        description:
          "A list of event types to subscribe to.\nIf you don't provide it, you're automatically subscribed to the [default event types](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks#default-event-types).",
        default: ['TransactionCreated', 'TransactionStateChanged'],
      }),
    ),
  },
  { ref: 'CreateWebhookRequest' },
)

export type CreateWebhookRequest = Static<typeof CreateWebhookRequestSchema>

export const DepartmentSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The ID of the department.' }),
    name: Type.String({ maxLength: 100, description: 'The name of the department.' }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the department was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the department was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  },
  { ref: 'Department' },
)

export type Department = Static<typeof DepartmentSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Integer({ description: 'The error code.' }),
    message: Type.String({ description: 'The description of the error.' }),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorWithIdSchema = Type.Object(
  {
    error_id: Type.String({
      description: 'The ID of the specific error instance. Used for traceability.',
    }),
    code: Type.Integer({ description: 'The error code.' }),
    message: Type.String({ description: 'The description of the error.' }),
  },
  { ref: 'ErrorWithId' },
)

export type ErrorWithId = Static<typeof ErrorWithIdSchema>

export const ErrorWithStatusSchema = Type.Object(
  {
    status: Type.Integer({ description: 'The error code.' }),
    message: Type.String({ description: 'The description of the error.' }),
  },
  { ref: 'ErrorWithStatus', description: 'Error returning a status instead of code.' },
)

export type ErrorWithStatus = Static<typeof ErrorWithStatusSchema>

export const ErrorUnauthorizedSchema = ErrorWithStatusSchema

export type ErrorUnauthorized = Static<typeof ErrorUnauthorizedSchema>

export const ErrorUnprocessableEntitySchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ description: 'The error code.' })),
    message: Type.String({ description: 'The description of the error.' }),
  },
  {
    ref: 'ErrorUnprocessableEntity',
    description:
      'Unprocessable entity\n\nReturned, for example, when you try to modify a resource which is not a in state that would allow for modifications, e.g. a card invitation in state `failed`.',
  },
)

export type ErrorUnprocessableEntity = Static<typeof ErrorUnprocessableEntitySchema>

export const ExchangePartFromSchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description: 'The ID of the account to sell currency from.',
    }),
    currency: CurrencySchema,
    amount: Type.Optional(
      Type.Number({
        description: 'The amount of currency.\nSpecify **only** if you want to sell currency.',
      }),
    ),
  },
  { ref: 'ExchangePartFrom', description: 'The details of the currency to exchange from.' },
)

export type ExchangePartFrom = Static<typeof ExchangePartFromSchema>

export const ExchangePartToSchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description: 'The ID of the account to receive exchanged currency into.',
    }),
    currency: CurrencySchema,
    amount: Type.Optional(
      Type.Number({
        description: 'The amount of currency.\nSpecify **only** if you want to buy currency.',
      }),
    ),
  },
  { ref: 'ExchangePartTo', description: 'The details of the currency to exchange to.' },
)

export type ExchangePartTo = Static<typeof ExchangePartToSchema>

export const FeeSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'The fee amount.' })),
    currency: Type.Optional(CurrencySchema),
  },
  { ref: 'Fee' },
)

export type Fee = Static<typeof FeeSchema>

export const ExchangeRateResponseSchema = Type.Object(
  {
    from: AmountWithCurrencySchema,
    to: AmountWithCurrencySchema,
    rate: Type.Number({ description: 'The proposed exchange rate.' }),
    fee: FeeSchema,
    rate_date: Type.String({
      format: 'date-time',
      description:
        'The date of the proposed exchange rate in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  },
  { ref: 'ExchangeRateResponse' },
)

export type ExchangeRateResponse = Static<typeof ExchangeRateResponseSchema>

export const ExchangeReasonSchema = Type.Object(
  {
    code: Type.Union(
      [
        Type.Literal('business_expense_and_claims'),
        Type.Literal('fees_and_charges'),
        Type.Literal('fund_transfer_and_intracompany_payment'),
        Type.Literal('gifts_and_donations'),
        Type.Literal('government_services_and_tax'),
        Type.Literal('insurance'),
        Type.Literal('inventory'),
        Type.Literal('investment_dividend_and_interest'),
        Type.Literal('loan_and_loan_repayment'),
        Type.Literal('marketing'),
        Type.Literal('payment_for_goods_and_services'),
        Type.Literal('payroll'),
        Type.Literal('refund'),
        Type.Literal('rental_and_property'),
        Type.Literal('sales'),
        Type.Literal('service_provider_and_software'),
        Type.Literal('travel_and_transportation'),
        Type.Literal('utilities'),
      ],
      { description: 'Category code of the reason for the exchange.' },
    ),
    name: Type.String({ description: 'Category name of the reason for the exchange.' }),
  },
  { ref: 'ExchangeReason' },
)

export type ExchangeReason = Static<typeof ExchangeReasonSchema>

export const ExchangeReasonsSchema = Type.Array(ExchangeReasonSchema, {
  ref: 'ExchangeReasons',
  description: 'The list of available exchange reasons.',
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
})

export type ExchangeReasons = Static<typeof ExchangeReasonsSchema>

export const ExchangeReasonCodeSchema = Type.String({
  ref: 'ExchangeReasonCode',
  description:
    'The reason code for the exchange.\nDepending on the country and the amount of funds to be exchanged, you might be required to provide an exchange reason. \nYou can check available reason codes with the [`GET /exchange-reasons` operation](https://developer.revolut.com/docs/api/business#get-exchange-reasons).\n\nIf an exchange reason is not required, this field is ignored.',
  examples: ['fund_transfer_and_intracompany_payment'],
})

export type ExchangeReasonCode = Static<typeof ExchangeReasonCodeSchema>

export const ExchangeRequestSchema = Type.Object(
  {
    from: ExchangePartFromSchema,
    to: ExchangePartToSchema,
    reference: Type.Optional(
      Type.String({
        description:
          'The reference for the exchange transaction, provided by you.\nIt helps you to identify the transaction if you want to look it up later.',
      }),
    ),
    request_id: Type.String({
      maxLength: 40,
      description:
        'The ID of the request, provided by you.\nIt helps you identify the transaction in your system.\n\n:::warning\nTo ensure that an exchange transaction is not processed multiple times if there are network or system errors,\nthe same `request_id` should be used for requests related to the same transaction.\n:::',
    }),
    exchange_reason_code: Type.Optional(ExchangeReasonCodeSchema),
  },
  { ref: 'ExchangeRequest', description: 'The exchange information.' },
)

export type ExchangeRequest = Static<typeof ExchangeRequestSchema>

export const TransactionStateSchema = Type.Union(
  [
    Type.Literal('created'),
    Type.Literal('pending'),
    Type.Literal('completed'),
    Type.Literal('declined'),
    Type.Literal('failed'),
    Type.Literal('reverted'),
  ],
  {
    ref: 'TransactionState',
    description:
      "Indicates the transaction state.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | The transaction has been created and is either processed asynchronously or scheduled for a later time. |\n| **`pending`** | The transaction is pending until it's being processed. If the transfer is made between Revolut accounts, this state is skipped and the transaction is executed instantly. |\n| **`completed`** | The transaction was successful. |\n| **`declined`** | The transaction was unsuccessful. This can happen for a variety of reasons, for example, insufficient account balance, wrong receiver information, etc. |\n| **`failed`** | The transaction was unsuccessful. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc. |\n| **`reverted`** | The transaction was reverted. This can happen for a variety of reasons, for example, the receiver being inaccessible. |",
  },
)

export type TransactionState = Static<typeof TransactionStateSchema>

export const ExchangeResponseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'The ID of the created transaction.' }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the transaction. For money exchange, it is `exchange`.',
      }),
    ),
    reason_code: Type.Optional(
      Type.String({
        description:
          'The reason why the transaction was failed or declined.\n\nPresent only when the `state` parameter of the transaction is `declined` or `failed`.',
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
    state: Type.Optional(TransactionStateSchema),
  },
  { ref: 'ExchangeResponse' },
)

export type ExchangeResponse = Static<typeof ExchangeResponseSchema>

export const ExpenseStateSchema = Type.Union(
  [
    Type.Literal('missing_info'),
    Type.Literal('awaiting_review'),
    Type.Literal('rejected'),
    Type.Literal('pending_reimbursement'),
    Type.Literal('refund_requested'),
    Type.Literal('refunded'),
    Type.Literal('approved'),
    Type.Literal('reverted'),
  ],
  {
    ref: 'ExpenseState',
    description:
      "Indicates the state of the expense.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`missing_info`** | The expense is missing some required information. This is the initial state of the expense when it's first created. Once the missing information is provided, the expense is ready to be submitted. |\n| **`awaiting_review`** | The expense is awaiting approval before it can be completed. The approver can approve, reject, or request repayment for the expense. It is also possible for the submitter to undo the submission at this stage. |\n| **`rejected`** | The expense has been rejected by the approver. The expense submitter (typically, the payer) should fix the issue that was the reason for the rejection and resubmit the expense. |\n| **`pending_reimbursement`** | The reimbursement request has been approved, and the expense is awaiting reimbursement. This state is possible for reimbursements (transaction type = `External`). |\n| **`refund_requested`** | The expense has been rejected and repayment has been requested.* This state is possible for card transactions. It indicates that following the review, the approver rejected the expense and requested that it be paid back to the business account. This can happen, for example, if an employee accidentally makes a personal purchase with their business card. Once the money has been returned, the **admin** can mark this expense as repaid. |\n| **`refunded`** | The expense has been repaid.* This state indicates that the admin has marked the expense as repaid. |\n| **`approved`** | The expense has been approved and is now completed.* |\n| **`reverted`** | The expense has been reverted. This status indicates that the transaction related to the expense has been reverted. In such a case, the expense status is automatically set to `reverted`, and the expense is completed. This can happen, for example, when the transaction has been reverted by the merchant. |\n\n_*Additionally, if an admin has previously approved the expense, marked it as repaid/completed, or requested repayment, they can revert their decision.\nIn such a case, the expense goes back to the initial `missing_info` state._\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses#expense-state).",
  },
)

export type ExpenseState = Static<typeof ExpenseStateSchema>

export const ExpenseTransactionTypeSchema = Type.Union(
  [
    Type.Literal('atm'),
    Type.Literal('card_payment'),
    Type.Literal('fee'),
    Type.Literal('transfer'),
    Type.Literal('external'),
    Type.Literal('mileage_reimbursement'),
    Type.Literal('rev_payment'),
  ],
  {
    ref: 'ExpenseTransactionType',
    description:
      'The type of the [transaction](https://developer.revolut.com/docs/api/business#get-transaction) related to the expense.',
  },
)

export type ExpenseTransactionType = Static<typeof ExpenseTransactionTypeSchema>

export const LabelGroupSchema = Type.Array(
  Type.String({ description: 'The name of the selected label.', examples: ['HR'] }),
  {
    ref: 'LabelGroup',
    minItems: 1,
    maxItems: 1,
    description:
      'A label group with the selected label from that group.\n\nFor example, you might have a label group called **Department**, and the label you select from that group might be **HR**: `"Department": [ "HR" ]`.',
    examples: [['HR']],
  },
)

export type LabelGroup = Static<typeof LabelGroupSchema>

export const TaxRateSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The ID of the tax rate.' }),
    name: Type.String({ minLength: 1, maxLength: 20, description: 'The name of the tax.' }),
    percentage: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description:
          'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.',
      }),
    ),
  },
  {
    ref: 'TaxRate',
    description:
      'The [tax rate](https://developer.revolut.com/docs/api/business#delete-tax-rate) applied to the expense split.',
  },
)

export type TaxRate = Static<typeof TaxRateSchema>

export const ExpenseSplitSchema = Type.Object(
  {
    amount: Type.Object(
      { amount: Type.Optional(AmountSchema), currency: Type.Optional(CurrencySchema) },
      { description: 'The original amount of the expense split.' },
    ),
    category: CategorySchema,
    labels: Type.Record(Type.String(), LabelGroupSchema, {
      maxProperties: 5,
      description:
        ':::note\nThis field replaces the expense-level `labels` field, which is now deprecated.\nDuring the deprecation period, the labels are filled as follows:\n- For expenses created before the migration, the expense-level label is copied to all splits of the expense.\n- For new expenses, the labels are set at the split level, and the expense-level label is populated with the first label from the first split.\n:::\n\nThe [labels](https://developer.revolut.com/docs/api/business#delete-label) assigned to the split, organised in groups.\n\nYou can have up to 5 label groups, with max. 1 label per group.\nEach split can have a different set of labels.\n\nThe labels are provided as an object, where each key is the name of a label group, and each value is a single-element array containing the selected label from that group.\n\nThis field is always returned, but it can be an empty object (`{}`) when the split has no labels.',
      examples: [{ 'Office supplies': ['Photocopying'] }],
    }),
    tax_rate: TaxRateSchema,
  },
  { ref: 'ExpenseSplit' },
)

export type ExpenseSplit = Static<typeof ExpenseSplitSchema>

export const ExpenseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The ID of the expense.' }),
    state: ExpenseStateSchema,
    transaction_type: ExpenseTransactionTypeSchema,
    description: Type.Optional(Type.String({ description: 'The description of the expense.' })),
    submitted_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the expense was submitted in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the expense was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
    payer: Type.Optional(
      Type.String({
        description:
          'The name of the [team member](https://developer.revolut.com/docs/api/business#delete-team-member) who made the transaction, refund request, or ATM withdrawal, or the name of the business if the related transaction is of type `fee`.',
      }),
    ),
    merchant: Type.Optional(Type.String({ description: 'The name of the merchant.' })),
    transaction_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ID of the [transaction](https://developer.revolut.com/docs/api/business#get-transaction) related to the expense. Not available for transactions of type `external`.',
      }),
    ),
    expense_date: Type.String({
      format: 'date-time',
      description:
        "The expense data depends on the type of the expense and whether it has been completed.\n\nTypically, it's the date and time of the expense [transaction](https://developer.revolut.com/docs/api/business#get-transaction) in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n- If the transaction related to the expense is completed, it is the date and time of its completion ([`completed_at`](https://developer.revolut.com/docs/api/business#get-transaction#response)).\n- Otherwise, it is the date and time of its creation ([`created_at`](https://developer.revolut.com/docs/api/business#get-transaction#response)).\n\nFor reimbursements, it's the payment date provided in the reimbursement request.",
    }),
    labels: Type.Record(Type.String(), LabelGroupSchema, {
      maxProperties: 5,
      description:
        ':::warning [Deprecated]\nThis field is deprecated.\nLabels are now assigned per split and returned in `splits[].labels`.\nDuring the deprecation period, this field is still returned for backwards compatibility, and the labels are filled as follows:\n- For expenses created before the migration, the expense-level label is copied to all splits of the expense.\n- For new expenses, the labels are set at the split level, and the expense-level label is populated with the label from the first split.\nThis field will be removed in a future release.\n:::\n\nThe [labels](https://developer.revolut.com/docs/api/business#delete-label) added to the expense, organised in groups.\n\nYou can have up to 5 label groups, with max. 1 label per group.\n\nThe labels are provided as an object, where each key is the name of a label group, and each value is a single-element array containing the selected label from that group.\n\nThis field is always returned, but it can be an empty object (`{}`) if no label is assigned.',
      examples: [{ 'Office supplies': ['Photocopying'], Department: ['HR'] }],
      deprecated: true,
    }),
    splits: Type.Array(ExpenseSplitSchema, {
      description:
        'The splits of the expense.\n\nA single expense can be divided into multiple parts (splits), for example, to allocate different portions of the expense to different categories.',
    }),
    receipt_ids: Type.Array(Type.String({ format: 'uuid' }), {
      description: 'The IDs of the receipts related to the expense.',
    }),
    spent_amount: Type.Object(
      { amount: AmountSchema, currency: CurrencySchema },
      {
        description:
          'The expense amount in billed currency.\n\nIf the expense involves FX, this currency can differ from the currency of the splits.',
      },
    ),
  },
  { ref: 'Expense' },
)

export type Expense = Static<typeof ExpenseSchema>

export const ExpensesSchema = Type.Array(ExpenseSchema, { ref: 'Expenses' })

export type Expenses = Static<typeof ExpensesSchema>

export const IndicativeQuoteEstimatedArrivalSchema = Type.Object(
  {
    date: Type.String({
      format: 'date',
      description:
        'The estimated arrival date provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    speed: Type.Union(
      [
        Type.Literal('instant'),
        Type.Literal('in_seconds'),
        Type.Literal('today'),
        Type.Literal('tomorrow'),
        Type.Literal('by_date'),
      ],
      {
        description:
          'The expected speed of the transfer.\n\nPossible values are:\n| Value | Description |\n| --- | --- |\n| **`instant`** | The funds are expected to reach the recipient **immediately** after the transfer is created. |\n| **`in_seconds`** | The funds are expected to reach the recipient **within 5 minutes** after the transfer is created. |\n| **`today`** | The funds are expected to reach the recipient by the end of the **same day** the transfer is created. |\n| **`tomorrow`** | The funds are expected to reach the recipient by the end of the **day after** the transfer is created. |\n| **`by_date`** | The funds are expected to reach the recipient by the end of the **day specified** in the `date` parameter. |',
      },
    ),
  },
  {
    ref: 'IndicativeQuoteEstimatedArrival',
    description:
      'Estimated time and speed of funds arrival in relation to the current date and time.\nPresent if such information is available.',
  },
)

export type IndicativeQuoteEstimatedArrival = Static<typeof IndicativeQuoteEstimatedArrivalSchema>

export const SimpleFeeSchema = Type.Object(
  { amount: Type.Number({ description: 'Fee amount in major units.' }), currency: CurrencySchema },
  { ref: 'SimpleFee', description: 'A specific fee component.' },
)

export type SimpleFee = Static<typeof SimpleFeeSchema>

export const IndicativeQuoteFeeBreakdownSchema = Type.Object(
  { transfer_fee: Type.Optional(SimpleFeeSchema), exchange_fee: Type.Optional(SimpleFeeSchema) },
  {
    ref: 'IndicativeQuoteFeeBreakdown',
    description:
      'Breakdown of transfer and exchange fees.\n\nWhen the total `fee` is zero, this field is omitted from the response.',
  },
)

export type IndicativeQuoteFeeBreakdown = Static<typeof IndicativeQuoteFeeBreakdownSchema>

export const IndicativeQuoteFeeSchema = Type.Object(
  {
    amount: Type.Number({ description: 'Fee amount in major units.' }),
    currency: CurrencySchema,
    breakdown: Type.Optional(IndicativeQuoteFeeBreakdownSchema),
  },
  { ref: 'IndicativeQuoteFee', description: 'Details of the total fee for the transfer.' },
)

export type IndicativeQuoteFee = Static<typeof IndicativeQuoteFeeSchema>

export const IndicativeQuoteRequestSchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description: 'The ID of the account from which the transfer will be made.',
    }),
    receiver: PaymentReceiverSchema,
    amount: Type.Number({ description: 'The transfer amount in major units.' }),
    currency: CurrencySchema,
    charge_bearer: Type.Optional(ChargeBearerSchema),
    transfer_reason_code: Type.Optional(TransferReasonCodeSchema),
    exchange_reason_code: Type.Optional(ExchangeReasonCodeSchema),
  },
  { ref: 'IndicativeQuoteRequest', description: 'The request details for an indicative quote.' },
)

export type IndicativeQuoteRequest = Static<typeof IndicativeQuoteRequestSchema>

export const MoneySchema = Type.Object(
  { amount: Type.Number({ description: 'Amount in major units.' }), currency: CurrencySchema },
  { ref: 'Money', description: 'A monetary amount and its associated currency.' },
)

export type Money = Static<typeof MoneySchema>

export const IndicativeQuoteResponseSchema = Type.Object(
  {
    amount: MoneySchema,
    fee: IndicativeQuoteFeeSchema,
    estimated_total: MoneySchema,
    estimated_exchange_rate: Type.Optional(
      Type.String({
        description:
          'Exchange rate for the transfer.\n\nFor same-currency transfers, this field is omitted from the response.',
      }),
    ),
    estimated_amount_after_exchange: Type.Optional(MoneySchema),
    estimated_arrival: Type.Optional(IndicativeQuoteEstimatedArrivalSchema),
    warnings: Type.Optional(
      Type.Array(Type.Literal('volatile_fx_rate'), {
        description:
          'Potential warnings regarding the quote:\n\n| Value | Description |\n| --- | --- |\n| **`volatile_fx_rate`** | Returned when the specified FX rate is volatile. |',
      }),
    ),
  },
  {
    ref: 'IndicativeQuoteResponse',
    description: 'The expected processing attributes for a potential transfer.',
  },
)

export type IndicativeQuoteResponse = Static<typeof IndicativeQuoteResponseSchema>

export const LabelGroupResponseSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The unique ID of the label group.',
      readOnly: true,
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 100,
      description: 'The name of the label group.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the label group was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the label group was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
  },
  { ref: 'LabelGroupResponse' },
)

export type LabelGroupResponse = Static<typeof LabelGroupResponseSchema>

export const LabelResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The unique ID of the label.', readOnly: true }),
    name: Type.String({ minLength: 1, maxLength: 100, description: 'The name of the label.' }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the label was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the label was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
  },
  { ref: 'LabelResponse' },
)

export type LabelResponse = Static<typeof LabelResponseSchema>

export const PaymentStateSchema = Type.Union(
  [
    Type.Literal('CREATED'),
    Type.Literal('PENDING'),
    Type.Literal('COMPLETED'),
    Type.Literal('REVERTED'),
    Type.Literal('DECLINED'),
    Type.Literal('CANCELLED'),
    Type.Literal('FAILED'),
    Type.Literal('DELETED'),
  ],
  { ref: 'PaymentState', description: 'Indicates the state of the transaction.' },
)

export type PaymentState = Static<typeof PaymentStateSchema>

export const PaymentInfoSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description:
        'The ID of the payment.\n\nDo not confuse it with the [payment draft ID](https://developer.revolut.com/docs/api/business#get-payment-drafts#response) or [transaction ID](https://developer.revolut.com/docs/api/business#get-transaction).',
    }),
    amount: AmountWithCurrencySchema,
    currency: Type.Optional(CurrencySchema),
    account_id: Type.String({ format: 'uuid', description: 'The ID of the account to pay from.' }),
    receiver: Type.Optional(PaymentReceiverSchema),
    state: PaymentStateSchema,
    reason: Type.Optional(Type.String({ description: 'The reason for the current state.' })),
    error_message: Type.Optional(
      Type.String({ description: 'The description of the error message.' }),
    ),
    current_charge_options: Type.Object(
      {
        from: AmountWithCurrencySchema,
        to: AmountWithCurrencySchema,
        rate: Type.Optional(Type.String()),
        fee: Type.Optional(AmountWithCurrencySchema),
      },
      { description: 'The explanation of conversion process.' },
    ),
    reference: Type.Optional(Type.String({ description: 'The description of the transaction.' })),
    transfer_reason_code: Type.Optional(TransferReasonCodeSchema),
  },
  { ref: 'PaymentInfo', description: 'The details of the payment draft.' },
)

export type PaymentInfo = Static<typeof PaymentInfoSchema>

export const PaymentDraftResponseSchema = Type.Object(
  {
    scheduled_for: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the payment draft.' })),
    payments: Type.Array(PaymentInfoSchema, { description: 'The list of payments in the bulk.' }),
    source: Type.Optional(
      Type.Union(
        [
          Type.Literal('api'),
          Type.Literal('integration'),
          Type.Literal('email'),
          Type.Literal('business_app'),
        ],
        { description: 'The source from which the payment draft was created.' },
      ),
    ),
  },
  { ref: 'PaymentDraftResponse' },
)

export type PaymentDraftResponse = Static<typeof PaymentDraftResponseSchema>

export const PageTokenSchema = Type.String({
  ref: 'PageToken',
  description:
    'Cursor for the next page. \nUsed for pagination when the total number of results exceeds the maximum number per page.\n\nTo get the next page of results, make a new request and set `page_token` to the `next_page_token` value returned in the previous response.\nOmit this parameter to fetch the first page.\n:::note\nIf there are no more results to fetch, `next_page_token` is not returned in the response.\n:::',
  examples: ['MjAyNi0wMS0wMVQwOToxMzoxNS40MDZaN2RhNTFjZGY0LTZiYjctNDRkNi04OWU1LTc2OWEzZGYxZDc5ZA'],
})

export type PageToken = Static<typeof PageTokenSchema>

export const PaymentOrderInfoSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The ID of the payment draft.' }),
    scheduled_for: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the payment draft.' })),
    payments_count: Type.Integer({ description: 'The number of payments in the payment draft.' }),
    source: Type.Optional(
      Type.Union(
        [
          Type.Literal('api'),
          Type.Literal('integration'),
          Type.Literal('email'),
          Type.Literal('business_app'),
        ],
        { description: 'The source from which the payment draft was created.' },
      ),
    ),
  },
  { ref: 'PaymentOrderInfo', description: 'A list of payments.' },
)

export type PaymentOrderInfo = Static<typeof PaymentOrderInfoSchema>

export const PaymentDraftsResponseSchema = Type.Object(
  {
    payment_orders: Type.Array(PaymentOrderInfoSchema, {
      description: "The list of payment drafts that haven't been sent for processing.",
    }),
  },
  { ref: 'PaymentDraftsResponse' },
)

export type PaymentDraftsResponse = Static<typeof PaymentDraftsResponseSchema>

export const PaymentRequirementsRequestSchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description: 'The ID of the account from which the transfer will be made.',
    }),
    receiver: PaymentReceiverSchema,
  },
  {
    ref: 'PaymentRequirementsRequest',
    description: 'The request details to evaluate payment requirements.',
  },
)

export type PaymentRequirementsRequest = Static<typeof PaymentRequirementsRequestSchema>

export const PaymentRequirementsFieldRegexSchema = Type.Object(
  {
    pattern: Type.String({ description: 'The regex pattern the field value must match.' }),
    description: Type.String({
      description: 'A human-readable description of the regex constraint.',
    }),
  },
  { ref: 'PaymentRequirementsFieldRegex', description: 'Regular expression validation rules.' },
)

export type PaymentRequirementsFieldRegex = Static<typeof PaymentRequirementsFieldRegexSchema>

export const PaymentRequirementsFieldValidationSchema = Type.Object(
  {
    min_length: Type.Optional(
      Type.Integer({ description: 'The minimum allowed character length for the field value.' }),
    ),
    max_length: Type.Optional(
      Type.Integer({ description: 'The maximum allowed character length for the field value.' }),
    ),
    regex: Type.Optional(PaymentRequirementsFieldRegexSchema),
  },
  {
    ref: 'PaymentRequirementsFieldValidation',
    description: 'Validation rules applied to the field.',
  },
)

export type PaymentRequirementsFieldValidation = Static<
  typeof PaymentRequirementsFieldValidationSchema
>

export const PaymentRequirementsFieldOptionSchema = Type.Object(
  {
    value: Type.String({ description: 'The accepted value to be passed to the API.' }),
    default: Type.Optional(
      Type.Boolean({ description: 'Indicates the default option for the field if there is one.' }),
    ),
  },
  { ref: 'PaymentRequirementsFieldOption', description: 'An allowed value option for the field.' },
)

export type PaymentRequirementsFieldOption = Static<typeof PaymentRequirementsFieldOptionSchema>

export const PaymentRequirementsFieldSchema = Type.Object(
  {
    name: Type.String({
      description:
        'The name of the field to be provided in the [`/pay` endpoint](https://developer.revolut.com/docs/business#create-payment) request body.\nMatches the field names in the `/pay` endpoint exactly.\n\nE.g. `reference`, `charge_bearer`, `transfer_reason_code`, `exchange_reason_code`, `fiscal_code`.\n\nUniversally required fields (such as `amount`, `account_id`, `receiver`, and `request_id`) are always required and are intentionally excluded from this response.\nFor field descriptions, see the [`/pay` endpoint](https://developer.revolut.com/docs/business#create-payment) request body.',
    }),
    required: Type.Boolean({
      description: 'Indicates whether this field must be provided for the given transfer.',
    }),
    validation: Type.Optional(PaymentRequirementsFieldValidationSchema),
    options: Type.Optional(
      Type.Array(PaymentRequirementsFieldOptionSchema, {
        description:
          'A list of allowed values for the field (enum).\nIf provided, the field value must be one of these options.',
      }),
    ),
  },
  { ref: 'PaymentRequirementsField', description: 'Represents a contextual field and its rules.' },
)

export type PaymentRequirementsField = Static<typeof PaymentRequirementsFieldSchema>

export const PaymentRequirementsResponseSchema = Type.Object(
  {
    fields: Type.Array(PaymentRequirementsFieldSchema, {
      description:
        'A list of applicable and conditionally required fields for the specific payment context.',
    }),
  },
  {
    ref: 'PaymentRequirementsResponse',
    description: 'The response containing applicable payment fields and their validation rules.',
  },
)

export type PaymentRequirementsResponse = Static<typeof PaymentRequirementsResponseSchema>

export const PayoutLinkStateSchema = Type.Union(
  [
    Type.Literal('created'),
    Type.Literal('failed'),
    Type.Literal('awaiting'),
    Type.Literal('active'),
    Type.Literal('expired'),
    Type.Literal('cancelled'),
    Type.Literal('processing'),
    Type.Literal('processed'),
  ],
  {
    ref: 'PayoutLinkState',
    description:
      "The state that the payout link is in.\nPossible states are:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | The payout link has been created, but the amount has not yet been [blocked](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links#sender-link-generation). |\n| **`failed`** | The payout link couldn't be generated due to a failure during transaction booking. |\n| **`awaiting`** | The payout link is awaiting approval. |\n| **`active`** | The payout link can be redeemed. |\n| **`expired`** | The payout link cannot be redeemed because it wasn't claimed before its expiry date. |\n| **`cancelled`** | The payout link cannot be redeemed because it was cancelled. |\n| **`processing`** | The payout link has been redeemed and is being processed. |\n| **`processed`** | The payout link has been redeemed and the money has been transferred to the recipient. |",
  },
)

export type PayoutLinkState = Static<typeof PayoutLinkStateSchema>

export const PayoutLinkExpiryDateSchema = Type.Optional(
  Type.String({
    ref: 'PayoutLinkExpiryDate',
    format: 'date-time',
    description:
      "The date and time after which the payout link expires in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).\nIf the recipient doesn't claim the money before then, the payout link expires and is no longer available.\n\nThe default and maximum value is the date and time of creating the link + 7 days.",
    examples: ['2023‐07‐20T15:09:24Z'],
    default: 'now + 7 days',
  }),
)

export type PayoutLinkExpiryDate = Static<typeof PayoutLinkExpiryDateSchema>

export const PayoutLinkReferenceSchema = Type.String({
  ref: 'PayoutLinkReference',
  description: 'The reference for the payout transaction, provided by the sender.',
  examples: ['Rent'],
})

export type PayoutLinkReference = Static<typeof PayoutLinkReferenceSchema>

export const PayoutLinkInitialPropsSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The ID of the payout link.' }),
    state: PayoutLinkStateSchema,
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the payout link was created in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the payout link was last updated in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).',
    }),
    counterparty_name: PayoutLinkCounterpartyNameSchema,
    save_counterparty: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether you chose to save the recipient as your counterparty upon link claim. \nIf `false` then the counterparty will not show up on your counterparties list, for example, when you [retrieve your counterparties](https://developer.revolut.com/docs/api/business#get-counterparties). \nHowever, you can still [retrieve this counterparty by its ID](https://developer.revolut.com/docs/api/business#get-counterparty).\n\nIf you didn't choose to save the counterparty on link creation, you can still do it from your transactions list in the Business app.",
        default: false,
      }),
    ),
    request_id: PayoutLinkRequestIdSchema,
    expiry_date: Type.Optional(PayoutLinkExpiryDateSchema),
    payout_methods: PayoutLinkPayoutMethodsSchema,
    account_id: PayoutLinkAccountIdSchema,
    amount: PayoutLinkAmountSchema,
    currency: CurrencySchema,
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of the payout link. Returned only for active payout links.',
      }),
    ),
    reference: PayoutLinkReferenceSchema,
    transfer_reason_code: Type.Optional(TransferReasonCodeSchema),
  },
  { ref: 'PayoutLinkInitialProps' },
)

export type PayoutLinkInitialProps = Static<typeof PayoutLinkInitialPropsSchema>

export const PayoutLinkAdditionalPropsSchema = Type.Object(
  {
    counterparty_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "The ID of the counterparty created based on the recipient's details. \n\n:::note\nBy default, the newly created counterparty is hidden from your counterparties list. \n\nTo automatically save it when the link is claimed, pass the `save_counterparty` parameter set to `true`. \n\nAlternatively, you can add the recipient to your counterparties later from the list of transactions in the Business app.\n:::",
      }),
    ),
    transaction_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ID of the created transaction. Returned only if the payout has been claimed.',
      }),
    ),
    cancellation_reason: Type.Optional(
      Type.Literal('too_many_name_check_attempts', {
        description: 'The reason for which the payout link was cancelled.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'PayoutLinkAdditionalProps' },
)

export type PayoutLinkAdditionalProps = Static<typeof PayoutLinkAdditionalPropsSchema>

export const PayoutLinkSchema = Type.Intersect(
  [PayoutLinkInitialPropsSchema, PayoutLinkAdditionalPropsSchema],
  { ref: 'PayoutLink' },
)

export type PayoutLink = Static<typeof PayoutLinkSchema>

export const PayoutLinksSchema = Type.Array(PayoutLinkSchema, {
  ref: 'PayoutLinks',
  description: 'A list of payout links',
})

export type PayoutLinks = Static<typeof PayoutLinksSchema>

export const ResourceCreatedResponseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'The ID of the created resource.' }),
    ),
  },
  { ref: 'ResourceCreatedResponse', description: 'Successfully created resource.' },
)

export type ResourceCreatedResponse = Static<typeof ResourceCreatedResponseSchema>

export const RoleSchema = Type.Object(
  {
    id: Type.String({
      description: 'The ID of the role. This can be a UUID or other default role such as `OWNER`.',
    }),
    name: Type.String({ description: 'The name of the role.' }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the role was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the role was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  },
  { ref: 'Role' },
)

export type Role = Static<typeof RoleSchema>

export const TaxRateResponseSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The unique ID of the tax rate.',
      readOnly: true,
    }),
    name: Type.String({ minLength: 1, maxLength: 20, description: 'The name of the tax.' }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the tax rate was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the tax rate was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
    percentage: Type.Optional(
      Type.Number({
        minimum: -100,
        maximum: 100,
        description:
          'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.\n\n:::note\nYou cannot create negative tax rates manually. \nHowever, negative tax rates might be synced from your accounting software, if integrated. \n:::',
      }),
    ),
  },
  { ref: 'TaxRateResponse' },
)

export type TaxRateResponse = Static<typeof TaxRateResponseSchema>

export const TeamMemberStateSchema = Type.Union(
  [
    Type.Literal('created'),
    Type.Literal('confirmed'),
    Type.Literal('waiting'),
    Type.Literal('active'),
    Type.Literal('locked'),
    Type.Literal('disabled'),
  ],
  { ref: 'TeamMemberState', description: 'The state that the team member is in.' },
)

export type TeamMemberState = Static<typeof TeamMemberStateSchema>

export const TeamMemberSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The ID of the team member.' }),
    email: Type.String({ format: 'email', description: 'The email of the team member.' }),
    first_name: Type.Optional(Type.String({ description: "The team member's first name." })),
    last_name: Type.Optional(Type.String({ description: "The team member's last name." })),
    state: TeamMemberStateSchema,
    role_id: Type.String({
      description:
        "The ID of the team member's [role](https://developer.revolut.com/docs/api/business#get-roles). This can be a UUID or other default role such as `Owner`.",
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the team member was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the team member was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    department_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ID of the [department](https://developer.revolut.com/docs/api/business#get-departments) the team member is assigned to.',
      }),
    ),
    manager_id: Type.Optional(
      Type.String({ format: 'uuid', description: "The ID of the team member's manager." }),
    ),
  },
  { ref: 'TeamMember' },
)

export type TeamMember = Static<typeof TeamMemberSchema>

export const TransactionTypeSchema = Type.Union(
  [
    Type.Literal('atm'),
    Type.Literal('card_payment'),
    Type.Literal('card_refund'),
    Type.Literal('card_chargeback'),
    Type.Literal('card_credit'),
    Type.Literal('charge'),
    Type.Literal('charge_refund'),
    Type.Literal('exchange'),
    Type.Literal('transfer'),
    Type.Literal('loan'),
    Type.Literal('fee'),
    Type.Literal('refund'),
    Type.Literal('topup'),
    Type.Literal('topup_return'),
    Type.Literal('tax'),
    Type.Literal('tax_refund'),
    Type.Literal('rev_payment'),
  ],
  { ref: 'TransactionType', description: 'Indicates the transaction type.' },
)

export type TransactionType = Static<typeof TransactionTypeSchema>

export const TransactionMerchantSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'The ID of the merchant.' })),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the merchant. If `full_name` is available and merchant mapping applies, this is the cleaned, mapped name.',
        examples: ['Acme Corp.'],
      }),
    ),
    full_name: Type.Optional(
      Type.String({
        description: 'The original merchant name supplied by the card network.',
        examples: ['ACME*1234MN1HA2'],
      }),
    ),
    city: Type.Optional(Type.String({ description: 'The city of the merchant.' })),
    category_code: Type.Optional(
      Type.String({ description: 'The category code of the merchant.' }),
    ),
    country: Type.Optional(CountryCodeMerchantSchema),
  },
  {
    ref: 'TransactionMerchant',
    description: 'The information about the merchant (only for card transactions).',
  },
)

export type TransactionMerchant = Static<typeof TransactionMerchantSchema>

export const TransactionCounterpartyAccountTypeSchema = Type.Union(
  [Type.Literal('self'), Type.Literal('revolut'), Type.Literal('external')],
  { ref: 'TransactionCounterpartyAccountType', description: 'Indicates the type of the account.' },
)

export type TransactionCounterpartyAccountType = Static<
  typeof TransactionCounterpartyAccountTypeSchema
>

export const TransactionCounterpartySchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'The ID of the counterparty account.' }),
    ),
    account_type: TransactionCounterpartyAccountTypeSchema,
    id: Type.Optional(Type.String({ format: 'uuid', description: 'The ID of the counterparty.' })),
  },
  { ref: 'TransactionCounterparty' },
)

export type TransactionCounterparty = Static<typeof TransactionCounterpartySchema>

export const TransactionLegSchema = Type.Object(
  {
    leg_id: Type.String({ format: 'uuid', description: 'The ID of the leg.' }),
    amount: Type.Number({ description: 'The amount of the transaction.' }),
    fee: Type.Optional(Type.Number({ description: 'The amount of the transaction fee.' })),
    currency: CurrencySchema,
    bill_amount: Type.Optional(
      Type.Number({ description: 'The billing amount for cross-currency payments.' }),
    ),
    bill_currency: Type.Optional(CurrencySchema),
    account_id: Type.String({
      format: 'uuid',
      description: 'The ID of the account that the transaction is associated with.',
    }),
    counterparty: Type.Optional(TransactionCounterpartySchema),
    description: Type.Optional(Type.String({ description: 'The transaction leg purpose.' })),
    balance: Type.Optional(
      Type.Number({
        description: 'The total balance of the account that the transaction is associated with.',
      }),
    ),
  },
  {
    ref: 'TransactionLeg',
    description:
      'The legs of the transaction:\n- For transactions between your Revolut accounts, there can be 2 legs, for example, an internal transfer made out of the BGP account and into the EUR account.\n- For transactions in other cases, there is only 1 leg.',
  },
)

export type TransactionLeg = Static<typeof TransactionLegSchema>

export const TransactionCardSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'The ID of the card.' })),
    card_number: Type.Optional(Type.String({ description: 'The masked card number.' })),
    first_name: Type.Optional(Type.String({ description: 'The first name of the cardholder.' })),
    last_name: Type.Optional(Type.String({ description: 'The last name of the cardholder.' })),
    phone: Type.Optional(
      Type.String({
        description:
          'The phone number of the cardholder in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
      }),
    ),
    references: Type.Optional(
      Type.Array(CardReferenceSchema, {
        minItems: 1,
        maxItems: 5,
        description:
          'Card references ([`references`](https://developer.revolut.com/docs/api/business#get-card#response)).\n\n:::note\nThese are the references that were assigned to the card at the time the transaction was made.\nAny [update](https://developer.revolut.com/docs/api/business#update-card-references) to card references does not affect existing transactions.\n:::',
      }),
    ),
  },
  {
    ref: 'TransactionCard',
    description: 'The details of the card associated with the transaction.',
  },
)

export type TransactionCard = Static<typeof TransactionCardSchema>

export const TransactionSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the transaction.' }),
    type: TransactionTypeSchema,
    request_id: Type.Optional(
      Type.String({ description: 'The request ID that you provided previously.' }),
    ),
    state: TransactionStateSchema,
    reason_code: Type.Optional(
      Type.String({
        description: 'The reason code when the transaction `state` is `declined` or `failed`.',
      }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the transaction was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. \nThis is required when the transaction `state` is `completed`.',
      }),
    ),
    scheduled_for: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The scheduled date of the payment, if applicable.\nProvided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
    related_transaction_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ID of the original transaction to which this transaction is related. \nReturned, for example, when this transaction is a refund of the related transaction, or for transactions related to cashback.',
      }),
    ),
    merchant: Type.Optional(TransactionMerchantSchema),
    reference: Type.Optional(Type.String({ description: 'The payment reference.' })),
    legs: Type.Array(TransactionLegSchema, {
      description:
        'The legs of the transaction:\n- For transactions between your Revolut accounts, there can be 2 legs, for example, an internal transfer made out of the GBP account and into the EUR account.\n- For transactions in other cases, there is only 1 leg.',
    }),
    card: Type.Optional(TransactionCardSchema),
    auth_code: Type.Optional(
      Type.String({
        description:
          'The authorization code from the card network.\nReturned for card transactions when the authorization code is available.',
      }),
    ),
  },
  { ref: 'Transaction' },
)

export type Transaction = Static<typeof TransactionSchema>

export const TransactionsSchema = Type.Array(TransactionSchema, { ref: 'Transactions' })

export type Transactions = Static<typeof TransactionsSchema>

export const TransactionPaymentRequestSchema = Type.Object(
  {
    request_id: Type.String({
      maxLength: 40,
      description:
        'A unique identifier for the transaction, provided by you.  \nThis is used for idempotency to prevent duplicate payments. \nThere are no strict format requirements, but we recommend using UUID v4 values.\n\n:::tip[Retrying requests safely with idempotency]\nIf you do not receive a response (for example, due to a network error or timeout), you can safely retry the request using the same `request_id`. \n\nIf a transaction with the same `request_id` was already created, the API will not create a duplicate transaction.\n\n:::warning[Idempotency expiry]\nIdempotency checks apply only to transactions created **within the last 2 weeks**. \nReusing a `request_id` **after this period** may result in a **new transaction being created**.\n:::',
    }),
    account_id: Type.String({
      format: 'uuid',
      description: 'The ID of the account that you send the funds from.',
    }),
    receiver: PaymentReceiverSchema,
    amount: Type.Number({ description: 'The amount to transfer.' }),
    currency: CurrencySchema,
    reference: Type.Optional(
      Type.String({
        maxLength: 140,
        description:
          'The reference for the payment.\n\n- For **BRL**/**KRW**/**VND**/**COP**/**LKR**/**CLP**/**NPR** company transfers, and all **INR** transfers:\n          \n  This field must specify the commercial invoice number.\n\n- For other corridors:\n\n  A piece of text or number you provide to help identify what the payment relates to.\n  It can be used, for example, for reconciliation or tracking purposes.\n\n  You might include an invoice number, account or transaction ID, or any other reference meaningful to you.\n\nIf the provided reference is longer than 140 characters, it will be truncated.\nNote that some recipient banks might truncate the reference even further.',
      }),
    ),
    charge_bearer: Type.Optional(ChargeBearerSchema),
    transfer_reason_code: Type.Optional(TransferReasonCodeSchema),
    exchange_reason_code: Type.Optional(ExchangeReasonCodeSchema),
    fiscal_code: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]+$',
        maxLength: 50,
        description:
          "Fiscal code of the payer, required for payments to Romanian tax authority beneficiaries (counterparty BIC: `TREZROBUXXX`).\n\nThe business's own tax identification number (TIN) is attached automatically from the business profile.",
        examples: ['RO12345678'],
      }),
    ),
    name_validation_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The identifier returned by a preceding [account name validation (CoP)](https://developer.revolut.com/docs/api/business#validate-account-name) check.\n\nPass this to link the CoP check to the payment, preventing rate-limiting issues in regions like Romania, where CoP queries are limited to 3 per 24 hours without an initiated payment.',
        examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
      }),
    ),
  },
  { ref: 'TransactionPaymentRequest' },
)

export type TransactionPaymentRequest = Static<typeof TransactionPaymentRequestSchema>

export const TransferReasonSchema = Type.Object(
  {
    country: CountryCodeSchema,
    currency: CurrencySchema,
    code: Type.Union(
      [
        Type.Literal('advertising'),
        Type.Literal('advisor_fees'),
        Type.Literal('business_insurance'),
        Type.Literal('construction'),
        Type.Literal('delivery'),
        Type.Literal('education'),
        Type.Literal('family'),
        Type.Literal('fund_investment'),
        Type.Literal('goods'),
        Type.Literal('homesend'),
        Type.Literal('hotel'),
        Type.Literal('exports'),
        Type.Literal('insurance_claims'),
        Type.Literal('insurance_premium'),
        Type.Literal('loan_repayment'),
        Type.Literal('medical'),
        Type.Literal('office'),
        Type.Literal('other_fees'),
        Type.Literal('personal_transfer'),
        Type.Literal('property_purchase'),
        Type.Literal('property_rental'),
        Type.Literal('royalties'),
        Type.Literal('services'),
        Type.Literal('share_investment'),
        Type.Literal('tax'),
        Type.Literal('transfer'),
        Type.Literal('transportation'),
        Type.Literal('travel'),
        Type.Literal('utilities'),
      ],
      { description: 'Category name of the transfer reason.' },
    ),
    description: Type.String({ description: 'The description of the given transfer reason.' }),
  },
  { ref: 'TransferReason' },
)

export type TransferReason = Static<typeof TransferReasonSchema>

export const TransferReasonsSchema = Type.Array(TransferReasonSchema, { ref: 'TransferReasons' })

export type TransferReasons = Static<typeof TransferReasonsSchema>

export const TransferRequestSchema = Type.Object(
  {
    request_id: Type.String({
      maxLength: 40,
      description:
        'The ID of the request, provided by you.\nIt helps you identify the transaction in your system.\n\n:::warning\nTo ensure that a transfer is not processed multiple times if there are network or system errors,\nthe same `request_id` should be used for requests related to the same transfer.\n:::',
    }),
    source_account_id: Type.String({
      format: 'uuid',
      description: 'The ID of the source account that you transfer the funds from.',
    }),
    target_account_id: Type.String({
      format: 'uuid',
      description: 'The ID of the target account that you transfer the funds to.',
    }),
    amount: Type.Number({ description: 'The amount of the funds to be transferred.' }),
    currency: CurrencySchema,
    reference: Type.Optional(Type.String({ description: 'The reference for the funds transfer.' })),
  },
  {
    ref: 'TransferRequest',
    description: 'Transfer the funds between accounts of the business in the same currency.',
  },
)

export type TransferRequest = Static<typeof TransferRequestSchema>

export const TransferResponseSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the transaction created.' }),
    state: TransactionStateSchema,
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
  },
  { ref: 'TransferResponse' },
)

export type TransferResponse = Static<typeof TransferResponseSchema>

export const UpdateAccountingCategoryRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 60,
        description: 'The new full name for the accounting category.',
        examples: ['Work From Home equipment'],
      }),
    ),
    code: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'The new code name for the accounting category.',
        examples: ['WFH'],
      }),
    ),
    default_tax_rate_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ID of the new default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
        examples: ['f93f6c3e-bf95-4b58-bfcd-e642c4fc098e'],
      }),
    ),
  },
  {
    ref: 'UpdateAccountingCategoryRequest',
    minProperties: 1,
    description: 'The new settings for the accounting category.',
  },
)

export type UpdateAccountingCategoryRequest = Static<typeof UpdateAccountingCategoryRequestSchema>

export const UpdateDraftPaymentRequestSchema = Type.Object(
  {
    receiver: Type.Optional(PaymentReceiverSchema),
    amount: Type.Optional(
      Type.Number({ exclusiveMinimum: 0, description: 'The amount of the payment.' }),
    ),
    currency: Type.Optional(CurrencySchema),
    reference: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.',
      }),
    ),
    charge_bearer: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('shared'), Type.Literal('debtor')], {
          description:
            'The party that should bear the transaction fees related to the selected transaction route if applied.\n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |',
        }),
        Type.Null(),
      ]),
    ),
    transfer_reason_code: Type.Optional(TransferReasonCodeSchema),
  },
  {
    ref: 'UpdateDraftPaymentRequest',
    minProperties: 1,
    description: 'The updated details of a single payment in a payment draft.',
  },
)

export type UpdateDraftPaymentRequest = Static<typeof UpdateDraftPaymentRequestSchema>

export const UpdateLabelGroupRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 100,
      description: 'The new name for the label group.',
    }),
  },
  { ref: 'UpdateLabelGroupRequest', description: 'The new name for the label group.' },
)

export type UpdateLabelGroupRequest = Static<typeof UpdateLabelGroupRequestSchema>

export const UpdateLabelRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 100, description: 'The new name for the label.' }),
  },
  { ref: 'UpdateLabelRequest', description: 'The new name for the label.' },
)

export type UpdateLabelRequest = Static<typeof UpdateLabelRequestSchema>

export const UpdatePaymentDraftRequestSchema = Type.Object(
  {
    title: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The title of the payment draft. To clear the title, provide `null`.',
        }),
        Type.Null(),
      ]),
    ),
    schedule_for: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\n:::note\nThe date must be in the future.\n:::\n\nTo clear the scheduled date, provide `null`.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UpdatePaymentDraftRequest',
    minProperties: 1,
    description: 'The updated metadata of a payment draft.',
  },
)

export type UpdatePaymentDraftRequest = Static<typeof UpdatePaymentDraftRequestSchema>

export const UpdateTaxRateRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 20, description: 'The new name for the tax rate.' }),
    ),
  },
  {
    ref: 'UpdateTaxRateRequest',
    minProperties: 1,
    description: 'The new setting for the tax rate.',
  },
)

export type UpdateTaxRateRequest = Static<typeof UpdateTaxRateRequestSchema>

export const UpdateWebhookRequestSchema = Type.Object(
  {
    url: Type.Optional(UrlSchema),
    events: Type.Optional(
      Type.Array(WebhookEventTypeSchema, { description: 'A list of event types to subscribe to.' }),
    ),
  },
  { ref: 'UpdateWebhookRequest' },
)

export type UpdateWebhookRequest = Static<typeof UpdateWebhookRequestSchema>

export const AccountNameValidationIdSchema = Type.String({
  ref: 'AccountNameValidationId',
  format: 'uuid',
  description:
    'The unique identifier of a CoP (Confirmation of Payee) check.\n\nPass this as `name_validation_id` on a subsequent [`POST /pay`](https://developer.revolut.com/docs/api/business#create-payment) request to link the check to the payment.\nThis prevents rate-limiting issues in regions like Romania, where CoP queries are limited to 3 per 24 hours without an initiated payment.',
  examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
})

export type AccountNameValidationId = Static<typeof AccountNameValidationIdSchema>

export const ValidateAccountNameRequestSchema = Type.Any({ ref: 'ValidateAccountNameRequest' })

export type ValidateAccountNameRequest = Static<typeof ValidateAccountNameRequestSchema>

export const ValidateAccountNameRequestUKSchema = Type.Object(
  {
    account_no: Type.String({ description: 'The account number of the counterparty.' }),
    sort_code: Type.String({ description: "The sort code of the counterparty's account." }),
    company_name: Type.Optional(
      Type.String({
        description:
          'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
      }),
    ),
    individual_name: Type.Optional(
      Type.Object(
        {
          first_name: Type.String({ description: 'The first name of the recipient.' }),
          last_name: Type.String({ description: 'The last name of the recipient.' }),
        },
        {
          description:
            "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
        },
      ),
    ),
  },
  { ref: 'ValidateAccountNameRequestUK' },
)

export type ValidateAccountNameRequestUK = Static<typeof ValidateAccountNameRequestUKSchema>

export const ValidateAccountNameRequestAUSchema = Type.Object(
  {
    account_no: Type.String({ description: 'The account number of the counterparty.' }),
    bsb: Type.String({
      description:
        "The BSB (Bank-State-Branch) number for the counterparty's account.\nUsed to identify the bank and branch in Australia.",
    }),
    company_name: Type.Optional(
      Type.String({
        description:
          'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
      }),
    ),
    individual_name: Type.Optional(
      Type.Object(
        {
          first_name: Type.String({ description: 'The first name of the recipient.' }),
          last_name: Type.String({ description: 'The last name of the recipient.' }),
        },
        {
          description:
            "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
        },
      ),
    ),
  },
  { ref: 'ValidateAccountNameRequestAU' },
)

export type ValidateAccountNameRequestAU = Static<typeof ValidateAccountNameRequestAUSchema>

export const ValidateAccountNameRequestROSchema = Type.Object(
  {
    iban: Type.String({
      description: "The IBAN (International Bank Account Number) for the counterparty's account.",
    }),
    bic: Type.Optional(
      Type.String({
        description:
          "The BIC (Bank Identifier Code) for the counterparty's account.\nAlso known as the SWIFT code.\nThis value is optional. \nIt can be provided, for example, when the automatic BIC detection fails and the check is unsuccessful.",
      }),
    ),
    recipient_country: Type.String({
      pattern: '^[A-Z]{2}$',
      description:
        "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.\n\nFor RO CoP, the **possible value** is `RO`.",
      examples: ['RO'],
    }),
    recipient_currency: Type.String({
      pattern: '^[A-Z]{3}$',
      description:
        'The counterparty account’s currency, provided as a 3-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code.\n\nFor RO CoP, the **possible value** is `RON`.\n',
      examples: ['RON'],
    }),
    company_name: Type.Optional(
      Type.String({
        description:
          'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n\nⓘ Note that for [RO](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services), the name you provide helps identify the request, but is **not** used for the actual check.\nThe API simply returns the partially masked name associated with the IBAN for you to validate.\nTherefore, the returned name may differ from the one you provide.\n',
      }),
    ),
    individual_name: Type.Optional(
      Type.Object(
        {
          first_name: Type.String({ description: 'The first name of the recipient.' }),
          last_name: Type.String({ description: 'The last name of the recipient.' }),
        },
        {
          description:
            "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n\nⓘ Note that for [RO](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services), the name you provide helps identify the request, but is **not** used for the actual check.\nThe API simply returns the partially masked name associated with the IBAN for you to validate.\nTherefore, the returned name may differ from the one you provide.\n",
        },
      ),
    ),
  },
  { ref: 'ValidateAccountNameRequestRO' },
)

export type ValidateAccountNameRequestRO = Static<typeof ValidateAccountNameRequestROSchema>

export const ValidateAccountNameRequestEURSchema = Type.Object(
  {
    iban: Type.String({
      description: "The IBAN (International Bank Account Number) for the counterparty's account.",
    }),
    bic: Type.Optional(
      Type.String({
        description:
          "The BIC (Bank Identifier Code) for the counterparty's account.\nAlso known as the SWIFT code.\nIt can be provided, for example, when the automatic BIC detection fails and the check is unsuccessful.",
      }),
    ),
    recipient_country: Type.String({
      pattern: '^[A-Z]{2}$',
      description:
        "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.",
      examples: ['FR'],
    }),
    recipient_currency: Type.String({
      pattern: '^[A-Z]{3}$',
      description:
        'The counterparty account’s currency, provided as a 3-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code.\n\nFor VoP, the **possible value** is `EUR`.\n',
      examples: ['EUR'],
    }),
    company_name: Type.Optional(
      Type.String({
        description:
          'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
      }),
    ),
    individual_name: Type.Optional(
      Type.Object(
        {
          first_name: Type.String({ description: 'The first name of the recipient.' }),
          last_name: Type.String({ description: 'The last name of the recipient.' }),
        },
        {
          description:
            "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
        },
      ),
    ),
  },
  { ref: 'ValidateAccountNameRequestEUR' },
)

export type ValidateAccountNameRequestEUR = Static<typeof ValidateAccountNameRequestEURSchema>

export const ValidateAccountNameResponseSchema = Type.Any({ ref: 'ValidateAccountNameResponse' })

export type ValidateAccountNameResponse = Static<typeof ValidateAccountNameResponseSchema>

export const ValidateAccountNameResponseUKSchema = Type.Object(
  {
    result_code: Type.Union(
      [
        Type.Literal('matched'),
        Type.Literal('close_match'),
        Type.Literal('not_matched'),
        Type.Literal('cannot_be_checked'),
        Type.Literal('temporarily_unavailable'),
      ],
      {
        description:
          "The result of the check. \n\nPossible values for UK:\n\n| Result code       | Description |\n|-------------------|-------------|\n| **`matched`**     | The name and account type match the provided details. |\n| **`close_match`** | The name and/or account type are similar to the provided values: <ul><li>The name is a match, but the account type is incorrect. For example, an individual recipient's name was provided under `company_name`. The **actual account type** is returned.</li><li>The name is similar to the provided values. Account type is correct. The **actual name** is returned.</li><li>The name is similar to the provided values, and the account type is incorrect. The **actual values** are returned.</li></ul>The actual values are returned. |\n| **`not_matched`** | The name and account type don't match the provided values. |\n| **`cannot_be_checked`** | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
      },
    ),
    reason: Type.Optional(AccountNameValidationReasonUKSchema),
    company_name: Type.Optional(
      Type.String({
        description:
          'The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual full name is returned, otherwise, the name you provided is returned.',
      }),
    ),
    individual_name: Type.Optional(
      Type.Object(
        {
          first_name: Type.String({ description: 'The first name of the recipient.' }),
          last_name: Type.String({ description: 'The last name of the recipient.' }),
        },
        {
          description:
            'The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual first and last names are returned in full.',
        },
      ),
    ),
    name_validation_id: Type.Optional(AccountNameValidationIdSchema),
  },
  { ref: 'ValidateAccountNameResponseUK' },
)

export type ValidateAccountNameResponseUK = Static<typeof ValidateAccountNameResponseUKSchema>

export const ValidateAccountNameResponseAUSchema = Type.Object(
  {
    result_code: Type.Union(
      [
        Type.Literal('matched'),
        Type.Literal('close_match'),
        Type.Literal('not_matched'),
        Type.Literal('cannot_be_checked'),
        Type.Literal('temporarily_unavailable'),
      ],
      {
        description:
          "The result of the check. \n\nPossible values for AU:\n\n| Result code                        | Description |\n|------------------------------------|-------------|\n| **`matched`**                      | The name matches the provided details. For personal accounts, this also covers **close matches**, in which case the **actual name** is returned. |\n| **`close_match` (business account)** | The name is similar to the provided value. |\n| **`not_matched`**                  | The name doesn't match the provided values. |\n| **`cannot_be_checked`**            | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`**      | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
      },
    ),
    reason: Type.Optional(AccountNameValidationReasonAUSchema),
    company_name: Type.Optional(
      Type.String({
        description:
          "The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual full name is returned.\nOtherwise, the name you provided is returned.\n\n:::tip[Mismatched name type is corrected]\nThe mismatched name type in the request is corrected in the response.\nThis means that, for example, if an individual recipient's name was provided under `company_name`, in the response it is returned under `individual_name`.\n:::",
      }),
    ),
    individual_name: Type.Optional(
      Type.Object(
        {
          first_name: Type.String({ description: 'The first name of the recipient.' }),
          last_name: Type.String({ description: 'The last name of the recipient.' }),
        },
        {
          description:
            "The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual first and last names are returned.\nOtherwise, the name you provided is returned.\n\n:::tip[Mismatched name type is corrected]\nThe mismatched name type in the request is corrected in the response.\nThis means that, for example, if an individual recipient's name was provided under `company_name`, in the response it is returned under `individual_name`.\n:::",
        },
      ),
    ),
    name_validation_id: Type.Optional(AccountNameValidationIdSchema),
  },
  { ref: 'ValidateAccountNameResponseAU' },
)

export type ValidateAccountNameResponseAU = Static<typeof ValidateAccountNameResponseAUSchema>

export const ValidateAccountNameResponseROSchema = Type.Object(
  {
    result_code: Type.Union(
      [
        Type.Literal('matched'),
        Type.Literal('close_match'),
        Type.Literal('not_matched'),
        Type.Literal('cannot_be_checked'),
        Type.Literal('temporarily_unavailable'),
      ],
      {
        description:
          "The result of the check. \n\nFor RO CoP, the API **checks if an account exists for the provided IBAN**.\nPossible results are:\n\n| Result code                 | Description |\n|-----------------------------|-------------|\n| **`matched`**               | An account with the provided IBAN was found. When this status is returned, the API also returns a partial name of the account holder. Use this returned name to validate your recipient's details. |\n| **`cannot_be_checked`**     | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
      },
    ),
    reason: Type.Optional(AccountNameValidationReasonROSchema),
    company_name: Type.Optional(
      Type.String({
        description:
          "The **partially masked** name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\n:::warning[Name considerations]\n- The name you provide helps identify the request, but is not used for the actual check.\n  The API simply returns the partial name associated with the IBAN for you to validate.\n  Therefore, the **returned name may differ** from the one you provided.\n- **Mismatched name type is not corrected**.\n  This means that the name type in the response is returned as it was provided in the request.\n  For example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
        examples: ['Rodri**** SA'],
      }),
    ),
    individual_name: Type.Optional(
      Type.Object(
        {
          first_name: Type.String({
            description: 'The first name of the recipient.',
            examples: ['Alexandru'],
          }),
          last_name: Type.String({
            description: 'The initial of the last name of the recipient.',
            examples: ['I.'],
          }),
        },
        {
          description:
            "The partial name of the recipient when the account type is personal, that is, the first name and the last name's initial.\nProvided only if `company_name` is not specified.\n\n:::warning[Name considerations]\n- The name you provide helps identify the request, but is not used for the actual check.\n  The API simply returns the partial name associated with the IBAN for you to validate.\n  Therefore, the **returned name may differ** from the one you provided.\n- **Mismatched name type is not corrected**.\n  This means that the name type in the response is returned as it was provided in the request.\n  For example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
        },
      ),
    ),
    name_validation_id: Type.Optional(AccountNameValidationIdSchema),
  },
  { ref: 'ValidateAccountNameResponseRO' },
)

export type ValidateAccountNameResponseRO = Static<typeof ValidateAccountNameResponseROSchema>

export const ValidateAccountNameResponseEURSchema = Type.Object(
  {
    result_code: Type.Union(
      [
        Type.Literal('matched'),
        Type.Literal('close_match'),
        Type.Literal('not_matched'),
        Type.Literal('cannot_be_checked'),
        Type.Literal('temporarily_unavailable'),
      ],
      {
        description:
          "The result of the check. \n\nPossible values for EUR:\n\n| Result code                 | Description |\n|-----------------------------|-------------|\n| **`matched`**               | The name matches the provided details. |\n| **`close_match`**           | The recipient's name is similar to the provided value. The **actual name** is returned. |\n| **`not_matched`**           | The name and account type don't match the provided values. The **name provided in the request** is returned. |\n| **`cannot_be_checked`**     | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support VoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
      },
    ),
    reason: Type.Optional(AccountNameValidationReasonEURSchema),
    company_name: Type.Optional(
      Type.String({
        description:
          "The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual name is returned.\nOtherwise, the name you provided is returned.\n\n:::warning[Mismatched name type is not corrected]\nThe name type in the response is returned as it was provided in the request.\nFor example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
      }),
    ),
    individual_name: Type.Optional(
      Type.Object(
        {
          first_name: Type.String({ description: 'The first name of the recipient.' }),
          last_name: Type.String({ description: 'The last name of the recipient.' }),
        },
        {
          description:
            "The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual name is returned.\nOtherwise, the name you provided is returned.\n\n:::warning[Mismatched name type is not corrected]\nThe name type in the response is returned as it was provided in the request.\nFor example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
        },
      ),
    ),
    name_validation_id: Type.Optional(AccountNameValidationIdSchema),
  },
  { ref: 'ValidateAccountNameResponseEUR' },
)

export type ValidateAccountNameResponseEUR = Static<typeof ValidateAccountNameResponseEURSchema>

export const WebhookV1Schema = Type.Object(
  {
    url: Type.String({
      format: 'uri',
      description:
        'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
    }),
  },
  { ref: 'Webhook-v1' },
)

export type WebhookV1 = Static<typeof WebhookV1Schema>

export const WebhookV2BasicSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The ID of the webhook.' }),
    url: Type.String({
      format: 'uri',
      description:
        'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
    }),
    events: Type.Array(WebhookEventTypeSchema, {
      description: 'The list of event types that you are subscribed to.',
    }),
  },
  {
    ref: 'Webhook-v2-basic',
    examples: [
      {
        id: '6fc346be-5cb5-4c14-aadc-e8aba6a655d7',
        url: 'https://www.example.com/',
        events: ['TransactionCreated'],
      },
    ],
  },
)

export type WebhookV2Basic = Static<typeof WebhookV2BasicSchema>

export const WebhookV2Schema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The ID of the webhook.' }),
    url: Type.String({
      format: 'uri',
      description:
        'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
    }),
    events: Type.Array(WebhookEventTypeSchema, {
      description: 'The list of event types that you are subscribed to.',
    }),
    signing_secret: Type.String({ description: 'The signing secret for the webhook.' }),
  },
  {
    ref: 'Webhook-v2',
    examples: [
      {
        id: '6fc346be-5cb5-4c14-aadc-e8aba6a655d7',
        url: 'https://www.example.com/',
        events: ['TransactionCreated'],
        signing_secret: 'wsk_4jETWMz1g1b37gCONjNp84t2KSSIT7dK',
      },
    ],
  },
)

export type WebhookV2 = Static<typeof WebhookV2Schema>

export const WebhooksSchema = Type.Array(WebhookV2BasicSchema, { ref: 'Webhooks' })

export type Webhooks = Static<typeof WebhooksSchema>

export const WebhookEventSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The ID of the webhook event.' }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the event was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The date and time the event was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    webhook_id: Type.String({
      format: 'uuid',
      description: 'The ID of the webhook for which the event failed.',
    }),
    webhook_url: Type.String({
      format: 'uri',
      description:
        'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
    }),
    payload: Type.Object({}, { description: 'The details of the failed event.' }),
    last_sent_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the last attempt at the event delivery occurred in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
  },
  { ref: 'WebhookEvent', description: 'A webhook event' },
)

export type WebhookEvent = Static<typeof WebhookEventSchema>

export const WebhookEventsSchema = Type.Array(WebhookEventSchema, { ref: 'WebhookEvents' })

export type WebhookEvents = Static<typeof WebhookEventsSchema>

export const WebhookSigningSecretRotateRequestSchema = Type.Object(
  {
    expiration_period: Type.Optional(
      Type.String({
        description:
          'The expiration period for the signing secret in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations). If set, when you rotate the secret, it continues to be valid until the expiration period has passed. Otherwise, on rotation, the secret is invalidated immediately. The maximum value is 7 days.',
        examples: ['PT5H30M'],
        default: 'P0D',
      }),
    ),
  },
  { ref: 'WebhookSigningSecretRotateRequest' },
)

export type WebhookSigningSecretRotateRequest = Static<
  typeof WebhookSigningSecretRotateRequestSchema
>

export const AnalyticsAggregationCycleSchema = Type.Union(
  [
    Type.Literal('day'),
    Type.Literal('week'),
    Type.Literal('month'),
    Type.Literal('quarter'),
    Type.Literal('year'),
  ],
  {
    ref: 'AnalyticsAggregationCycle',
    description:
      'The length of the interval that each returned data point covers, for example `month` returns one data point per month in the requested period.',
    examples: ['month'],
  },
)

export type AnalyticsAggregationCycle = Static<typeof AnalyticsAggregationCycleSchema>

export const AnalyticsAssetTypeSchema = Type.Union(
  [
    Type.Literal('cash'),
    Type.Literal('savings_deposits'),
    Type.Literal('savings_mmf'),
    Type.Literal('merchant'),
    Type.Literal('crypto'),
  ],
  {
    ref: 'AnalyticsAssetType',
    description:
      "The type of the asset contributing to the total wealth:\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Funds in the business's cash accounts. |\n| **`savings_deposits`** | Funds in savings accounts and deposits. |\n| **`savings_mmf`** | Funds in savings money market funds. |\n| **`merchant`** | Funds held with merchants. |\n| **`crypto`** | Cryptocurrency holdings. |",
    examples: ['cash'],
  },
)

export type AnalyticsAssetType = Static<typeof AnalyticsAssetTypeSchema>

export const AnalyticsAssetGroupSchema = Type.Union(
  [Type.Literal('cash'), Type.Literal('treasury'), Type.Literal('merchant')],
  {
    ref: 'AnalyticsAssetGroup',
    description:
      'A group of asset types:\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Cash accounts. |\n| **`treasury`** | Combines `savings_deposits`, `savings_mmf`, and `crypto`. |\n| **`merchant`** | Merchant balances. |',
    examples: ['treasury'],
  },
)

export type AnalyticsAssetGroup = Static<typeof AnalyticsAssetGroupSchema>

export const AnalyticsCurrencySchema = Type.String({
  ref: 'AnalyticsCurrency',
  pattern: '^[A-Z]{3}$',
  description:
    'The currency of the amount, provided as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code or a standard cryptocurrency code such as `BTC` or `ETH`.',
  examples: ['GBP'],
})

export type AnalyticsCurrency = Static<typeof AnalyticsCurrencySchema>

export const AnalyticsMoneySchema = Type.Object(
  {
    amount: Type.String({
      pattern: '^-?\\d+(\\.\\d+)?$',
      description: 'The monetary amount as a decimal string.',
      examples: ['1099.72'],
    }),
    currency: AnalyticsCurrencySchema,
  },
  { ref: 'AnalyticsMoney', description: 'A monetary amount and the currency it is expressed in.' },
)

export type AnalyticsMoney = Static<typeof AnalyticsMoneySchema>

export const AnalyticsTransactionTypeSchema = Type.String({
  ref: 'AnalyticsTransactionType',
  description:
    'The transaction type. For example:\n\n| Transaction direction | Example values |\n| --------------------- | -------------- |\n| Money in | `cashback`, `refund`, `card_refund`, `topup`, `merchant_withdrawal`, `reward`, `rev_payment_refund` |\n| Money out | `atm`, `fee`, `physical_card`, `rev_payment`, `tax`, `virtual_card` |\n| Either direction | `transfer`, `other` |\n\nNew transaction types may be added.',
  examples: ['topup'],
})

export type AnalyticsTransactionType = Static<typeof AnalyticsTransactionTypeSchema>

export const AnalyticsTransactionTypesSchema = Type.Array(AnalyticsTransactionTypeSchema, {
  ref: 'AnalyticsTransactionTypes',
  maxItems: 100,
  description: 'Restricts the analytics to transactions of the given types.',
  examples: [['topup', 'transfer']],
})

export type AnalyticsTransactionTypes = Static<typeof AnalyticsTransactionTypesSchema>

export const AnalyticsPageTokenSchema = Type.String({
  ref: 'AnalyticsPageToken',
  maxLength: 4096,
  description:
    'An opaque cursor taken from `next_page_token` in a previous response.\nOmit it to retrieve the first page.',
  examples: ['eyJvZmZzZXQiOjJ9'],
})

export type AnalyticsPageToken = Static<typeof AnalyticsPageTokenSchema>

export const AnalyticsLimitSchema = Type.Optional(
  Type.Integer({
    ref: 'AnalyticsLimit',
    minimum: 1,
    maximum: 500,
    description: 'The maximum number of rows to return per page.',
    examples: [20],
    default: 100,
  }),
)

export type AnalyticsLimit = Static<typeof AnalyticsLimitSchema>

export const AnalyticsReportingPeriodStartSchema = Type.String({
  ref: 'AnalyticsReportingPeriodStart',
  format: 'date',
  description:
    "The start date of the reporting period (inclusive).\nInterpreted in the business's timezone.\nCannot be in the future.",
  examples: ['2025-01-01'],
})

export type AnalyticsReportingPeriodStart = Static<typeof AnalyticsReportingPeriodStartSchema>

export const AnalyticsReportingPeriodEndSchema = Type.String({
  ref: 'AnalyticsReportingPeriodEnd',
  format: 'date',
  description:
    "The end date of the reporting period (exclusive).\nInterpreted in the business's timezone.\nMust be 1-365 days after `from`.\nCannot be in the future.\nFor example, to cover all of January 2025, set the dates as follows: `from` -> `2025-01-01`, `to` -> `2025-02-01`.",
  examples: ['2025-02-01'],
})

export type AnalyticsReportingPeriodEnd = Static<typeof AnalyticsReportingPeriodEndSchema>

export const AnalyticsAccountIdsSchema = Type.Array(
  Type.String({
    format: 'uuid',
    description: '**Array item:** The ID of an account to include in the analytics.',
  }),
  {
    ref: 'AnalyticsAccountIds',
    maxItems: 100,
    description:
      'Restricts the analytics to transactions on the given accounts. If not provided, the analytics cover all accounts of the business.',
    examples: [['9d2b4c1e-7a34-4f5a-9b0c-1e6f8a7b2c3d', 'b3d9e7f1-4c2a-4b8e-9d5f-6a7b8c9d0e1f']],
  },
)

export type AnalyticsAccountIds = Static<typeof AnalyticsAccountIdsSchema>

export const AnalyticsCurrenciesSchema = Type.Array(AnalyticsCurrencySchema, {
  ref: 'AnalyticsCurrencies',
  maxItems: 100,
  description: 'Restricts the analytics to transactions in the given currencies.',
  examples: [['GBP', 'EUR']],
})

export type AnalyticsCurrencies = Static<typeof AnalyticsCurrenciesSchema>

export const AnalyticsMerchantIdsSchema = Type.Array(
  Type.String({
    format: 'uuid',
    description: '**Array item:** The ID of a merchant to include in the analytics.',
  }),
  {
    ref: 'AnalyticsMerchantIds',
    maxItems: 100,
    description: 'Restricts the analytics to transactions made with the given merchants.',
    examples: [['5e8a9f2b-3c1d-4e6f-8a7b-2c3d4e5f6a7b']],
  },
)

export type AnalyticsMerchantIds = Static<typeof AnalyticsMerchantIdsSchema>

export const AnalyticsBrandIdsSchema = Type.Array(
  Type.String({
    format: 'uuid',
    description: '**Array item:** The ID of a brand to include in the analytics.',
  }),
  {
    ref: 'AnalyticsBrandIds',
    maxItems: 100,
    description:
      'Restricts the analytics to transactions made with the given brands.\nA brand groups multiple merchants.\nFor example, `Amazon UK` and `Amazon PL` are merchants, and `Amazon` is their brand.',
    examples: [['1f2e3d4c-5b6a-4c9d-8e7f-6a5b4c3d2e1f']],
  },
)

export type AnalyticsBrandIds = Static<typeof AnalyticsBrandIdsSchema>

export const AnalyticsSpendProgramIdsSchema = Type.Array(
  Type.String({
    format: 'uuid',
    description: '**Array item:** The ID of a spend program to include in the analytics.',
  }),
  {
    ref: 'AnalyticsSpendProgramIds',
    maxItems: 100,
    description: 'Restricts the analytics to transactions made under the given spend programs.',
    examples: [['a1b2c3d4-e5f6-4789-aabb-001122334455', 'b2c3d4e5-f6a7-4898-9abb-112233445566']],
  },
)

export type AnalyticsSpendProgramIds = Static<typeof AnalyticsSpendProgramIdsSchema>

export const AnalyticsTeamMemberIdsSchema = Type.Array(
  Type.String({
    format: 'uuid',
    description: '**Array item:** The ID of a team member to include in the analytics.',
  }),
  {
    ref: 'AnalyticsTeamMemberIds',
    maxItems: 100,
    description: 'Restricts the analytics to transactions made by the given team members.',
    examples: [['77c3e5a1-9b8d-4f2e-a6c4-3d5e7f9a1b2c', '88d4f6b2-0c9e-4039-b7d5-4e6f80a2c3d4']],
  },
)

export type AnalyticsTeamMemberIds = Static<typeof AnalyticsTeamMemberIdsSchema>

export const AnalyticsMerchantCategoriesSchema = Type.Array(
  Type.String({
    description: '**Array item:** A merchant category to include in the analytics.',
    examples: ['food'],
  }),
  {
    ref: 'AnalyticsMerchantCategories',
    maxItems: 100,
    description: 'Restricts the analytics to transactions with merchants in the given categories.',
    examples: [['food', 'software']],
  },
)

export type AnalyticsMerchantCategories = Static<typeof AnalyticsMerchantCategoriesSchema>

export const AnalyticsMerchantCountriesSchema = Type.Array(
  Type.String({
    pattern: '^[A-Z]{2}$',
    description:
      '**Array item:** The country of a merchant to include in the analytics, an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
    examples: ['GB'],
  }),
  {
    ref: 'AnalyticsMerchantCountries',
    maxItems: 100,
    description: 'Restricts the analytics to transactions with merchants in the given countries.',
    examples: [['GB', 'US']],
  },
)

export type AnalyticsMerchantCountries = Static<typeof AnalyticsMerchantCountriesSchema>

export const AnalyticsSpendingFilterSchema = Type.Object(
  {
    account_id: Type.Optional(AnalyticsAccountIdsSchema),
    merchant_id: Type.Optional(AnalyticsMerchantIdsSchema),
    brand_id: Type.Optional(AnalyticsBrandIdsSchema),
    spend_program_id: Type.Optional(AnalyticsSpendProgramIdsSchema),
    team_member_id: Type.Optional(AnalyticsTeamMemberIdsSchema),
    currency: Type.Optional(AnalyticsCurrenciesSchema),
    merchant_category: Type.Optional(AnalyticsMerchantCategoriesSchema),
    merchant_country: Type.Optional(AnalyticsMerchantCountriesSchema),
    transaction_type: Type.Optional(AnalyticsTransactionTypesSchema),
  },
  { ref: 'AnalyticsSpendingFilter', description: 'Filters for the spending report.' },
)

export type AnalyticsSpendingFilter = Static<typeof AnalyticsSpendingFilterSchema>

export const AnalyticsSpendingSearchRequestSchema = Type.Object(
  {
    from: AnalyticsReportingPeriodStartSchema,
    to: AnalyticsReportingPeriodEndSchema,
    aggregation_cycle: AnalyticsAggregationCycleSchema,
    filter: Type.Optional(AnalyticsSpendingFilterSchema),
  },
  { ref: 'AnalyticsSpendingSearchRequest' },
)

export type AnalyticsSpendingSearchRequest = Static<typeof AnalyticsSpendingSearchRequestSchema>

export const AnalyticsSpendingBreakdownSearchRequestSchema = Type.Object(
  {
    from: AnalyticsReportingPeriodStartSchema,
    to: AnalyticsReportingPeriodEndSchema,
    dimension: Type.Union(
      [
        Type.Literal('transaction_type'),
        Type.Literal('merchant_category'),
        Type.Literal('merchant_country'),
        Type.Literal('merchant_group'),
        Type.Literal('team_member'),
        Type.Literal('currency'),
        Type.Literal('spend_program'),
      ],
      { description: 'The dimension to group spending by.', examples: ['merchant_category'] },
    ),
    filter: Type.Optional(AnalyticsSpendingFilterSchema),
    limit: Type.Optional(AnalyticsLimitSchema),
    page_token: Type.Optional(AnalyticsPageTokenSchema),
  },
  { ref: 'AnalyticsSpendingBreakdownSearchRequest' },
)

export type AnalyticsSpendingBreakdownSearchRequest = Static<
  typeof AnalyticsSpendingBreakdownSearchRequestSchema
>

export const AnalyticsIncomeFilterSchema = Type.Object(
  {
    account_id: Type.Optional(AnalyticsAccountIdsSchema),
    currency: Type.Optional(AnalyticsCurrenciesSchema),
    transaction_type: Type.Optional(AnalyticsTransactionTypesSchema),
  },
  { ref: 'AnalyticsIncomeFilter', description: 'Filters for the income report.' },
)

export type AnalyticsIncomeFilter = Static<typeof AnalyticsIncomeFilterSchema>

export const AnalyticsIncomeSearchRequestSchema = Type.Object(
  {
    from: AnalyticsReportingPeriodStartSchema,
    to: AnalyticsReportingPeriodEndSchema,
    aggregation_cycle: AnalyticsAggregationCycleSchema,
    filter: Type.Optional(AnalyticsIncomeFilterSchema),
  },
  { ref: 'AnalyticsIncomeSearchRequest' },
)

export type AnalyticsIncomeSearchRequest = Static<typeof AnalyticsIncomeSearchRequestSchema>

export const AnalyticsIncomeBreakdownSearchRequestSchema = Type.Object(
  {
    from: AnalyticsReportingPeriodStartSchema,
    to: AnalyticsReportingPeriodEndSchema,
    dimension: Type.Union([Type.Literal('transaction_type'), Type.Literal('currency')], {
      description: 'The dimension to group income by.',
      examples: ['transaction_type'],
    }),
    filter: Type.Optional(AnalyticsIncomeFilterSchema),
    limit: Type.Optional(AnalyticsLimitSchema),
    page_token: Type.Optional(AnalyticsPageTokenSchema),
  },
  { ref: 'AnalyticsIncomeBreakdownSearchRequest' },
)

export type AnalyticsIncomeBreakdownSearchRequest = Static<
  typeof AnalyticsIncomeBreakdownSearchRequestSchema
>

export const AnalyticsCashflowFilterSchema = Type.Object(
  { account_id: Type.Optional(AnalyticsAccountIdsSchema) },
  { ref: 'AnalyticsCashflowFilter', description: 'Filters for the cashflow report.' },
)

export type AnalyticsCashflowFilter = Static<typeof AnalyticsCashflowFilterSchema>

export const AnalyticsCashflowSearchRequestSchema = Type.Object(
  {
    from: AnalyticsReportingPeriodStartSchema,
    to: AnalyticsReportingPeriodEndSchema,
    aggregation_cycle: AnalyticsAggregationCycleSchema,
    filter: Type.Optional(AnalyticsCashflowFilterSchema),
  },
  { ref: 'AnalyticsCashflowSearchRequest' },
)

export type AnalyticsCashflowSearchRequest = Static<typeof AnalyticsCashflowSearchRequestSchema>

export const AnalyticsTotalWealthFilterSchema = Type.Object(
  {
    asset_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('cash'),
          Type.Literal('savings_deposits'),
          Type.Literal('savings_mmf'),
          Type.Literal('merchant'),
          Type.Literal('crypto'),
        ],
        {
          description:
            "Restricts the report to the given asset type.\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Funds in the business's cash accounts. |\n| **`savings_deposits`** | Funds in savings accounts and deposits. |\n| **`savings_mmf`** | Funds in savings money market funds. |\n| **`merchant`** | Funds held with merchants. |\n| **`crypto`** | Cryptocurrency holdings. |\n\nOmit it to include all asset types.",
          examples: ['crypto'],
        },
      ),
    ),
  },
  { ref: 'AnalyticsTotalWealthFilter', description: 'Filters for the total wealth report.' },
)

export type AnalyticsTotalWealthFilter = Static<typeof AnalyticsTotalWealthFilterSchema>

export const AnalyticsTotalWealthSearchRequestSchema = Type.Object(
  {
    from: AnalyticsReportingPeriodStartSchema,
    to: AnalyticsReportingPeriodEndSchema,
    filter: Type.Optional(AnalyticsTotalWealthFilterSchema),
  },
  { ref: 'AnalyticsTotalWealthSearchRequest' },
)

export type AnalyticsTotalWealthSearchRequest = Static<
  typeof AnalyticsTotalWealthSearchRequestSchema
>

export const AnalyticsTotalWealthBreakdownSearchRequestSchema = Type.Object(
  {
    from: AnalyticsReportingPeriodStartSchema,
    to: AnalyticsReportingPeriodEndSchema,
    dimension: Type.Union([Type.Literal('asset_type'), Type.Literal('asset_group')], {
      description:
        'The dimension to group wealth by:\n\n| Dimension value | Example groupings |\n| --- | --- |\n| **`asset_type`** | `cash`, `savings_deposits`, `savings_mmf`, `merchant`, `crypto` |\n| **`asset_group`** | `cash`, `treasury`, `merchant` |',
      examples: ['asset_type'],
    }),
  },
  { ref: 'AnalyticsTotalWealthBreakdownSearchRequest' },
)

export type AnalyticsTotalWealthBreakdownSearchRequest = Static<
  typeof AnalyticsTotalWealthBreakdownSearchRequestSchema
>

export const AnalyticsTimeSeriesDataPointSchema = Type.Object(
  {
    from: Type.String({
      format: 'date',
      description:
        "The start date of this data point (inclusive). Interpreted in the business's timezone.",
      examples: ['2025-08-01'],
    }),
    to: Type.String({
      format: 'date',
      description:
        "The end date of this data point (exclusive). Interpreted in the business's timezone.",
      examples: ['2025-08-02'],
    }),
    total: AnalyticsMoneySchema,
  },
  { ref: 'AnalyticsTimeSeriesDataPoint', description: 'A single data point of a time series.' },
)

export type AnalyticsTimeSeriesDataPoint = Static<typeof AnalyticsTimeSeriesDataPointSchema>

export const AnalyticsSpendingSearchResponseSchema = Type.Object(
  {
    total: AnalyticsMoneySchema,
    data_points: Type.Array(AnalyticsTimeSeriesDataPointSchema, {
      description: 'Data points for the requested aggregation cycle.',
    }),
  },
  {
    ref: 'AnalyticsSpendingSearchResponse',
    description: 'A spending time series report with the period total.',
  },
)

export type AnalyticsSpendingSearchResponse = Static<typeof AnalyticsSpendingSearchResponseSchema>

export const AnalyticsIncomeSearchResponseSchema = Type.Object(
  {
    total: AnalyticsMoneySchema,
    data_points: Type.Array(AnalyticsTimeSeriesDataPointSchema, {
      description: 'Data points for the requested aggregation cycle.',
    }),
  },
  {
    ref: 'AnalyticsIncomeSearchResponse',
    description: 'An income time series report with the period total.',
  },
)

export type AnalyticsIncomeSearchResponse = Static<typeof AnalyticsIncomeSearchResponseSchema>

export const AnalyticsTotalWealthDataPointSchema = Type.Object(
  {
    from: Type.String({
      format: 'date',
      description:
        "The start date of this data point (inclusive). Interpreted in the business's timezone.",
      examples: ['2026-08-01'],
    }),
    to: Type.String({
      format: 'date',
      description:
        "The end date of this data point (exclusive). Interpreted in the business's timezone.",
      examples: ['2026-08-02'],
    }),
    total: AnalyticsMoneySchema,
  },
  {
    ref: 'AnalyticsTotalWealthDataPoint',
    description: 'A single data point of a total wealth time series.',
  },
)

export type AnalyticsTotalWealthDataPoint = Static<typeof AnalyticsTotalWealthDataPointSchema>

export const AnalyticsTotalWealthSearchResponseSchema = Type.Object(
  {
    total: AnalyticsMoneySchema,
    data_points: Type.Array(AnalyticsTotalWealthDataPointSchema, {
      description: 'Daily data points over the requested period.',
    }),
  },
  {
    ref: 'AnalyticsTotalWealthSearchResponse',
    description: 'A total wealth time series report with the period total.',
  },
)

export type AnalyticsTotalWealthSearchResponse = Static<
  typeof AnalyticsTotalWealthSearchResponseSchema
>

export const AnalyticsTimeSeriesSchema = Type.Object(
  {
    data_points: Type.Array(AnalyticsTimeSeriesDataPointSchema, {
      description: 'Data points for the requested aggregation cycle.',
    }),
  },
  { ref: 'AnalyticsTimeSeries', description: 'A time series of a cashflow side.' },
)

export type AnalyticsTimeSeries = Static<typeof AnalyticsTimeSeriesSchema>

export const AnalyticsCashflowSummarySchema = Type.Object(
  {
    total: AnalyticsMoneySchema,
    total_income: AnalyticsMoneySchema,
    total_spent: AnalyticsMoneySchema,
  },
  { ref: 'AnalyticsCashflowSummary', description: 'The period totals of a cashflow report.' },
)

export type AnalyticsCashflowSummary = Static<typeof AnalyticsCashflowSummarySchema>

export const AnalyticsCashflowResponseSchema = Type.Object(
  {
    summary: AnalyticsCashflowSummarySchema,
    income: AnalyticsTimeSeriesSchema,
    spent: AnalyticsTimeSeriesSchema,
  },
  {
    ref: 'AnalyticsCashflowResponse',
    description: 'A cashflow report with income and spending time series and the period totals.',
  },
)

export type AnalyticsCashflowResponse = Static<typeof AnalyticsCashflowResponseSchema>

export const AnalyticsExcludedSummarySchema = Type.Object(
  {
    total: AnalyticsMoneySchema,
    transaction_count: Type.Integer({
      minimum: 0,
      description: 'The number of excluded transactions.',
      examples: [2],
    }),
  },
  {
    ref: 'AnalyticsExcludedSummary',
    description: 'Summary of the transactions that a user excluded from analytics.',
  },
)

export type AnalyticsExcludedSummary = Static<typeof AnalyticsExcludedSummarySchema>

export const AnalyticsMerchantCategoryRecordInfoSchema = Type.Object(
  {
    type: Type.Literal('merchant_category'),
    name: Type.String({ description: 'Merchant category display name.', examples: ['software'] }),
  },
  { ref: 'AnalyticsMerchantCategoryRecordInfo' },
)

export type AnalyticsMerchantCategoryRecordInfo = Static<
  typeof AnalyticsMerchantCategoryRecordInfoSchema
>

export const AnalyticsMerchantCountryRecordInfoSchema = Type.Object(
  {
    type: Type.Literal('merchant_country'),
    country: Type.String({
      pattern: '^[A-Z]{2}$',
      description:
        'Merchant country, an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
      examples: ['GB'],
    }),
  },
  { ref: 'AnalyticsMerchantCountryRecordInfo' },
)

export type AnalyticsMerchantCountryRecordInfo = Static<
  typeof AnalyticsMerchantCountryRecordInfoSchema
>

export const AnalyticsMerchantGroupRecordInfoSchema = Type.Object(
  {
    type: Type.Literal('merchant_group'),
    id: Type.String({
      format: 'uuid',
      description:
        'The merchant UUID for the `merchant` group, or the brand UUID for the `brand` group.',
    }),
    group: Type.Union([Type.Literal('merchant'), Type.Literal('brand')], {
      description:
        "Whether the record represents a merchant or a brand.\n\n| Value | Meaning | Example |\n|-------|---------|---------|\n| `merchant` | The merchant doesn't belong to any brand. | Joe's Café |\n| `brand` | The merchant belongs to a brand. | Amazon |",
    }),
    name: Type.Optional(
      Type.String({
        description: 'Display name of the merchant or brand.',
        examples: ['Software Ltd'],
      }),
    ),
  },
  { ref: 'AnalyticsMerchantGroupRecordInfo' },
)

export type AnalyticsMerchantGroupRecordInfo = Static<typeof AnalyticsMerchantGroupRecordInfoSchema>

export const AnalyticsTeamMemberRecordInfoSchema = Type.Object(
  {
    type: Type.Literal('team_member'),
    id: Type.String({ format: 'uuid', description: 'The team member UUID.' }),
  },
  { ref: 'AnalyticsTeamMemberRecordInfo' },
)

export type AnalyticsTeamMemberRecordInfo = Static<typeof AnalyticsTeamMemberRecordInfoSchema>

export const AnalyticsTransactionTypeRecordInfoSchema = Type.Object(
  { type: Type.Literal('transaction_type'), transaction_type: AnalyticsTransactionTypeSchema },
  { ref: 'AnalyticsTransactionTypeRecordInfo' },
)

export type AnalyticsTransactionTypeRecordInfo = Static<
  typeof AnalyticsTransactionTypeRecordInfoSchema
>

export const AnalyticsCurrencyRecordInfoSchema = Type.Object(
  { type: Type.Literal('currency'), currency: AnalyticsCurrencySchema },
  { ref: 'AnalyticsCurrencyRecordInfo' },
)

export type AnalyticsCurrencyRecordInfo = Static<typeof AnalyticsCurrencyRecordInfoSchema>

export const AnalyticsSpendProgramRecordInfoSchema = Type.Object(
  {
    type: Type.Literal('spend_program'),
    id: Type.String({ format: 'uuid', description: 'The spend program UUID.' }),
    name: Type.Optional(
      Type.String({ description: 'Display name of the spend program.', examples: ['Team budget'] }),
    ),
  },
  { ref: 'AnalyticsSpendProgramRecordInfo' },
)

export type AnalyticsSpendProgramRecordInfo = Static<typeof AnalyticsSpendProgramRecordInfoSchema>

export const AnalyticsSpendingRecordInfoSchema = Type.Union(
  [
    Type.Intersect([
      AnalyticsMerchantCategoryRecordInfoSchema,
      Type.Object({ type: Type.Literal('merchant_category') }),
    ]),
    Type.Intersect([
      AnalyticsMerchantCountryRecordInfoSchema,
      Type.Object({ type: Type.Literal('merchant_country') }),
    ]),
    Type.Intersect([
      AnalyticsMerchantGroupRecordInfoSchema,
      Type.Object({ type: Type.Literal('merchant_group') }),
    ]),
    Type.Intersect([
      AnalyticsTeamMemberRecordInfoSchema,
      Type.Object({ type: Type.Literal('team_member') }),
    ]),
    Type.Intersect([
      AnalyticsTransactionTypeRecordInfoSchema,
      Type.Object({ type: Type.Literal('transaction_type') }),
    ]),
    Type.Intersect([
      AnalyticsCurrencyRecordInfoSchema,
      Type.Object({ type: Type.Literal('currency') }),
    ]),
    Type.Intersect([
      AnalyticsSpendProgramRecordInfoSchema,
      Type.Object({ type: Type.Literal('spend_program') }),
    ]),
  ],
  {
    ref: 'AnalyticsSpendingRecordInfo',
    description:
      'The dimension value that a spending breakdown row represents, for example a merchant category name or a team member ID.',
  },
)

export type AnalyticsSpendingRecordInfo = Static<typeof AnalyticsSpendingRecordInfoSchema>

export const AnalyticsIncomeRecordInfoSchema = Type.Union(
  [
    Type.Intersect([
      AnalyticsTransactionTypeRecordInfoSchema,
      Type.Object({ type: Type.Literal('transaction_type') }),
    ]),
    Type.Intersect([
      AnalyticsCurrencyRecordInfoSchema,
      Type.Object({ type: Type.Literal('currency') }),
    ]),
  ],
  {
    ref: 'AnalyticsIncomeRecordInfo',
    description:
      'The dimension value that an income breakdown row represents, for example a currency code or transaction type.',
  },
)

export type AnalyticsIncomeRecordInfo = Static<typeof AnalyticsIncomeRecordInfoSchema>

export const AnalyticsAssetTypeRecordInfoSchema = Type.Object(
  { type: Type.Literal('asset_type'), asset_type: AnalyticsAssetTypeSchema },
  { ref: 'AnalyticsAssetTypeRecordInfo' },
)

export type AnalyticsAssetTypeRecordInfo = Static<typeof AnalyticsAssetTypeRecordInfoSchema>

export const AnalyticsAssetGroupRecordInfoSchema = Type.Object(
  { type: Type.Literal('asset_group'), asset_group: AnalyticsAssetGroupSchema },
  { ref: 'AnalyticsAssetGroupRecordInfo' },
)

export type AnalyticsAssetGroupRecordInfo = Static<typeof AnalyticsAssetGroupRecordInfoSchema>

export const AnalyticsSpendingAggregationRecordSchema = Type.Object(
  {
    record_type: Type.Union(
      [Type.Literal('default'), Type.Literal('other'), Type.Literal('excluded')],
      {
        description:
          'The type of this record:\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of transactions sharing a dimension value. |\n| **`other`** | Transactions that have no value for the requested dimension. |\n| **`excluded`** | Transactions that a user excluded from analytics. |',
        examples: ['default'],
      },
    ),
    record_info: Type.Optional(AnalyticsSpendingRecordInfoSchema),
    total: AnalyticsMoneySchema,
    percentage: Type.Number({
      minimum: 0,
      maximum: 100,
      description: 'The share of the overall total that this group represents, on a 0-100 scale.',
      examples: [27.4],
    }),
    transaction_count: Type.Integer({
      minimum: 0,
      description: 'The number of transactions in this group.',
      examples: [42],
    }),
  },
  {
    ref: 'AnalyticsSpendingAggregationRecord',
    description:
      'A single row of a spending breakdown, i.e. one group of transactions that share the value of the requested dimension.',
  },
)

export type AnalyticsSpendingAggregationRecord = Static<
  typeof AnalyticsSpendingAggregationRecordSchema
>

export const AnalyticsIncomeAggregationRecordSchema = Type.Object(
  {
    record_type: Type.Union(
      [Type.Literal('default'), Type.Literal('other'), Type.Literal('excluded')],
      {
        description:
          'The type of this record:\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of transactions sharing a dimension value. |\n| **`other`** | Transactions that have no value for the requested dimension. |\n| **`excluded`** | Transactions that a user excluded from analytics. |',
        examples: ['default'],
      },
    ),
    record_info: Type.Optional(AnalyticsIncomeRecordInfoSchema),
    total: AnalyticsMoneySchema,
    percentage: Type.Number({
      minimum: 0,
      maximum: 100,
      description: 'The share of the overall total that this group represents, on a 0-100 scale.',
      examples: [27.4],
    }),
    transaction_count: Type.Integer({
      minimum: 0,
      description: 'The number of transactions in this group.',
      examples: [42],
    }),
  },
  {
    ref: 'AnalyticsIncomeAggregationRecord',
    description:
      'A single row of a income breakdown, i.e. one group of transactions that share the value of the requested dimension.',
  },
)

export type AnalyticsIncomeAggregationRecord = Static<typeof AnalyticsIncomeAggregationRecordSchema>

export const AnalyticsSpendingBreakdownResponseSchema = Type.Object(
  {
    total: AnalyticsMoneySchema,
    aggregations: Type.Array(AnalyticsSpendingAggregationRecordSchema, {
      description:
        "Rows grouped by the requested dimension, ordered by total in the business's base currency in descending order.",
    }),
    next_page_token: Type.Optional(
      Type.String({
        description: 'An opaque cursor for the next page. Omitted when no further pages exist.',
      }),
    ),
    excluded: Type.Optional(AnalyticsExcludedSummarySchema),
  },
  {
    ref: 'AnalyticsSpendingBreakdownResponse',
    description:
      'A spending breakdown report with the period total and one row per dimension value.',
  },
)

export type AnalyticsSpendingBreakdownResponse = Static<
  typeof AnalyticsSpendingBreakdownResponseSchema
>

export const AnalyticsIncomeBreakdownResponseSchema = Type.Object(
  {
    total: AnalyticsMoneySchema,
    aggregations: Type.Array(AnalyticsIncomeAggregationRecordSchema, {
      description:
        "Rows grouped by the requested dimension, ordered by total in the business's base currency in descending order.",
    }),
    next_page_token: Type.Optional(
      Type.String({
        description: 'An opaque cursor for the next page. Omitted when no further pages exist.',
      }),
    ),
    excluded: Type.Optional(AnalyticsExcludedSummarySchema),
  },
  {
    ref: 'AnalyticsIncomeBreakdownResponse',
    description:
      'An income breakdown report with the period total and one row per dimension value.',
  },
)

export type AnalyticsIncomeBreakdownResponse = Static<typeof AnalyticsIncomeBreakdownResponseSchema>

export const AnalyticsTotalWealthAggregationRecordSchema = Type.Object(
  {
    record_type: Type.Literal('default', {
      description:
        'The type of this record.\nTotal wealth breakdowns contain only `default` records.\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of assets sharing the requested dimension value. |',
      examples: ['default'],
    }),
    record_info: Type.Union(
      [
        Type.Intersect([
          AnalyticsAssetTypeRecordInfoSchema,
          Type.Object({ type: Type.Literal('asset_type') }),
        ]),
        Type.Intersect([
          AnalyticsAssetGroupRecordInfoSchema,
          Type.Object({ type: Type.Literal('asset_group') }),
        ]),
      ],
      { description: 'The asset type or group of this row.' },
    ),
    total: AnalyticsMoneySchema,
    percentage: Type.Number({
      minimum: 0,
      maximum: 100,
      description: 'The share of the overall total that this group represents, on a 0-100 scale.',
      examples: [60],
    }),
    account_count: Type.Integer({
      minimum: 0,
      description: 'The number of accounts included in this group.',
      examples: [3],
    }),
  },
  {
    ref: 'AnalyticsTotalWealthAggregationRecord',
    description: 'A single row of a total wealth breakdown, i.e. one asset type or asset group.',
  },
)

export type AnalyticsTotalWealthAggregationRecord = Static<
  typeof AnalyticsTotalWealthAggregationRecordSchema
>

export const AnalyticsTotalWealthBreakdownResponseSchema = Type.Object(
  {
    total: AnalyticsMoneySchema,
    aggregations: Type.Array(AnalyticsTotalWealthAggregationRecordSchema, {
      description:
        "Rows for the requested dimension, ordered by total in the business's base currency in descending order.\nRows with the same total keep the order in which the values are listed in the enum - see `record_info.asset_type` and `record_info.asset_group`.\nGroup totals and account counts are combined before percentages are calculated.",
    }),
  },
  {
    ref: 'AnalyticsTotalWealthBreakdownResponse',
    description: 'A total wealth breakdown by asset type or asset group.',
  },
)

export type AnalyticsTotalWealthBreakdownResponse = Static<
  typeof AnalyticsTotalWealthBreakdownResponseSchema
>

export const ErrorV2Schema = Type.Object(
  {
    code: Type.String({ description: 'The error code.' }),
    message: Type.String({ description: 'The description of the error.' }),
    error_id: Type.String({
      format: 'uuid',
      description: 'The ID of the specific error instance. Used for traceability.',
    }),
  },
  { ref: 'ErrorV2', description: 'An error response.' },
)

export type ErrorV2 = Static<typeof ErrorV2Schema>

export const PageTokenParamsSchema = resolver(toStandardSchemaV1(PageTokenSchema))
export const AuthorizationParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      examples: ['Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ'],
    }),
  ),
)
export const RevolutApiTimestampParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['1783616701644'] })),
)
export const RevolutApiSignatureParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      examples: [
        'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      ],
    }),
  ),
)

export const RequestIdHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['19NKYQ7EBT9ZX'] })),
)
export const RetryAfterHeaderSchema = resolver(
  toStandardSchemaV1(Type.Integer({ examples: [120] })),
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
      schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorV2Schema)),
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
      schema: resolver(toStandardSchemaV1(ErrorV2Schema)),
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
      schema: resolver(toStandardSchemaV1(ErrorV2Schema)),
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
      schema: resolver(toStandardSchemaV1(ErrorV2Schema)),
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
      schema: resolver(toStandardSchemaV1(ResourceCreatedResponseSchema)),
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
