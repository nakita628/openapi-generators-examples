import { t } from 'elysia'

export const AccountV2StatusEnumSchema = t.UnionEnum(
  ['DISCOVERED', 'PROCESSING', 'READY', 'ERROR', 'SUSPENDED'],
  { default: undefined },
)

export const AccountV2Schema = t.Object(
  {
    created: t.ReadonlyOptional(
      t.Date({
        title: 'Created date/time',
        description: 'The date & time at which the account object was created.',
        readOnly: true,
      }),
    ),
    iban: t.ReadonlyOptional(t.String({ description: 'The Account IBAN', readOnly: true })),
    id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        title: 'Account ID',
        description: 'The ID of this Account, used to refer to this account in other API calls.',
        readOnly: true,
      }),
    ),
    institution_id: t.ReadonlyOptional(
      t.String({
        title: 'ASPSP ID',
        description: 'The ASPSP associated with this account.',
        readOnly: true,
      }),
    ),
    last_accessed: t.ReadonlyOptional(
      t.Union([
        t.Date({
          title: 'Last accessed date/time',
          description: 'The date & time at which the account object was last accessed.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    owner_name: t.ReadonlyOptional(
      t.String({
        title: 'Account Owner Name',
        description: 'The name of the account owner.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(AccountV2StatusEnumSchema),
  },
  { description: 'AccountV2Serializer.' },
)

export const AddressCountryEnumSchema = t.UnionEnum(
  [
    'AT',
    'BE',
    'BG',
    'HR',
    'CY',
    'CZ',
    'DK',
    'EE',
    'FI',
    'FR',
    'DE',
    'GR',
    'HU',
    'IS',
    'IE',
    'IT',
    'LV',
    'LI',
    'LT',
    'LU',
    'MT',
    'NL',
    'NO',
    'PL',
    'PT',
    'RO',
    'SK',
    'SI',
    'ES',
    'SE',
    'GB',
  ],
  { default: undefined },
)

export const CountryEnumSchema = t.UnionEnum(
  [
    'AT',
    'BE',
    'BG',
    'HR',
    'CY',
    'CZ',
    'DK',
    'EE',
    'FI',
    'FR',
    'DE',
    'GR',
    'HU',
    'IS',
    'IE',
    'IT',
    'LV',
    'LI',
    'LT',
    'LU',
    'MT',
    'NL',
    'NO',
    'PL',
    'PT',
    'RO',
    'SK',
    'SI',
    'ES',
    'SE',
    'GB',
  ],
  { default: undefined },
)

export const TypeEnumSchema = t.UnionEnum(['IBAN', 'SCAN'], { default: undefined })

export const CreditorAccountSchema = t.Object(
  {
    account: t.String({ maxLength: 128, description: 'Creditor account type identifier' }),
    address_country: t.Optional(
      t.String({ maxLength: 2, description: 'Creditor account address country' }),
    ),
    currency: t.String({ maxLength: 3, description: 'Creditor account currency' }),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Unique entry ID', readOnly: true }),
    ),
    name: t.String({ maxLength: 70, description: 'Creditor account name' }),
    type: t.Optional(TypeEnumSchema),
  },
  { description: 'Creditor account read serializer.' },
)

export const CreditorAccountWriteSchema = t.Object(
  {
    account: t.String({ maxLength: 128, description: 'Creditor account type identifier' }),
    address_country: t.Optional(AddressCountryEnumSchema),
    address_street: t.Optional(
      t.String({ maxLength: 140, description: 'Creditor account address street' }),
    ),
    agent: t.Optional(
      t.String({ maxLength: 128, description: 'Creditor account BICFI Identifier' }),
    ),
    agent_name: t.Optional(
      t.String({ maxLength: 140, description: 'Creditor account agent name' }),
    ),
    currency: t.String({ maxLength: 3, description: 'Creditor account currency' }),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Unique entry ID', readOnly: true }),
    ),
    institution_id: t.Optional(
      t.String({ description: 'an Institution ID for this CreditorAccount' }),
    ),
    name: t.String({ maxLength: 70, description: 'Creditor account name' }),
    post_code: t.Optional(
      t.String({ maxLength: 30, description: 'Creditor account address post code' }),
    ),
    type: t.Optional(TypeEnumSchema),
  },
  { description: 'Creditor account write serializer.' },
)

export const CreditorAccountWriteRequestSchema = t.Object(
  {
    account: t.String({ maxLength: 128, description: 'Creditor account type identifier' }),
    address_country: t.Optional(AddressCountryEnumSchema),
    address_street: t.Optional(
      t.String({ maxLength: 140, description: 'Creditor account address street' }),
    ),
    agent: t.Optional(
      t.String({ maxLength: 128, description: 'Creditor account BICFI Identifier' }),
    ),
    agent_name: t.Optional(
      t.String({ maxLength: 140, description: 'Creditor account agent name' }),
    ),
    currency: t.String({ maxLength: 3, description: 'Creditor account currency' }),
    institution_id: t.Optional(
      t.String({ description: 'an Institution ID for this CreditorAccount' }),
    ),
    name: t.String({ maxLength: 70, description: 'Creditor account name' }),
    post_code: t.Optional(
      t.String({ maxLength: 30, description: 'Creditor account address post code' }),
    ),
    type: t.Optional(TypeEnumSchema),
  },
  { description: 'Creditor account write serializer.' },
)

export const DebtorAccountWriteSchema = t.Object(
  {
    account: t.Optional(
      t.String({ maxLength: 128, description: 'Debtor account type identifier' }),
    ),
    address_country: t.Optional(
      t.String({ maxLength: 2, description: 'Debtor account address country' }),
    ),
    address_street: t.Optional(
      t.String({ maxLength: 140, description: 'Debtor account address street' }),
    ),
    currency: t.Optional(t.String({ maxLength: 3, description: 'Debtor account currency' })),
    name: t.String({ maxLength: 70, description: 'Debtor account name' }),
    post_code: t.Optional(t.String({ maxLength: 30, description: 'Debtor account post code' })),
    type: t.Optional(TypeEnumSchema),
    type_number: t.Optional(
      t.String({ maxLength: 128, description: 'Debtor account type identifier' }),
    ),
  },
  { description: 'Debtor account write serializer.' },
)

export const DebtorAccountWriteRequestSchema = t.Object(
  {
    account: t.Optional(
      t.String({ maxLength: 128, description: 'Debtor account type identifier' }),
    ),
    address_country: t.Optional(
      t.String({ maxLength: 2, description: 'Debtor account address country' }),
    ),
    address_street: t.Optional(
      t.String({ maxLength: 140, description: 'Debtor account address street' }),
    ),
    currency: t.Optional(t.String({ maxLength: 3, description: 'Debtor account currency' })),
    name: t.String({ maxLength: 70, description: 'Debtor account name' }),
    post_code: t.Optional(t.String({ maxLength: 30, description: 'Debtor account post code' })),
    type: t.Optional(TypeEnumSchema),
    type_number: t.Optional(
      t.String({ maxLength: 128, description: 'Debtor account type identifier' }),
    ),
  },
  { description: 'Debtor account write serializer.' },
)

export const EndUserAgreementSchema = t.Object(
  {
    accepted: t.ReadonlyOptional(
      t.Union([
        t.Date({
          title: 'Accepted Date',
          description: 'The date & time at which the end user accepted the agreement.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    access_scope: t.Optional(
      t.Array(t.Array(t.Unknown(), { title: 'Level of information to access (by default all)' }), {
        title: 'Level of information to access (by default all)',
        description:
          "Array containing one or several values of ['balances', 'details', 'transactions']",
        default: ['balances', 'details', 'transactions'],
      }),
    ),
    access_valid_for_days: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 90,
        title: 'Access Valid For (Days)',
        description: 'Number of days from acceptance that the access can be used.',
        default: 90,
      }),
    ),
    created: t.ReadonlyOptional(
      t.Date({
        title: 'Created Date',
        description: 'The date & time at which the end user agreement was created.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        title: 'End User Agreement ID',
        description:
          'The ID of this End User Agreement, used to refer to this end user agreement in other API calls.',
        readOnly: true,
      }),
    ),
    institution_id: t.String({ description: 'an Institution ID for this EUA' }),
    max_historical_days: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 730,
        title: 'Maximum Historical Days',
        description: 'Maximum number of days of transaction data to retrieve.',
        default: 90,
      }),
    ),
  },
  { description: 'EndUserAgreement.' },
)

export const EndUserAgreementRequestSchema = t.Object(
  {
    access_scope: t.Optional(
      t.Array(t.Array(t.Unknown(), { title: 'Level of information to access (by default all)' }), {
        title: 'Level of information to access (by default all)',
        description:
          "Array containing one or several values of ['balances', 'details', 'transactions']",
        default: ['balances', 'details', 'transactions'],
      }),
    ),
    access_valid_for_days: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 90,
        title: 'Access Valid For (Days)',
        description: 'Number of days from acceptance that the access can be used.',
        default: 90,
      }),
    ),
    institution_id: t.String({ description: 'an Institution ID for this EUA' }),
    max_historical_days: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 730,
        title: 'Maximum Historical Days',
        description: 'Maximum number of days of transaction data to retrieve.',
        default: 90,
      }),
    ),
  },
  { description: 'EndUserAgreement.' },
)

