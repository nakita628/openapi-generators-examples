import { t } from 'elysia'

export const AccountingCategoryResponseSchema = t.Object({
  id: t.String({
    format: 'uuid',
    example: '8d831292-f950-4c5a-83f9-030df8cacd3f',
    description: 'The unique ID of the accounting category.',
  }),
  name: t.String({
    example: 'Transportation',
    description: 'The name of the accounting category.',
  }),
  code: t.Optional(
    t.String({ example: '305', description: 'The code of the accounting category.' }),
  ),
  created_at: t.Date({
    example: '2025-10-20T15:09:24Z',
    description:
      'The date and time the accounting category was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  updated_at: t.Date({
    example: '2025-10-20T15:09:24Z',
    description:
      'The date and time the accounting category was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  default_tax_rate_id: t.Optional(
    t.String({
      format: 'uuid',
      example: '2a3520af-e6f7-416c-821e-0e83ffac1dfa',
      description:
        'The ID of the default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) applied to items in this accounting category unless overridden for a specific item.',
    }),
  ),
})

export const AccountingTaxRateSchema = t.Object(
  {
    name: t.String({ minLength: 1, maxLength: 20, description: 'The name of the tax.' }),
    percentage: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 100,
        description:
          'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.',
      }),
    ),
  },
  { description: 'The tax rate that can be applied to financial records, such as expenses.' },
)

export const AccountCurrencySchema = t.String({
  pattern: '^[A-Z]{3}$',
  description: '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.',
})

export const AccountSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'The account ID.' }),
    name: t.Optional(t.String({ description: 'The account name.' })),
    balance: t.Number({ format: 'double', description: 'The current balance on the account.' }),
    currency: AccountCurrencySchema,
    state: t.UnionEnum(['active', 'inactive'], {
      description: 'Indicates the state of the account.',
      default: undefined,
    }),
    public: t.Boolean({
      description: 'Indicates whether the account is visible to other businesses on Revolut.',
    }),
    created_at: t.Date({
      description:
        'The date and time the account was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    updated_at: t.Date({
      description:
        'The date and time the account was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    account_type: t.UnionEnum(
      ['current', 'merchant', 'savings', 'credit', 'debt', 'blocking', 'other'],
      {
        description:
          "The type of the account.\n\n| Value | Description |\n| --- | --- |\n| **`current`** | Standard account for everyday spending and transfers. |\n| **`merchant`** | Account for receiving payments as a [merchant](https://developer.revolut.com/docs/guides/merchant/introduction), for example from sales, invoices, and payment requests. |\n| **`savings`** | Savings account, such as a vault or cashback account. |\n| **`credit`** | Account associated with a credit card. |\n| **`debt`** | Account holding funds blocked or collected on behalf of a government authority. The account holder can't use these funds, and they contribute to the total negative balance. |\n| **`blocking`** | Account holding funds temporarily blocked during a compliance review. |\n| **`other`** | Any account type not covered by the above categories. |",
        default: undefined,
      },
    ),
  },
  { description: '' },
)

export const AccountsSchema = t.Array(AccountSchema)

export const BeneficiaryAddressSchema = t.Object(
  {
    street_line1: t.Optional(
      t.String({ example: 'Revolut LTD', description: 'Street line 1 information.' }),
    ),
    street_line2: t.Optional(
      t.String({ example: '1 Canada Square', description: 'Street line 2 information.' }),
    ),
    region: t.Optional(
      t.String({
        example: 'Ontario',
        description: 'The name of the region (state or province), for example, Ontario for Canada.',
      }),
    ),
    city: t.Optional(t.String({ example: 'London', description: 'The name of the city.' })),
    country: t.String({
      pattern: '^[A-Z]{2}$',
      example: 'GB',
      description:
        'The country of the counterparty, as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
    }),
    postcode: t.String({
      example: 'E14 5AB',
      description: 'The postcode of the counterparty address.',
    }),
  },
  { description: 'The address of the counterparty.' },
)

export const BankCountryCodeSchema = t.String({
  pattern: '^[A-Z]{2}$',
  example: 'GB',
  description:
    'The country of the bank, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
})

export const PaymentSystemSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'swift',
    description: 'Indicates the payment scheme used to execute transactions.',
    default: undefined,
  },
)

export const EstimatedTimeSchema = t.Object(
  {
    unit: t.UnionEnum(['days', 'hours'], {
      example: 'days',
      description: 'The estimated time unit of the inbound transfer of the funds.',
      default: undefined,
    }),
    min: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The minimum time estimate.',
      }),
    ),
    max: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: 'The maximum time estimate.',
      }),
    ),
  },
  {
    description:
      'The estimated time of the inbound transfer of the funds, i.e. when we expect the recipient to receive the transfer.',
  },
)

export const AccountBankDetailsItemSchema = t.Object(
  {
    iban: t.Optional(t.String({ description: 'The IBAN number.' })),
    bic: t.Optional(t.String({ description: 'The BIC number, also known as SWIFT code.' })),
    account_no: t.Optional(t.String({ description: 'The account number.' })),
    sort_code: t.Optional(t.String({ description: 'The sort code of the account.' })),
    routing_number: t.Optional(t.String({ description: 'The routing number of the account.' })),
    beneficiary: t.String({ description: 'The name of the counterparty.' }),
    beneficiary_address: BeneficiaryAddressSchema,
    bank_country: t.Optional(BankCountryCodeSchema),
    pooled: t.Optional(
      t.Boolean({ description: 'Indicates whether the account address is pooled or unique.' }),
    ),
    unique_reference: t.Optional(t.String({ description: 'The reference of the pooled account.' })),
    schemes: t.Array(PaymentSystemSchema, {
      uniqueItems: false,
      description: 'The schemes that are available for this currency account.',
    }),
    estimated_time: EstimatedTimeSchema,
  },
  { description: '' },
)

export const AccountBankDetailsItemsSchema = t.Array(AccountBankDetailsItemSchema, {
  description: 'Indicates the payment scheme used to execute transactions.',
})

export const AccountNameValidationReasonUKSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['uk_cop', 'eu_cop', 'ro_cop', 'au_cop'], {
        description:
          'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor UK, the values is: `uk_cop`.',
        default: undefined,
      }),
    ),
    code: t.Optional(
      t.UnionEnum(
        [
          'close_match',
          'individual_account_name_matched',
          'company_account_name_matched',
          'individual_account_close_match',
          'company_account_close_match',
          'not_matched',
          'account_does_not_exist',
          'account_switched',
          'cannot_be_checked',
        ],
        {
          description:
            "The reason code.\nPossible values for UK:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** | The provided name is similar to the account name, the account type is correct. The actual name is returned. |\n| **`individual_account_name_matched`** | The names match but the counterparty is an individual, not a business. |\n| **`company_account_name_matched`** | The names match but the counterparty is a business, not an individual. |\n| **`individual_account_close_match`** | The provided name is similar to the account name, and the account type is incorrect – the counterparty is an individual, not a business. The actual name is returned. |\n| **`company_account_close_match`** | The provided name is similar to the account name, and the account type is incorrect - the counterparty is a business, not an individual. The actual name is returned. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'A code which explains why a given result was returned, and the service that returned it.\nFor example, it might happen that the details you provided match the account details, but you specified the counterparty as an individual, and the account type is business.',
  },
)

export const AccountNameValidationReasonAUSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['uk_cop', 'eu_cop', 'ro_cop', 'au_cop'], {
        description:
          'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor AU, the value is: `au_cop`.',
        default: undefined,
      }),
    ),
    code: t.Optional(
      t.UnionEnum(
        [
          'close_match',
          'individual_account_name_matched',
          'company_account_name_matched',
          'individual_account_close_match',
          'company_account_close_match',
          'not_matched',
          'account_does_not_exist',
          'account_switched',
          'cannot_be_checked',
        ],
        {
          description:
            "The reason code.\nPossible values for AU:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** (business accounts): | The provided name is similar to the account name. The actual name is returned. Mismatched account type is corrected. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'A code which explains why a given result was returned, and the service that returned it.\nIn some cases, it may provide more details about the result.',
  },
)

export const AccountNameValidationReasonROSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['uk_cop', 'eu_cop', 'ro_cop', 'au_cop'], {
        description:
          'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor RO, the value is: `ro_cop`.',
        default: undefined,
      }),
    ),
    code: t.Optional(
      t.UnionEnum(
        [
          'close_match',
          'individual_account_name_matched',
          'company_account_name_matched',
          'individual_account_close_match',
          'company_account_close_match',
          'not_matched',
          'account_does_not_exist',
          'account_switched',
          'cannot_be_checked',
        ],
        {
          description:
            'The reason code.\nPossible values for RO:\n\n| Value | Description |\n| --- | --- |\n| **`cannot_be_checked`** | The account cannot be checked. |',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'A code which explains why a given result was returned, and the service that returned it.',
  },
)

export const AccountNameValidationReasonEURSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['uk_cop', 'eu_cop', 'ro_cop', 'au_cop'], {
        description:
          'The reason type.\nDetermines the [service](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services) used for the validation that returned the reason code.\nFor EUR, the value is: `eu_cop`.',
        default: undefined,
      }),
    ),
    code: t.Optional(
      t.UnionEnum(
        [
          'close_match',
          'individual_account_name_matched',
          'company_account_name_matched',
          'individual_account_close_match',
          'company_account_close_match',
          'not_matched',
          'account_does_not_exist',
          'account_switched',
          'cannot_be_checked',
        ],
        {
          description:
            "The reason code.\nPossible values for EUR:\n\n| Value | Description |\n| --- | --- |\n| **`close_match`** | The provided name is similar to the account name. The actual name is returned. |\n| **`not_matched`** | The account details don't match the provided values. |\n| **`account_does_not_exist`** | The account does not exist. |\n| **`account_switched`** | The account has been switched using the Current Account Switching Service. Please contact the recipient for updated account details. |\n| **`cannot_be_checked`** | The account cannot be checked. |",
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'A code which explains why a given result was returned, and the service that returned it.\nFor example, it might happen that the details you provided match the account details, but you specified the counterparty as an individual, and the account type is business.',
  },
)

export const AmountSchema = t.Number({ format: 'double', description: 'The amount of money.' })

export const CurrencySchema = t.String({
  pattern: '^[A-Z]{3}$',
  description: '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.',
})

export const AmountWithCurrencySchema = t.Object(
  {
    amount: t.Optional(
      t.Number({ format: 'double', description: 'The amount of the transaction.' }),
    ),
    currency: t.Optional(CurrencySchema),
  },
  { description: '' },
)

export const UpdateCounterpartyPaymentMethodAddressSchema = t.Object(
  {
    street_line1: t.String({
      maxLength: 100,
      example: '7 Revolut Street',
      description: 'Street line 1 information.',
    }),
    street_line2: t.Optional(
      t.String({ maxLength: 100, example: 'Floor 3', description: 'Street line 2 information.' }),
    ),
    region: t.Optional(
      t.String({
        maxLength: 50,
        example: 'Greater London',
        description: 'The name of the region (state or province), for example, Ontario for Canada.',
      }),
    ),
    city: t.String({ maxLength: 50, example: 'London', description: 'The name of the city.' }),
    country: t.String({
      pattern: '^[A-Z]{2}$',
      example: 'GB',
      description:
        'The country of the counterparty, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
    }),
    postcode: t.String({
      maxLength: 15,
      example: 'EC2V 8PH',
      description: 'The postcode of the counterparty address.',
    }),
  },
  {
    description:
      "The updated address for the counterparty's payment method. All required fields must be provided.",
  },
)

export const UpdateCounterpartyPaymentMethodRequestSchema = t.Object(
  { address: UpdateCounterpartyPaymentMethodAddressSchema },
  { description: "The request body for updating a counterparty's payment method address." },
)

export const BusinessMerchantCategorySchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const CardInvitationIdSchema = t.String({
  format: 'uuid',
  description: 'The ID of the card invitation.',
})

export const CardInvitationStateSchema = t.UnionEnum(['created', 'expired', 'failed', 'redeemed'], {
  description:
    'The current state of the card invitation:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | Invitation has been created but not yet claimed. |\n| **`expired`** | Invitation has expired due to expiry date being reached or manual cancellation. |\n| **`failed`** | Invitation claim attempt failed. |\n| **`redeemed`** | Invitation has been successfully claimed. |\n\nTo learn more about card invitation lifecycle, see the guide: [Manage card invitations → Card invitation state](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#card-invitation-state).',
  default: undefined,
})

export const CardInvitationCreatedAtSchema = t.Date({
  description:
    'The date and time the card invitation was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export const CardInvitationUpdatedAtSchema = t.Date({
  description:
    'The date and time the card invitation was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export const CardInvitationExpiryDateSchema = t.Date({
  example: '2025-10-20T15:09:24Z',
  description:
    'The date and time after which this card invitation expires if not claimed or cancelled before then.\nSpecified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n:::note\nOnly returned for invitations in state `created`.\n:::tip\nFor other states, to find out when a card invitation transitioned to its [final state](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#card-invitation-state), check the `updated_at` value. \n:::',
})

export const CardInvitationCardIdSchema = t.String({
  format: 'uuid',
  description:
    'The ID of the card issued after this invitation was claimed. \n:::note\nOnly returned for invitations in state `redeemed`.\n:::\n',
})

export const CardInvitationCreatedHolderIdSchema = t.String({
  format: 'uuid',
  description:
    'The ID of the team member to be assigned as the holder of the card after the invitation is claimed.',
})

export const CardInvitationHolderIdSchema = t.String({
  format: 'uuid',
  description:
    'The ID of the team member to be assigned as the holder of the card after the invitation is claimed.\n\n:::note\nIf the team member has been deleted since the invitation was created, the `holder_id` is not returned.\n:::',
})

export const CardInvitationVirtualSchema = t.Boolean({
  description:
    'Specifies whether the issued card will be a virtual (`true`) or physical (`false`) one.',
})

export const CardInvitationLabelSchema = t.String({ description: 'The label of the card.' })

export const SpendingPeriodSchemaSchema = t.Union([t.Unknown(), t.Unknown()])

export const CardInvitationSpendingPeriodSchema = SpendingPeriodSchemaSchema

export const CardInvitationCategoriesSchema = t.Array(BusinessMerchantCategorySchema, {
  description:
    'The list of merchant categories that will be available for card spending.             \nIf this parameter is not specified, categories are not restricted.',
})

export const CardInvitationCountriesSchema = t.Array(
  t.String({ pattern: '^[A-Z]{2}$', example: 'GB' }),
  {
    description:
      'The list of countries where the team member will be able to use the card.\nSpecified as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
  },
)

export const CardInvitationAccountsSchema = t.Array(t.String({ format: 'uuid' }), {
  description: 'The list of accounts that will be linked to the card.',
})

export const TransactionLimitCurrencySchema = t.String({
  pattern: '^[A-Z]{3}$',
  description:
    'The currency of the spending limit, provided as [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code in upper case.',
})

export const SpendingLimitSingleTransactionSchema = t.Object(
  {
    amount: t.Number({ format: 'double', description: 'The value of the spending limit.' }),
    currency: TransactionLimitCurrencySchema,
  },
  { description: 'The limit for a single transaction.' },
)

export const SpendingLimitPeriodicSchema = t.Object(
  {
    amount: t.Number({ format: 'double', description: 'The value of the spending limit.' }),
    currency: TransactionLimitCurrencySchema,
  },
  { description: 'The limit for transactions within a given period.' },
)

export const SpendingLimitsSchemaSchema = t.Object(
  {
    single: t.Optional(SpendingLimitSingleTransactionSchema),
    day: t.Optional(SpendingLimitPeriodicSchema),
    week: t.Optional(SpendingLimitPeriodicSchema),
    month: t.Optional(SpendingLimitPeriodicSchema),
    quarter: t.Optional(SpendingLimitPeriodicSchema),
    year: t.Optional(SpendingLimitPeriodicSchema),
    all_time: t.Optional(SpendingLimitPeriodicSchema),
  },
  {
    example: {
      single: { amount: 200.22, currency: 'GBP' },
      week: { amount: 200.44, currency: 'GBP' },
    },
  },
)

export const MerchantControlsSchemaSchema = t.Object(
  {
    control_type: t.UnionEnum(['block', 'allow'], {
      description:
        'The type of control to apply.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`allow`** | Permits only the specified merchants. |\n| **`block`** | Blocks the specified merchants. |',
      default: undefined,
    }),
    merchant_ids: t.Array(t.String({ format: 'uuid' }), {
      minItems: 1,
      maxItems: 20,
      description:
        'The list of IDs of merchants to which the control applies.\n\n:::tip\nTo find merchant IDs, check transaction details (→ `merchant.id`).\nYou can fetch transaction details for a [specific transaction](https://developer.revolut.com/docs/api/business#get-transaction#response) or for [all transactions](https://developer.revolut.com/docs/api/business#get-transactions#response).\n:::',
    }),
  },
  { description: 'The merchant-level controls for card spending.' },
)

export const MccControlTypeSchema = t.Literal('allow', {
  description: 'The type of control to apply.',
})

export const MccsSchema = t.Array(
  t.String({
    pattern: '^[0-9]{4}$',
    example: '7033',
    description:
      'A 4-digit [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category code.',
  }),
  {
    minItems: 1,
    maxItems: 100,
    uniqueItems: true,
    description:
      'The list of [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes to which the control applies.',
  },
)

export const MccControlsSchemaSchema = t.Object(
  { control_type: MccControlTypeSchema, mccs: MccsSchema },
  {
    description:
      'The MCC controls for card spending.\nThey restrict card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
  },
)

export const CardInvitationCreatedResponseSchema = t.Object({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  expiry_date: t.Optional(CardInvitationExpiryDateSchema),
  holder_id: t.Optional(CardInvitationCreatedHolderIdSchema),
  virtual: CardInvitationVirtualSchema,
  label: t.Optional(CardInvitationLabelSchema),
  spending_limits: t.Optional(SpendingLimitsSchemaSchema),
  spending_period: t.Optional(CardInvitationSpendingPeriodSchema),
  categories: t.Optional(CardInvitationCategoriesSchema),
  merchant_controls: t.Optional(MerchantControlsSchemaSchema),
  mcc_controls: t.Optional(MccControlsSchemaSchema),
  countries: t.Optional(CardInvitationCountriesSchema),
  accounts: CardInvitationAccountsSchema,
})

export const SpendProgramSchema = t.Object(
  { label: t.String({ maxLength: 30, description: 'The name of the spend program.' }) },
  {
    description:
      'The [spend program](https://help.revolut.com/business/help/making-paymentsbusiness/spend-controls/setting-card-presets-for-my-team-members/) assigned to the card.\n:::note\nTo use this property, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
    readOnly: true,
  },
)

export const CardInvitationUpdatedResponseSchema = t.Object({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  expiry_date: t.Optional(CardInvitationExpiryDateSchema),
  holder_id: t.Optional(CardInvitationCreatedHolderIdSchema),
  virtual: CardInvitationVirtualSchema,
  label: t.Optional(CardInvitationLabelSchema),
  spend_program: t.Optional(SpendProgramSchema),
  spending_limits: t.Optional(SpendingLimitsSchemaSchema),
  spending_period: t.Optional(CardInvitationSpendingPeriodSchema),
  categories: t.Optional(CardInvitationCategoriesSchema),
  merchant_controls: t.Optional(MerchantControlsSchemaSchema),
  mcc_controls: t.Optional(MccControlsSchemaSchema),
  countries: t.Optional(CardInvitationCountriesSchema),
  accounts: CardInvitationAccountsSchema,
})

export const CardInvitationResponseSchema = t.Object({
  id: CardInvitationIdSchema,
  state: CardInvitationStateSchema,
  created_at: CardInvitationCreatedAtSchema,
  updated_at: CardInvitationUpdatedAtSchema,
  expiry_date: t.Optional(CardInvitationExpiryDateSchema),
  card_id: t.Optional(CardInvitationCardIdSchema),
  holder_id: t.Optional(CardInvitationHolderIdSchema),
  virtual: CardInvitationVirtualSchema,
  label: t.Optional(CardInvitationLabelSchema),
  spend_program: t.Optional(SpendProgramSchema),
  spending_limits: t.Optional(SpendingLimitsSchemaSchema),
  spending_period: t.Optional(CardInvitationSpendingPeriodSchema),
  categories: t.Optional(CardInvitationCategoriesSchema),
  merchant_controls: t.Optional(MerchantControlsSchemaSchema),
  mcc_controls: t.Optional(MccControlsSchemaSchema),
  countries: t.Optional(CardInvitationCountriesSchema),
  accounts: CardInvitationAccountsSchema,
})

export const CardInvitationsResponseSchema = t.Array(CardInvitationResponseSchema, {
  description: 'A list of card invitations',
})

export const CardIdSchema = t.String({ format: 'uuid', description: 'The ID of the card.' })

export const CardHolderIdSchema = t.String({
  format: 'uuid',
  description:
    'The ID of the team member who is the holder of the card.\nIf the card belongs to the business, this will be empty.\n\nFor more information, see the guides: [Manage Cards - Create a virtual card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#create-a-virtual-card).',
})

export const CardContactSchema = t.String({
  format: 'uuid',
  description: "One of the card's contacts.",
})

export const CardContactsSchema = t.Array(CardContactSchema, {
  minItems: 1,
  maxItems: 5,
  uniqueItems: true,
  description:
    'The list of contacts for a [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards).',
})

export const CardCreatedAtSchema = t.Date({
  description:
    'The date and time the card was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export const CardUpdatedAtSchema = t.Date({
  description:
    'The date and time the card was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export const CardProductSchema = t.Object(
  { code: t.String({ description: 'The code of the card product.' }) },
  {
    description:
      'The card product offered by the card provider for this card.\nIn other words, the program that the card was issued under.\n\n:::note\nThis property is only available to travel intermediaries using our travel solution.\nTo use it, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
  },
)

export const CardVirtualSchema = t.Boolean({
  description: 'Specifies whether the card is virtual (`true`) or physical (`false`).',
})

export const CardLastDigitsSchema = t.String({
  pattern: '^[0-9]{4}$',
  description: "The last 4 digits of the card's PAN.",
})

export const CardExpirySchema = t.String({
  pattern: '^(0[1-9]|1[0-2])/[0-9]{4}$',
  description: 'The card expiration date.',
})

export const CardLabelSchema = t.String({ description: 'The label of the card.' })

export const CardReferenceSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 30,
      description: 'The name of the card reference.\nMust be unique.',
    }),
    value: t.String({ minLength: 1, maxLength: 50, description: 'The value for this reference.' }),
  },
  {
    example: { name: 'PNR', value: 'RT12345' },
    description:
      'Reference for the card.\nOne of the name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present). \n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, the new references are only applied to future transactions.\nExisting transaction are not affected.\n:::',
  },
)

