import { Type, type Static } from 'typebox'

export const AccountV2StatusEnumSchema = Type.Union(
  [
    Type.Literal('DISCOVERED'),
    Type.Literal('PROCESSING'),
    Type.Literal('READY'),
    Type.Literal('ERROR'),
    Type.Literal('SUSPENDED'),
  ],
  { ref: 'AccountV2StatusEnum' },
)

export type AccountV2StatusEnum = Static<typeof AccountV2StatusEnumSchema>

export const AccountV2Schema = Type.Object(
  {
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date & time at which the account object was created.',
        readOnly: true,
      }),
    ),
    iban: Type.Optional(Type.String({ description: 'The Account IBAN', readOnly: true })),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of this Account, used to refer to this account in other API calls.',
        readOnly: true,
      }),
    ),
    institution_id: Type.Optional(
      Type.String({ description: 'The ASPSP associated with this account.', readOnly: true }),
    ),
    last_accessed: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date & time at which the account object was last accessed.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    owner_name: Type.Optional(
      Type.String({ description: 'The name of the account owner.', readOnly: true }),
    ),
    status: Type.Optional(AccountV2StatusEnumSchema),
  },
  { ref: 'AccountV2', description: 'AccountV2Serializer.' },
)

export type AccountV2 = Static<typeof AccountV2Schema>

export const AddressCountryEnumSchema = Type.Union(
  [
    Type.Literal('AT'),
    Type.Literal('BE'),
    Type.Literal('BG'),
    Type.Literal('HR'),
    Type.Literal('CY'),
    Type.Literal('CZ'),
    Type.Literal('DK'),
    Type.Literal('EE'),
    Type.Literal('FI'),
    Type.Literal('FR'),
    Type.Literal('DE'),
    Type.Literal('GR'),
    Type.Literal('HU'),
    Type.Literal('IS'),
    Type.Literal('IE'),
    Type.Literal('IT'),
    Type.Literal('LV'),
    Type.Literal('LI'),
    Type.Literal('LT'),
    Type.Literal('LU'),
    Type.Literal('MT'),
    Type.Literal('NL'),
    Type.Literal('NO'),
    Type.Literal('PL'),
    Type.Literal('PT'),
    Type.Literal('RO'),
    Type.Literal('SK'),
    Type.Literal('SI'),
    Type.Literal('ES'),
    Type.Literal('SE'),
    Type.Literal('GB'),
  ],
  { ref: 'AddressCountryEnum' },
)

export type AddressCountryEnum = Static<typeof AddressCountryEnumSchema>

export const CountryEnumSchema = Type.Union(
  [
    Type.Literal('AT'),
    Type.Literal('BE'),
    Type.Literal('BG'),
    Type.Literal('HR'),
    Type.Literal('CY'),
    Type.Literal('CZ'),
    Type.Literal('DK'),
    Type.Literal('EE'),
    Type.Literal('FI'),
    Type.Literal('FR'),
    Type.Literal('DE'),
    Type.Literal('GR'),
    Type.Literal('HU'),
    Type.Literal('IS'),
    Type.Literal('IE'),
    Type.Literal('IT'),
    Type.Literal('LV'),
    Type.Literal('LI'),
    Type.Literal('LT'),
    Type.Literal('LU'),
    Type.Literal('MT'),
    Type.Literal('NL'),
    Type.Literal('NO'),
    Type.Literal('PL'),
    Type.Literal('PT'),
    Type.Literal('RO'),
    Type.Literal('SK'),
    Type.Literal('SI'),
    Type.Literal('ES'),
    Type.Literal('SE'),
    Type.Literal('GB'),
  ],
  { ref: 'CountryEnum' },
)

export type CountryEnum = Static<typeof CountryEnumSchema>

export const TypeEnumSchema = Type.Union([Type.Literal('IBAN'), Type.Literal('SCAN')], {
  ref: 'TypeEnum',
})

export type TypeEnum = Static<typeof TypeEnumSchema>

