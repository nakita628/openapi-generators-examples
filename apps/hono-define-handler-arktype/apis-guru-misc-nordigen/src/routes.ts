import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountV2StatusEnumSchema = type(
  "'DISCOVERED' | 'PROCESSING' | 'READY' | 'ERROR' | 'SUSPENDED'",
)

export type AccountV2StatusEnum = typeof AccountV2StatusEnumSchema.infer

export const AccountV2Schema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date & time at which the account object was created.'),
  'iban?': type('string').describe('The Account IBAN'),
  'id?': type('string.uuid').describe(
    'The ID of this Account, used to refer to this account in other API calls.',
  ),
  'institution_id?': type('string').describe('The ASPSP associated with this account.'),
  'last_accessed?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date & time at which the account object was last accessed.'),
  'owner_name?': type('string').describe('The name of the account owner.'),
  'status?': AccountV2StatusEnumSchema.describe('The processing status of this account.'),
}).describe('AccountV2Serializer.')

export type AccountV2 = typeof AccountV2Schema.infer

export const AddressCountryEnumSchema = type.enumerated(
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
)

export type AddressCountryEnum = typeof AddressCountryEnumSchema.infer

export const CountryEnumSchema = type.enumerated(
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
)

export type CountryEnum = typeof CountryEnumSchema.infer

export const TypeEnumSchema = type("'IBAN' | 'SCAN'")

export type TypeEnum = typeof TypeEnumSchema.infer

export const CreditorAccountSchema = type({
  account: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Creditor account type identifier'),
  'address_country?': type('string')
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe('Creditor account address country'),
  currency: type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('Creditor account currency'),
  'id?': type('string.uuid').describe('Unique entry ID'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('Creditor account name'),
  'type?': TypeEnumSchema.describe('Creditor account type'),
}).describe('Creditor account read serializer.')

export type CreditorAccount = typeof CreditorAccountSchema.infer

export const CreditorAccountWriteSchema = type({
  account: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Creditor account type identifier'),
  'address_country?': AddressCountryEnumSchema,
  'address_street?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Creditor account address street'),
  'agent?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Creditor account BICFI Identifier'),
  'agent_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Creditor account agent name'),
  currency: type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('Creditor account currency'),
  'id?': type('string.uuid').describe('Unique entry ID'),
  'institution_id?': type('string').describe('an Institution ID for this CreditorAccount'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('Creditor account name'),
  'post_code?': type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('Creditor account address post code'),
  'type?': TypeEnumSchema.describe('Creditor account type'),
}).describe('Creditor account write serializer.')

export type CreditorAccountWrite = typeof CreditorAccountWriteSchema.infer

export const CreditorAccountWriteRequestSchema = type({
  account: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Creditor account type identifier'),
  'address_country?': AddressCountryEnumSchema,
  'address_street?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Creditor account address street'),
  'agent?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Creditor account BICFI Identifier'),
  'agent_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Creditor account agent name'),
  currency: type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('Creditor account currency'),
  'institution_id?': type('string').describe('an Institution ID for this CreditorAccount'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('Creditor account name'),
  'post_code?': type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('Creditor account address post code'),
  'type?': TypeEnumSchema.describe('Creditor account type'),
}).describe('Creditor account write serializer.')

export type CreditorAccountWriteRequest = typeof CreditorAccountWriteRequestSchema.infer

export const DebtorAccountWriteSchema = type({
  'account?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Debtor account type identifier'),
  'address_country?': type('string')
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe('Debtor account address country'),
  'address_street?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Debtor account address street'),
  'currency?': type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('Debtor account currency'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('Debtor account name'),
  'post_code?': type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('Debtor account post code'),
  'type?': TypeEnumSchema.describe('Debtor account type'),
  'type_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Debtor account type identifier'),
}).describe('Debtor account write serializer.')

export type DebtorAccountWrite = typeof DebtorAccountWriteSchema.infer