export const CardReferencesSchema = t.Array(CardReferenceSchema, {
  minItems: 1,
  maxItems: 5,
  uniqueItems: true,
  example: [
    { name: 'PNR', value: 'RT12345' },
    { name: 'Traveller', value: 'John Smith' },
  ],
  description:
    'References for the card.\nUp to 5 name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\n\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present).\n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, they will only be applied to future transactions.\nExisting transaction are not affected.\n:::',
})

export const CardStateSchema = t.UnionEnum(['created', 'pending', 'active', 'frozen', 'locked'], {
  description:
    "The state that the card is in.\n\nPossible values:\n| Value | Description |\n| --- | --- |\n| **`active`** | The card is available for spending. Newly created cards typically go into `active` unless subject to certain conditions, for example, spending period starting in the future. |\n| **`frozen`** | The card has been frozen and is temporarily unavailable for spending. |\n| **`locked`** | The card is locked, typically due to an [admin lock](https://developer.revolut.com/docs/api/business#lock-card) or spending period settings, i.e. when its `spending_period.start_date` is in the future or `spending_period.end_date` is in the past. A locked card is unavailable for spending until it's [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) and active. |\n| **`created`** | The card has been created but is not yet active. Used only for a specific type of cards. |\n| **`pending`** | This status is currently not in use. |\n\n:::tip[Card locked?]\nTo see if the card can be unlocked, check the `can_be_unlocked` parameter.\nNote that you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock it.\n:::",
  default: undefined,
})

export const CardCanBeUnlockedSchema = t.Boolean({
  description:
    "Returned for locked cards (`state=locked`).\nIndicates whether the card can be [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) manually (via API or in-app).\nIf `true`, you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock the card.\n\n:::info\nCards can be locked for various reasons.\nFor example, a card can be locked by the user, due to spending period settings, or automatically by the system.\nOnly certain types of lock can be lifted manually.\n:::",
})

export const CardSpendingPeriodSchema = SpendingPeriodSchemaSchema

export const CardBusinessMerchantCategoriesSchema = t.Array(BusinessMerchantCategorySchema, {
  description:
    'The list of merchant categories that are available for card spending. If not specified, categories are not restricted.',
})

export const CardMerchantControlsSchema = MerchantControlsSchemaSchema

export const CardCountriesSchema = t.Array(t.String({ pattern: '^[A-Z]{2}$', example: 'GB' }), {
  description:
    'The list of countries where the card can be used, specified as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
})

export const CardAccountsSchema = t.Array(t.String({ format: 'uuid' }), {
  description: 'The list of linked accounts.',
})

export const CardCreatedResponseSchema = t.Object({
  id: CardIdSchema,
  holder_id: t.Optional(CardHolderIdSchema),
  contact_ids: t.Optional(CardContactsSchema),
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  product: t.Optional(CardProductSchema),
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  label: t.Optional(CardLabelSchema),
  references: t.Optional(CardReferencesSchema),
  state: CardStateSchema,
  can_be_unlocked: t.Optional(CardCanBeUnlockedSchema),
  spending_limits: t.Optional(SpendingLimitsSchemaSchema),
  spending_period: t.Optional(CardSpendingPeriodSchema),
  categories: t.Optional(CardBusinessMerchantCategoriesSchema),
  merchant_controls: t.Optional(CardMerchantControlsSchema),
  mcc_controls: t.Optional(MccControlsSchemaSchema),
  countries: t.Optional(CardCountriesSchema),
  accounts: CardAccountsSchema,
})

export const CardResponseSchema = t.Object({
  id: CardIdSchema,
  holder_id: t.Optional(CardHolderIdSchema),
  contact_ids: t.Optional(CardContactsSchema),
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  product: t.Optional(CardProductSchema),
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  label: t.Optional(CardLabelSchema),
  references: t.Optional(CardReferencesSchema),
  state: CardStateSchema,
  can_be_unlocked: t.Optional(CardCanBeUnlockedSchema),
  spend_program: t.Optional(SpendProgramSchema),
  spending_limits: t.Optional(SpendingLimitsSchemaSchema),
  spending_period: t.Optional(CardSpendingPeriodSchema),
  categories: t.Optional(CardBusinessMerchantCategoriesSchema),
  merchant_controls: t.Optional(CardMerchantControlsSchema),
  mcc_controls: t.Optional(MccControlsSchemaSchema),
  countries: t.Optional(CardCountriesSchema),
  accounts: CardAccountsSchema,
})

export const CardsResponseSchema = t.Array(CardResponseSchema, { description: 'A list of cards.' })

export const CardTerminatedAtSchema = t.Date({
  example: '2026-07-22T11:15:41.113202Z',
  description:
    'The date and time the card was terminated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Only returned for cards in the `terminated` state. This is distinct from `updated_at`, as a terminated card can still have updates after termination.',
})

export const CardStateWithTerminatedSchema = t.UnionEnum(
  ['created', 'pending', 'active', 'frozen', 'locked', 'terminated'],
  {
    description:
      "The state that the card is in.\n\nPossible values:\n| Value | Description |\n| --- | --- |\n| **`active`** | The card is available for spending. Newly created cards typically go into `active` unless subject to certain conditions, for example, spending period starting in the future. |\n| **`frozen`** | The card has been frozen and is temporarily unavailable for spending. |\n| **`locked`** | The card is locked, typically due to an [admin lock](https://developer.revolut.com/docs/api/business#lock-card) or spending period settings, i.e. when its `spending_period.start_date` is in the future or `spending_period.end_date` is in the past. A locked card is unavailable for spending until it's [unlocked](https://developer.revolut.com/docs/api/business#unlock-card) and active. |\n| **`created`** | The card has been created but is not yet active. Used only for a specific type of cards. |\n| **`pending`** | This status is currently not in use. |\n| **`terminated`** | The card is terminated and cannot be used. This is a final state and cannot be reversed. |\n\n:::tip[Card locked?]\nTo see if the card can be unlocked, check the `can_be_unlocked` parameter.\nNote that you'll still need the [necessary scope or permission](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#lock-or-unlock-cards) to unlock it.\n:::",
    default: undefined,
  },
)

export const SpendingLimitPeriodicWithUsageSchema = t.Intersect(
  [
    SpendingLimitPeriodicSchema,
    t.Object({
      usage: t.Optional(
        t.Number({
          format: 'double',
          minimum: 0,
          description:
            'The amount used within the current spending-limit period, in the same currency and decimal representation as `amount`. Returned only when usage data is available.',
        }),
      ),
    }),
  ],
  {
    description:
      'The limit for transactions within a given period, including spending limit utilisation.',
  },
)

export const SpendingLimitsWithUsageSchema = t.Object(
  {
    single: t.Optional(SpendingLimitSingleTransactionSchema),
    day: t.Optional(SpendingLimitPeriodicWithUsageSchema),
    week: t.Optional(SpendingLimitPeriodicWithUsageSchema),
    month: t.Optional(SpendingLimitPeriodicWithUsageSchema),
    quarter: t.Optional(SpendingLimitPeriodicWithUsageSchema),
    year: t.Optional(SpendingLimitPeriodicWithUsageSchema),
    all_time: t.Optional(SpendingLimitPeriodicWithUsageSchema),
  },
  {
    description:
      'All spending limits set for the card, including spending limit utilisation for periodic limits.',
  },
)

export const CardResponseWithTerminatedSchema = t.Object({
  id: CardIdSchema,
  holder_id: t.Optional(CardHolderIdSchema),
  contact_ids: t.Optional(CardContactsSchema),
  created_at: CardCreatedAtSchema,
  updated_at: CardUpdatedAtSchema,
  terminated_at: t.Optional(CardTerminatedAtSchema),
  product: t.Optional(CardProductSchema),
  virtual: CardVirtualSchema,
  last_digits: CardLastDigitsSchema,
  expiry: CardExpirySchema,
  label: t.Optional(CardLabelSchema),
  references: t.Optional(CardReferencesSchema),
  state: CardStateWithTerminatedSchema,
  can_be_unlocked: t.Optional(CardCanBeUnlockedSchema),
  spend_program: t.Optional(SpendProgramSchema),
  spending_limits: t.Optional(SpendingLimitsWithUsageSchema),
  spending_period: t.Optional(CardSpendingPeriodSchema),
  categories: t.Optional(CardBusinessMerchantCategoriesSchema),
  merchant_controls: t.Optional(CardMerchantControlsSchema),
  mcc_controls: t.Optional(MccControlsSchemaSchema),
  countries: t.Optional(CardCountriesSchema),
  accounts: CardAccountsSchema,
})

export const CategorySchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'The ID of the accounting category.' }),
    name: t.String({ description: 'The name of the accounting category.' }),
    code: t.Optional(t.String({ description: 'The code of the accounting category.' })),
  },
  {
    description:
      'The [accounting category](https://developer.revolut.com/docs/api/business#delete-accounting-category) of the expense split.',
  },
)

export const ChargeBearerSchema = t.UnionEnum(['shared', 'debtor', 'prefer_debtor'], {
  description:
    "The party to which any transaction fees are charged if the resulting transaction route has associated fees: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n| **`prefer_debtor`** | Selects the SWIFT **OUR** option when available. If the payment doesn't offer the OUR option, this value is ignored and the default fee handling applies — no error `3287` is returned. |\n\n:::note\nSome transactions with fees might not support forced charge bearer selection.\nIf this is the case, the request will return an error.\nThis does **not** apply to `prefer_debtor`, which falls back to default if `debtor` is not available.\n:::",
  default: undefined,
})

export const ProfileTypeSchema = t.UnionEnum(['personal', 'business'], {
  description:
    'The type of the counterparty.\nIndicates whether the recipient is an individual or a company.',
  default: undefined,
})

export const CountryCodeSchema = t.String({
  pattern: '^[A-Z]{2}$',
  description:
    "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.",
})

export const CounterpartyAddressSchema = t.Object(
  {
    street_line1: t.Optional(
      t.String({ maxLength: 100, description: 'Street line 1 information.' }),
    ),
    street_line2: t.Optional(
      t.String({ maxLength: 100, description: 'Street line 2 information.' }),
    ),
    region: t.Optional(
      t.String({
        maxLength: 50,
        description: 'The name of the region (state or province), for example, Ontario for Canada.',
      }),
    ),
    city: t.Optional(t.String({ maxLength: 50, description: 'The name of the city.' })),
    country: t.String({
      pattern: '^[A-Z]{2}$',
      description:
        'The country of the counterparty, as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
    }),
    postcode: t.Optional(
      t.String({ maxLength: 15, description: 'The postcode of the counterparty address.' }),
    ),
  },
  { description: "The address of the counterparty's account." },
)