export const CreditorAccountSchema = Type.Object(
  {
    account: Type.String({ maxLength: 128, description: 'Creditor account type identifier' }),
    address_country: Type.Optional(
      Type.String({ maxLength: 2, description: 'Creditor account address country' }),
    ),
    currency: Type.String({ maxLength: 3, description: 'Creditor account currency' }),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique entry ID', readOnly: true }),
    ),
    name: Type.String({ maxLength: 70, description: 'Creditor account name' }),
    type: Type.Optional(
      Type.Intersect([TypeEnumSchema], { default: 'IBAN', description: 'Creditor account type' }),
    ),
  },
  { ref: 'CreditorAccount', description: 'Creditor account read serializer.' },
)

export type CreditorAccount = Static<typeof CreditorAccountSchema>

export const CreditorAccountWriteSchema = Type.Object(
  {
    account: Type.String({ maxLength: 128, description: 'Creditor account type identifier' }),
    address_country: Type.Optional(AddressCountryEnumSchema),
    address_street: Type.Optional(
      Type.String({ maxLength: 140, description: 'Creditor account address street' }),
    ),
    agent: Type.Optional(
      Type.String({ maxLength: 128, description: 'Creditor account BICFI Identifier' }),
    ),
    agent_name: Type.Optional(
      Type.String({ maxLength: 140, description: 'Creditor account agent name' }),
    ),
    currency: Type.String({ maxLength: 3, description: 'Creditor account currency' }),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique entry ID', readOnly: true }),
    ),
    institution_id: Type.Optional(
      Type.String({ description: 'an Institution ID for this CreditorAccount' }),
    ),
    name: Type.String({ maxLength: 70, description: 'Creditor account name' }),
    post_code: Type.Optional(
      Type.String({ maxLength: 30, description: 'Creditor account address post code' }),
    ),
    type: Type.Optional(
      Type.Intersect([TypeEnumSchema], { default: 'IBAN', description: 'Creditor account type' }),
    ),
  },
  { ref: 'CreditorAccountWrite', description: 'Creditor account write serializer.' },
)

export type CreditorAccountWrite = Static<typeof CreditorAccountWriteSchema>

export const CreditorAccountWriteRequestSchema = Type.Object(
  {
    account: Type.String({ maxLength: 128, description: 'Creditor account type identifier' }),
    address_country: Type.Optional(AddressCountryEnumSchema),
    address_street: Type.Optional(
      Type.String({ maxLength: 140, description: 'Creditor account address street' }),
    ),
    agent: Type.Optional(
      Type.String({ maxLength: 128, description: 'Creditor account BICFI Identifier' }),
    ),
    agent_name: Type.Optional(
      Type.String({ maxLength: 140, description: 'Creditor account agent name' }),
    ),
    currency: Type.String({ maxLength: 3, description: 'Creditor account currency' }),
    institution_id: Type.Optional(
      Type.String({ description: 'an Institution ID for this CreditorAccount' }),
    ),
    name: Type.String({ maxLength: 70, description: 'Creditor account name' }),
    post_code: Type.Optional(
      Type.String({ maxLength: 30, description: 'Creditor account address post code' }),
    ),
    type: Type.Optional(
      Type.Intersect([TypeEnumSchema], { default: 'IBAN', description: 'Creditor account type' }),
    ),
  },
  { ref: 'CreditorAccountWriteRequest', description: 'Creditor account write serializer.' },
)

export type CreditorAccountWriteRequest = Static<typeof CreditorAccountWriteRequestSchema>

export const DebtorAccountWriteSchema = Type.Object(
  {
    account: Type.Optional(
      Type.String({ maxLength: 128, description: 'Debtor account type identifier' }),
    ),
    address_country: Type.Optional(
      Type.String({ maxLength: 2, description: 'Debtor account address country' }),
    ),
    address_street: Type.Optional(
      Type.String({ maxLength: 140, description: 'Debtor account address street' }),
    ),
    currency: Type.Optional(Type.String({ maxLength: 3, description: 'Debtor account currency' })),
    name: Type.String({ maxLength: 70, description: 'Debtor account name' }),
    post_code: Type.Optional(
      Type.String({ maxLength: 30, description: 'Debtor account post code' }),
    ),
    type: Type.Optional(
      Type.Intersect([TypeEnumSchema], { default: 'IBAN', description: 'Debtor account type' }),
    ),
    type_number: Type.Optional(
      Type.String({ maxLength: 128, description: 'Debtor account type identifier' }),
    ),
  },
  { ref: 'DebtorAccountWrite', description: 'Debtor account write serializer.' },
)