export const DebtorAccountWriteRequestSchema = type({
  'account?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Debtor account type identifier'),
  'address_country?': type('string')
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe('Debtor account address country'),
  'address_street?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Debtor account address street'),
  'currency?': type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('Debtor account currency'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('Debtor account name'),
  'post_code?': type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('Debtor account post code'),
  'type?': TypeEnumSchema.describe('Debtor account type'),
  'type_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Debtor account type identifier'),
}).describe('Debtor account write serializer.')

export type DebtorAccountWriteRequest = typeof DebtorAccountWriteRequestSchema.infer

export const EndUserAgreementSchema = type({
  'accepted?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date & time at which the end user accepted the agreement.'),
  'access_scope?': type('unknown[][]').describe(
    "Array containing one or several values of ['balances', 'details', 'transactions']",
  ),
  'access_valid_for_days?': type('number.integer >= 1 & number.integer <= 90').describe(
    'Number of days from acceptance that the access can be used.',
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date & time at which the end user agreement was created.'),
  'id?': type('string.uuid').describe(
    'The ID of this End User Agreement, used to refer to this end user agreement in other API calls.',
  ),
  institution_id: type('string').describe('an Institution ID for this EUA'),
  'max_historical_days?': type('number.integer >= 1 & number.integer <= 730').describe(
    'Maximum number of days of transaction data to retrieve.',
  ),
}).describe('EndUserAgreement.')

export type EndUserAgreement = typeof EndUserAgreementSchema.infer

export const EndUserAgreementRequestSchema = type({
  'access_scope?': type('unknown[][]').describe(
    "Array containing one or several values of ['balances', 'details', 'transactions']",
  ),
  'access_valid_for_days?': type('number.integer >= 1 & number.integer <= 90').describe(
    'Number of days from acceptance that the access can be used.',
  ),
  institution_id: type('string').describe('an Institution ID for this EUA'),
  'max_historical_days?': type('number.integer >= 1 & number.integer <= 730').describe(
    'Maximum number of days of transaction data to retrieve.',
  ),
}).describe('EndUserAgreement.')

export type EndUserAgreementRequest = typeof EndUserAgreementRequestSchema.infer

export const EnduserAcceptanceDetailsRequestSchema = type({
  ip_address: 'string',
  user_agent: 'string',
}).describe('Represents end-user details.')

export type EnduserAcceptanceDetailsRequest = typeof EnduserAcceptanceDetailsRequestSchema.infer

export const ExecutionRuleEnumSchema = type("'following' | 'preceding'")

export type ExecutionRuleEnum = typeof ExecutionRuleEnumSchema.infer

export const FrequencyEnumSchema = type(
  "'Daily' | 'Weekly' | 'EveryTwoWeeks' | 'Monthly' | 'EveryTwoMonths' | 'Quarterly' | 'SemiAnnual' | 'Annual' | 'MonthlyVariable'",
)

export type FrequencyEnum = typeof FrequencyEnumSchema.infer

export const InstructedAmountSchema = type({
  amount: type('string')
    .and(/^\d{0,10}(\.\d{0,2})?$/)
    .describe('Instructed amount'),
  currency: type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('Instructed amount currency'),
}).describe('InstructedAmountSerializer.')

export type InstructedAmount = typeof InstructedAmountSchema.infer

export const InstructedAmountRequestSchema = type({
  amount: type('string')
    .and(/^\d{0,10}(\.\d{0,2})?$/)
    .describe('Instructed amount'),
  currency: type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('Instructed amount currency'),
}).describe('InstructedAmountSerializer.')

export type InstructedAmountRequest = typeof InstructedAmountRequestSchema.infer

export const IntegrationSchema = type({
  'bic?': 'string',
  countries: 'string[]',
  id: 'string',
  logo: 'string',
  name: 'string',
  'transaction_total_days?': 'string',
}).describe('Represents an Integration.')

export type Integration = typeof IntegrationSchema.infer

export const JWTObtainPairRequestSchema = type({
  secret_id: type('string').describe('Secret id from /user-secrets/'),
  secret_key: type('string').describe('Secret key from /user-secrets/'),
}).describe('Obtain JWT pair.')

export type JWTObtainPairRequest = typeof JWTObtainPairRequestSchema.infer

export const JWTRefreshRequestSchema = type({ refresh: 'string' }).describe('Refresh access token.')