export const CounterpartyAccountSchema = t.Object({
  id: t.String({ format: 'uuid', description: "The ID of the counterparty's account." }),
  name: t.Optional(t.String({ description: 'The name of the counterparty.' })),
  bank_country: t.Optional(BankCountryCodeSchema),
  currency: AccountCurrencySchema,
  type: t.UnionEnum(['revolut', 'external'], {
    description: 'Indicates the type of account.',
    default: undefined,
  }),
  account_no: t.Optional(t.String({ description: 'The bank account number of the counterparty.' })),
  iban: t.Optional(
    t.String({ description: "The IBAN number of the counterparty's account if applicable." }),
  ),
  sort_code: t.Optional(
    t.String({ description: "The sort code of the counterparty's account if applicable." }),
  ),
  routing_number: t.Optional(
    t.String({ description: "The routing number of the counterparty's account if applicable." }),
  ),
  bic: t.Optional(
    t.String({ description: "The BIC number of the counterparty's account if applicable." }),
  ),
  clabe: t.Optional(
    t.String({ description: "The CLABE number of the counterparty's account if applicable." }),
  ),
  ifsc: t.Optional(
    t.String({ description: "The IFSC number of the counterparty's account if applicable." }),
  ),
  bsb_code: t.Optional(
    t.String({ description: "The BSB number of the counterparty's account if applicable." }),
  ),
  route: t.Optional(
    t.UnionEnum(['ach', 'fedwire', 'swift'], {
      example: 'ach',
      description:
        'Routing method for US/USD transfers. Defaults to `ach` for US-registered businesses and `fedwire` for non-US businesses.',
      default: undefined,
    }),
  ),
  bank_number: t.Optional(
    t.String({
      example: '033',
      description: 'Brazilian bank identification code (COMPE). Returned for BR counterparties.',
    }),
  ),
  branch_code: t.Optional(
    t.String({
      example: '0001',
      description: 'Brazilian branch (agência) code. Returned for BR counterparties.',
    }),
  ),
  account_type: t.Optional(
    t.UnionEnum(['checking', 'savings'], {
      example: 'checking',
      description:
        'Bank account type. Returned for BR, CO, and CL counterparties. Defaults to `checking` for US ACH transfers.',
      default: undefined,
    }),
  ),
  tax_id: t.Optional(
    t.String({
      maxLength: 20,
      description:
        'Tax identification number.\nRouted based on `bank_country` and recipient type:\n\n| Country   | Recipient type                   | Tax ID type                                   | Format                                              | Example                                  |\n|-----------|----------------------------------|-----------------------------------------------|-----------------------------------------------------|------------------------------------------|\n| **BR**    | **Individual**                   | CPF (Cadastro de Pessoas Físicas)             | `^\\d{11}$` or `^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$`         | `52998224725` or `529.982.247-25`        |\n| **BR**    | **Company**                      | CNPJ (Cadastro Nacional da Pessoa Jurídica)   | `^\\d{14}$` or `^\\d{2}\\.\\d{3}\\.\\d{3}/\\d{4}-\\d{2}$`   | `12345678000195` or `12.345.678/0001-95` |\n| **CO**    | **Company**                      | NIT (Número de Identificación Tributaria)     | `^\\d{10}$`                                          | `9012345678`                             |\n| **CL**    | **Individual**, **Company**      | RUT (Rol Único Tributario)                    | `^\\d{7,8}[0-9Kk]$`                                  | `12345678K`                              |',
    }),
  ),
  national_id: t.Optional(
    t.String({
      description:
        'National identification number.\nSpecifies Colombian Cédula de Ciudadanía when `bank_country` is `CO` and `profile_type` is `personal`.',
    }),
  ),
  phone: t.Optional(
    t.String({
      maxLength: 20,
      example: '+573001234567',
      description:
        'The phone number of the counterparty in [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\nCountry-specific formats:\n\n| Country | Format description          | Format          | Example         |\n|---------|-----------------------------|-----------------|-----------------|\n| **CO**  | `+57` followed by 10 digits | `^\\+?57\\d{10}$` | `+573001234567` |\n| **LK**  | `+94` followed by 10 digits | `^\\+?94\\d{10}$` | `+941234567890` |\n| **KR**  | `+82` followed by 10 digits | `^\\+?82\\d{10}$` | `+821012345678` |',
    }),
  ),
  business_registration_id: t.Optional(
    t.String({
      maxLength: 64,
      example: 'PV12345',
      description: 'Company registration number. Used for business LK counterparties.',
    }),
  ),
  recipient_charges: t.Optional(
    t.UnionEnum(['no', 'expected'], {
      description:
        'Indicates the possibility of the recipient charges.\n\n:::warning\nThis field is deprecated and should be disregarded.\nIt is returned for legacy purposes only.\n:::',
      deprecated: true,
      default: undefined,
    }),
  ),
  address: t.Optional(CounterpartyAddressSchema),
})

export const CountryCodeCardSchema = t.String({
  pattern: '^[A-Z]{2}$',
  description:
    'The country of the card issuer, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.',
})

export const CounterpartyCardSchema = t.Object({
  id: t.String({ format: 'uuid', description: "The ID of the counterparty's card." }),
  name: t.String({ description: 'The name of the counterparty.' }),
  last_digits: t.String({ description: 'The last four digits of the card number.' }),
  scheme: t.UnionEnum(['visa', 'mastercard'], {
    description: 'The card brand.',
    default: undefined,
  }),
  country: CountryCodeCardSchema,
  currency: CurrencySchema,
})

export const CounterpartySchema = t.Object({
  id: t.String({ format: 'uuid', description: 'The ID of the counterparty.' }),
  name: t.String({ description: 'The name of the counterparty.' }),
  revtag: t.Optional(
    t.String({
      description:
        'The [Revtag](https://help.revolut.com/help/transfers/internal-transfers/username-payments/revtags/) of the counterparty.',
    }),
  ),
  profile_type: t.Optional(ProfileTypeSchema),
  country: t.Optional(CountryCodeSchema),
  state: t.UnionEnum(['created', 'draft', 'deleted'], {
    description: 'Indicates the state of the counterparty.',
    default: undefined,
  }),
  created_at: t.Date({
    description:
      'The date and time the counterparty was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  updated_at: t.Date({
    description:
      'The date and time the counterparty was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  accounts: t.Optional(
    t.Array(CounterpartyAccountSchema, {
      description: 'The list of public accounts associated with this counterparty.',
    }),
  ),
  cards: t.Optional(
    t.Array(CounterpartyCardSchema, {
      description: 'The list of cards associated with this counterparty.',
    }),
  ),
})

export const CounterpartiesSchema = t.Array(CounterpartySchema)

export const CounterpartyErrorParamsSchema = t.Object(
  {
    counterparty_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The ID of the Revolut counterparty (i.e. internal counterparty) that already exists.',
      }),
    ),
  },
  { description: 'Additional parameters related to the error.' },
)

export const CounterpartyErrorSchema = t.Object({
  code: t.Integer({ maximum: 9007199254740991, description: 'The error code.' }),
  message: t.String({ description: 'The description of the error.' }),
  params: t.Optional(CounterpartyErrorParamsSchema),
})

export const CountryCodeMerchantSchema = t.String({
  pattern: '^[A-Z]{2,3}$',
  description:
    'The bank country of the merchant, provided as an [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.\nTypically 3 letters, though in some cases, card networks might provide it as a 2-letter code.',
})

export const CreateAccountingCategoryRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 60,
      example: 'Work From Home equipment',
      description: 'The full name for the accounting category.',
    }),
    code: t.String({
      minLength: 1,
      maxLength: 50,
      example: 'WFH',
      description: 'The code name for the accounting category.',
    }),
    default_tax_rate_id: t.Optional(
      t.String({
        format: 'uuid',
        example: 'f93f6c3e-bf95-4b58-bfcd-e642c4fc098e',
        description:
          'The ID of the default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
      }),
    ),
  },
  { description: 'The accounting category to create.' },
)

export const CounterpartyCountrySchema = t.Object(
  {
    country: BankCountryCodeSchema,
    currencies: t.Array(CurrencySchema, {
      description: 'The currencies available for counterparty creation in this country.',
    }),
  },
  { description: 'A supported bank country with its available currencies.' },
)

export const CounterpartyCountriesResponseSchema = t.Object(
  {
    countries: t.Array(CounterpartyCountrySchema, {
      description: 'A list of supported bank countries.',
    }),
  },
  {
    description: 'The response containing supported bank countries and their available currencies.',
  },
)

export const CounterpartyRequirementsFieldRegexSchema = t.Object(
  {
    pattern: t.String({ description: 'The regex pattern the field value must match.' }),
    description: t.String({ description: 'A human-readable description of the regex constraint.' }),
  },
  { description: 'Regular expression validation rules.' },
)

export const CounterpartyRequirementsFieldOptionSchema = t.Object(
  {
    value: t.String({ description: 'The accepted value to be passed to the API.' }),
    default: t.Optional(
      t.Boolean({ description: 'Indicates the default option for the field if there is one.' }),
    ),
  },
  { description: 'An allowed value option for the field.' },
)

export const CounterpartyRequirementsFieldSchema = t.Object(
  {
    name: t.String({
      description:
        'The name of the field to be provided in the [Create a counterparty endpoint](https://developer.revolut.com/docs/api/business#add-counterparty) request body. \nMatches the field names in the Create a counterparty endpoint exactly (e.g. `first_name`, `last_name`, `tax_id`, `route`, `account_type`).',
    }),
    required: t.Boolean({
      description: 'Indicates whether this field must be provided when creating the counterparty.',
    }),
    regex: t.Optional(CounterpartyRequirementsFieldRegexSchema),
    options: t.Optional(
      t.Array(CounterpartyRequirementsFieldOptionSchema, {
        description:
          'A list of allowed values for the field (enum).\nIf provided, the field value must be one of these options.',
      }),
    ),
  },
  { description: 'Represents a contextual field and its rules.' },
)

export const CounterpartyRequirementsResponseSchema = t.Object(
  {
    fields: t.Array(CounterpartyRequirementsFieldSchema, {
      description:
        'A list of applicable and conditionally required fields for the specific counterparty context.',
    }),
  },
  {
    description:
      'The response containing applicable counterparty fields and their validation rules.',
  },
)

export const IndividualNameSchema = t.Object(
  {
    first_name: t.Optional(
      t.String({ description: 'The first name of the individual counterparty.' }),
    ),
    last_name: t.Optional(
      t.String({ description: 'The last name of the individual counterparty.' }),
    ),
  },
  {
    description:
      'The name of the counterparty, provided when the counterparty is an **individual** (personal account type) and is **not** being added via Revtag.\n\nIf specified, `company_name` and `name` must be empty.',
  },
)

export const CreateCounterpartyRequestSchema = t.Object({
  profile_type: t.Optional(
    t.UnionEnum(['personal', 'business'], {
      description:
        'The type of the Revolut profile.\nIndicates whether the counterparty is a personal or business account.\nProvide it when adding a Revolut counterparty via Revtag.',
      default: undefined,
    }),
  ),
  revtag: t.Optional(
    t.String({
      description:
        'The [Revtag](https://help.revolut.com/help/transfers/internal-transfers/username-payments/revtags/) of the counterparty to add.',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        "The name of the counterparty, provided when the counterparty is being added via **Revtag**.\n\nIf specified, `individual_name` and `company_name` must be empty.\n\n:::note\nThe name that you provide must match or closely match the actual name associated with the account that you're trying to add.\nOtherwise, the creation fails and a `404` error is returned.\n:::\n",
    }),
  ),
  company_name: t.Optional(
    t.String({
      description:
        'The name of the counterparty, provided when the counterparty is a **company** (business account type) and is **not** being added via Revtag.\n\nIf specified, `individual_name` and `name` must be empty.\n\n:::warning\nThe `company_name` must contain at least 2 letters (not just characters).\nFor example, names like `12` will fail validation because they are two characters but not two letters.\n:::',
    }),
  ),
  individual_name: t.Optional(IndividualNameSchema),
  bank_country: t.Optional(BankCountryCodeSchema),
  currency: t.Optional(CurrencySchema),
  account_no: t.Optional(t.String({ description: 'The bank account number of the counterparty.' })),
  iban: t.Optional(
    t.String({
      description:
        "The IBAN number of the counterparty's account. This field is displayed for IBAN countries.",
    }),
  ),
  sort_code: t.Optional(
    t.String({
      description:
        "The sort code of the counterparty's account. This field is required for GBP accounts.",
    }),
  ),
  routing_number: t.Optional(
    t.String({
      description:
        "The routing number of the counterparty's account. This field is required for USD accounts.",
    }),
  ),
  bic: t.Optional(
    t.String({
      description:
        "The BIC number of the counterparty's account. This field is required for non-SEPA IBAN/SWIFT.",
    }),
  ),
  clabe: t.Optional(
    t.String({
      description:
        "The CLABE number of the counterparty's account. This field is required for SWIFT MX.",
    }),
  ),
  ifsc: t.Optional(
    t.String({
      description:
        "The IFSC number of the counterparty's account. This field is required for INR accounts.",
    }),
  ),
  bsb_code: t.Optional(
    t.String({
      description:
        "The BSB number of the counterparty's account. This field is required for AUD accounts.",
    }),
  ),
  address: t.Optional(BeneficiaryAddressSchema),
  route: t.Optional(
    t.UnionEnum(['ach', 'fedwire', 'swift'], {
      example: 'ach',
      description:
        'Routing method for US USD transfers. When omitted, defaults to `ach` for US-registered businesses and `fedwire` for non-US businesses. \n\nRequired when `bank_country` is `US` and the desired routing method differs from the default.',
      default: undefined,
    }),
  ),
  bank_number: t.Optional(
    t.String({
      minLength: 3,
      maxLength: 3,
      example: '033',
      description: 'Brazilian bank identification code (COMPE). Required for BR counterparties.',
    }),
  ),
  branch_code: t.Optional(
    t.String({
      minLength: 4,
      maxLength: 4,
      example: '0001',
      description: 'Brazilian branch (agência) code. Required for BR counterparties.',
    }),
  ),
  account_type: t.Optional(
    t.UnionEnum(['checking', 'savings'], {
      example: 'checking',
      description:
        'Bank account type. Defaults to `checking` for US ACH transfers when omitted. \n\nRequired for BR, CO, and CL counterparties.',
      default: undefined,
    }),
  ),
  tax_id: t.Optional(
    t.String({
      maxLength: 20,
      description:
        'Tax identification number.\n\nRequired and routed based on `bank_country` and recipient type:\n\n| Country   | Recipient type                   | Tax ID type                                   | Format                                              | Example                                  |\n|-----------|----------------------------------|-----------------------------------------------|-----------------------------------------------------|------------------------------------------|\n| **BR**    | **Individual**                   | CPF (Cadastro de Pessoas Físicas)             | `^\\d{11}$` or `^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$`         | `52998224725` or `529.982.247-25`        |\n| **BR**    | **Company**                      | CNPJ (Cadastro Nacional da Pessoa Jurídica)   | `^\\d{14}$` or `^\\d{2}\\.\\d{3}\\.\\d{3}/\\d{4}-\\d{2}$`   | `12345678000195` or `12.345.678/0001-95` |\n| **CO**    | **Company**                      | NIT (Número de Identificación Tributaria)     | `^\\d{10}$`                                          | `9012345678`                             |\n| **CL**    | **Individual**, **Company**      | RUT (Rol Único Tributario)                    | `^\\d{7,8}[0-9Kk]$`                                  | `12345678K`                              |',
    }),
  ),
  national_id: t.Optional(
    t.String({
      description:
        'National identification number. Required  when `bank_country` is `CO` and `profile_type` is `personal`, must specify Colombian Cédula de Ciudadanía.',
    }),
  ),
  phone: t.Optional(
    t.String({
      maxLength: 20,
      example: '+573001234567',
      description:
        "The phone number of the counterparty in [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\n- For internal (Revolut) counterparties: the recipient's Revolut phone number used to look them up.\n- For external counterparties in CO, KR, and LK: the bank account phone number. Required when `bank_country` is `CO`, `KR`, or `LK`.\n\nCountry-specific formats:\n\n| Country | Format description          | Format          | Example         |\n|---------|-----------------------------|-----------------|-----------------|\n| **CO**  | `+57` followed by 10 digits | `^\\+?57\\d{10}$` | `+573001234567` |\n| **KR**  | `+82` followed by 10 digits | `^\\+?82\\d{10}$` | `+821012345678` |\n| **LK**  | `+94` followed by 10 digits | `^\\+?94\\d{10}$` | `+941234567890` |",
    }),
  ),
  business_registration_id: t.Optional(
    t.String({
      maxLength: 64,
      example: 'PV12345',
      description:
        'Company registration number. Required for business LK counterparties (`profile_type`: `business`).',
    }),
  ),
})

export const CreateLabelRequestSchema = t.Object({
  name: t.String({ minLength: 1, maxLength: 100, description: 'The name for the new label.' }),
})

export const CreateLabelGroupRequestSchema = t.Object({
  name: t.String({
    minLength: 1,
    maxLength: 100,
    description: 'The name for the new label group.',
  }),
  labels: t.Array(CreateLabelRequestSchema, {
    minItems: 1,
    maxItems: 200,
    description:
      'The labels to create in the new group.\n\nThe maximum number of labels you can create for a new group is 200.\nIf you need to add more, you can add them later by [creating new labels individually](https://developer.revolut.com/docs/api/business#create-label).',
  }),
})

export const PaymentReceiverSchema = t.Object(
  {
    counterparty_id: t.String({
      format: 'uuid',
      description: 'The ID of the receiving counterparty.',
    }),
    account_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "The ID of the receiving counterparty's account. Used for bank transfers.\n\nIf the counterparty has multiple payment methods available, use it to specify the account to which you want to send the money.",
      }),
    ),
    card_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "The ID of the receiving counterparty's card.\nUsed for card transfers.\n\nIf the counterparty has multiple payment methods available, use it to specify the card to which you want to send the money.",
      }),
    ),
  },
  {
    description:
      'The details of the transfer recipient.\n\nIf the counterparty has multiple payment methods available (e.g. 2 accounts, or 1 account and 1 card), you must specify the account (`account_id`) or card (`card_id`) to which you want to transfer the money.',
  },
)