export type DebtorAccountWrite = Static<typeof DebtorAccountWriteSchema>

export const DebtorAccountWriteRequestSchema = Type.Object(
  {
    account: Type.Optional(
      Type.String({ maxLength: 128, description: 'Debtor account type identifier' }),
    ),
    address_country: Type.Optional(
      Type.String({ maxLength: 2, description: 'Debtor account address country' }),
    ),
    address_street: Type.Optional(
      Type.String({ maxLength: 140, description: 'Debtor account address street' }),
    ),
    currency: Type.Optional(Type.String({ maxLength: 3, description: 'Debtor account currency' })),
    name: Type.String({ maxLength: 70, description: 'Debtor account name' }),
    post_code: Type.Optional(
      Type.String({ maxLength: 30, description: 'Debtor account post code' }),
    ),
    type: Type.Optional(
      Type.Intersect([TypeEnumSchema], { default: 'IBAN', description: 'Debtor account type' }),
    ),
    type_number: Type.Optional(
      Type.String({ maxLength: 128, description: 'Debtor account type identifier' }),
    ),
  },
  { ref: 'DebtorAccountWriteRequest', description: 'Debtor account write serializer.' },
)

export type DebtorAccountWriteRequest = Static<typeof DebtorAccountWriteRequestSchema>

export const EndUserAgreementSchema = Type.Object(
  {
    accepted: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date & time at which the end user accepted the agreement.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    access_scope: Type.Optional(
      Type.Array(
        Type.Array(Type.Optional(Type.Any({ default: ['balances', 'details', 'transactions'] }))),
        {
          description:
            "Array containing one or several values of ['balances', 'details', 'transactions']",
        },
      ),
    ),
    access_valid_for_days: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 90,
        description: 'Number of days from acceptance that the access can be used.',
        default: 90,
      }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date & time at which the end user agreement was created.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ID of this End User Agreement, used to refer to this end user agreement in other API calls.',
        readOnly: true,
      }),
    ),
    institution_id: Type.String({ description: 'an Institution ID for this EUA' }),
    max_historical_days: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 730,
        description: 'Maximum number of days of transaction data to retrieve.',
        default: 90,
      }),
    ),
  },
  { ref: 'EndUserAgreement', description: 'EndUserAgreement.' },
)

export type EndUserAgreement = Static<typeof EndUserAgreementSchema>

export const EndUserAgreementRequestSchema = Type.Object(
  {
    access_scope: Type.Optional(
      Type.Array(
        Type.Array(Type.Optional(Type.Any({ default: ['balances', 'details', 'transactions'] }))),
        {
          description:
            "Array containing one or several values of ['balances', 'details', 'transactions']",
        },
      ),
    ),
    access_valid_for_days: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 90,
        description: 'Number of days from acceptance that the access can be used.',
        default: 90,
      }),
    ),
    institution_id: Type.String({ description: 'an Institution ID for this EUA' }),
    max_historical_days: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 730,
        description: 'Maximum number of days of transaction data to retrieve.',
        default: 90,
      }),
    ),
  },
  { ref: 'EndUserAgreementRequest', description: 'EndUserAgreement.' },
)

export type EndUserAgreementRequest = Static<typeof EndUserAgreementRequestSchema>

export const EnduserAcceptanceDetailsRequestSchema = Type.Object(
  { ip_address: Type.String(), user_agent: Type.String() },
  { ref: 'EnduserAcceptanceDetailsRequest', description: 'Represents end-user details.' },
)