export type JWTRefreshRequest = typeof JWTRefreshRequestSchema.infer

export const PaginatedCreditorAccountListSchema = type({
  'count?': 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  'results?': type(CreditorAccountSchema).array(),
})

export type PaginatedCreditorAccountList = typeof PaginatedCreditorAccountListSchema.infer

export const PaginatedEndUserAgreementListSchema = type({
  'count?': 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  'results?': type(EndUserAgreementSchema).array(),
})

export type PaginatedEndUserAgreementList = typeof PaginatedEndUserAgreementListSchema.infer

export const PaymentProductEnumSchema = type("'T2P' | 'SCT' | 'ISCT' | 'CBCT'")

export type PaymentProductEnum = typeof PaymentProductEnumSchema.infer

export const PaymentStatusEnumSchema = type.enumerated(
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
)

export type PaymentStatusEnum = typeof PaymentStatusEnumSchema.infer

export const PaymentTypeEnumSchema = type("'single-payment' | 'bulk-payment' | 'periodic-payment'")

export type PaymentTypeEnum = typeof PaymentTypeEnumSchema.infer

export const PaymentReadSchema = type({
  creditor_account: type('string.uuid').describe('Registered creditor account'),
  'custom_payment_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Payment Custom Payment ID'),
  debtor_account: DebtorAccountWriteSchema,
  'description?': type('string').describe('Payment description'),
  instructed_amount: InstructedAmountSchema.describe('Instructed amount'),
  'payment_id?': type('string').describe('Payment ID'),
  'payment_product?': PaymentProductEnumSchema.describe('Payment product'),
  'payment_status?': PaymentStatusEnumSchema.describe('Payment end to end identification'),
  'payment_type?': PaymentTypeEnumSchema.describe('Payment Type'),
  redirect: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe('Redirect URL to your application after payment is done'),
}).describe('PaymentReadSerializer.')

export type PaymentRead = typeof PaymentReadSchema.infer

export const PaginatedPaymentReadListSchema = type({
  'count?': 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  'results?': type(PaymentReadSchema).array(),
})

export type PaginatedPaymentReadList = typeof PaginatedPaymentReadListSchema.infer

export const Status1c5EnumSchema = type(
  "'CR' | 'ID' | 'LN' | 'RJ' | 'ER' | 'SU' | 'EX' | 'GC' | 'UA' | 'GA' | 'SA'",
)

export type Status1c5Enum = typeof Status1c5EnumSchema.infer

export const RequisitionV2Schema = type({
  'account_selection?': type('boolean').describe(
    'option to enable account selection view for the end user',
  ),
  'accounts?': type('string.uuid[]').describe(
    'array of account IDs retrieved within a scope of this requisition',
  ),
  'agreement?': type('string.uuid').describe('EUA associated with this requisition'),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date & time at which the requisition was created.'),
  'id?': 'string.uuid',
  institution_id: type('string').describe('an Institution ID for this Requisition'),
  'link?': type('string.url').describe('link to initiate authorization with Institution'),
  redirect: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe('redirect URL to your application after end-user authorization with ASPSP'),
  'redirect_immediate?': type('boolean').describe(
    'enable redirect back to the client after account list received',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('additional ID to identify the end user'),
  'ssn?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('optional SSN field to verify ownership of the account'),
  'status?': Status1c5EnumSchema.describe('status of this requisition'),
  'user_language?': type('string')
    .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
    .describe('A two-letter country code (ISO 639-1)'),
}).describe('RequisitionV2Serializer.')

export type RequisitionV2 = typeof RequisitionV2Schema.infer

export const PaginatedRequisitionV2ListSchema = type({
  'count?': 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  'results?': type(RequisitionV2Schema).array(),
})

export type PaginatedRequisitionV2List = typeof PaginatedRequisitionV2ListSchema.infer

export const PeriodicPaymentSchema = type({
  'day_of_execution?': 'string',
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'execution_rule?': ExecutionRuleEnumSchema.describe(
    'Behavior when periodic payment dates fall on holiday.',
  ),
  'frequency?': FrequencyEnumSchema,
  start_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
}).describe('Periodic Payment Serializer.')

export type PeriodicPayment = typeof PeriodicPaymentSchema.infer

export const PaymentWriteSchema = type({
  creditor_account: type('string.uuid').describe('Registered creditor account'),
  'custom_payment_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Payment Custom Payment ID'),
  'description?': type('string').describe('Payment description'),
  instructed_amount: InstructedAmountSchema.describe('Instructed amount'),
  'link?': type('string.url').describe('Link to initiate authorization with Institution'),
  'payment_id?': type('string').describe('Payment ID'),
  'payment_product?': PaymentProductEnumSchema.describe('Payment product'),
  'payment_status?': PaymentStatusEnumSchema.describe('Payment end to end identification'),
  'payment_type?': PaymentTypeEnumSchema.describe('Payment Type'),
  'periodic_payment?': PeriodicPaymentSchema,
  redirect: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe('Redirect URL to your application after payment is done'),
  'requested_execution_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Payment Execution date (for periodic payments)'),
}).describe('PaymentWriteSerializer.')