export const EnduserAcceptanceDetailsRequestSchema = t.Object(
  {
    ip_address: t.String({ title: 'end user IP address' }),
    user_agent: t.String({ title: 'user agent string for the end user' }),
  },
  { description: 'Represents end-user details.' },
)

export const ExecutionRuleEnumSchema = t.UnionEnum(['following', 'preceding'], {
  default: undefined,
})

export const FrequencyEnumSchema = t.UnionEnum(
  [
    'Daily',
    'Weekly',
    'EveryTwoWeeks',
    'Monthly',
    'EveryTwoMonths',
    'Quarterly',
    'SemiAnnual',
    'Annual',
    'MonthlyVariable',
  ],
  { default: undefined },
)

export const InstructedAmountSchema = t.Object(
  {
    amount: t.String({ pattern: '^\\d{0,10}(\\.\\d{0,2})?$', description: 'Instructed amount' }),
    currency: t.String({ maxLength: 3, description: 'Instructed amount currency' }),
  },
  { description: 'InstructedAmountSerializer.' },
)

export const InstructedAmountRequestSchema = t.Object(
  {
    amount: t.String({ pattern: '^\\d{0,10}(\\.\\d{0,2})?$', description: 'Instructed amount' }),
    currency: t.String({ maxLength: 3, description: 'Instructed amount currency' }),
  },
  { description: 'InstructedAmountSerializer.' },
)