export type EnduserAcceptanceDetailsRequest = Static<typeof EnduserAcceptanceDetailsRequestSchema>

export const ExecutionRuleEnumSchema = Type.Union(
  [Type.Literal('following'), Type.Literal('preceding')],
  { ref: 'ExecutionRuleEnum' },
)

export type ExecutionRuleEnum = Static<typeof ExecutionRuleEnumSchema>

export const FrequencyEnumSchema = Type.Union(
  [
    Type.Literal('Daily'),
    Type.Literal('Weekly'),
    Type.Literal('EveryTwoWeeks'),
    Type.Literal('Monthly'),
    Type.Literal('EveryTwoMonths'),
    Type.Literal('Quarterly'),
    Type.Literal('SemiAnnual'),
    Type.Literal('Annual'),
    Type.Literal('MonthlyVariable'),
  ],
  { ref: 'FrequencyEnum' },
)

export type FrequencyEnum = Static<typeof FrequencyEnumSchema>

export const InstructedAmountSchema = Type.Object(
  {
    amount: Type.String({ pattern: '^\\d{0,10}(\\.\\d{0,2})?$', description: 'Instructed amount' }),
    currency: Type.String({ maxLength: 3, description: 'Instructed amount currency' }),
  },
  { ref: 'InstructedAmount', description: 'InstructedAmountSerializer.' },
)

export type InstructedAmount = Static<typeof InstructedAmountSchema>

export const InstructedAmountRequestSchema = Type.Object(
  {
    amount: Type.String({ pattern: '^\\d{0,10}(\\.\\d{0,2})?$', description: 'Instructed amount' }),
    currency: Type.String({ maxLength: 3, description: 'Instructed amount currency' }),
  },
  { ref: 'InstructedAmountRequest', description: 'InstructedAmountSerializer.' },
)

export type InstructedAmountRequest = Static<typeof InstructedAmountRequestSchema>

export const IntegrationSchema = Type.Object(
  {
    bic: Type.Optional(Type.String()),
    countries: Type.Array(Type.String()),
    id: Type.String(),
    logo: Type.String(),
    name: Type.String(),
    transaction_total_days: Type.Optional(Type.String({ default: '90' })),
  },
  { ref: 'Integration', description: 'Represents an Integration.' },
)

export type Integration = Static<typeof IntegrationSchema>

export const JWTObtainPairRequestSchema = Type.Object(
  {
    secret_id: Type.String({ description: 'Secret id from /user-secrets/' }),
    secret_key: Type.String({ description: 'Secret key from /user-secrets/' }),
  },
  { ref: 'JWTObtainPairRequest', description: 'Obtain JWT pair.' },
)

export type JWTObtainPairRequest = Static<typeof JWTObtainPairRequestSchema>

export const JWTRefreshRequestSchema = Type.Object(
  { refresh: Type.String() },
  { ref: 'JWTRefreshRequest', description: 'Refresh access token.' },
)

export type JWTRefreshRequest = Static<typeof JWTRefreshRequestSchema>

export const PaginatedCreditorAccountListSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ examples: [123] })),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          examples: ['http://api.example.org/accounts/?offset=400&limit=100'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          examples: ['http://api.example.org/accounts/?offset=200&limit=100'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Optional(Type.Array(CreditorAccountSchema)),
  },
  { ref: 'PaginatedCreditorAccountList' },
)

export type PaginatedCreditorAccountList = Static<typeof PaginatedCreditorAccountListSchema>

export const PaginatedEndUserAgreementListSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ examples: [123] })),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          examples: ['https://ob.nordigen.com/api/v2/agreements/enduser/?limit=100&offset=0'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          examples: ['https://ob.nordigen.com/api/v2/agreements/enduser/?limit=100&offset=0'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Optional(Type.Array(EndUserAgreementSchema)),
  },
  { ref: 'PaginatedEndUserAgreementList' },
)

export type PaginatedEndUserAgreementList = Static<typeof PaginatedEndUserAgreementListSchema>