export type PaymentWrite = typeof PaymentWriteSchema.infer

export const PeriodicPaymentRequestSchema = type({
  'day_of_execution?': 'string',
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'execution_rule?': ExecutionRuleEnumSchema.describe(
    'Behavior when periodic payment dates fall on holiday.',
  ),
  'frequency?': FrequencyEnumSchema,
  start_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
}).describe('Periodic Payment Serializer.')

export type PeriodicPaymentRequest = typeof PeriodicPaymentRequestSchema.infer

export const PaymentWriteRequestSchema = type({
  creditor_account: type('string.uuid').describe('Registered creditor account'),
  'custom_payment_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Payment Custom Payment ID'),
  'debtor_account?': DebtorAccountWriteRequestSchema.describe('Debtor account'),
  'description?': type('string').describe('Payment description'),
  'institution_id?': type('string').describe('Institution ID for Payment'),
  instructed_amount: InstructedAmountRequestSchema.describe('Instructed amount'),
  'payment_product?': PaymentProductEnumSchema.describe('Payment product'),
  'periodic_payment?': PeriodicPaymentRequestSchema,
  redirect: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe('Redirect URL to your application after payment is done'),
  'requested_execution_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Payment Execution date (for periodic payments)'),
}).describe('PaymentWriteSerializer.')

export type PaymentWriteRequest = typeof PaymentWriteRequestSchema.infer

export const PremiumAccountQuerySchema = type({
  'country?': CountryEnumSchema,
  'date_from?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'date_to?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
}).describe('Filter country.')

export type PremiumAccountQuery = typeof PremiumAccountQuerySchema.infer

export const RequisitionLinkParamsRequestSchema = type({
  aspsp_id: type('string').describe(
    "ASPSP ID. Should match one used while creating EUA, if it's linked to this requisition",
  ),
}).describe('RequisitionLinkParamsSerializer.')

export type RequisitionLinkParamsRequest = typeof RequisitionLinkParamsRequestSchema.infer

export const RequisitionLinksSchema = type({ 'initiate?': 'string.url' }).describe(
  'RequisitionLinksSerializer.',
)

export type RequisitionLinks = typeof RequisitionLinksSchema.infer