export const IntegrationSchema = t.Object(
  {
    bic: t.Optional(t.String()),
    countries: t.Array(t.String()),
    id: t.String(),
    logo: t.String(),
    name: t.String(),
    transaction_total_days: t.Optional(t.String({ default: '90' })),
  },
  { description: 'Represents an Integration.' },
)

export const JWTObtainPairRequestSchema = t.Object(
  {
    secret_id: t.String({ description: 'Secret id from /user-secrets/' }),
    secret_key: t.String({ description: 'Secret key from /user-secrets/' }),
  },
  { description: 'Obtain JWT pair.' },
)

export const JWTRefreshRequestSchema = t.Object(
  { refresh: t.String() },
  { description: 'Refresh access token.' },
)

export const PaginatedCreditorAccountListSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 123 })),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?offset=400&limit=100' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?offset=200&limit=100' }),
      t.Null(),
    ]),
  ),
  results: t.Optional(t.Array(CreditorAccountSchema)),
})

export const PaginatedEndUserAgreementListSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 123 })),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://ob.nordigen.com/api/v2/agreements/enduser/?limit=100&offset=0',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://ob.nordigen.com/api/v2/agreements/enduser/?limit=100&offset=0',
      }),
      t.Null(),
    ]),
  ),
  results: t.Optional(t.Array(EndUserAgreementSchema)),
})

export const PaymentProductEnumSchema = t.UnionEnum(['T2P', 'SCT', 'ISCT', 'CBCT'], {
  default: undefined,
})