export const PaymentProductEnumSchema = Type.Union(
  [Type.Literal('T2P'), Type.Literal('SCT'), Type.Literal('ISCT'), Type.Literal('CBCT')],
  { ref: 'PaymentProductEnum' },
)

export type PaymentProductEnum = Static<typeof PaymentProductEnumSchema>

export const PaymentStatusEnumSchema = Type.Union(
  [
    Type.Literal('INIT'),
    Type.Literal('ERRE'),
    Type.Literal('ERRS'),
    Type.Literal('ACCC'),
    Type.Literal('ACCP'),
    Type.Literal('ACSC'),
    Type.Literal('ACSP'),
    Type.Literal('ACTC'),
    Type.Literal('ACWC'),
    Type.Literal('ACWP'),
    Type.Literal('RCVD'),
    Type.Literal('PDNG'),
    Type.Literal('RJCT'),
    Type.Literal('CANC'),
    Type.Literal('ACFC'),
    Type.Literal('PATC'),
    Type.Literal('PART'),
  ],
  { ref: 'PaymentStatusEnum' },
)

export type PaymentStatusEnum = Static<typeof PaymentStatusEnumSchema>

export const PaymentTypeEnumSchema = Type.Union(
  [Type.Literal('single-payment'), Type.Literal('bulk-payment'), Type.Literal('periodic-payment')],
  { ref: 'PaymentTypeEnum' },
)

export type PaymentTypeEnum = Static<typeof PaymentTypeEnumSchema>

export const PaymentReadSchema = Type.Object(
  {
    creditor_account: Type.String({ format: 'uuid', description: 'Registered creditor account' }),
    custom_payment_id: Type.Optional(
      Type.String({ maxLength: 35, description: 'Payment Custom Payment ID' }),
    ),
    debtor_account: DebtorAccountWriteSchema,
    description: Type.Optional(
      Type.String({ description: 'Payment description', default: 'GOCARDLESS' }),
    ),
    instructed_amount: InstructedAmountSchema,
    payment_id: Type.Optional(Type.String({ description: 'Payment ID', readOnly: true })),
    payment_product: Type.Optional(
      Type.Intersect([PaymentProductEnumSchema], {
        default: 'ISCT',
        description: 'Payment product',
      }),
    ),
    payment_status: Type.Optional(PaymentStatusEnumSchema),
    payment_type: Type.Optional(PaymentTypeEnumSchema),
    redirect: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 1024,
        description: 'Redirect URL to your application after payment is done',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'PaymentRead', description: 'PaymentReadSerializer.' },
)

export type PaymentRead = Static<typeof PaymentReadSchema>

export const PaginatedPaymentReadListSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ examples: [123] })),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          examples: ['http://api.example.org/accounts/?offset=400&limit=100'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          examples: ['http://api.example.org/accounts/?offset=200&limit=100'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Optional(Type.Array(PaymentReadSchema)),
  },
  { ref: 'PaginatedPaymentReadList' },
)

export type PaginatedPaymentReadList = Static<typeof PaginatedPaymentReadListSchema>

export const Status1c5EnumSchema = Type.Union(
  [
    Type.Literal('CR'),
    Type.Literal('ID'),
    Type.Literal('LN'),
    Type.Literal('RJ'),
    Type.Literal('ER'),
    Type.Literal('SU'),
    Type.Literal('EX'),
    Type.Literal('GC'),
    Type.Literal('UA'),
    Type.Literal('GA'),
    Type.Literal('SA'),
  ],
  { ref: 'Status1c5Enum' },
)

export type Status1c5Enum = Static<typeof Status1c5EnumSchema>