export const RequisitionV2RequestSchema = type({
  'account_selection?': type('boolean').describe(
    'option to enable account selection view for the end user',
  ),
  'agreement?': type('string.uuid').describe('EUA associated with this requisition'),
  institution_id: type('string').describe('an Institution ID for this Requisition'),
  redirect: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe('redirect URL to your application after end-user authorization with ASPSP'),
  'redirect_immediate?': type('boolean').describe(
    'enable redirect back to the client after account list received',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('additional ID to identify the end user'),
  'ssn?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('optional SSN field to verify ownership of the account'),
  'user_language?': type('string')
    .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
    .describe('A two-letter country code (ISO 639-1)'),
}).describe('RequisitionV2Serializer.')

export type RequisitionV2Request = typeof RequisitionV2RequestSchema.infer

export const SpectacularJWTObtainSchema = type({
  'access?': type('string').describe('Your access token'),
  'access_expires?': type('number.integer').describe('Access token expires in seconds'),
  'refresh?': type('string').describe('Your refresh token'),
  'refresh_expires?': type('number.integer').describe('Refresh token expires in seconds'),
}).describe('Obtain new JWT pair.')

export type SpectacularJWTObtain = typeof SpectacularJWTObtainSchema.infer

export const SpectacularJWTRefreshSchema = type({
  'access?': type('string').describe('Your access token'),
  'access_expires?': type('number.integer').describe('Access token expires in seconds'),
}).describe('Refresh Access token.')

export type SpectacularJWTRefresh = typeof SpectacularJWTRefreshSchema.infer

export const SpectacularRequisitionV2Schema = type({
  'account_selection?': type('boolean').describe(
    'option to enable account selection view for the end user',
  ),
  'accounts?': type('unknown[]').describe(
    'array of account IDs retrieved within a scope of this requisition',
  ),
  'agreement?': type('string.uuid').describe('EUA associated with this requisition'),
  'created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date & time at which the requisition was created.'),
  'id?': 'string.uuid',
  institution_id: type('string').describe('an Institution ID for this Requisition'),
  'link?': type('string.url').describe('link to initiate authorization with Institution'),
  redirect: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  )
    .or('null')
    .describe('redirect URL to your application after end-user authorization with ASPSP'),
  'redirect_immediate?': type('boolean').describe(
    'enable redirect back to the client after account list received',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('additional ID to identify the end user'),
  'ssn?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('optional SSN field to verify ownership of the account'),
  'status?': Status1c5EnumSchema.describe('status of this requisition'),
  'user_language?': type('string')
    .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
    .describe('A two-letter country code (ISO 639-1)'),
}).describe('Create requisition.')

export type SpectacularRequisitionV2 = typeof SpectacularRequisitionV2Schema.infer

export const JwtAuthSecurityScheme = { bearerFormat: 'Bearer', scheme: 'bearer', type: 'http' }

export const getApiV2AccountsPremiumIdTransactionsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').describe('A UUID string identifying this account.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'country?': 'string',
      'date_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'date_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
})

export const getApiV2AccountsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').describe('A UUID string identifying this account.'),
    })['~standard'],
  },
  response: { '~standard': AccountV2Schema['~standard'] },
})

export const getApiV2AccountsIdBalancesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').describe('A UUID string identifying this account.'),
    })['~standard'],
  },
})

export const getApiV2AccountsIdDetailsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').describe('A UUID string identifying this account.'),
    })['~standard'],
  },
})

export const getApiV2AccountsIdTransactionsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string.uuid').describe('A UUID string identifying this account.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'date_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'date_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
})

export const getApiV2AgreementsEnduserIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': PaginatedEndUserAgreementListSchema['~standard'] },
})

export const postApiV2AgreementsEnduserIndexHandler = defineHandler({
  form: {
    '~standard': type({
      'access_scope?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).array(),
        )
        .describe(
          "Array containing one or several values of ['balances', 'details', 'transactions']",
        ),
      'access_valid_for_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 90')
        .describe('Number of days from acceptance that the access can be used.'),
      institution_id: type('string').describe('an Institution ID for this EUA'),
      'max_historical_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 730')
        .describe('Maximum number of days of transaction data to retrieve.'),
    }).describe('EndUserAgreement.')['~standard'],
  },
  json: { '~standard': EndUserAgreementRequestSchema['~standard'] },
  response: { '~standard': EndUserAgreementSchema['~standard'] },
})

export const getApiV2AgreementsEnduserIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': EndUserAgreementSchema['~standard'] },
})

export const deleteApiV2AgreementsEnduserIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const putApiV2AgreementsEnduserIdAcceptIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  form: { '~standard': EnduserAcceptanceDetailsRequestSchema['~standard'] },
  json: { '~standard': EnduserAcceptanceDetailsRequestSchema['~standard'] },
  response: { '~standard': EndUserAgreementSchema['~standard'] },
})