export const PaymentStatusEnumSchema = t.UnionEnum(
  [
    'INIT',
    'ERRE',
    'ERRS',
    'ACCC',
    'ACCP',
    'ACSC',
    'ACSP',
    'ACTC',
    'ACWC',
    'ACWP',
    'RCVD',
    'PDNG',
    'RJCT',
    'CANC',
    'ACFC',
    'PATC',
    'PART',
  ],
  { default: undefined },
)

export const PaymentTypeEnumSchema = t.UnionEnum(
  ['single-payment', 'bulk-payment', 'periodic-payment'],
  { default: undefined },
)

export const PaymentReadSchema = t.Object(
  {
    creditor_account: t.String({ format: 'uuid', description: 'Registered creditor account' }),
    custom_payment_id: t.Optional(
      t.String({
        maxLength: 35,
        title: 'Payment end to end identification.',
        description: 'Payment Custom Payment ID',
      }),
    ),
    debtor_account: DebtorAccountWriteSchema,
    description: t.Optional(
      t.String({ description: 'Payment description', default: 'GOCARDLESS' }),
    ),
    instructed_amount: InstructedAmountSchema,
    payment_id: t.ReadonlyOptional(t.String({ description: 'Payment ID', readOnly: true })),
    payment_product: t.Optional(PaymentProductEnumSchema),
    payment_status: t.ReadonlyOptional(PaymentStatusEnumSchema),
    payment_type: t.ReadonlyOptional(PaymentTypeEnumSchema),
    redirect: t.Union([
      t.String({
        format: 'uri',
        maxLength: 1024,
        description: 'Redirect URL to your application after payment is done',
      }),
      t.Null(),
    ]),
  },
  { description: 'PaymentReadSerializer.' },
)

export const PaginatedPaymentReadListSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 123 })),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?offset=400&limit=100' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?offset=200&limit=100' }),
      t.Null(),
    ]),
  ),
  results: t.Optional(t.Array(PaymentReadSchema)),
})

export const Status1c5EnumSchema = t.UnionEnum(
  ['CR', 'ID', 'LN', 'RJ', 'ER', 'SU', 'EX', 'GC', 'UA', 'GA', 'SA'],
  { default: undefined },
)

export const RequisitionV2Schema = t.Object(
  {
    account_selection: t.Optional(
      t.Boolean({
        description: 'option to enable account selection view for the end user',
        default: false,
      }),
    ),
    accounts: t.ReadonlyOptional(
      t.Array(t.String({ format: 'uuid', title: 'accounts' }), {
        description: 'array of account IDs retrieved within a scope of this requisition',
        readOnly: true,
      }),
    ),
    agreement: t.Optional(
      t.String({ format: 'uuid', description: 'EUA associated with this requisition' }),
    ),
    created: t.ReadonlyOptional(
      t.Union([
        t.Date({
          title: 'Created Date',
          description: 'The date & time at which the requisition was created.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    institution_id: t.String({ description: 'an Institution ID for this Requisition' }),
    link: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'link to initiate authorization with Institution',
        default:
          'https://ob.nordigen.com/psd2/start/3fa85f64-5717-4562-b3fc-2c963f66afa6/{$INSTITUTION_ID}',
        readOnly: true,
      }),
    ),
    redirect: t.Union([
      t.String({
        format: 'uri',
        maxLength: 1024,
        description: 'redirect URL to your application after end-user authorization with ASPSP',
      }),
      t.Null(),
    ]),
    redirect_immediate: t.Optional(
      t.Boolean({
        description: 'enable redirect back to the client after account list received',
        default: false,
      }),
    ),
    reference: t.Optional(
      t.String({ maxLength: 256, description: 'additional ID to identify the end user' }),
    ),
    ssn: t.Optional(
      t.String({
        maxLength: 64,
        description: 'optional SSN field to verify ownership of the account',
      }),
    ),
    status: t.ReadonlyOptional(Status1c5EnumSchema),
    user_language: t.Optional(
      t.String({ maxLength: 5, description: 'A two-letter country code (ISO 639-1)' }),
    ),
  },
  { description: 'RequisitionV2Serializer.' },
)

export const PaginatedRequisitionV2ListSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 123 })),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://ob.nordigen.com/api/v2/requisitions/?limit=100&offset=0',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://ob.nordigen.com/api/v2/requisitions/?limit=100&offset=0',
      }),
      t.Null(),
    ]),
  ),
  results: t.Optional(t.Array(RequisitionV2Schema)),
})