export const RequisitionV2Schema = Type.Object(
  {
    account_selection: Type.Optional(
      Type.Boolean({
        description: 'option to enable account selection view for the end user',
        default: false,
      }),
    ),
    accounts: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'array of account IDs retrieved within a scope of this requisition',
        readOnly: true,
      }),
    ),
    agreement: Type.Optional(
      Type.String({ format: 'uuid', description: 'EUA associated with this requisition' }),
    ),
    created: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date & time at which the requisition was created.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    institution_id: Type.String({ description: 'an Institution ID for this Requisition' }),
    link: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'link to initiate authorization with Institution',
        readOnly: true,
        default:
          'https://ob.nordigen.com/psd2/start/3fa85f64-5717-4562-b3fc-2c963f66afa6/{$INSTITUTION_ID}',
      }),
    ),
    redirect: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 1024,
        description: 'redirect URL to your application after end-user authorization with ASPSP',
      }),
      Type.Null(),
    ]),
    redirect_immediate: Type.Optional(
      Type.Boolean({
        description: 'enable redirect back to the client after account list received',
        default: false,
      }),
    ),
    reference: Type.Optional(
      Type.String({ maxLength: 256, description: 'additional ID to identify the end user' }),
    ),
    ssn: Type.Optional(
      Type.String({
        maxLength: 64,
        description: 'optional SSN field to verify ownership of the account',
      }),
    ),
    status: Type.Optional(Status1c5EnumSchema),
    user_language: Type.Optional(
      Type.String({ maxLength: 5, description: 'A two-letter country code (ISO 639-1)' }),
    ),
  },
  { ref: 'RequisitionV2', description: 'RequisitionV2Serializer.' },
)

export type RequisitionV2 = Static<typeof RequisitionV2Schema>

export const PaginatedRequisitionV2ListSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ examples: [123] })),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          examples: ['https://ob.nordigen.com/api/v2/requisitions/?limit=100&offset=0'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          examples: ['https://ob.nordigen.com/api/v2/requisitions/?limit=100&offset=0'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Optional(Type.Array(RequisitionV2Schema)),
  },
  { ref: 'PaginatedRequisitionV2List' },
)

export type PaginatedRequisitionV2List = Static<typeof PaginatedRequisitionV2ListSchema>

export const PeriodicPaymentSchema = Type.Object(
  {
    day_of_execution: Type.Optional(Type.String()),
    end_date: Type.Optional(Type.String({ format: 'date' })),
    execution_rule: Type.Optional(
      Type.Intersect([ExecutionRuleEnumSchema], {
        default: 'following',
        description: 'Behavior when periodic payment dates fall on holiday.',
      }),
    ),
    frequency: Type.Optional(Type.Intersect([FrequencyEnumSchema], { default: 'Monthly' })),
    start_date: Type.String({ format: 'date' }),
  },
  { ref: 'PeriodicPayment', description: 'Periodic Payment Serializer.' },
)

export type PeriodicPayment = Static<typeof PeriodicPaymentSchema>

export const PaymentWriteSchema = Type.Object(
  {
    creditor_account: Type.String({ format: 'uuid', description: 'Registered creditor account' }),
    custom_payment_id: Type.Optional(
      Type.String({ maxLength: 35, description: 'Payment Custom Payment ID' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Payment description', default: 'GOCARDLESS' }),
    ),
    instructed_amount: InstructedAmountSchema,
    link: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Link to initiate authorization with Institution',
        readOnly: true,
        default:
          'https://ob.nordigen.com/pis/start/83ca8de5-dbef-45fc-a137-f185d0e7a0d8/{$INSTITUTION_ID}',
      }),
    ),
    payment_id: Type.Optional(Type.String({ description: 'Payment ID', readOnly: true })),
    payment_product: Type.Optional(
      Type.Intersect([PaymentProductEnumSchema], {
        default: 'ISCT',
        description: 'Payment product',
      }),
    ),
    payment_status: Type.Optional(PaymentStatusEnumSchema),
    payment_type: Type.Optional(PaymentTypeEnumSchema),
    periodic_payment: Type.Optional(PeriodicPaymentSchema),
    redirect: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 1024,
        description: 'Redirect URL to your application after payment is done',
      }),
      Type.Null(),
    ]),
    requested_execution_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Payment Execution date (for periodic payments)',
      }),
    ),
  },
  { ref: 'PaymentWrite', description: 'PaymentWriteSerializer.' },
)

