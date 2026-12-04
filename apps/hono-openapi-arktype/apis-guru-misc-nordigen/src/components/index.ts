import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccountV2StatusEnumSchema = type(
  "'DISCOVERED' | 'PROCESSING' | 'READY' | 'ERROR' | 'SUSPENDED'",
).configure({ ref: 'AccountV2StatusEnum' })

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
})
  .describe('AccountV2Serializer.')
  .configure({ ref: 'AccountV2' })

export type AccountV2 = typeof AccountV2Schema.infer

export const AddressCountryEnumSchema = type
  .enumerated(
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
  .configure({ ref: 'AddressCountryEnum' })

export type AddressCountryEnum = typeof AddressCountryEnumSchema.infer

export const CountryEnumSchema = type
  .enumerated(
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
  .configure({ ref: 'CountryEnum' })

export type CountryEnum = typeof CountryEnumSchema.infer

export const TypeEnumSchema = type("'IBAN' | 'SCAN'").configure({ ref: 'TypeEnum' })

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
})
  .describe('Creditor account read serializer.')
  .configure({ ref: 'CreditorAccount' })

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
})
  .describe('Creditor account write serializer.')
  .configure({ ref: 'CreditorAccountWrite' })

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
})
  .describe('Creditor account write serializer.')
  .configure({ ref: 'CreditorAccountWriteRequest' })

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
})
  .describe('Debtor account write serializer.')
  .configure({ ref: 'DebtorAccountWrite' })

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
})
  .describe('Debtor account write serializer.')
  .configure({ ref: 'DebtorAccountWriteRequest' })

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
})
  .describe('EndUserAgreement.')
  .configure({ ref: 'EndUserAgreement' })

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
})
  .describe('EndUserAgreement.')
  .configure({ ref: 'EndUserAgreementRequest' })

export type EndUserAgreementRequest = typeof EndUserAgreementRequestSchema.infer

export const EnduserAcceptanceDetailsRequestSchema = type({
  ip_address: 'string',
  user_agent: 'string',
})
  .describe('Represents end-user details.')
  .configure({ ref: 'EnduserAcceptanceDetailsRequest' })

export type EnduserAcceptanceDetailsRequest = typeof EnduserAcceptanceDetailsRequestSchema.infer

export const ExecutionRuleEnumSchema = type("'following' | 'preceding'").configure({
  ref: 'ExecutionRuleEnum',
})

export type ExecutionRuleEnum = typeof ExecutionRuleEnumSchema.infer

export const FrequencyEnumSchema = type(
  "'Daily' | 'Weekly' | 'EveryTwoWeeks' | 'Monthly' | 'EveryTwoMonths' | 'Quarterly' | 'SemiAnnual' | 'Annual' | 'MonthlyVariable'",
).configure({ ref: 'FrequencyEnum' })

export type FrequencyEnum = typeof FrequencyEnumSchema.infer

export const InstructedAmountSchema = type({
  amount: type('string')
    .and(/^\d{0,10}(\.\d{0,2})?$/)
    .describe('Instructed amount'),
  currency: type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('Instructed amount currency'),
})
  .describe('InstructedAmountSerializer.')
  .configure({ ref: 'InstructedAmount' })

export type InstructedAmount = typeof InstructedAmountSchema.infer

export const InstructedAmountRequestSchema = type({
  amount: type('string')
    .and(/^\d{0,10}(\.\d{0,2})?$/)
    .describe('Instructed amount'),
  currency: type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('Instructed amount currency'),
})
  .describe('InstructedAmountSerializer.')
  .configure({ ref: 'InstructedAmountRequest' })

export type InstructedAmountRequest = typeof InstructedAmountRequestSchema.infer

export const IntegrationSchema = type({
  'bic?': 'string',
  countries: 'string[]',
  id: 'string',
  logo: 'string',
  name: 'string',
  'transaction_total_days?': 'string',
})
  .describe('Represents an Integration.')
  .configure({ ref: 'Integration' })

export type Integration = typeof IntegrationSchema.infer

export const JWTObtainPairRequestSchema = type({
  secret_id: type('string').describe('Secret id from /user-secrets/'),
  secret_key: type('string').describe('Secret key from /user-secrets/'),
})
  .describe('Obtain JWT pair.')
  .configure({ ref: 'JWTObtainPairRequest' })

export type JWTObtainPairRequest = typeof JWTObtainPairRequestSchema.infer

export const JWTRefreshRequestSchema = type({ refresh: 'string' })
  .describe('Refresh access token.')
  .configure({ ref: 'JWTRefreshRequest' })

export type JWTRefreshRequest = typeof JWTRefreshRequestSchema.infer

export const PaginatedCreditorAccountListSchema = type({
  'count?': 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  'results?': type(CreditorAccountSchema).array(),
}).configure({ ref: 'PaginatedCreditorAccountList' })

export type PaginatedCreditorAccountList = typeof PaginatedCreditorAccountListSchema.infer