export const PeriodicPaymentSchema = t.Object(
  {
    day_of_execution: t.Optional(t.String()),
    end_date: t.Optional(t.Date()),
    execution_rule: t.Optional(ExecutionRuleEnumSchema),
    frequency: t.Optional(FrequencyEnumSchema),
    start_date: t.Date(),
  },
  { description: 'Periodic Payment Serializer.' },
)

export const PaymentWriteSchema = t.Object(
  {
    creditor_account: t.String({ format: 'uuid', description: 'Registered creditor account' }),
    custom_payment_id: t.Optional(
      t.String({
        maxLength: 35,
        title: 'Payment end to end identification.',
        description: 'Payment Custom Payment ID',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Payment description', default: 'GOCARDLESS' }),
    ),
    instructed_amount: InstructedAmountSchema,
    link: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'Link to initiate authorization with Institution',
        default:
          'https://ob.nordigen.com/pis/start/83ca8de5-dbef-45fc-a137-f185d0e7a0d8/{$INSTITUTION_ID}',
        readOnly: true,
      }),
    ),
    payment_id: t.ReadonlyOptional(t.String({ description: 'Payment ID', readOnly: true })),
    payment_product: t.Optional(PaymentProductEnumSchema),
    payment_status: t.ReadonlyOptional(PaymentStatusEnumSchema),
    payment_type: t.ReadonlyOptional(PaymentTypeEnumSchema),
    periodic_payment: t.Optional(PeriodicPaymentSchema),
    redirect: t.Union([
      t.String({
        format: 'uri',
        maxLength: 1024,
        description: 'Redirect URL to your application after payment is done',
      }),
      t.Null(),
    ]),
    requested_execution_date: t.Optional(
      t.Date({ description: 'Payment Execution date (for periodic payments)' }),
    ),
  },
  { description: 'PaymentWriteSerializer.' },
)

export const PeriodicPaymentRequestSchema = t.Object(
  {
    day_of_execution: t.Optional(t.String()),
    end_date: t.Optional(t.Date()),
    execution_rule: t.Optional(ExecutionRuleEnumSchema),
    frequency: t.Optional(FrequencyEnumSchema),
    start_date: t.Date(),
  },
  { description: 'Periodic Payment Serializer.' },
)

export const PaymentWriteRequestSchema = t.Object(
  {
    creditor_account: t.String({ format: 'uuid', description: 'Registered creditor account' }),
    custom_payment_id: t.Optional(
      t.String({
        maxLength: 35,
        title: 'Payment end to end identification.',
        description: 'Payment Custom Payment ID',
      }),
    ),
    debtor_account: t.Optional(DebtorAccountWriteRequestSchema),
    description: t.Optional(
      t.String({ description: 'Payment description', default: 'GOCARDLESS' }),
    ),
    institution_id: t.Optional(
      t.String({
        description: 'Institution ID for Payment',
        default: 'SWEDBANK_SANDBOX_SANDLV22',
        writeOnly: true,
      }),
    ),
    instructed_amount: InstructedAmountRequestSchema,
    payment_product: t.Optional(PaymentProductEnumSchema),
    periodic_payment: t.Optional(PeriodicPaymentRequestSchema),
    redirect: t.Union([
      t.String({
        format: 'uri',
        maxLength: 1024,
        description: 'Redirect URL to your application after payment is done',
      }),
      t.Null(),
    ]),
    requested_execution_date: t.Optional(
      t.Date({ description: 'Payment Execution date (for periodic payments)' }),
    ),
  },
  { description: 'PaymentWriteSerializer.' },
)

export const PremiumAccountQuerySchema = t.Object(
  {
    country: t.Optional(CountryEnumSchema),
    date_from: t.Optional(t.Date()),
    date_to: t.Optional(t.Date()),
  },
  { description: 'Filter country.' },
)

export const RequisitionLinkParamsRequestSchema = t.Object(
  {
    aspsp_id: t.String({
      description:
        "ASPSP ID. Should match one used while creating EUA, if it's linked to this requisition",
    }),
  },
  { description: 'RequisitionLinkParamsSerializer.' },
)