export const TransferReasonCodeSchema = t.String({
  example: 'property_rental',
  description:
    'The reason code for the transaction. Transactions to certain countries and currencies might require you to provide a transfer reason. \nYou can check available reason codes with the [`GET /transfer-reasons` operation](https://developer.revolut.com/docs/api/business#get-transfer-reasons).\n\nIf a transfer reason is not required for the given currency and country, this field is ignored.',
})

export const PaymentRequestSchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      description:
        'The ID of the account to pay from. \n\n:::note\nYou can specify only one account ID for multiple payments in the same payment draft.\n:::',
    }),
    receiver: PaymentReceiverSchema,
    amount: t.Number({
      format: 'double',
      exclusiveMinimum: 0,
      description: 'The amount of the payment.',
    }),
    currency: CurrencySchema,
    reference: t.String({
      maxLength: 255,
      description:
        'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you.',
    }),
    charge_bearer: t.Optional(
      t.UnionEnum(['shared', 'debtor'], {
        description:
          'The party that should bear the transaction fees related to the selected transaction route if applied.\nPossible options are: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n\n:::note\n- This field is not supported for [bulk payments](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#use-cases).\n- Some transactions with fees might not support charge bearer selection.\n  If this is the case, the request will return an error.\n  To proceed with the default fee handling, remove this field from your request and try again.\n:::',
        default: undefined,
      }),
    ),
    transfer_reason_code: t.Optional(TransferReasonCodeSchema),
  },
  { description: 'The details of the draft payment.' },
)

export const CreatePaymentDraftRequestSchema = t.Object({
  title: t.Optional(
    t.String({ minLength: 1, maxLength: 255, description: 'The title of the payment draft.' }),
  ),
  schedule_for: t.Optional(
    t.Date({
      description:
        'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
  payments: t.Array(PaymentRequestSchema, {
    description: 'The details of the payment(s) to be made.',
  }),
})

export const CreatePaymentDraftResponseSchema = t.Object({
  id: t.String({ description: 'The ID of the payment draft created.' }),
})

export const CreatePaymentDraftPaymentResponseSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'The ID of the payment added to the draft.' }),
})

export const PayoutLinkCounterpartyNameSchema = t.String({
  example: 'John Smith',
  description: 'The name of the counterparty provided by the sender.',
})

export const PayoutLinkRequestIdSchema = t.String({
  example: '5a7fcb46-4be4-47d4-a56f-27a2e5b78dd1',
  description: 'The ID of the request, provided by the sender.',
})

export const PayoutLinkAccountIdSchema = t.String({
  format: 'uuid',
  example: '85f515e4-588f-4496-a6a5-a7615a193e6b',
  description: "The ID of the sender's account.",
})

export const PayoutLinkAmountSchema = t.Number({
  format: 'double',
  example: 105.6,
  description:
    'The amount of money to be transferred.\n\n:::note\nThe amount must be between £1 and £2,500, or equivalent in the selected currency.\n:::',
})

export const PayoutMethodSchema = t.UnionEnum(['revolut', 'bank_account', 'card'], {
  description:
    'The payout method that the recipient can use to claim the payout.\n\n| Value | Description |\n| --- | --- |\n| **`revolut`** | Revolut peer-to-peer (P2P) transfer |\n| **`bank_account`** | External bank transfer |\n| **`card`** | Card transfer <br /> **Note:** <ul><li>This payout method is available in the UK and the EEA. </li><li>This payout method is not available in Sandbox.</li></ul> |',
  default: undefined,
})

export const PayoutLinkPayoutMethodsSchema = t.Array(PayoutMethodSchema, {
  example: ['revolut', 'bank_account', 'card'],
  description: 'The list of payout methods that the recipient can use to claim the payout.',
})

export const PayoutLinkExpiryPeriodSchema = t.String({
  format: 'duration',
  example: 'P3D',
  description:
    'The period after which the payout link expires if not claimed before, provided in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).\n\nThe default and maximum value is 7 days from the link creation.',
  default: 'P7D',
})

export const CreatePayoutLinkRequestSchema = t.Object({
  counterparty_name: PayoutLinkCounterpartyNameSchema,
  save_counterparty: t.Optional(
    t.Boolean({
      description:
        "Indicates whether to save the recipient as your counterparty upon link claim.\nIf `false` then the counterparty will not show up on your counterparties list, for example, when you retrieve your counterparties. \nHowever, you will still be able to retrieve this counterparty by its ID.\n\nIf you don't choose to save the counterparty on link creation, you can do it later from your transactions list in the Business app.",
      default: false,
    }),
  ),
  request_id: PayoutLinkRequestIdSchema,
  account_id: PayoutLinkAccountIdSchema,
  amount: PayoutLinkAmountSchema,
  currency: CurrencySchema,
  reference: t.String({
    minLength: 1,
    maxLength: 100,
    description:
      'The reference for the payout link.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you or the recipient.',
  }),
  payout_methods: t.Optional(PayoutLinkPayoutMethodsSchema),
  expiry_period: t.Optional(PayoutLinkExpiryPeriodSchema),
  transfer_reason_code: t.Optional(TransferReasonCodeSchema),
})

export const CreateTaxRateRequestSchema = t.Intersect([AccountingTaxRateSchema, t.Unknown()])

export const UrlSchema = t.String({
  format: 'uri',
  description:
    'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
})

export const WebhookEventTypeSchema = t.UnionEnum(
  ['TransactionCreated', 'TransactionStateChanged', 'PayoutLinkCreated', 'PayoutLinkStateChanged'],
  { description: 'The type of the webhook event to subscribe to.', default: undefined },
)

export const CreateWebhookRequestSchema = t.Object({
  url: UrlSchema,
  events: t.Optional(
    t.Array(WebhookEventTypeSchema, {
      description:
        "A list of event types to subscribe to.\nIf you don't provide it, you're automatically subscribed to the [default event types](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks#default-event-types).",
      default: ['TransactionCreated', 'TransactionStateChanged'],
    }),
  ),
})

export const DepartmentSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'The ID of the department.' }),
  name: t.String({ maxLength: 100, description: 'The name of the department.' }),
  created_at: t.Date({
    description:
      'The date and time the department was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  updated_at: t.Date({
    description:
      'The date and time the department was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
})

export const ErrorSchema = t.Object({
  code: t.Integer({ maximum: 9007199254740991, description: 'The error code.' }),
  message: t.String({ description: 'The description of the error.' }),
})

export const ErrorWithIdSchema = t.Object({
  error_id: t.String({
    description: 'The ID of the specific error instance. Used for traceability.',
  }),
  code: t.Integer({ maximum: 9007199254740991, description: 'The error code.' }),
  message: t.String({ description: 'The description of the error.' }),
})

export const ErrorWithStatusSchema = t.Object(
  {
    status: t.Integer({ maximum: 9007199254740991, description: 'The error code.' }),
    message: t.String({ description: 'The description of the error.' }),
  },
  { description: 'Error returning a status instead of code.' },
)

export const ErrorUnauthorizedSchema = ErrorWithStatusSchema

export const ErrorUnprocessableEntitySchema = t.Object(
  {
    code: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The error code.' })),
    message: t.String({ description: 'The description of the error.' }),
  },
  {
    description:
      'Unprocessable entity\n\nReturned, for example, when you try to modify a resource which is not a in state that would allow for modifications, e.g. a card invitation in state `failed`.',
  },
)

export const ExchangePartFromSchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      description: 'The ID of the account to sell currency from.',
    }),
    currency: CurrencySchema,
    amount: t.Optional(
      t.Number({
        format: 'double',
        description: 'The amount of currency.\nSpecify **only** if you want to sell currency.',
      }),
    ),
  },
  { description: 'The details of the currency to exchange from.' },
)

export const ExchangePartToSchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      description: 'The ID of the account to receive exchanged currency into.',
    }),
    currency: CurrencySchema,
    amount: t.Optional(
      t.Number({
        format: 'double',
        description: 'The amount of currency.\nSpecify **only** if you want to buy currency.',
      }),
    ),
  },
  { description: 'The details of the currency to exchange to.' },
)

export const FeeSchema = t.Object({
  amount: t.Optional(t.Number({ format: 'double', description: 'The fee amount.' })),
  currency: t.Optional(CurrencySchema),
})

export const ExchangeRateResponseSchema = t.Object({
  from: AmountWithCurrencySchema,
  to: AmountWithCurrencySchema,
  rate: t.Number({ format: 'double', description: 'The proposed exchange rate.' }),
  fee: FeeSchema,
  rate_date: t.Date({
    description:
      'The date of the proposed exchange rate in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
})

export const ExchangeReasonSchema = t.Object({
  code: t.UnionEnum(
    [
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
    ],
    { description: 'Category code of the reason for the exchange.', default: undefined },
  ),
  name: t.String({ description: 'Category name of the reason for the exchange.' }),
})

export const ExchangeReasonsSchema = t.Array(ExchangeReasonSchema, {
  example: [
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
  description: 'The list of available exchange reasons.',
})

export const ExchangeReasonCodeSchema = t.String({
  example: 'fund_transfer_and_intracompany_payment',
  description:
    'The reason code for the exchange.\nDepending on the country and the amount of funds to be exchanged, you might be required to provide an exchange reason. \nYou can check available reason codes with the [`GET /exchange-reasons` operation](https://developer.revolut.com/docs/api/business#get-exchange-reasons).\n\nIf an exchange reason is not required, this field is ignored.',
})

export const ExchangeRequestSchema = t.Object(
  {
    from: ExchangePartFromSchema,
    to: ExchangePartToSchema,
    reference: t.Optional(
      t.String({
        description:
          'The reference for the exchange transaction, provided by you.\nIt helps you to identify the transaction if you want to look it up later.',
      }),
    ),
    request_id: t.String({
      maxLength: 40,
      description:
        'The ID of the request, provided by you.\nIt helps you identify the transaction in your system.\n\n:::warning\nTo ensure that an exchange transaction is not processed multiple times if there are network or system errors,\nthe same `request_id` should be used for requests related to the same transaction.\n:::',
    }),
    exchange_reason_code: t.Optional(ExchangeReasonCodeSchema),
  },
  { description: 'The exchange information.' },
)

export const TransactionStateSchema = t.UnionEnum(
  ['created', 'pending', 'completed', 'declined', 'failed', 'reverted'],
  {
    description:
      "Indicates the transaction state.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | The transaction has been created and is either processed asynchronously or scheduled for a later time. |\n| **`pending`** | The transaction is pending until it's being processed. If the transfer is made between Revolut accounts, this state is skipped and the transaction is executed instantly. |\n| **`completed`** | The transaction was successful. |\n| **`declined`** | The transaction was unsuccessful. This can happen for a variety of reasons, for example, insufficient account balance, wrong receiver information, etc. |\n| **`failed`** | The transaction was unsuccessful. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc. |\n| **`reverted`** | The transaction was reverted. This can happen for a variety of reasons, for example, the receiver being inaccessible. |",
    default: undefined,
  },
)

export const ExchangeResponseSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'The ID of the created transaction.' })),
  type: t.Optional(
    t.String({ description: 'The type of the transaction. For money exchange, it is `exchange`.' }),
  ),
  reason_code: t.Optional(
    t.String({
      description:
        'The reason why the transaction was failed or declined.\n\nPresent only when the `state` parameter of the transaction is `declined` or `failed`.',
    }),
  ),
  created_at: t.Optional(
    t.Date({
      description:
        'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
  completed_at: t.Optional(
    t.Date({
      description:
        'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
  state: t.Optional(TransactionStateSchema),
})

export const ExpenseStateSchema = t.UnionEnum(
  [
    'missing_info',
    'awaiting_review',
    'rejected',
    'pending_reimbursement',
    'refund_requested',
    'refunded',
    'approved',
    'reverted',
  ],
  {
    description:
      "Indicates the state of the expense.\nPossible values:\n\n| Value | Description |\n| --- | --- |\n| **`missing_info`** | The expense is missing some required information. This is the initial state of the expense when it's first created. Once the missing information is provided, the expense is ready to be submitted. |\n| **`awaiting_review`** | The expense is awaiting approval before it can be completed. The approver can approve, reject, or request repayment for the expense. It is also possible for the submitter to undo the submission at this stage. |\n| **`rejected`** | The expense has been rejected by the approver. The expense submitter (typically, the payer) should fix the issue that was the reason for the rejection and resubmit the expense. |\n| **`pending_reimbursement`** | The reimbursement request has been approved, and the expense is awaiting reimbursement. This state is possible for reimbursements (transaction type = `External`). |\n| **`refund_requested`** | The expense has been rejected and repayment has been requested.* This state is possible for card transactions. It indicates that following the review, the approver rejected the expense and requested that it be paid back to the business account. This can happen, for example, if an employee accidentally makes a personal purchase with their business card. Once the money has been returned, the **admin** can mark this expense as repaid. |\n| **`refunded`** | The expense has been repaid.* This state indicates that the admin has marked the expense as repaid. |\n| **`approved`** | The expense has been approved and is now completed.* |\n| **`reverted`** | The expense has been reverted. This status indicates that the transaction related to the expense has been reverted. In such a case, the expense status is automatically set to `reverted`, and the expense is completed. This can happen, for example, when the transaction has been reverted by the merchant. |\n\n_*Additionally, if an admin has previously approved the expense, marked it as repaid/completed, or requested repayment, they can revert their decision.\nIn such a case, the expense goes back to the initial `missing_info` state._\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses#expense-state).",
    default: undefined,
  },
)

export const ExpenseTransactionTypeSchema = t.UnionEnum(
  ['atm', 'card_payment', 'fee', 'transfer', 'external', 'mileage_reimbursement', 'rev_payment'],
  {
    description:
      'The type of the [transaction](https://developer.revolut.com/docs/api/business#get-transaction) related to the expense.',
    default: undefined,
  },
)

export const LabelGroupSchema = t.Array(
  t.String({ example: 'HR', description: 'The name of the selected label.' }),
  {
    minItems: 1,
    maxItems: 1,
    example: ['HR'],
    description:
      'A label group with the selected label from that group.\n\nFor example, you might have a label group called **Department**, and the label you select from that group might be **HR**: `"Department": [ "HR" ]`.',
  },
)

export const TaxRateSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'The ID of the tax rate.' }),
    name: t.String({ minLength: 1, maxLength: 20, description: 'The name of the tax.' }),
    percentage: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 100,
        description:
          'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.',
      }),
    ),
  },
  {
    description:
      'The [tax rate](https://developer.revolut.com/docs/api/business#delete-tax-rate) applied to the expense split.',
  },
)

export const ExpenseSplitSchema = t.Object({
  amount: t.Object(
    { amount: t.Optional(AmountSchema), currency: t.Optional(CurrencySchema) },
    { description: 'The original amount of the expense split.' },
  ),
  category: CategorySchema,
  labels: t.Record(t.String(), LabelGroupSchema, {
    maxProperties: 5,
    example: { 'Office supplies': ['Photocopying'] },
    description:
      ':::note\nThis field replaces the expense-level `labels` field, which is now deprecated.\nDuring the deprecation period, the labels are filled as follows:\n- For expenses created before the migration, the expense-level label is copied to all splits of the expense.\n- For new expenses, the labels are set at the split level, and the expense-level label is populated with the first label from the first split.\n:::\n\nThe [labels](https://developer.revolut.com/docs/api/business#delete-label) assigned to the split, organised in groups.\n\nYou can have up to 5 label groups, with max. 1 label per group.\nEach split can have a different set of labels.\n\nThe labels are provided as an object, where each key is the name of a label group, and each value is a single-element array containing the selected label from that group.\n\nThis field is always returned, but it can be an empty object (`{}`) when the split has no labels.',
  }),
  tax_rate: TaxRateSchema,
})