export const getApiV2InstitutionsIndexHandler = defineHandler({
  query: {
    '~standard': type({ 'country?': 'string', 'payments_enabled?': 'string' })['~standard'],
  },
  response: { '~standard': type(IntegrationSchema).array()['~standard'] },
})

export const getApiV2InstitutionsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': IntegrationSchema['~standard'] },
})

export const getApiV2PaymentsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': PaginatedPaymentReadListSchema['~standard'] },
})

export const postApiV2PaymentsIndexHandler = defineHandler({
  form: { '~standard': PaymentWriteRequestSchema['~standard'] },
  json: { '~standard': PaymentWriteRequestSchema['~standard'] },
  response: { '~standard': PaymentWriteSchema['~standard'] },
})

export const getApiV2PaymentsAccountIndexHandler = defineHandler({
  response: { '~standard': type(CreditorAccountSchema).array()['~standard'] },
})

export const getApiV2PaymentsCreditorsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'address_country?': 'string',
      'agent?': 'string',
      'currency?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'name?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'type?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedCreditorAccountListSchema['~standard'] },
})

export const postApiV2PaymentsCreditorsIndexHandler = defineHandler({
  form: { '~standard': CreditorAccountWriteRequestSchema['~standard'] },
  json: { '~standard': CreditorAccountWriteRequestSchema['~standard'] },
  response: { '~standard': CreditorAccountWriteSchema['~standard'] },
})

export const getApiV2PaymentsCreditorsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string.uuid').describe('Unique entry ID') })['~standard'],
  },
  response: { '~standard': CreditorAccountSchema['~standard'] },
})

export const deleteApiV2PaymentsCreditorsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string.uuid').describe('Unique entry ID') })['~standard'],
  },
})

export const getApiV2PaymentsFieldsInstitutionIdIndexHandler = defineHandler({
  param: { '~standard': type({ institution_id: 'string' })['~standard'] },
  response: {
    '~standard': type({ '[string]': 'unknown' }).describe('Unspecified response body')['~standard'],
  },
})

export const getApiV2PaymentsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string.uuid').describe('Unique entry ID') })['~standard'],
  },
  response: { '~standard': PaymentReadSchema['~standard'] },
})

export const deleteApiV2PaymentsIdIndexHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string.uuid').describe('Unique entry ID') })['~standard'],
  },
  response: {
    '~standard': type({ '[string]': 'unknown' }).describe('Unspecified response body')['~standard'],
  },
})

export const getApiV2RequisitionsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': PaginatedRequisitionV2ListSchema['~standard'] },
})

export const postApiV2RequisitionsIndexHandler = defineHandler({
  form: {
    '~standard': type({
      'account_selection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('option to enable account selection view for the end user'),
      'agreement?': type('string.uuid').describe('EUA associated with this requisition'),
      institution_id: type('string').describe('an Institution ID for this Requisition'),
      redirect: type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .or('null')
        .describe('redirect URL to your application after end-user authorization with ASPSP'),
      'redirect_immediate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('enable redirect back to the client after account list received'),
      'reference?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('additional ID to identify the end user'),
      'ssn?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('optional SSN field to verify ownership of the account'),
      'user_language?': type('string')
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
        .describe('A two-letter country code (ISO 639-1)'),
    }).describe('RequisitionV2Serializer.')['~standard'],
  },
  json: { '~standard': RequisitionV2RequestSchema['~standard'] },
  response: { '~standard': SpectacularRequisitionV2Schema['~standard'] },
})

export const getApiV2RequisitionsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': RequisitionV2Schema['~standard'] },
})

export const deleteApiV2RequisitionsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const postApiV2TokenNewIndexHandler = defineHandler({
  form: { '~standard': JWTObtainPairRequestSchema['~standard'] },
  json: { '~standard': JWTObtainPairRequestSchema['~standard'] },
  response: { '~standard': SpectacularJWTObtainSchema['~standard'] },
})

export const postApiV2TokenRefreshIndexHandler = defineHandler({
  form: { '~standard': JWTRefreshRequestSchema['~standard'] },
  json: { '~standard': JWTRefreshRequestSchema['~standard'] },
  response: { '~standard': SpectacularJWTRefreshSchema['~standard'] },
})