export type PaymentWrite = Static<typeof PaymentWriteSchema>

export const PeriodicPaymentRequestSchema = Type.Object(
  {
    day_of_execution: Type.Optional(Type.String()),
    end_date: Type.Optional(Type.String({ format: 'date' })),
    execution_rule: Type.Optional(
      Type.Intersect([ExecutionRuleEnumSchema], {
        default: 'following',
        description: 'Behavior when periodic payment dates fall on holiday.',
      }),
    ),
    frequency: Type.Optional(Type.Intersect([FrequencyEnumSchema], { default: 'Monthly' })),
    start_date: Type.String({ format: 'date' }),
  },
  { ref: 'PeriodicPaymentRequest', description: 'Periodic Payment Serializer.' },
)

export type PeriodicPaymentRequest = Static<typeof PeriodicPaymentRequestSchema>

export const PaymentWriteRequestSchema = Type.Object(
  {
    creditor_account: Type.String({ format: 'uuid', description: 'Registered creditor account' }),
    custom_payment_id: Type.Optional(
      Type.String({ maxLength: 35, description: 'Payment Custom Payment ID' }),
    ),
    debtor_account: Type.Optional(DebtorAccountWriteRequestSchema),
    description: Type.Optional(
      Type.String({ description: 'Payment description', default: 'GOCARDLESS' }),
    ),
    institution_id: Type.Optional(
      Type.String({
        description: 'Institution ID for Payment',
        writeOnly: true,
        default: 'SWEDBANK_SANDBOX_SANDLV22',
      }),
    ),
    instructed_amount: InstructedAmountRequestSchema,
    payment_product: Type.Optional(
      Type.Intersect([PaymentProductEnumSchema], {
        default: 'ISCT',
        description: 'Payment product',
      }),
    ),
    periodic_payment: Type.Optional(PeriodicPaymentRequestSchema),
    redirect: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 1024,
        description: 'Redirect URL to your application after payment is done',
      }),
      Type.Null(),
    ]),
    requested_execution_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Payment Execution date (for periodic payments)',
      }),
    ),
  },
  { ref: 'PaymentWriteRequest', description: 'PaymentWriteSerializer.' },
)

export type PaymentWriteRequest = Static<typeof PaymentWriteRequestSchema>

export const PremiumAccountQuerySchema = Type.Object(
  {
    country: Type.Optional(CountryEnumSchema),
    date_from: Type.Optional(Type.String({ format: 'date' })),
    date_to: Type.Optional(Type.String({ format: 'date' })),
  },
  { ref: 'PremiumAccountQuery', description: 'Filter country.' },
)

export type PremiumAccountQuery = Static<typeof PremiumAccountQuerySchema>

export const RequisitionLinkParamsRequestSchema = Type.Object(
  {
    aspsp_id: Type.String({
      description:
        "ASPSP ID. Should match one used while creating EUA, if it's linked to this requisition",
    }),
  },
  { ref: 'RequisitionLinkParamsRequest', description: 'RequisitionLinkParamsSerializer.' },
)

export type RequisitionLinkParamsRequest = Static<typeof RequisitionLinkParamsRequestSchema>

export const RequisitionLinksSchema = Type.Object(
  { initiate: Type.Optional(Type.String({ format: 'uri', readOnly: true })) },
  { ref: 'RequisitionLinks', description: 'RequisitionLinksSerializer.' },
)

export type RequisitionLinks = Static<typeof RequisitionLinksSchema>