export const ExpenseSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'The ID of the expense.' }),
  state: ExpenseStateSchema,
  transaction_type: ExpenseTransactionTypeSchema,
  description: t.Optional(t.String({ description: 'The description of the expense.' })),
  submitted_at: t.Optional(
    t.Date({
      description:
        'The date and time the expense was submitted in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
  completed_at: t.Optional(
    t.Date({
      description:
        'The date and time the expense was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
  payer: t.Optional(
    t.String({
      description:
        'The name of the [team member](https://developer.revolut.com/docs/api/business#delete-team-member) who made the transaction, refund request, or ATM withdrawal, or the name of the business if the related transaction is of type `fee`.',
    }),
  ),
  merchant: t.Optional(t.String({ description: 'The name of the merchant.' })),
  transaction_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The ID of the [transaction](https://developer.revolut.com/docs/api/business#get-transaction) related to the expense. Not available for transactions of type `external`.',
    }),
  ),
  expense_date: t.Date({
    description:
      "The expense data depends on the type of the expense and whether it has been completed.\n\nTypically, it's the date and time of the expense [transaction](https://developer.revolut.com/docs/api/business#get-transaction) in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n- If the transaction related to the expense is completed, it is the date and time of its completion ([`completed_at`](https://developer.revolut.com/docs/api/business#get-transaction#response)).\n- Otherwise, it is the date and time of its creation ([`created_at`](https://developer.revolut.com/docs/api/business#get-transaction#response)).\n\nFor reimbursements, it's the payment date provided in the reimbursement request.",
  }),
  labels: t.Record(t.String(), LabelGroupSchema, {
    maxProperties: 5,
    example: { 'Office supplies': ['Photocopying'], Department: ['HR'] },
    description:
      ':::warning [Deprecated]\nThis field is deprecated.\nLabels are now assigned per split and returned in `splits[].labels`.\nDuring the deprecation period, this field is still returned for backwards compatibility, and the labels are filled as follows:\n- For expenses created before the migration, the expense-level label is copied to all splits of the expense.\n- For new expenses, the labels are set at the split level, and the expense-level label is populated with the label from the first split.\nThis field will be removed in a future release.\n:::\n\nThe [labels](https://developer.revolut.com/docs/api/business#delete-label) added to the expense, organised in groups.\n\nYou can have up to 5 label groups, with max. 1 label per group.\n\nThe labels are provided as an object, where each key is the name of a label group, and each value is a single-element array containing the selected label from that group.\n\nThis field is always returned, but it can be an empty object (`{}`) if no label is assigned.',
    deprecated: true,
  }),
  splits: t.Array(ExpenseSplitSchema, {
    description:
      'The splits of the expense.\n\nA single expense can be divided into multiple parts (splits), for example, to allocate different portions of the expense to different categories.',
  }),
  receipt_ids: t.Array(t.String({ format: 'uuid' }), {
    description: 'The IDs of the receipts related to the expense.',
  }),
  spent_amount: t.Object(
    { amount: AmountSchema, currency: CurrencySchema },
    {
      description:
        'The expense amount in billed currency.\n\nIf the expense involves FX, this currency can differ from the currency of the splits.',
    },
  ),
})

export const ExpensesSchema = t.Array(ExpenseSchema)

export const IndicativeQuoteEstimatedArrivalSchema = t.Object(
  {
    date: t.Date({
      description:
        'The estimated arrival date provided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    speed: t.UnionEnum(['instant', 'in_seconds', 'today', 'tomorrow', 'by_date'], {
      description:
        'The expected speed of the transfer.\n\nPossible values are:\n| Value | Description |\n| --- | --- |\n| **`instant`** | The funds are expected to reach the recipient **immediately** after the transfer is created. |\n| **`in_seconds`** | The funds are expected to reach the recipient **within 5 minutes** after the transfer is created. |\n| **`today`** | The funds are expected to reach the recipient by the end of the **same day** the transfer is created. |\n| **`tomorrow`** | The funds are expected to reach the recipient by the end of the **day after** the transfer is created. |\n| **`by_date`** | The funds are expected to reach the recipient by the end of the **day specified** in the `date` parameter. |',
      default: undefined,
    }),
  },
  {
    description:
      'Estimated time and speed of funds arrival in relation to the current date and time.\nPresent if such information is available.',
  },
)

export const SimpleFeeSchema = t.Object(
  {
    amount: t.Number({ format: 'double', description: 'Fee amount in major units.' }),
    currency: CurrencySchema,
  },
  { description: 'A specific fee component.' },
)

export const IndicativeQuoteFeeBreakdownSchema = t.Object(
  { transfer_fee: t.Optional(SimpleFeeSchema), exchange_fee: t.Optional(SimpleFeeSchema) },
  {
    description:
      'Breakdown of transfer and exchange fees.\n\nWhen the total `fee` is zero, this field is omitted from the response.',
  },
)

export const IndicativeQuoteFeeSchema = t.Object(
  {
    amount: t.Number({ format: 'double', description: 'Fee amount in major units.' }),
    currency: CurrencySchema,
    breakdown: t.Optional(IndicativeQuoteFeeBreakdownSchema),
  },
  { description: 'Details of the total fee for the transfer.' },
)

export const IndicativeQuoteRequestSchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      description: 'The ID of the account from which the transfer will be made.',
    }),
    receiver: PaymentReceiverSchema,
    amount: t.Number({ format: 'double', description: 'The transfer amount in major units.' }),
    currency: CurrencySchema,
    charge_bearer: t.Optional(ChargeBearerSchema),
    transfer_reason_code: t.Optional(TransferReasonCodeSchema),
    exchange_reason_code: t.Optional(ExchangeReasonCodeSchema),
  },
  { description: 'The request details for an indicative quote.' },
)

export const MoneySchema = t.Object(
  {
    amount: t.Number({ format: 'double', description: 'Amount in major units.' }),
    currency: CurrencySchema,
  },
  { description: 'A monetary amount and its associated currency.' },
)

export const IndicativeQuoteResponseSchema = t.Object(
  {
    amount: MoneySchema,
    fee: IndicativeQuoteFeeSchema,
    estimated_total: MoneySchema,
    estimated_exchange_rate: t.Optional(
      t.String({
        description:
          'Exchange rate for the transfer.\n\nFor same-currency transfers, this field is omitted from the response.',
      }),
    ),
    estimated_amount_after_exchange: t.Optional(MoneySchema),
    estimated_arrival: t.Optional(IndicativeQuoteEstimatedArrivalSchema),
    warnings: t.Optional(
      t.Array(t.Literal('volatile_fx_rate'), {
        description:
          'Potential warnings regarding the quote:\n\n| Value | Description |\n| --- | --- |\n| **`volatile_fx_rate`** | Returned when the specified FX rate is volatile. |',
      }),
    ),
  },
  { description: 'The expected processing attributes for a potential transfer.' },
)

export const LabelGroupResponseSchema = t.Object({
  id: t.Readonly(
    t.String({ format: 'uuid', description: 'The unique ID of the label group.', readOnly: true }),
  ),
  name: t.String({ minLength: 1, maxLength: 100, description: 'The name of the label group.' }),
  created_at: t.Readonly(
    t.Date({
      description:
        'The date and time the label group was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
  ),
  updated_at: t.Readonly(
    t.Date({
      description:
        'The date and time the label group was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
  ),
})

export const LabelResponseSchema = t.Object({
  id: t.Readonly(
    t.String({ format: 'uuid', description: 'The unique ID of the label.', readOnly: true }),
  ),
  name: t.String({ minLength: 1, maxLength: 100, description: 'The name of the label.' }),
  created_at: t.Readonly(
    t.Date({
      description:
        'The date and time the label was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
  ),
  updated_at: t.Readonly(
    t.Date({
      description:
        'The date and time the label was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
  ),
})

export const PaymentStateSchema = t.UnionEnum(
  ['CREATED', 'PENDING', 'COMPLETED', 'REVERTED', 'DECLINED', 'CANCELLED', 'FAILED', 'DELETED'],
  { description: 'Indicates the state of the transaction.', default: undefined },
)

export const PaymentInfoSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      description:
        'The ID of the payment.\n\nDo not confuse it with the [payment draft ID](https://developer.revolut.com/docs/api/business#get-payment-drafts#response) or [transaction ID](https://developer.revolut.com/docs/api/business#get-transaction).',
    }),
    amount: AmountWithCurrencySchema,
    currency: t.Optional(CurrencySchema),
    account_id: t.String({ format: 'uuid', description: 'The ID of the account to pay from.' }),
    receiver: t.Optional(PaymentReceiverSchema),
    state: PaymentStateSchema,
    reason: t.Optional(t.String({ description: 'The reason for the current state.' })),
    error_message: t.Optional(t.String({ description: 'The description of the error message.' })),
    current_charge_options: t.Object(
      {
        from: AmountWithCurrencySchema,
        to: AmountWithCurrencySchema,
        rate: t.Optional(t.String()),
        fee: t.Optional(AmountWithCurrencySchema),
      },
      { description: 'The explanation of conversion process.' },
    ),
    reference: t.Optional(t.String({ description: 'The description of the transaction.' })),
    transfer_reason_code: t.Optional(TransferReasonCodeSchema),
  },
  { description: 'The details of the payment draft.' },
)

export const PaymentDraftResponseSchema = t.Object({
  scheduled_for: t.Optional(
    t.Date({
      description:
        'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
  title: t.Optional(t.String({ description: 'The title of the payment draft.' })),
  payments: t.Array(PaymentInfoSchema, { description: 'The list of payments in the bulk.' }),
  source: t.Optional(
    t.UnionEnum(['api', 'integration', 'email', 'business_app'], {
      description: 'The source from which the payment draft was created.',
      default: undefined,
    }),
  ),
})

export const PageTokenSchema = t.String({
  format: 'byte',
  example: 'MjAyNi0wMS0wMVQwOToxMzoxNS40MDZaN2RhNTFjZGY0LTZiYjctNDRkNi04OWU1LTc2OWEzZGYxZDc5ZA',
  description:
    'Cursor for the next page. \nUsed for pagination when the total number of results exceeds the maximum number per page.\n\nTo get the next page of results, make a new request and set `page_token` to the `next_page_token` value returned in the previous response.\nOmit this parameter to fetch the first page.\n:::note\nIf there are no more results to fetch, `next_page_token` is not returned in the response.\n:::',
})

export const PaymentOrderInfoSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'The ID of the payment draft.' }),
    scheduled_for: t.Optional(
      t.Date({
        description:
          'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
    title: t.Optional(t.String({ description: 'The title of the payment draft.' })),
    payments_count: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of payments in the payment draft.',
    }),
    source: t.Optional(
      t.UnionEnum(['api', 'integration', 'email', 'business_app'], {
        description: 'The source from which the payment draft was created.',
        default: undefined,
      }),
    ),
  },
  { description: 'A list of payments.' },
)

export const PaymentDraftsResponseSchema = t.Object({
  payment_orders: t.Array(PaymentOrderInfoSchema, {
    description: "The list of payment drafts that haven't been sent for processing.",
  }),
})

export const PaymentRequirementsRequestSchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      description: 'The ID of the account from which the transfer will be made.',
    }),
    receiver: PaymentReceiverSchema,
  },
  { description: 'The request details to evaluate payment requirements.' },
)

export const PaymentRequirementsFieldRegexSchema = t.Object(
  {
    pattern: t.String({ description: 'The regex pattern the field value must match.' }),
    description: t.String({ description: 'A human-readable description of the regex constraint.' }),
  },
  { description: 'Regular expression validation rules.' },
)

export const PaymentRequirementsFieldValidationSchema = t.Object(
  {
    min_length: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The minimum allowed character length for the field value.',
      }),
    ),
    max_length: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The maximum allowed character length for the field value.',
      }),
    ),
    regex: t.Optional(PaymentRequirementsFieldRegexSchema),
  },
  { description: 'Validation rules applied to the field.' },
)

export const PaymentRequirementsFieldOptionSchema = t.Object(
  {
    value: t.String({ description: 'The accepted value to be passed to the API.' }),
    default: t.Optional(
      t.Boolean({ description: 'Indicates the default option for the field if there is one.' }),
    ),
  },
  { description: 'An allowed value option for the field.' },
)

export const PaymentRequirementsFieldSchema = t.Object(
  {
    name: t.String({
      description:
        'The name of the field to be provided in the [`/pay` endpoint](https://developer.revolut.com/docs/business#create-payment) request body.\nMatches the field names in the `/pay` endpoint exactly.\n\nE.g. `reference`, `charge_bearer`, `transfer_reason_code`, `exchange_reason_code`, `fiscal_code`.\n\nUniversally required fields (such as `amount`, `account_id`, `receiver`, and `request_id`) are always required and are intentionally excluded from this response.\nFor field descriptions, see the [`/pay` endpoint](https://developer.revolut.com/docs/business#create-payment) request body.',
    }),
    required: t.Boolean({
      description: 'Indicates whether this field must be provided for the given transfer.',
    }),
    validation: t.Optional(PaymentRequirementsFieldValidationSchema),
    options: t.Optional(
      t.Array(PaymentRequirementsFieldOptionSchema, {
        description:
          'A list of allowed values for the field (enum).\nIf provided, the field value must be one of these options.',
      }),
    ),
  },
  { description: 'Represents a contextual field and its rules.' },
)

export const PaymentRequirementsResponseSchema = t.Object(
  {
    fields: t.Array(PaymentRequirementsFieldSchema, {
      description:
        'A list of applicable and conditionally required fields for the specific payment context.',
    }),
  },
  { description: 'The response containing applicable payment fields and their validation rules.' },
)

export const PayoutLinkStateSchema = t.UnionEnum(
  ['created', 'failed', 'awaiting', 'active', 'expired', 'cancelled', 'processing', 'processed'],
  {
    description:
      "The state that the payout link is in.\nPossible states are:\n\n| Value | Description |\n| --- | --- |\n| **`created`** | The payout link has been created, but the amount has not yet been [blocked](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links#sender-link-generation). |\n| **`failed`** | The payout link couldn't be generated due to a failure during transaction booking. |\n| **`awaiting`** | The payout link is awaiting approval. |\n| **`active`** | The payout link can be redeemed. |\n| **`expired`** | The payout link cannot be redeemed because it wasn't claimed before its expiry date. |\n| **`cancelled`** | The payout link cannot be redeemed because it was cancelled. |\n| **`processing`** | The payout link has been redeemed and is being processed. |\n| **`processed`** | The payout link has been redeemed and the money has been transferred to the recipient. |",
    default: undefined,
  },
)

export const PayoutLinkExpiryDateSchema = t.Date({
  example: '2023‐07‐20T15:09:24Z',
  description:
    "The date and time after which the payout link expires in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).\nIf the recipient doesn't claim the money before then, the payout link expires and is no longer available.\n\nThe default and maximum value is the date and time of creating the link + 7 days.",
  default: 'now + 7 days',
})

export const PayoutLinkReferenceSchema = t.String({
  example: 'Rent',
  description: 'The reference for the payout transaction, provided by the sender.',
})

export const PayoutLinkInitialPropsSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'The ID of the payout link.' }),
  state: PayoutLinkStateSchema,
  created_at: t.Date({
    description:
      'The date and time the payout link was created in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).',
  }),
  updated_at: t.Date({
    description:
      'The date and time the payout link was last updated in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).',
  }),
  counterparty_name: PayoutLinkCounterpartyNameSchema,
  save_counterparty: t.Boolean({
    description:
      "Indicates whether you chose to save the recipient as your counterparty upon link claim. \nIf `false` then the counterparty will not show up on your counterparties list, for example, when you [retrieve your counterparties](https://developer.revolut.com/docs/api/business#get-counterparties). \nHowever, you can still [retrieve this counterparty by its ID](https://developer.revolut.com/docs/api/business#get-counterparty).\n\nIf you didn't choose to save the counterparty on link creation, you can still do it from your transactions list in the Business app.",
    default: false,
  }),
  request_id: PayoutLinkRequestIdSchema,
  expiry_date: t.Optional(PayoutLinkExpiryDateSchema),
  payout_methods: PayoutLinkPayoutMethodsSchema,
  account_id: PayoutLinkAccountIdSchema,
  amount: PayoutLinkAmountSchema,
  currency: CurrencySchema,
  url: t.Optional(
    t.String({
      format: 'uri',
      description: 'The URL of the payout link. Returned only for active payout links.',
    }),
  ),
  reference: PayoutLinkReferenceSchema,
  transfer_reason_code: t.Optional(TransferReasonCodeSchema),
})

export const PayoutLinkAdditionalPropsSchema = t.Object({
  counterparty_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        "The ID of the counterparty created based on the recipient's details. \n\n:::note\nBy default, the newly created counterparty is hidden from your counterparties list. \n\nTo automatically save it when the link is claimed, pass the `save_counterparty` parameter set to `true`. \n\nAlternatively, you can add the recipient to your counterparties later from the list of transactions in the Business app.\n:::",
    }),
  ),
  transaction_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The ID of the created transaction. Returned only if the payout has been claimed.',
    }),
  ),
  cancellation_reason: t.ReadonlyOptional(
    t.Literal('too_many_name_check_attempts', {
      description: 'The reason for which the payout link was cancelled.',
      readOnly: true,
    }),
  ),
})

export const PayoutLinkSchema = t.Intersect([
  PayoutLinkInitialPropsSchema,
  PayoutLinkAdditionalPropsSchema,
])

export const PayoutLinksSchema = t.Array(PayoutLinkSchema, {
  description: 'A list of payout links',
})

export const ResourceCreatedResponseSchema = t.Object(
  { id: t.Optional(t.String({ format: 'uuid', description: 'The ID of the created resource.' })) },
  { description: 'Successfully created resource.' },
)