export const RequisitionLinksSchema = t.Object(
  { initiate: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })) },
  { description: 'RequisitionLinksSerializer.' },
)

export const RequisitionV2RequestSchema = t.Object(
  {
    account_selection: t.Optional(
      t.Boolean({
        description: 'option to enable account selection view for the end user',
        default: false,
      }),
    ),
    agreement: t.Optional(
      t.String({ format: 'uuid', description: 'EUA associated with this requisition' }),
    ),
    institution_id: t.String({ description: 'an Institution ID for this Requisition' }),
    redirect: t.Union([
      t.String({
        format: 'uri',
        maxLength: 1024,
        description: 'redirect URL to your application after end-user authorization with ASPSP',
      }),
      t.Null(),
    ]),
    redirect_immediate: t.Optional(
      t.Boolean({
        description: 'enable redirect back to the client after account list received',
        default: false,
      }),
    ),
    reference: t.Optional(
      t.String({ maxLength: 256, description: 'additional ID to identify the end user' }),
    ),
    ssn: t.Optional(
      t.String({
        maxLength: 64,
        description: 'optional SSN field to verify ownership of the account',
      }),
    ),
    user_language: t.Optional(
      t.String({ maxLength: 5, description: 'A two-letter country code (ISO 639-1)' }),
    ),
  },
  { description: 'RequisitionV2Serializer.' },
)

export const SpectacularJWTObtainSchema = t.Object(
  {
    access: t.ReadonlyOptional(t.String({ description: 'Your access token', readOnly: true })),
    access_expires: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Access token expires in seconds',
        default: 86400,
        readOnly: true,
      }),
    ),
    refresh: t.ReadonlyOptional(t.String({ description: 'Your refresh token', readOnly: true })),
    refresh_expires: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Refresh token expires in seconds',
        default: 2592000,
        readOnly: true,
      }),
    ),
  },
  { description: 'Obtain new JWT pair.' },
)

export const SpectacularJWTRefreshSchema = t.Object(
  {
    access: t.ReadonlyOptional(t.String({ description: 'Your access token', readOnly: true })),
    access_expires: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Access token expires in seconds',
        default: 86400,
        readOnly: true,
      }),
    ),
  },
  { description: 'Refresh Access token.' },
)

export const SpectacularRequisitionV2Schema = t.Object(
  {
    account_selection: t.Optional(
      t.Boolean({
        description: 'option to enable account selection view for the end user',
        default: false,
      }),
    ),
    accounts: t.ReadonlyOptional(
      t.Array(t.Unknown(), {
        description: 'array of account IDs retrieved within a scope of this requisition',
        default: [],
        readOnly: true,
      }),
    ),
    agreement: t.Optional(
      t.String({ format: 'uuid', description: 'EUA associated with this requisition' }),
    ),
    created: t.ReadonlyOptional(
      t.Union([
        t.Date({
          title: 'Created Date',
          description: 'The date & time at which the requisition was created.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    institution_id: t.String({ description: 'an Institution ID for this Requisition' }),
    link: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        description: 'link to initiate authorization with Institution',
        default:
          'https://ob.nordigen.com/psd2/start/3fa85f64-5717-4562-b3fc-2c963f66afa6/{$INSTITUTION_ID}',
        readOnly: true,
      }),
    ),
    redirect: t.Union([
      t.String({
        format: 'uri',
        maxLength: 1024,
        description: 'redirect URL to your application after end-user authorization with ASPSP',
      }),
      t.Null(),
    ]),
    redirect_immediate: t.Optional(
      t.Boolean({
        description: 'enable redirect back to the client after account list received',
        default: false,
      }),
    ),
    reference: t.Optional(
      t.String({ maxLength: 256, description: 'additional ID to identify the end user' }),
    ),
    ssn: t.Optional(
      t.String({
        maxLength: 64,
        description: 'optional SSN field to verify ownership of the account',
      }),
    ),
    status: t.ReadonlyOptional(Status1c5EnumSchema),
    user_language: t.Optional(
      t.String({ maxLength: 5, description: 'A two-letter country code (ISO 639-1)' }),
    ),
  },
  { description: 'Create requisition.' },
)