export const RequisitionV2RequestSchema = Type.Object(
  {
    account_selection: Type.Optional(
      Type.Boolean({
        description: 'option to enable account selection view for the end user',
        default: false,
      }),
    ),
    agreement: Type.Optional(
      Type.String({ format: 'uuid', description: 'EUA associated with this requisition' }),
    ),
    institution_id: Type.String({ description: 'an Institution ID for this Requisition' }),
    redirect: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 1024,
        description: 'redirect URL to your application after end-user authorization with ASPSP',
      }),
      Type.Null(),
    ]),
    redirect_immediate: Type.Optional(
      Type.Boolean({
        description: 'enable redirect back to the client after account list received',
        default: false,
      }),
    ),
    reference: Type.Optional(
      Type.String({ maxLength: 256, description: 'additional ID to identify the end user' }),
    ),
    ssn: Type.Optional(
      Type.String({
        maxLength: 64,
        description: 'optional SSN field to verify ownership of the account',
      }),
    ),
    user_language: Type.Optional(
      Type.String({ maxLength: 5, description: 'A two-letter country code (ISO 639-1)' }),
    ),
  },
  { ref: 'RequisitionV2Request', description: 'RequisitionV2Serializer.' },
)

export type RequisitionV2Request = Static<typeof RequisitionV2RequestSchema>

export const SpectacularJWTObtainSchema = Type.Object(
  {
    access: Type.Optional(Type.String({ description: 'Your access token', readOnly: true })),
    access_expires: Type.Optional(
      Type.Integer({
        description: 'Access token expires in seconds',
        readOnly: true,
        default: 86400,
      }),
    ),
    refresh: Type.Optional(Type.String({ description: 'Your refresh token', readOnly: true })),
    refresh_expires: Type.Optional(
      Type.Integer({
        description: 'Refresh token expires in seconds',
        readOnly: true,
        default: 2592000,
      }),
    ),
  },
  { ref: 'SpectacularJWTObtain', description: 'Obtain new JWT pair.' },
)

export type SpectacularJWTObtain = Static<typeof SpectacularJWTObtainSchema>

export const SpectacularJWTRefreshSchema = Type.Object(
  {
    access: Type.Optional(Type.String({ description: 'Your access token', readOnly: true })),
    access_expires: Type.Optional(
      Type.Integer({
        description: 'Access token expires in seconds',
        readOnly: true,
        default: 86400,
      }),
    ),
  },
  { ref: 'SpectacularJWTRefresh', description: 'Refresh Access token.' },
)

export type SpectacularJWTRefresh = Static<typeof SpectacularJWTRefreshSchema>

export const SpectacularRequisitionV2Schema = Type.Object(
  {
    account_selection: Type.Optional(
      Type.Boolean({
        description: 'option to enable account selection view for the end user',
        default: false,
      }),
    ),
    accounts: Type.Optional(
      Type.Array(Type.Any(), {
        description: 'array of account IDs retrieved within a scope of this requisition',
        readOnly: true,
        default: [],
      }),
    ),
    agreement: Type.Optional(
      Type.String({ format: 'uuid', description: 'EUA associated with this requisition' }),
    ),
    created: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date & time at which the requisition was created.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    institution_id: Type.String({ description: 'an Institution ID for this Requisition' }),
    link: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'link to initiate authorization with Institution',
        readOnly: true,
        default:
          'https://ob.nordigen.com/psd2/start/3fa85f64-5717-4562-b3fc-2c963f66afa6/{$INSTITUTION_ID}',
      }),
    ),
    redirect: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 1024,
        description: 'redirect URL to your application after end-user authorization with ASPSP',
      }),
      Type.Null(),
    ]),
    redirect_immediate: Type.Optional(
      Type.Boolean({
        description: 'enable redirect back to the client after account list received',
        default: false,
      }),
    ),
    reference: Type.Optional(
      Type.String({ maxLength: 256, description: 'additional ID to identify the end user' }),
    ),
    ssn: Type.Optional(
      Type.String({
        maxLength: 64,
        description: 'optional SSN field to verify ownership of the account',
      }),
    ),
    status: Type.Optional(Status1c5EnumSchema),
    user_language: Type.Optional(
      Type.String({ maxLength: 5, description: 'A two-letter country code (ISO 639-1)' }),
    ),
  },
  { ref: 'SpectacularRequisitionV2', description: 'Create requisition.' },
)

export type SpectacularRequisitionV2 = Static<typeof SpectacularRequisitionV2Schema>

export const JwtAuthSecurityScheme = { bearerFormat: 'Bearer', scheme: 'bearer', type: 'http' }