export const RoleSchema = t.Object({
  id: t.String({
    description: 'The ID of the role. This can be a UUID or other default role such as `OWNER`.',
  }),
  name: t.String({ description: 'The name of the role.' }),
  created_at: t.Date({
    description:
      'The date and time the role was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  updated_at: t.Date({
    description:
      'The date and time the role was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
})

export const TaxRateResponseSchema = t.Object({
  id: t.Readonly(
    t.String({ format: 'uuid', description: 'The unique ID of the tax rate.', readOnly: true }),
  ),
  name: t.String({ minLength: 1, maxLength: 20, description: 'The name of the tax.' }),
  created_at: t.Readonly(
    t.Date({
      description:
        'The date and time the tax rate was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
  ),
  updated_at: t.Readonly(
    t.Date({
      description:
        'The date and time the tax rate was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
  ),
  percentage: t.Optional(
    t.Number({
      format: 'double',
      minimum: -100,
      maximum: 100,
      description:
        'The tax rate percentage applied to the taxable amount. For example, `23` for 23%.\n\n:::note\nYou cannot create negative tax rates manually. \nHowever, negative tax rates might be synced from your accounting software, if integrated. \n:::',
    }),
  ),
})

export const TeamMemberStateSchema = t.UnionEnum(
  ['created', 'confirmed', 'waiting', 'active', 'locked', 'disabled'],
  { description: 'The state that the team member is in.', default: undefined },
)

export const TeamMemberSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'The ID of the team member.' }),
  email: t.String({ format: 'email', description: 'The email of the team member.' }),
  first_name: t.Optional(t.String({ description: "The team member's first name." })),
  last_name: t.Optional(t.String({ description: "The team member's last name." })),
  state: TeamMemberStateSchema,
  role_id: t.String({
    description:
      "The ID of the team member's [role](https://developer.revolut.com/docs/api/business#get-roles). This can be a UUID or other default role such as `Owner`.",
  }),
  created_at: t.Date({
    description:
      'The date and time the team member was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  updated_at: t.Date({
    description:
      'The date and time the team member was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  department_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The ID of the [department](https://developer.revolut.com/docs/api/business#get-departments) the team member is assigned to.',
    }),
  ),
  manager_id: t.Optional(
    t.String({ format: 'uuid', description: "The ID of the team member's manager." }),
  ),
})

export const TransactionTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Indicates the transaction type.', default: undefined },
)

export const TransactionMerchantSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid', description: 'The ID of the merchant.' })),
    name: t.Optional(
      t.String({
        example: 'Acme Corp.',
        description:
          'The name of the merchant. If `full_name` is available and merchant mapping applies, this is the cleaned, mapped name.',
      }),
    ),
    full_name: t.Optional(
      t.String({
        example: 'ACME*1234MN1HA2',
        description: 'The original merchant name supplied by the card network.',
      }),
    ),
    city: t.Optional(t.String({ description: 'The city of the merchant.' })),
    category_code: t.Optional(t.String({ description: 'The category code of the merchant.' })),
    country: t.Optional(CountryCodeMerchantSchema),
  },
  { description: 'The information about the merchant (only for card transactions).' },
)

export const TransactionCounterpartyAccountTypeSchema = t.UnionEnum(
  ['self', 'revolut', 'external'],
  { description: 'Indicates the type of the account.', default: undefined },
)

export const TransactionCounterpartySchema = t.Object({
  account_id: t.Optional(
    t.String({ format: 'uuid', description: 'The ID of the counterparty account.' }),
  ),
  account_type: TransactionCounterpartyAccountTypeSchema,
  id: t.Optional(t.String({ format: 'uuid', description: 'The ID of the counterparty.' })),
})

export const TransactionLegSchema = t.Object(
  {
    leg_id: t.String({ format: 'uuid', description: 'The ID of the leg.' }),
    amount: t.Number({ format: 'double', description: 'The amount of the transaction.' }),
    fee: t.Optional(
      t.Number({ format: 'double', description: 'The amount of the transaction fee.' }),
    ),
    currency: CurrencySchema,
    bill_amount: t.Optional(
      t.Number({
        format: 'double',
        description: 'The billing amount for cross-currency payments.',
      }),
    ),
    bill_currency: t.Optional(CurrencySchema),
    account_id: t.String({
      format: 'uuid',
      description: 'The ID of the account that the transaction is associated with.',
    }),
    counterparty: t.Optional(TransactionCounterpartySchema),
    description: t.Optional(t.String({ description: 'The transaction leg purpose.' })),
    balance: t.Optional(
      t.Number({
        format: 'double',
        description: 'The total balance of the account that the transaction is associated with.',
      }),
    ),
  },
  {
    description:
      'The legs of the transaction:\n- For transactions between your Revolut accounts, there can be 2 legs, for example, an internal transfer made out of the BGP account and into the EUR account.\n- For transactions in other cases, there is only 1 leg.',
  },
)

export const TransactionCardSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid', description: 'The ID of the card.' })),
    card_number: t.Optional(t.String({ description: 'The masked card number.' })),
    first_name: t.Optional(t.String({ description: 'The first name of the cardholder.' })),
    last_name: t.Optional(t.String({ description: 'The last name of the cardholder.' })),
    phone: t.Optional(
      t.String({
        description:
          'The phone number of the cardholder in [E.164](https://en.wikipedia.org/wiki/E.164) format.',
      }),
    ),
    references: t.Optional(
      t.Array(CardReferenceSchema, {
        minItems: 1,
        maxItems: 5,
        description:
          'Card references ([`references`](https://developer.revolut.com/docs/api/business#get-card#response)).\n\n:::note\nThese are the references that were assigned to the card at the time the transaction was made.\nAny [update](https://developer.revolut.com/docs/api/business#update-card-references) to card references does not affect existing transactions.\n:::',
      }),
    ),
  },
  { description: 'The details of the card associated with the transaction.' },
)

export const TransactionSchema = t.Object({
  id: t.String({ description: 'The ID of the transaction.' }),
  type: TransactionTypeSchema,
  request_id: t.Optional(t.String({ description: 'The request ID that you provided previously.' })),
  state: TransactionStateSchema,
  reason_code: t.Optional(
    t.String({
      description: 'The reason code when the transaction `state` is `declined` or `failed`.',
    }),
  ),
  created_at: t.Date({
    description:
      'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  updated_at: t.Date({
    description:
      'The date and time the transaction was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  completed_at: t.Optional(
    t.Date({
      description:
        'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. \nThis is required when the transaction `state` is `completed`.',
    }),
  ),
  scheduled_for: t.Optional(
    t.Date({
      description:
        'The scheduled date of the payment, if applicable.\nProvided in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
  related_transaction_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The ID of the original transaction to which this transaction is related. \nReturned, for example, when this transaction is a refund of the related transaction, or for transactions related to cashback.',
    }),
  ),
  merchant: t.Optional(TransactionMerchantSchema),
  reference: t.Optional(t.String({ description: 'The payment reference.' })),
  legs: t.Array(TransactionLegSchema, {
    description:
      'The legs of the transaction:\n- For transactions between your Revolut accounts, there can be 2 legs, for example, an internal transfer made out of the GBP account and into the EUR account.\n- For transactions in other cases, there is only 1 leg.',
  }),
  card: t.Optional(TransactionCardSchema),
  auth_code: t.Optional(
    t.String({
      description:
        'The authorization code from the card network.\nReturned for card transactions when the authorization code is available.',
    }),
  ),
})

export const TransactionsSchema = t.Array(TransactionSchema)

export const TransactionPaymentRequestSchema = t.Object({
  request_id: t.String({
    maxLength: 40,
    description:
      'A unique identifier for the transaction, provided by you.  \nThis is used for idempotency to prevent duplicate payments. \nThere are no strict format requirements, but we recommend using UUID v4 values.\n\n:::tip[Retrying requests safely with idempotency]\nIf you do not receive a response (for example, due to a network error or timeout), you can safely retry the request using the same `request_id`. \n\nIf a transaction with the same `request_id` was already created, the API will not create a duplicate transaction.\n\n:::warning[Idempotency expiry]\nIdempotency checks apply only to transactions created **within the last 2 weeks**. \nReusing a `request_id` **after this period** may result in a **new transaction being created**.\n:::',
  }),
  account_id: t.String({
    format: 'uuid',
    description: 'The ID of the account that you send the funds from.',
  }),
  receiver: PaymentReceiverSchema,
  amount: t.Number({ format: 'double', description: 'The amount to transfer.' }),
  currency: CurrencySchema,
  reference: t.Optional(
    t.String({
      maxLength: 140,
      description:
        'The reference for the payment.\n\n- For **BRL**/**KRW**/**VND**/**COP**/**LKR**/**CLP**/**NPR** company transfers, and all **INR** transfers:\n          \n  This field must specify the commercial invoice number.\n\n- For other corridors:\n\n  A piece of text or number you provide to help identify what the payment relates to.\n  It can be used, for example, for reconciliation or tracking purposes.\n\n  You might include an invoice number, account or transaction ID, or any other reference meaningful to you.\n\nIf the provided reference is longer than 140 characters, it will be truncated.\nNote that some recipient banks might truncate the reference even further.',
    }),
  ),
  charge_bearer: t.Optional(ChargeBearerSchema),
  transfer_reason_code: t.Optional(TransferReasonCodeSchema),
  exchange_reason_code: t.Optional(ExchangeReasonCodeSchema),
  fiscal_code: t.Optional(
    t.String({
      pattern: '^[a-zA-Z0-9]+$',
      maxLength: 50,
      example: 'RO12345678',
      description:
        "Fiscal code of the payer, required for payments to Romanian tax authority beneficiaries (counterparty BIC: `TREZROBUXXX`).\n\nThe business's own tax identification number (TIN) is attached automatically from the business profile.",
    }),
  ),
  name_validation_id: t.Optional(
    t.String({
      format: 'uuid',
      example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      description:
        'The identifier returned by a preceding [account name validation (CoP)](https://developer.revolut.com/docs/api/business#validate-account-name) check.\n\nPass this to link the CoP check to the payment, preventing rate-limiting issues in regions like Romania, where CoP queries are limited to 3 per 24 hours without an initiated payment.',
    }),
  ),
})

export const TransferReasonSchema = t.Object({
  country: CountryCodeSchema,
  currency: CurrencySchema,
  code: t.UnionEnum(
    [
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
    ],
    { description: 'Category name of the transfer reason.', default: undefined },
  ),
  description: t.String({ description: 'The description of the given transfer reason.' }),
})

export const TransferReasonsSchema = t.Array(TransferReasonSchema)

export const TransferRequestSchema = t.Object(
  {
    request_id: t.String({
      maxLength: 40,
      description:
        'The ID of the request, provided by you.\nIt helps you identify the transaction in your system.\n\n:::warning\nTo ensure that a transfer is not processed multiple times if there are network or system errors,\nthe same `request_id` should be used for requests related to the same transfer.\n:::',
    }),
    source_account_id: t.String({
      format: 'uuid',
      description: 'The ID of the source account that you transfer the funds from.',
    }),
    target_account_id: t.String({
      format: 'uuid',
      description: 'The ID of the target account that you transfer the funds to.',
    }),
    amount: t.Number({
      format: 'double',
      description: 'The amount of the funds to be transferred.',
    }),
    currency: CurrencySchema,
    reference: t.Optional(t.String({ description: 'The reference for the funds transfer.' })),
  },
  { description: 'Transfer the funds between accounts of the business in the same currency.' },
)

export const TransferResponseSchema = t.Object({
  id: t.String({ description: 'The ID of the transaction created.' }),
  state: TransactionStateSchema,
  created_at: t.Date({
    description:
      'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  }),
  completed_at: t.Optional(
    t.Date({
      description:
        'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
  ),
})

export const UpdateAccountingCategoryRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 60,
        example: 'Work From Home equipment',
        description: 'The new full name for the accounting category.',
      }),
    ),
    code: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        example: 'WFH',
        description: 'The new code name for the accounting category.',
      }),
    ),
    default_tax_rate_id: t.Optional(
      t.String({
        format: 'uuid',
        example: 'f93f6c3e-bf95-4b58-bfcd-e642c4fc098e',
        description:
          'The ID of the new default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
      }),
    ),
  },
  { minProperties: 1, description: 'The new settings for the accounting category.' },
)

export const UpdateDraftPaymentRequestSchema = t.Object(
  {
    receiver: t.Optional(PaymentReceiverSchema),
    amount: t.Optional(
      t.Number({
        format: 'double',
        exclusiveMinimum: 0,
        description: 'The amount of the payment.',
      }),
    ),
    currency: t.Optional(CurrencySchema),
    reference: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.',
      }),
    ),
    charge_bearer: t.Optional(
      t.Union([
        t.UnionEnum(['shared', 'debtor'], {
          description:
            'The party that should bear the transaction fees related to the selected transaction route if applied.\n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    transfer_reason_code: t.Optional(TransferReasonCodeSchema),
  },
  { minProperties: 1, description: 'The updated details of a single payment in a payment draft.' },
)

export const UpdateLabelGroupRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 100,
      description: 'The new name for the label group.',
    }),
  },
  { description: 'The new name for the label group.' },
)

export const UpdateLabelRequestSchema = t.Object(
  { name: t.String({ minLength: 1, maxLength: 100, description: 'The new name for the label.' }) },
  { description: 'The new name for the label.' },
)

export const UpdatePaymentDraftRequestSchema = t.Object(
  {
    title: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 255,
          description: 'The title of the payment draft. To clear the title, provide `null`.',
        }),
        t.Null(),
      ]),
    ),
    schedule_for: t.Optional(
      t.Union([
        t.Date({
          description:
            'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\n:::note\nThe date must be in the future.\n:::\n\nTo clear the scheduled date, provide `null`.',
        }),
        t.Null(),
      ]),
    ),
  },
  { minProperties: 1, description: 'The updated metadata of a payment draft.' },
)

export const UpdateTaxRateRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({ minLength: 1, maxLength: 20, description: 'The new name for the tax rate.' }),
    ),
  },
  { minProperties: 1, description: 'The new setting for the tax rate.' },
)

export const UpdateWebhookRequestSchema = t.Object({
  url: t.Optional(UrlSchema),
  events: t.Optional(
    t.Array(WebhookEventTypeSchema, { description: 'A list of event types to subscribe to.' }),
  ),
})

export const AccountNameValidationIdSchema = t.String({
  format: 'uuid',
  example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  description:
    'The unique identifier of a CoP (Confirmation of Payee) check.\n\nPass this as `name_validation_id` on a subsequent [`POST /pay`](https://developer.revolut.com/docs/api/business#create-payment) request to link the check to the payment.\nThis prevents rate-limiting issues in regions like Romania, where CoP queries are limited to 3 per 24 hours without an initiated payment.',
})

export const ValidateAccountNameRequestSchema = t.Unknown()

export const ValidateAccountNameRequestUKSchema = t.Object(
  {
    account_no: t.String({ description: 'The account number of the counterparty.' }),
    sort_code: t.String({ description: "The sort code of the counterparty's account." }),
    company_name: t.Optional(
      t.String({
        description:
          'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
      }),
    ),
    individual_name: t.Optional(
      t.Object(
        {
          first_name: t.String({ description: 'The first name of the recipient.' }),
          last_name: t.String({ description: 'The last name of the recipient.' }),
        },
        {
          description:
            "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
        },
      ),
    ),
  },
  { title: 'UK' },
)

export const ValidateAccountNameRequestAUSchema = t.Object(
  {
    account_no: t.String({ description: 'The account number of the counterparty.' }),
    bsb: t.String({
      description:
        "The BSB (Bank-State-Branch) number for the counterparty's account.\nUsed to identify the bank and branch in Australia.",
    }),
    company_name: t.Optional(
      t.String({
        description:
          'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
      }),
    ),
    individual_name: t.Optional(
      t.Object(
        {
          first_name: t.String({ description: 'The first name of the recipient.' }),
          last_name: t.String({ description: 'The last name of the recipient.' }),
        },
        {
          description:
            "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
        },
      ),
    ),
  },
  { title: 'AU' },
)

export const ValidateAccountNameRequestROSchema = t.Object(
  {
    iban: t.String({
      description: "The IBAN (International Bank Account Number) for the counterparty's account.",
    }),
    bic: t.Optional(
      t.String({
        description:
          "The BIC (Bank Identifier Code) for the counterparty's account.\nAlso known as the SWIFT code.\nThis value is optional. \nIt can be provided, for example, when the automatic BIC detection fails and the check is unsuccessful.",
      }),
    ),
    recipient_country: t.String({
      pattern: '^[A-Z]{2}$',
      example: 'RO',
      description:
        "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.\n\nFor RO CoP, the **possible value** is `RO`.",
    }),
    recipient_currency: t.String({
      pattern: '^[A-Z]{3}$',
      example: 'RON',
      description:
        'The counterparty account’s currency, provided as a 3-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code.\n\nFor RO CoP, the **possible value** is `RON`.\n',
    }),
    company_name: t.Optional(
      t.String({
        description:
          'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n\nⓘ Note that for [RO](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services), the name you provide helps identify the request, but is **not** used for the actual check.\nThe API simply returns the partially masked name associated with the IBAN for you to validate.\nTherefore, the returned name may differ from the one you provide.\n',
      }),
    ),
    individual_name: t.Optional(
      t.Object(
        {
          first_name: t.String({ description: 'The first name of the recipient.' }),
          last_name: t.String({ description: 'The last name of the recipient.' }),
        },
        {
          description:
            "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n\nⓘ Note that for [RO](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services), the name you provide helps identify the request, but is **not** used for the actual check.\nThe API simply returns the partially masked name associated with the IBAN for you to validate.\nTherefore, the returned name may differ from the one you provide.\n",
        },
      ),
    ),
  },
  { title: 'RO' },
)