export const PaginatedEndUserAgreementListSchema = type({
  'count?': 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  'results?': type(EndUserAgreementSchema).array(),
}).configure({ ref: 'PaginatedEndUserAgreementList' })

export type PaginatedEndUserAgreementList = typeof PaginatedEndUserAgreementListSchema.infer

export const PaymentProductEnumSchema = type("'T2P' | 'SCT' | 'ISCT' | 'CBCT'").configure({
  ref: 'PaymentProductEnum',
})

export type PaymentProductEnum = typeof PaymentProductEnumSchema.infer

export const PaymentStatusEnumSchema = type
  .enumerated(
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
  .configure({ ref: 'PaymentStatusEnum' })

export type PaymentStatusEnum = typeof PaymentStatusEnumSchema.infer

export const PaymentTypeEnumSchema = type(
  "'single-payment' | 'bulk-payment' | 'periodic-payment'",
).configure({ ref: 'PaymentTypeEnum' })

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
})
  .describe('PaymentReadSerializer.')
  .configure({ ref: 'PaymentRead' })

export type PaymentRead = typeof PaymentReadSchema.infer

export const PaginatedPaymentReadListSchema = type({
  'count?': 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  'results?': type(PaymentReadSchema).array(),
}).configure({ ref: 'PaginatedPaymentReadList' })

export type PaginatedPaymentReadList = typeof PaginatedPaymentReadListSchema.infer

export const Status1c5EnumSchema = type(
  "'CR' | 'ID' | 'LN' | 'RJ' | 'ER' | 'SU' | 'EX' | 'GC' | 'UA' | 'GA' | 'SA'",
).configure({ ref: 'Status1c5Enum' })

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
})
  .describe('RequisitionV2Serializer.')
  .configure({ ref: 'RequisitionV2' })

export type RequisitionV2 = typeof RequisitionV2Schema.infer

export const PaginatedRequisitionV2ListSchema = type({
  'count?': 'number.integer',
  'next?': 'string.url | null',
  'previous?': 'string.url | null',
  'results?': type(RequisitionV2Schema).array(),
}).configure({ ref: 'PaginatedRequisitionV2List' })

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
})
  .describe('Periodic Payment Serializer.')
  .configure({ ref: 'PeriodicPayment' })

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
})
  .describe('PaymentWriteSerializer.')
  .configure({ ref: 'PaymentWrite' })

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
})
  .describe('Periodic Payment Serializer.')
  .configure({ ref: 'PeriodicPaymentRequest' })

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
})
  .describe('PaymentWriteSerializer.')
  .configure({ ref: 'PaymentWriteRequest' })

export type PaymentWriteRequest = typeof PaymentWriteRequestSchema.infer

export const PremiumAccountQuerySchema = type({
  'country?': CountryEnumSchema,
  'date_from?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'date_to?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})
  .describe('Filter country.')
  .configure({ ref: 'PremiumAccountQuery' })

export type PremiumAccountQuery = typeof PremiumAccountQuerySchema.infer

export const RequisitionLinkParamsRequestSchema = type({
  aspsp_id: type('string').describe(
    "ASPSP ID. Should match one used while creating EUA, if it's linked to this requisition",
  ),
})
  .describe('RequisitionLinkParamsSerializer.')
  .configure({ ref: 'RequisitionLinkParamsRequest' })

export type RequisitionLinkParamsRequest = typeof RequisitionLinkParamsRequestSchema.infer

export const RequisitionLinksSchema = type({ 'initiate?': 'string.url' })
  .describe('RequisitionLinksSerializer.')
  .configure({ ref: 'RequisitionLinks' })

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
})
  .describe('RequisitionV2Serializer.')
  .configure({ ref: 'RequisitionV2Request' })

export type RequisitionV2Request = typeof RequisitionV2RequestSchema.infer

export const SpectacularJWTObtainSchema = type({
  'access?': type('string').describe('Your access token'),
  'access_expires?': type('number.integer').describe('Access token expires in seconds'),
  'refresh?': type('string').describe('Your refresh token'),
  'refresh_expires?': type('number.integer').describe('Refresh token expires in seconds'),
})
  .describe('Obtain new JWT pair.')
  .configure({ ref: 'SpectacularJWTObtain' })

export type SpectacularJWTObtain = typeof SpectacularJWTObtainSchema.infer

export const SpectacularJWTRefreshSchema = type({
  'access?': type('string').describe('Your access token'),
  'access_expires?': type('number.integer').describe('Access token expires in seconds'),
})
  .describe('Refresh Access token.')
  .configure({ ref: 'SpectacularJWTRefresh' })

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
})
  .describe('Create requisition.')
  .configure({ ref: 'SpectacularRequisitionV2' })

export type SpectacularRequisitionV2 = typeof SpectacularRequisitionV2Schema.infer

export const JwtAuthSecurityScheme = { bearerFormat: 'Bearer', scheme: 'bearer', type: 'http' }