export const ValidateAccountNameRequestEURSchema = t.Object(
  {
    iban: t.String({
      description: "The IBAN (International Bank Account Number) for the counterparty's account.",
    }),
    bic: t.Optional(
      t.String({
        description:
          "The BIC (Bank Identifier Code) for the counterparty's account.\nAlso known as the SWIFT code.\nIt can be provided, for example, when the automatic BIC detection fails and the check is unsuccessful.",
      }),
    ),
    recipient_country: t.String({
      pattern: '^[A-Z]{2}$',
      example: 'FR',
      description:
        "The counterparty's bank country, provided as a 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) code.",
    }),
    recipient_currency: t.String({
      pattern: '^[A-Z]{3}$',
      example: 'EUR',
      description:
        'The counterparty account’s currency, provided as a 3-letter [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code.\n\nFor VoP, the **possible value** is `EUR`.\n',
    }),
    company_name: t.Optional(
      t.String({
        description:
          'The name of the business counterparty.\n\n**Required** when the account type is business (`individual_name` is not specified).\n',
      }),
    ),
    individual_name: t.Optional(
      t.Object(
        {
          first_name: t.String({ description: 'The first name of the recipient.' }),
          last_name: t.String({ description: 'The last name of the recipient.' }),
        },
        {
          description:
            "The name of the individual counterparty, split into first name and last name.\n\n**Required** when the account type is personal (`company_name` isn't specified).\n",
        },
      ),
    ),
  },
  { title: 'EUR' },
)

export const ValidateAccountNameResponseSchema = t.Unknown()

export const ValidateAccountNameResponseUKSchema = t.Object(
  {
    result_code: t.UnionEnum(
      ['matched', 'close_match', 'not_matched', 'cannot_be_checked', 'temporarily_unavailable'],
      {
        description:
          "The result of the check. \n\nPossible values for UK:\n\n| Result code       | Description |\n|-------------------|-------------|\n| **`matched`**     | The name and account type match the provided details. |\n| **`close_match`** | The name and/or account type are similar to the provided values: <ul><li>The name is a match, but the account type is incorrect. For example, an individual recipient's name was provided under `company_name`. The **actual account type** is returned.</li><li>The name is similar to the provided values. Account type is correct. The **actual name** is returned.</li><li>The name is similar to the provided values, and the account type is incorrect. The **actual values** are returned.</li></ul>The actual values are returned. |\n| **`not_matched`** | The name and account type don't match the provided values. |\n| **`cannot_be_checked`** | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
        default: undefined,
      },
    ),
    reason: t.Optional(AccountNameValidationReasonUKSchema),
    company_name: t.Optional(
      t.String({
        description:
          'The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual full name is returned, otherwise, the name you provided is returned.',
      }),
    ),
    individual_name: t.Optional(
      t.Object(
        {
          first_name: t.String({ description: 'The first name of the recipient.' }),
          last_name: t.String({ description: 'The last name of the recipient.' }),
        },
        {
          description:
            'The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual first and last names are returned in full.',
        },
      ),
    ),
    name_validation_id: t.Optional(AccountNameValidationIdSchema),
  },
  { title: 'UK' },
)

export const ValidateAccountNameResponseAUSchema = t.Object(
  {
    result_code: t.UnionEnum(
      ['matched', 'close_match', 'not_matched', 'cannot_be_checked', 'temporarily_unavailable'],
      {
        description:
          "The result of the check. \n\nPossible values for AU:\n\n| Result code                        | Description |\n|------------------------------------|-------------|\n| **`matched`**                      | The name matches the provided details. For personal accounts, this also covers **close matches**, in which case the **actual name** is returned. |\n| **`close_match` (business account)** | The name is similar to the provided value. |\n| **`not_matched`**                  | The name doesn't match the provided values. |\n| **`cannot_be_checked`**            | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`**      | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
        default: undefined,
      },
    ),
    reason: t.Optional(AccountNameValidationReasonAUSchema),
    company_name: t.Optional(
      t.String({
        description:
          "The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual full name is returned.\nOtherwise, the name you provided is returned.\n\n:::tip[Mismatched name type is corrected]\nThe mismatched name type in the request is corrected in the response.\nThis means that, for example, if an individual recipient's name was provided under `company_name`, in the response it is returned under `individual_name`.\n:::",
      }),
    ),
    individual_name: t.Optional(
      t.Object(
        {
          first_name: t.String({ description: 'The first name of the recipient.' }),
          last_name: t.String({ description: 'The last name of the recipient.' }),
        },
        {
          description:
            "The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual first and last names are returned.\nOtherwise, the name you provided is returned.\n\n:::tip[Mismatched name type is corrected]\nThe mismatched name type in the request is corrected in the response.\nThis means that, for example, if an individual recipient's name was provided under `company_name`, in the response it is returned under `individual_name`.\n:::",
        },
      ),
    ),
    name_validation_id: t.Optional(AccountNameValidationIdSchema),
  },
  { title: 'AU' },
)

export const ValidateAccountNameResponseROSchema = t.Object(
  {
    result_code: t.UnionEnum(
      ['matched', 'close_match', 'not_matched', 'cannot_be_checked', 'temporarily_unavailable'],
      {
        description:
          "The result of the check. \n\nFor RO CoP, the API **checks if an account exists for the provided IBAN**.\nPossible results are:\n\n| Result code                 | Description |\n|-----------------------------|-------------|\n| **`matched`**               | An account with the provided IBAN was found. When this status is returned, the API also returns a partial name of the account holder. Use this returned name to validate your recipient's details. |\n| **`cannot_be_checked`**     | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support CoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
        default: undefined,
      },
    ),
    reason: t.Optional(AccountNameValidationReasonROSchema),
    company_name: t.Optional(
      t.String({
        example: 'Rodri**** SA',
        description:
          "The **partially masked** name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\n:::warning[Name considerations]\n- The name you provide helps identify the request, but is not used for the actual check.\n  The API simply returns the partial name associated with the IBAN for you to validate.\n  Therefore, the **returned name may differ** from the one you provided.\n- **Mismatched name type is not corrected**.\n  This means that the name type in the response is returned as it was provided in the request.\n  For example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
      }),
    ),
    individual_name: t.Optional(
      t.Object(
        {
          first_name: t.String({
            example: 'Alexandru',
            description: 'The first name of the recipient.',
          }),
          last_name: t.String({
            example: 'I.',
            description: 'The initial of the last name of the recipient.',
          }),
        },
        {
          description:
            "The partial name of the recipient when the account type is personal, that is, the first name and the last name's initial.\nProvided only if `company_name` is not specified.\n\n:::warning[Name considerations]\n- The name you provide helps identify the request, but is not used for the actual check.\n  The API simply returns the partial name associated with the IBAN for you to validate.\n  Therefore, the **returned name may differ** from the one you provided.\n- **Mismatched name type is not corrected**.\n  This means that the name type in the response is returned as it was provided in the request.\n  For example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
        },
      ),
    ),
    name_validation_id: t.Optional(AccountNameValidationIdSchema),
  },
  { title: 'RO' },
)

export const ValidateAccountNameResponseEURSchema = t.Object(
  {
    result_code: t.UnionEnum(
      ['matched', 'close_match', 'not_matched', 'cannot_be_checked', 'temporarily_unavailable'],
      {
        description:
          "The result of the check. \n\nPossible values for EUR:\n\n| Result code                 | Description |\n|-----------------------------|-------------|\n| **`matched`**               | The name matches the provided details. |\n| **`close_match`**           | The recipient's name is similar to the provided value. The **actual name** is returned. |\n| **`not_matched`**           | The name and account type don't match the provided values. The **name provided in the request** is returned. |\n| **`cannot_be_checked`**     | The check cannot be performed and retries won't help. For example, the recipient's bank doesn't support VoP. |\n| **`temporarily_unavailable`** | The check cannot be performed right now. For example, the recipient's bank didn't respond to our request. You should retry the request later. |",
        default: undefined,
      },
    ),
    reason: t.Optional(AccountNameValidationReasonEURSchema),
    company_name: t.Optional(
      t.String({
        description:
          "The name of the recipient when the account type is business.\nProvided only if `individual_name` is not specified.\n\nWhen the name is a close match, the actual name is returned.\nOtherwise, the name you provided is returned.\n\n:::warning[Mismatched name type is not corrected]\nThe name type in the response is returned as it was provided in the request.\nFor example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
      }),
    ),
    individual_name: t.Optional(
      t.Object(
        {
          first_name: t.String({ description: 'The first name of the recipient.' }),
          last_name: t.String({ description: 'The last name of the recipient.' }),
        },
        {
          description:
            "The name of the recipient when the account type is personal.\nProvided only if `company_name` is not specified.\n\nWhen the name is a close match, the actual name is returned.\nOtherwise, the name you provided is returned.\n\n:::warning[Mismatched name type is not corrected]\nThe name type in the response is returned as it was provided in the request.\nFor example, if an individual recipient's name was provided under `company_name`, in the response it's still returned under `company_name` (instead of `individual_name`).\n:::",
        },
      ),
    ),
    name_validation_id: t.Optional(AccountNameValidationIdSchema),
  },
  { title: 'EUR' },
)

export const WebhookV1Schema = t.Object({
  url: t.String({
    format: 'uri',
    description:
      'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
  }),
})

export const WebhookV2BasicSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'The ID of the webhook.' }),
    url: t.String({
      format: 'uri',
      description:
        'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
    }),
    events: t.Array(WebhookEventTypeSchema, {
      description: 'The list of event types that you are subscribed to.',
    }),
  },
  {
    example: {
      id: '6fc346be-5cb5-4c14-aadc-e8aba6a655d7',
      url: 'https://www.example.com/',
      events: ['TransactionCreated'],
    },
  },
)

export const WebhookV2Schema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'The ID of the webhook.' }),
    url: t.String({
      format: 'uri',
      description:
        'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
    }),
    events: t.Array(WebhookEventTypeSchema, {
      description: 'The list of event types that you are subscribed to.',
    }),
    signing_secret: t.String({ description: 'The signing secret for the webhook.' }),
  },
  {
    example: {
      id: '6fc346be-5cb5-4c14-aadc-e8aba6a655d7',
      url: 'https://www.example.com/',
      events: ['TransactionCreated'],
      signing_secret: 'wsk_4jETWMz1g1b37gCONjNp84t2KSSIT7dK',
    },
  },
)

export const WebhooksSchema = t.Array(WebhookV2BasicSchema)

export const WebhookEventSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'The ID of the webhook event.' }),
    created_at: t.Date({
      description:
        'The date and time the event was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    updated_at: t.Date({
      description:
        'The date and time the event was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    }),
    webhook_id: t.String({
      format: 'uuid',
      description: 'The ID of the webhook for which the event failed.',
    }),
    webhook_url: t.String({
      format: 'uri',
      description:
        'The valid webhook URL that event notifications are sent to. The supported protocol is `https`.',
    }),
    payload: t.Object({}, { description: 'The details of the failed event.' }),
    last_sent_date: t.Optional(
      t.Date({
        description:
          'The date and time the last attempt at the event delivery occurred in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
  },
  { description: 'A webhook event' },
)

export const WebhookEventsSchema = t.Array(WebhookEventSchema)

export const WebhookSigningSecretRotateRequestSchema = t.Object({
  expiration_period: t.Optional(
    t.String({
      format: 'duration',
      example: 'PT5H30M',
      description:
        'The expiration period for the signing secret in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations). If set, when you rotate the secret, it continues to be valid until the expiration period has passed. Otherwise, on rotation, the secret is invalidated immediately. The maximum value is 7 days.',
      default: 'P0D',
    }),
  ),
})

export const AnalyticsAggregationCycleSchema = t.UnionEnum(
  ['day', 'week', 'month', 'quarter', 'year'],
  {
    example: 'month',
    description:
      'The length of the interval that each returned data point covers, for example `month` returns one data point per month in the requested period.',
    default: undefined,
  },
)

export const AnalyticsAssetTypeSchema = t.UnionEnum(
  ['cash', 'savings_deposits', 'savings_mmf', 'merchant', 'crypto'],
  {
    example: 'cash',
    description:
      "The type of the asset contributing to the total wealth:\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Funds in the business's cash accounts. |\n| **`savings_deposits`** | Funds in savings accounts and deposits. |\n| **`savings_mmf`** | Funds in savings money market funds. |\n| **`merchant`** | Funds held with merchants. |\n| **`crypto`** | Cryptocurrency holdings. |",
    default: undefined,
  },
)

export const AnalyticsAssetGroupSchema = t.UnionEnum(['cash', 'treasury', 'merchant'], {
  example: 'treasury',
  description:
    'A group of asset types:\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Cash accounts. |\n| **`treasury`** | Combines `savings_deposits`, `savings_mmf`, and `crypto`. |\n| **`merchant`** | Merchant balances. |',
  default: undefined,
})

export const AnalyticsCurrencySchema = t.String({
  pattern: '^[A-Z]{3}$',
  example: 'GBP',
  description:
    'The currency of the amount, provided as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) code or a standard cryptocurrency code such as `BTC` or `ETH`.',
})

export const AnalyticsMoneySchema = t.Object(
  {
    amount: t.String({
      pattern: '^-?\\d+(\\.\\d+)?$',
      example: '1099.72',
      description: 'The monetary amount as a decimal string.',
    }),
    currency: AnalyticsCurrencySchema,
  },
  { description: 'A monetary amount and the currency it is expressed in.' },
)

export const AnalyticsTransactionTypeSchema = t.String({
  example: 'topup',
  description:
    'The transaction type. For example:\n\n| Transaction direction | Example values |\n| --------------------- | -------------- |\n| Money in | `cashback`, `refund`, `card_refund`, `topup`, `merchant_withdrawal`, `reward`, `rev_payment_refund` |\n| Money out | `atm`, `fee`, `physical_card`, `rev_payment`, `tax`, `virtual_card` |\n| Either direction | `transfer`, `other` |\n\nNew transaction types may be added.',
})

export const AnalyticsTransactionTypesSchema = t.Array(AnalyticsTransactionTypeSchema, {
  maxItems: 100,
  example: ['topup', 'transfer'],
  description: 'Restricts the analytics to transactions of the given types.',
})

export const AnalyticsPageTokenSchema = t.String({
  maxLength: 4096,
  example: 'eyJvZmZzZXQiOjJ9',
  description:
    'An opaque cursor taken from `next_page_token` in a previous response.\nOmit it to retrieve the first page.',
})

export const AnalyticsLimitSchema = t.Integer({
  minimum: 1,
  maximum: 500,
  example: 20,
  description: 'The maximum number of rows to return per page.',
  default: 100,
})

export const AnalyticsReportingPeriodStartSchema = t.Date({
  example: '2025-01-01',
  description:
    "The start date of the reporting period (inclusive).\nInterpreted in the business's timezone.\nCannot be in the future.",
})

export const AnalyticsReportingPeriodEndSchema = t.Date({
  example: '2025-02-01',
  description:
    "The end date of the reporting period (exclusive).\nInterpreted in the business's timezone.\nMust be 1-365 days after `from`.\nCannot be in the future.\nFor example, to cover all of January 2025, set the dates as follows: `from` -> `2025-01-01`, `to` -> `2025-02-01`.",
})

export const AnalyticsAccountIdsSchema = t.Array(
  t.String({
    format: 'uuid',
    description: '**Array item:** The ID of an account to include in the analytics.',
  }),
  {
    maxItems: 100,
    example: ['9d2b4c1e-7a34-4f5a-9b0c-1e6f8a7b2c3d', 'b3d9e7f1-4c2a-4b8e-9d5f-6a7b8c9d0e1f'],
    description:
      'Restricts the analytics to transactions on the given accounts. If not provided, the analytics cover all accounts of the business.',
  },
)

export const AnalyticsCurrenciesSchema = t.Array(AnalyticsCurrencySchema, {
  maxItems: 100,
  example: ['GBP', 'EUR'],
  description: 'Restricts the analytics to transactions in the given currencies.',
})

export const AnalyticsMerchantIdsSchema = t.Array(
  t.String({
    format: 'uuid',
    description: '**Array item:** The ID of a merchant to include in the analytics.',
  }),
  {
    maxItems: 100,
    example: ['5e8a9f2b-3c1d-4e6f-8a7b-2c3d4e5f6a7b'],
    description: 'Restricts the analytics to transactions made with the given merchants.',
  },
)

export const AnalyticsBrandIdsSchema = t.Array(
  t.String({
    format: 'uuid',
    description: '**Array item:** The ID of a brand to include in the analytics.',
  }),
  {
    maxItems: 100,
    example: ['1f2e3d4c-5b6a-4c9d-8e7f-6a5b4c3d2e1f'],
    description:
      'Restricts the analytics to transactions made with the given brands.\nA brand groups multiple merchants.\nFor example, `Amazon UK` and `Amazon PL` are merchants, and `Amazon` is their brand.',
  },
)

export const AnalyticsSpendProgramIdsSchema = t.Array(
  t.String({
    format: 'uuid',
    description: '**Array item:** The ID of a spend program to include in the analytics.',
  }),
  {
    maxItems: 100,
    example: ['a1b2c3d4-e5f6-4789-aabb-001122334455', 'b2c3d4e5-f6a7-4898-9abb-112233445566'],
    description: 'Restricts the analytics to transactions made under the given spend programs.',
  },
)

export const AnalyticsTeamMemberIdsSchema = t.Array(
  t.String({
    format: 'uuid',
    description: '**Array item:** The ID of a team member to include in the analytics.',
  }),
  {
    maxItems: 100,
    example: ['77c3e5a1-9b8d-4f2e-a6c4-3d5e7f9a1b2c', '88d4f6b2-0c9e-4039-b7d5-4e6f80a2c3d4'],
    description: 'Restricts the analytics to transactions made by the given team members.',
  },
)

export const AnalyticsMerchantCategoriesSchema = t.Array(
  t.String({
    example: 'food',
    description: '**Array item:** A merchant category to include in the analytics.',
  }),
  {
    maxItems: 100,
    example: ['food', 'software'],
    description: 'Restricts the analytics to transactions with merchants in the given categories.',
  },
)

export const AnalyticsMerchantCountriesSchema = t.Array(
  t.String({
    pattern: '^[A-Z]{2}$',
    example: 'GB',
    description:
      '**Array item:** The country of a merchant to include in the analytics, an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
  }),
  {
    maxItems: 100,
    example: ['GB', 'US'],
    description: 'Restricts the analytics to transactions with merchants in the given countries.',
  },
)

export const AnalyticsSpendingFilterSchema = t.Object(
  {
    account_id: t.Optional(AnalyticsAccountIdsSchema),
    merchant_id: t.Optional(AnalyticsMerchantIdsSchema),
    brand_id: t.Optional(AnalyticsBrandIdsSchema),
    spend_program_id: t.Optional(AnalyticsSpendProgramIdsSchema),
    team_member_id: t.Optional(AnalyticsTeamMemberIdsSchema),
    currency: t.Optional(AnalyticsCurrenciesSchema),
    merchant_category: t.Optional(AnalyticsMerchantCategoriesSchema),
    merchant_country: t.Optional(AnalyticsMerchantCountriesSchema),
    transaction_type: t.Optional(AnalyticsTransactionTypesSchema),
  },
  { description: 'Filters for the spending report.' },
)

export const AnalyticsSpendingSearchRequestSchema = t.Object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  filter: t.Optional(AnalyticsSpendingFilterSchema),
})

export const AnalyticsSpendingBreakdownSearchRequestSchema = t.Object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: t.UnionEnum(
    [
      'transaction_type',
      'merchant_category',
      'merchant_country',
      'merchant_group',
      'team_member',
      'currency',
      'spend_program',
    ],
    {
      example: 'merchant_category',
      description: 'The dimension to group spending by.',
      default: undefined,
    },
  ),
  filter: t.Optional(AnalyticsSpendingFilterSchema),
  limit: t.Optional(AnalyticsLimitSchema),
  page_token: t.Optional(AnalyticsPageTokenSchema),
})

export const AnalyticsIncomeFilterSchema = t.Object(
  {
    account_id: t.Optional(AnalyticsAccountIdsSchema),
    currency: t.Optional(AnalyticsCurrenciesSchema),
    transaction_type: t.Optional(AnalyticsTransactionTypesSchema),
  },
  { description: 'Filters for the income report.' },
)

export const AnalyticsIncomeSearchRequestSchema = t.Object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  filter: t.Optional(AnalyticsIncomeFilterSchema),
})

export const AnalyticsIncomeBreakdownSearchRequestSchema = t.Object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: t.UnionEnum(['transaction_type', 'currency'], {
    example: 'transaction_type',
    description: 'The dimension to group income by.',
    default: undefined,
  }),
  filter: t.Optional(AnalyticsIncomeFilterSchema),
  limit: t.Optional(AnalyticsLimitSchema),
  page_token: t.Optional(AnalyticsPageTokenSchema),
})

export const AnalyticsCashflowFilterSchema = t.Object(
  { account_id: t.Optional(AnalyticsAccountIdsSchema) },
  { description: 'Filters for the cashflow report.' },
)

export const AnalyticsCashflowSearchRequestSchema = t.Object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  aggregation_cycle: AnalyticsAggregationCycleSchema,
  filter: t.Optional(AnalyticsCashflowFilterSchema),
})

export const AnalyticsTotalWealthFilterSchema = t.Object(
  {
    asset_type: t.Optional(
      t.UnionEnum(['cash', 'savings_deposits', 'savings_mmf', 'merchant', 'crypto'], {
        example: 'crypto',
        description:
          "Restricts the report to the given asset type.\n\n| Value | Description |\n| --- | --- |\n| **`cash`** | Funds in the business's cash accounts. |\n| **`savings_deposits`** | Funds in savings accounts and deposits. |\n| **`savings_mmf`** | Funds in savings money market funds. |\n| **`merchant`** | Funds held with merchants. |\n| **`crypto`** | Cryptocurrency holdings. |\n\nOmit it to include all asset types.",
        default: undefined,
      }),
    ),
  },
  { description: 'Filters for the total wealth report.' },
)

export const AnalyticsTotalWealthSearchRequestSchema = t.Object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  filter: t.Optional(AnalyticsTotalWealthFilterSchema),
})

export const AnalyticsTotalWealthBreakdownSearchRequestSchema = t.Object({
  from: AnalyticsReportingPeriodStartSchema,
  to: AnalyticsReportingPeriodEndSchema,
  dimension: t.UnionEnum(['asset_type', 'asset_group'], {
    example: 'asset_type',
    description:
      'The dimension to group wealth by:\n\n| Dimension value | Example groupings |\n| --- | --- |\n| **`asset_type`** | `cash`, `savings_deposits`, `savings_mmf`, `merchant`, `crypto` |\n| **`asset_group`** | `cash`, `treasury`, `merchant` |',
    default: undefined,
  }),
})

export const AnalyticsTimeSeriesDataPointSchema = t.Object(
  {
    from: t.Date({
      example: '2025-08-01',
      description:
        "The start date of this data point (inclusive). Interpreted in the business's timezone.",
    }),
    to: t.Date({
      example: '2025-08-02',
      description:
        "The end date of this data point (exclusive). Interpreted in the business's timezone.",
    }),
    total: AnalyticsMoneySchema,
  },
  { description: 'A single data point of a time series.' },
)

export const AnalyticsSpendingSearchResponseSchema = t.Object(
  {
    total: AnalyticsMoneySchema,
    data_points: t.Array(AnalyticsTimeSeriesDataPointSchema, {
      description: 'Data points for the requested aggregation cycle.',
    }),
  },
  { description: 'A spending time series report with the period total.' },
)

export const AnalyticsIncomeSearchResponseSchema = t.Object(
  {
    total: AnalyticsMoneySchema,
    data_points: t.Array(AnalyticsTimeSeriesDataPointSchema, {
      description: 'Data points for the requested aggregation cycle.',
    }),
  },
  { description: 'An income time series report with the period total.' },
)

export const AnalyticsTotalWealthDataPointSchema = t.Object(
  {
    from: t.Date({
      example: '2026-08-01',
      description:
        "The start date of this data point (inclusive). Interpreted in the business's timezone.",
    }),
    to: t.Date({
      example: '2026-08-02',
      description:
        "The end date of this data point (exclusive). Interpreted in the business's timezone.",
    }),
    total: AnalyticsMoneySchema,
  },
  { description: 'A single data point of a total wealth time series.' },
)

export const AnalyticsTotalWealthSearchResponseSchema = t.Object(
  {
    total: AnalyticsMoneySchema,
    data_points: t.Array(AnalyticsTotalWealthDataPointSchema, {
      description: 'Daily data points over the requested period.',
    }),
  },
  { description: 'A total wealth time series report with the period total.' },
)

export const AnalyticsTimeSeriesSchema = t.Object(
  {
    data_points: t.Array(AnalyticsTimeSeriesDataPointSchema, {
      description: 'Data points for the requested aggregation cycle.',
    }),
  },
  { description: 'A time series of a cashflow side.' },
)

export const AnalyticsCashflowSummarySchema = t.Object(
  {
    total: AnalyticsMoneySchema,
    total_income: AnalyticsMoneySchema,
    total_spent: AnalyticsMoneySchema,
  },
  { description: 'The period totals of a cashflow report.' },
)

export const AnalyticsCashflowResponseSchema = t.Object(
  {
    summary: AnalyticsCashflowSummarySchema,
    income: AnalyticsTimeSeriesSchema,
    spent: AnalyticsTimeSeriesSchema,
  },
  { description: 'A cashflow report with income and spending time series and the period totals.' },
)

export const AnalyticsExcludedSummarySchema = t.Object(
  {
    total: AnalyticsMoneySchema,
    transaction_count: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 2,
      description: 'The number of excluded transactions.',
    }),
  },
  { description: 'Summary of the transactions that a user excluded from analytics.' },
)

export const AnalyticsMerchantCategoryRecordInfoSchema = t.Object({
  type: t.Literal('merchant_category'),
  name: t.String({ example: 'software', description: 'Merchant category display name.' }),
})

export const AnalyticsMerchantCountryRecordInfoSchema = t.Object({
  type: t.Literal('merchant_country'),
  country: t.String({
    pattern: '^[A-Z]{2}$',
    example: 'GB',
    description:
      'Merchant country, an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
  }),
})

export const AnalyticsMerchantGroupRecordInfoSchema = t.Object({
  type: t.Literal('merchant_group'),
  id: t.String({
    format: 'uuid',
    description:
      'The merchant UUID for the `merchant` group, or the brand UUID for the `brand` group.',
  }),
  group: t.UnionEnum(['merchant', 'brand'], {
    description:
      "Whether the record represents a merchant or a brand.\n\n| Value | Meaning | Example |\n|-------|---------|---------|\n| `merchant` | The merchant doesn't belong to any brand. | Joe's Café |\n| `brand` | The merchant belongs to a brand. | Amazon |",
    default: undefined,
  }),
  name: t.Optional(
    t.String({ example: 'Software Ltd', description: 'Display name of the merchant or brand.' }),
  ),
})

export const AnalyticsTeamMemberRecordInfoSchema = t.Object({
  type: t.Literal('team_member'),
  id: t.String({ format: 'uuid', description: 'The team member UUID.' }),
})

export const AnalyticsTransactionTypeRecordInfoSchema = t.Object({
  type: t.Literal('transaction_type'),
  transaction_type: AnalyticsTransactionTypeSchema,
})

export const AnalyticsCurrencyRecordInfoSchema = t.Object({
  type: t.Literal('currency'),
  currency: AnalyticsCurrencySchema,
})

export const AnalyticsSpendProgramRecordInfoSchema = t.Object({
  type: t.Literal('spend_program'),
  id: t.String({ format: 'uuid', description: 'The spend program UUID.' }),
  name: t.Optional(
    t.String({ example: 'Team budget', description: 'Display name of the spend program.' }),
  ),
})

export const AnalyticsSpendingRecordInfoSchema = t.Union(
  [
    AnalyticsMerchantCategoryRecordInfoSchema,
    AnalyticsMerchantCountryRecordInfoSchema,
    AnalyticsMerchantGroupRecordInfoSchema,
    AnalyticsTeamMemberRecordInfoSchema,
    AnalyticsTransactionTypeRecordInfoSchema,
    AnalyticsCurrencyRecordInfoSchema,
    AnalyticsSpendProgramRecordInfoSchema,
  ],
  {
    description:
      'The dimension value that a spending breakdown row represents, for example a merchant category name or a team member ID.',
  },
)

export const AnalyticsIncomeRecordInfoSchema = t.Union(
  [AnalyticsTransactionTypeRecordInfoSchema, AnalyticsCurrencyRecordInfoSchema],
  {
    description:
      'The dimension value that an income breakdown row represents, for example a currency code or transaction type.',
  },
)

export const AnalyticsAssetTypeRecordInfoSchema = t.Object({
  type: t.Literal('asset_type'),
  asset_type: AnalyticsAssetTypeSchema,
})

export const AnalyticsAssetGroupRecordInfoSchema = t.Object({
  type: t.Literal('asset_group'),
  asset_group: AnalyticsAssetGroupSchema,
})

export const AnalyticsSpendingAggregationRecordSchema = t.Object(
  {
    record_type: t.UnionEnum(['default', 'other', 'excluded'], {
      example: 'default',
      description:
        'The type of this record:\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of transactions sharing a dimension value. |\n| **`other`** | Transactions that have no value for the requested dimension. |\n| **`excluded`** | Transactions that a user excluded from analytics. |',
      default: undefined,
    }),
    record_info: t.Optional(AnalyticsSpendingRecordInfoSchema),
    total: AnalyticsMoneySchema,
    percentage: t.Number({
      minimum: 0,
      maximum: 100,
      example: 27.4,
      description: 'The share of the overall total that this group represents, on a 0-100 scale.',
    }),
    transaction_count: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 42,
      description: 'The number of transactions in this group.',
    }),
  },
  {
    description:
      'A single row of a spending breakdown, i.e. one group of transactions that share the value of the requested dimension.',
  },
)

export const AnalyticsIncomeAggregationRecordSchema = t.Object(
  {
    record_type: t.UnionEnum(['default', 'other', 'excluded'], {
      example: 'default',
      description:
        'The type of this record:\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of transactions sharing a dimension value. |\n| **`other`** | Transactions that have no value for the requested dimension. |\n| **`excluded`** | Transactions that a user excluded from analytics. |',
      default: undefined,
    }),
    record_info: t.Optional(AnalyticsIncomeRecordInfoSchema),
    total: AnalyticsMoneySchema,
    percentage: t.Number({
      minimum: 0,
      maximum: 100,
      example: 27.4,
      description: 'The share of the overall total that this group represents, on a 0-100 scale.',
    }),
    transaction_count: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 42,
      description: 'The number of transactions in this group.',
    }),
  },
  {
    description:
      'A single row of a income breakdown, i.e. one group of transactions that share the value of the requested dimension.',
  },
)

export const AnalyticsSpendingBreakdownResponseSchema = t.Object(
  {
    total: AnalyticsMoneySchema,
    aggregations: t.Array(AnalyticsSpendingAggregationRecordSchema, {
      description:
        "Rows grouped by the requested dimension, ordered by total in the business's base currency in descending order.",
    }),
    next_page_token: t.Optional(
      t.String({
        description: 'An opaque cursor for the next page. Omitted when no further pages exist.',
      }),
    ),
    excluded: t.Optional(AnalyticsExcludedSummarySchema),
  },
  {
    description:
      'A spending breakdown report with the period total and one row per dimension value.',
  },
)

export const AnalyticsIncomeBreakdownResponseSchema = t.Object(
  {
    total: AnalyticsMoneySchema,
    aggregations: t.Array(AnalyticsIncomeAggregationRecordSchema, {
      description:
        "Rows grouped by the requested dimension, ordered by total in the business's base currency in descending order.",
    }),
    next_page_token: t.Optional(
      t.String({
        description: 'An opaque cursor for the next page. Omitted when no further pages exist.',
      }),
    ),
    excluded: t.Optional(AnalyticsExcludedSummarySchema),
  },
  {
    description:
      'An income breakdown report with the period total and one row per dimension value.',
  },
)

export const AnalyticsTotalWealthAggregationRecordSchema = t.Object(
  {
    record_type: t.Literal('default', {
      example: 'default',
      description:
        'The type of this record.\nTotal wealth breakdowns contain only `default` records.\n\n| Value | Description |\n| --- | --- |\n| **`default`** | A group of assets sharing the requested dimension value. |',
    }),
    record_info: t.Union(
      [AnalyticsAssetTypeRecordInfoSchema, AnalyticsAssetGroupRecordInfoSchema],
      { description: 'The asset type or group of this row.' },
    ),
    total: AnalyticsMoneySchema,
    percentage: t.Number({
      minimum: 0,
      maximum: 100,
      example: 60,
      description: 'The share of the overall total that this group represents, on a 0-100 scale.',
    }),
    account_count: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 3,
      description: 'The number of accounts included in this group.',
    }),
  },
  { description: 'A single row of a total wealth breakdown, i.e. one asset type or asset group.' },
)

export const AnalyticsTotalWealthBreakdownResponseSchema = t.Object(
  {
    total: AnalyticsMoneySchema,
    aggregations: t.Array(AnalyticsTotalWealthAggregationRecordSchema, {
      description:
        "Rows for the requested dimension, ordered by total in the business's base currency in descending order.\nRows with the same total keep the order in which the values are listed in the enum - see `record_info.asset_type` and `record_info.asset_group`.\nGroup totals and account counts are combined before percentages are calculated.",
    }),
  },
  { description: 'A total wealth breakdown by asset type or asset group.' },
)

export const ErrorV2Schema = t.Object(
  {
    code: t.String({ description: 'The error code.' }),
    message: t.String({ description: 'The description of the error.' }),
    error_id: t.String({
      format: 'uuid',
      description: 'The ID of the specific error instance. Used for traceability.',
    }),
  },
  { description: 'An error response.' },
)
