import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountV2StatusEnumSchema = Schema.Literals([
  'DISCOVERED',
  'PROCESSING',
  'READY',
  'ERROR',
  'SUSPENDED',
])

export type AccountV2StatusEnum = Schema.Schema.Type<typeof AccountV2StatusEnumSchema>

export const AccountV2Schema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date & time at which the account object was created.',
      readOnly: true,
    }),
  ),
  iban: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Account IBAN', readOnly: true }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of this Account, used to refer to this account in other API calls.',
      readOnly: true,
    }),
  ),
  institution_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ASPSP associated with this account.',
      readOnly: true,
    }),
  ),
  last_accessed: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date & time at which the account object was last accessed.',
      readOnly: true,
    }),
  ),
  owner_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the account owner.', readOnly: true }),
  ),
  status: Schema.optionalKey(
    AccountV2StatusEnumSchema.annotate({
      description: 'The processing status of this account.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'AccountV2Serializer.' })

export type AccountV2 = Schema.Schema.Type<typeof AccountV2Schema>

export const AddressCountryEnumSchema = Schema.Literals([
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
])

export type AddressCountryEnum = Schema.Schema.Type<typeof AddressCountryEnumSchema>

export const CountryEnumSchema = Schema.Literals([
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
])

export type CountryEnum = Schema.Schema.Type<typeof CountryEnumSchema>

export const TypeEnumSchema = Schema.Literals(['IBAN', 'SCAN'])

export type TypeEnum = Schema.Schema.Type<typeof TypeEnumSchema>

export const CreditorAccountSchema = Schema.Struct({
  account: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({ description: 'Creditor account type identifier' }),
  address_country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ).annotate({ description: 'Creditor account address country' }),
  ),
  currency: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 3, {
      expected: 'a string of at most 3 characters',
    }),
  ).annotate({ description: 'Creditor account currency' }),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique entry ID',
      readOnly: true,
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({ description: 'Creditor account name' }),
  type: TypeEnumSchema.pipe(Schema.withDecodingDefault(Effect.succeed('IBAN'))).annotate({
    description: 'Creditor account type',
  }),
}).annotate({ description: 'Creditor account read serializer.' })

export type CreditorAccount = Schema.Schema.Type<typeof CreditorAccountSchema>

export const CreditorAccountWriteSchema = Schema.Struct({
  account: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({ description: 'Creditor account type identifier' }),
  address_country: Schema.optionalKey(AddressCountryEnumSchema),
  address_street: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: 'Creditor account address street' }),
  ),
  agent: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'Creditor account BICFI Identifier' }),
  ),
  agent_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: 'Creditor account agent name' }),
  ),
  currency: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 3, {
      expected: 'a string of at most 3 characters',
    }),
  ).annotate({ description: 'Creditor account currency' }),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique entry ID',
      readOnly: true,
    }),
  ),
  institution_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'an Institution ID for this CreditorAccount' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({ description: 'Creditor account name' }),
  post_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ description: 'Creditor account address post code' }),
  ),
  type: TypeEnumSchema.pipe(Schema.withDecodingDefault(Effect.succeed('IBAN'))).annotate({
    description: 'Creditor account type',
  }),
}).annotate({ description: 'Creditor account write serializer.' })

export type CreditorAccountWrite = Schema.Schema.Type<typeof CreditorAccountWriteSchema>

export const CreditorAccountWriteRequestSchema = Schema.Struct({
  account: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({ description: 'Creditor account type identifier' }),
  address_country: Schema.optionalKey(AddressCountryEnumSchema),
  address_street: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: 'Creditor account address street' }),
  ),
  agent: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'Creditor account BICFI Identifier' }),
  ),
  agent_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: 'Creditor account agent name' }),
  ),
  currency: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 3, {
      expected: 'a string of at most 3 characters',
    }),
  ).annotate({ description: 'Creditor account currency' }),
  institution_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'an Institution ID for this CreditorAccount' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({ description: 'Creditor account name' }),
  post_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ description: 'Creditor account address post code' }),
  ),
  type: TypeEnumSchema.pipe(Schema.withDecodingDefault(Effect.succeed('IBAN'))).annotate({
    description: 'Creditor account type',
  }),
}).annotate({ description: 'Creditor account write serializer.' })

export type CreditorAccountWriteRequest = Schema.Schema.Type<
  typeof CreditorAccountWriteRequestSchema
>

export const DebtorAccountWriteSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'Debtor account type identifier' }),
  ),
  address_country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ).annotate({ description: 'Debtor account address country' }),
  ),
  address_street: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: 'Debtor account address street' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({ description: 'Debtor account currency' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({ description: 'Debtor account name' }),
  post_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ description: 'Debtor account post code' }),
  ),
  type: TypeEnumSchema.pipe(Schema.withDecodingDefault(Effect.succeed('IBAN'))).annotate({
    description: 'Debtor account type',
  }),
  type_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'Debtor account type identifier' }),
  ),
}).annotate({ description: 'Debtor account write serializer.' })

export type DebtorAccountWrite = Schema.Schema.Type<typeof DebtorAccountWriteSchema>

export const DebtorAccountWriteRequestSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'Debtor account type identifier' }),
  ),
  address_country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ).annotate({ description: 'Debtor account address country' }),
  ),
  address_street: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: 'Debtor account address street' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({ description: 'Debtor account currency' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({ description: 'Debtor account name' }),
  post_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ description: 'Debtor account post code' }),
  ),
  type: TypeEnumSchema.pipe(Schema.withDecodingDefault(Effect.succeed('IBAN'))).annotate({
    description: 'Debtor account type',
  }),
  type_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'Debtor account type identifier' }),
  ),
}).annotate({ description: 'Debtor account write serializer.' })

export type DebtorAccountWriteRequest = Schema.Schema.Type<typeof DebtorAccountWriteRequestSchema>

export const EndUserAgreementSchema = Schema.Struct({
  accepted: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date & time at which the end user accepted the agreement.',
      readOnly: true,
    }),
  ),
  access_scope: Schema.Array(
    Schema.Array(
      Schema.Unknown.pipe(
        Schema.withDecodingDefault(Effect.succeed(['balances', 'details', 'transactions'])),
      ),
    ),
  ).annotate({
    description:
      "Array containing one or several values of ['balances', 'details', 'transactions']",
  }),
  access_valid_for_days: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(90),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(90)))
    .annotate({ description: 'Number of days from acceptance that the access can be used.' }),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date & time at which the end user agreement was created.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ID of this End User Agreement, used to refer to this end user agreement in other API calls.',
      readOnly: true,
    }),
  ),
  institution_id: Schema.String.annotate({ description: 'an Institution ID for this EUA' }),
  max_historical_days: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(730),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(90)))
    .annotate({ description: 'Maximum number of days of transaction data to retrieve.' }),
}).annotate({ description: 'EndUserAgreement.' })

export type EndUserAgreement = Schema.Schema.Type<typeof EndUserAgreementSchema>

export const EndUserAgreementRequestSchema = Schema.Struct({
  access_scope: Schema.Array(
    Schema.Array(
      Schema.Unknown.pipe(
        Schema.withDecodingDefault(Effect.succeed(['balances', 'details', 'transactions'])),
      ),
    ),
  ).annotate({
    description:
      "Array containing one or several values of ['balances', 'details', 'transactions']",
  }),
  access_valid_for_days: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(90),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(90)))
    .annotate({ description: 'Number of days from acceptance that the access can be used.' }),
  institution_id: Schema.String.annotate({ description: 'an Institution ID for this EUA' }),
  max_historical_days: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(730),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(90)))
    .annotate({ description: 'Maximum number of days of transaction data to retrieve.' }),
}).annotate({ description: 'EndUserAgreement.' })

export type EndUserAgreementRequest = Schema.Schema.Type<typeof EndUserAgreementRequestSchema>

export const EnduserAcceptanceDetailsRequestSchema = Schema.Struct({
  ip_address: Schema.String,
  user_agent: Schema.String,
}).annotate({ description: 'Represents end-user details.' })

export type EnduserAcceptanceDetailsRequest = Schema.Schema.Type<
  typeof EnduserAcceptanceDetailsRequestSchema
>

export const ExecutionRuleEnumSchema = Schema.Literals(['following', 'preceding'])

export type ExecutionRuleEnum = Schema.Schema.Type<typeof ExecutionRuleEnumSchema>

export const FrequencyEnumSchema = Schema.Literals([
  'Daily',
  'Weekly',
  'EveryTwoWeeks',
  'Monthly',
  'EveryTwoMonths',
  'Quarterly',
  'SemiAnnual',
  'Annual',
  'MonthlyVariable',
])

export type FrequencyEnum = Schema.Schema.Type<typeof FrequencyEnumSchema>

export const InstructedAmountSchema = Schema.Struct({
  amount: Schema.String.check(Schema.isPattern(/^\d{0,10}(\.\d{0,2})?$/)).annotate({
    description: 'Instructed amount',
  }),
  currency: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 3, {
      expected: 'a string of at most 3 characters',
    }),
  ).annotate({ description: 'Instructed amount currency' }),
}).annotate({ description: 'InstructedAmountSerializer.' })

export type InstructedAmount = Schema.Schema.Type<typeof InstructedAmountSchema>

export const InstructedAmountRequestSchema = Schema.Struct({
  amount: Schema.String.check(Schema.isPattern(/^\d{0,10}(\.\d{0,2})?$/)).annotate({
    description: 'Instructed amount',
  }),
  currency: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 3, {
      expected: 'a string of at most 3 characters',
    }),
  ).annotate({ description: 'Instructed amount currency' }),
}).annotate({ description: 'InstructedAmountSerializer.' })

export type InstructedAmountRequest = Schema.Schema.Type<typeof InstructedAmountRequestSchema>

export const IntegrationSchema = Schema.Struct({
  bic: Schema.optionalKey(Schema.String),
  countries: Schema.Array(Schema.String),
  id: Schema.String,
  logo: Schema.String,
  name: Schema.String,
  transaction_total_days: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('90'))),
}).annotate({ description: 'Represents an Integration.' })

export type Integration = Schema.Schema.Type<typeof IntegrationSchema>

export const JWTObtainPairRequestSchema = Schema.Struct({
  secret_id: Schema.String.annotate({ description: 'Secret id from /user-secrets/' }),
  secret_key: Schema.String.annotate({ description: 'Secret key from /user-secrets/' }),
}).annotate({ description: 'Obtain JWT pair.' })

export type JWTObtainPairRequest = Schema.Schema.Type<typeof JWTObtainPairRequestSchema>

export const JWTRefreshRequestSchema = Schema.Struct({ refresh: Schema.String }).annotate({
  description: 'Refresh access token.',
})

export type JWTRefreshRequest = Schema.Schema.Type<typeof JWTRefreshRequestSchema>

export const PaginatedCreditorAccountListSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  ),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?offset=400&limit=100'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?offset=200&limit=100'],
    }),
  ),
  results: Schema.optionalKey(Schema.Array(CreditorAccountSchema)),
})

export type PaginatedCreditorAccountList = Schema.Schema.Type<
  typeof PaginatedCreditorAccountListSchema
>

export const PaginatedEndUserAgreementListSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  ),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['https://ob.nordigen.com/api/v2/agreements/enduser/?limit=100&offset=0'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['https://ob.nordigen.com/api/v2/agreements/enduser/?limit=100&offset=0'],
    }),
  ),
  results: Schema.optionalKey(Schema.Array(EndUserAgreementSchema)),
})

export type PaginatedEndUserAgreementList = Schema.Schema.Type<
  typeof PaginatedEndUserAgreementListSchema
>

export const PaymentProductEnumSchema = Schema.Literals(['T2P', 'SCT', 'ISCT', 'CBCT'])

export type PaymentProductEnum = Schema.Schema.Type<typeof PaymentProductEnumSchema>

export const PaymentStatusEnumSchema = Schema.Literals([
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
])

export type PaymentStatusEnum = Schema.Schema.Type<typeof PaymentStatusEnumSchema>

export const PaymentTypeEnumSchema = Schema.Literals([
  'single-payment',
  'bulk-payment',
  'periodic-payment',
])

export type PaymentTypeEnum = Schema.Schema.Type<typeof PaymentTypeEnumSchema>

export const PaymentReadSchema = Schema.Struct({
  creditor_account: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Registered creditor account',
  }),
  custom_payment_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Payment Custom Payment ID' }),
  ),
  debtor_account: DebtorAccountWriteSchema,
  description: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('GOCARDLESS')),
  ).annotate({ description: 'Payment description' }),
  instructed_amount: InstructedAmountSchema.annotate({ description: 'Instructed amount' }),
  payment_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Payment ID', readOnly: true }),
  ),
  payment_product: PaymentProductEnumSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('ISCT')),
  ).annotate({ description: 'Payment product' }),
  payment_status: Schema.optionalKey(
    PaymentStatusEnumSchema.annotate({
      description: 'Payment end to end identification',
      readOnly: true,
    }),
  ),
  payment_type: Schema.optionalKey(
    PaymentTypeEnumSchema.annotate({ description: 'Payment Type', readOnly: true }),
  ),
  redirect: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).annotate({ description: 'Redirect URL to your application after payment is done' }),
}).annotate({ description: 'PaymentReadSerializer.' })

export type PaymentRead = Schema.Schema.Type<typeof PaymentReadSchema>

export const PaginatedPaymentReadListSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  ),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?offset=400&limit=100'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['http://api.example.org/accounts/?offset=200&limit=100'],
    }),
  ),
  results: Schema.optionalKey(Schema.Array(PaymentReadSchema)),
})

export type PaginatedPaymentReadList = Schema.Schema.Type<typeof PaginatedPaymentReadListSchema>

export const Status1c5EnumSchema = Schema.Literals([
  'CR',
  'ID',
  'LN',
  'RJ',
  'ER',
  'SU',
  'EX',
  'GC',
  'UA',
  'GA',
  'SA',
])

export type Status1c5Enum = Schema.Schema.Type<typeof Status1c5EnumSchema>

export const RequisitionV2Schema = Schema.Struct({
  account_selection: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'option to enable account selection view for the end user' }),
  accounts: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description: 'array of account IDs retrieved within a scope of this requisition',
      readOnly: true,
    }),
  ),
  agreement: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'EUA associated with this requisition',
    }),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date & time at which the requisition was created.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  institution_id: Schema.String.annotate({ description: 'an Institution ID for this Requisition' }),
  link: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))
    .pipe(
      Schema.withDecodingDefault(
        Effect.succeed(
          'https://ob.nordigen.com/psd2/start/3fa85f64-5717-4562-b3fc-2c963f66afa6/{$INSTITUTION_ID}',
        ),
      ),
    )
    .annotate({ description: 'link to initiate authorization with Institution', readOnly: true }),
  redirect: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).annotate({
    description: 'redirect URL to your application after end-user authorization with ASPSP',
  }),
  redirect_immediate: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'enable redirect back to the client after account list received' }),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: 'additional ID to identify the end user' }),
  ),
  ssn: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'optional SSN field to verify ownership of the account' }),
  ),
  status: Schema.optionalKey(
    Status1c5EnumSchema.annotate({ description: 'status of this requisition', readOnly: true }),
  ),
  user_language: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5, {
        expected: 'a string of at most 5 characters',
      }),
    ).annotate({ description: 'A two-letter country code (ISO 639-1)' }),
  ),
}).annotate({ description: 'RequisitionV2Serializer.' })

export type RequisitionV2 = Schema.Schema.Type<typeof RequisitionV2Schema>

export const PaginatedRequisitionV2ListSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  ),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['https://ob.nordigen.com/api/v2/requisitions/?limit=100&offset=0'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      jsonSchemaExamples: ['https://ob.nordigen.com/api/v2/requisitions/?limit=100&offset=0'],
    }),
  ),
  results: Schema.optionalKey(Schema.Array(RequisitionV2Schema)),
})

export type PaginatedRequisitionV2List = Schema.Schema.Type<typeof PaginatedRequisitionV2ListSchema>

export const PeriodicPaymentSchema = Schema.Struct({
  day_of_execution: Schema.optionalKey(Schema.String),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  execution_rule: ExecutionRuleEnumSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('following')),
  ).annotate({ description: 'Behavior when periodic payment dates fall on holiday.' }),
  frequency: FrequencyEnumSchema.pipe(Schema.withDecodingDefault(Effect.succeed('Monthly'))),
  start_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
}).annotate({ description: 'Periodic Payment Serializer.' })

export type PeriodicPayment = Schema.Schema.Type<typeof PeriodicPaymentSchema>

export const PaymentWriteSchema = Schema.Struct({
  creditor_account: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Registered creditor account',
  }),
  custom_payment_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Payment Custom Payment ID' }),
  ),
  description: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('GOCARDLESS')),
  ).annotate({ description: 'Payment description' }),
  instructed_amount: InstructedAmountSchema.annotate({ description: 'Instructed amount' }),
  link: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))
    .pipe(
      Schema.withDecodingDefault(
        Effect.succeed(
          'https://ob.nordigen.com/pis/start/83ca8de5-dbef-45fc-a137-f185d0e7a0d8/{$INSTITUTION_ID}',
        ),
      ),
    )
    .annotate({ description: 'Link to initiate authorization with Institution', readOnly: true }),
  payment_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Payment ID', readOnly: true }),
  ),
  payment_product: PaymentProductEnumSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('ISCT')),
  ).annotate({ description: 'Payment product' }),
  payment_status: Schema.optionalKey(
    PaymentStatusEnumSchema.annotate({
      description: 'Payment end to end identification',
      readOnly: true,
    }),
  ),
  payment_type: Schema.optionalKey(
    PaymentTypeEnumSchema.annotate({ description: 'Payment Type', readOnly: true }),
  ),
  periodic_payment: Schema.optionalKey(PeriodicPaymentSchema),
  redirect: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).annotate({ description: 'Redirect URL to your application after payment is done' }),
  requested_execution_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Payment Execution date (for periodic payments)' }),
  ),
}).annotate({ description: 'PaymentWriteSerializer.' })

export type PaymentWrite = Schema.Schema.Type<typeof PaymentWriteSchema>

export const PeriodicPaymentRequestSchema = Schema.Struct({
  day_of_execution: Schema.optionalKey(Schema.String),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  execution_rule: ExecutionRuleEnumSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('following')),
  ).annotate({ description: 'Behavior when periodic payment dates fall on holiday.' }),
  frequency: FrequencyEnumSchema.pipe(Schema.withDecodingDefault(Effect.succeed('Monthly'))),
  start_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
}).annotate({ description: 'Periodic Payment Serializer.' })

export type PeriodicPaymentRequest = Schema.Schema.Type<typeof PeriodicPaymentRequestSchema>

export const PaymentWriteRequestSchema = Schema.Struct({
  creditor_account: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Registered creditor account',
  }),
  custom_payment_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Payment Custom Payment ID' }),
  ),
  debtor_account: Schema.optionalKey(
    DebtorAccountWriteRequestSchema.annotate({ description: 'Debtor account', writeOnly: true }),
  ),
  description: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('GOCARDLESS')),
  ).annotate({ description: 'Payment description' }),
  institution_id: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('SWEDBANK_SANDBOX_SANDLV22')),
  ).annotate({ description: 'Institution ID for Payment', writeOnly: true }),
  instructed_amount: InstructedAmountRequestSchema.annotate({ description: 'Instructed amount' }),
  payment_product: PaymentProductEnumSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('ISCT')),
  ).annotate({ description: 'Payment product' }),
  periodic_payment: Schema.optionalKey(PeriodicPaymentRequestSchema),
  redirect: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).annotate({ description: 'Redirect URL to your application after payment is done' }),
  requested_execution_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Payment Execution date (for periodic payments)' }),
  ),
}).annotate({ description: 'PaymentWriteSerializer.' })

export type PaymentWriteRequest = Schema.Schema.Type<typeof PaymentWriteRequestSchema>

export const PremiumAccountQuerySchema = Schema.Struct({
  country: Schema.optionalKey(CountryEnumSchema),
  date_from: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  date_to: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
}).annotate({ description: 'Filter country.' })

export type PremiumAccountQuery = Schema.Schema.Type<typeof PremiumAccountQuerySchema>

export const RequisitionLinkParamsRequestSchema = Schema.Struct({
  aspsp_id: Schema.String.annotate({
    description:
      "ASPSP ID. Should match one used while creating EUA, if it's linked to this requisition",
  }),
}).annotate({ description: 'RequisitionLinkParamsSerializer.' })

export type RequisitionLinkParamsRequest = Schema.Schema.Type<
  typeof RequisitionLinkParamsRequestSchema
>

export const RequisitionLinksSchema = Schema.Struct({
  initiate: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ description: 'RequisitionLinksSerializer.' })

export type RequisitionLinks = Schema.Schema.Type<typeof RequisitionLinksSchema>

export const RequisitionV2RequestSchema = Schema.Struct({
  account_selection: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'option to enable account selection view for the end user' }),
  agreement: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'EUA associated with this requisition',
    }),
  ),
  institution_id: Schema.String.annotate({ description: 'an Institution ID for this Requisition' }),
  redirect: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).annotate({
    description: 'redirect URL to your application after end-user authorization with ASPSP',
  }),
  redirect_immediate: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'enable redirect back to the client after account list received' }),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: 'additional ID to identify the end user' }),
  ),
  ssn: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'optional SSN field to verify ownership of the account' }),
  ),
  user_language: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5, {
        expected: 'a string of at most 5 characters',
      }),
    ).annotate({ description: 'A two-letter country code (ISO 639-1)' }),
  ),
}).annotate({ description: 'RequisitionV2Serializer.' })

export type RequisitionV2Request = Schema.Schema.Type<typeof RequisitionV2RequestSchema>

export const SpectacularJWTObtainSchema = Schema.Struct({
  access: Schema.optionalKey(
    Schema.String.annotate({ description: 'Your access token', readOnly: true }),
  ),
  access_expires: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(86400)))
    .annotate({ description: 'Access token expires in seconds', readOnly: true }),
  refresh: Schema.optionalKey(
    Schema.String.annotate({ description: 'Your refresh token', readOnly: true }),
  ),
  refresh_expires: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(2592000)))
    .annotate({ description: 'Refresh token expires in seconds', readOnly: true }),
}).annotate({ description: 'Obtain new JWT pair.' })

export type SpectacularJWTObtain = Schema.Schema.Type<typeof SpectacularJWTObtainSchema>

export const SpectacularJWTRefreshSchema = Schema.Struct({
  access: Schema.optionalKey(
    Schema.String.annotate({ description: 'Your access token', readOnly: true }),
  ),
  access_expires: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(86400)))
    .annotate({ description: 'Access token expires in seconds', readOnly: true }),
}).annotate({ description: 'Refresh Access token.' })

export type SpectacularJWTRefresh = Schema.Schema.Type<typeof SpectacularJWTRefreshSchema>

export const SpectacularRequisitionV2Schema = Schema.Struct({
  account_selection: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'option to enable account selection view for the end user' }),
  accounts: Schema.Array(Schema.Unknown)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'array of account IDs retrieved within a scope of this requisition',
      readOnly: true,
    }),
  agreement: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'EUA associated with this requisition',
    }),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date & time at which the requisition was created.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  institution_id: Schema.String.annotate({ description: 'an Institution ID for this Requisition' }),
  link: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))
    .pipe(
      Schema.withDecodingDefault(
        Effect.succeed(
          'https://ob.nordigen.com/psd2/start/3fa85f64-5717-4562-b3fc-2c963f66afa6/{$INSTITUTION_ID}',
        ),
      ),
    )
    .annotate({ description: 'link to initiate authorization with Institution', readOnly: true }),
  redirect: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).annotate({
    description: 'redirect URL to your application after end-user authorization with ASPSP',
  }),
  redirect_immediate: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'enable redirect back to the client after account list received' }),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: 'additional ID to identify the end user' }),
  ),
  ssn: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'optional SSN field to verify ownership of the account' }),
  ),
  status: Schema.optionalKey(
    Status1c5EnumSchema.annotate({ description: 'status of this requisition', readOnly: true }),
  ),
  user_language: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5, {
        expected: 'a string of at most 5 characters',
      }),
    ).annotate({ description: 'A two-letter country code (ISO 639-1)' }),
  ),
}).annotate({ description: 'Create requisition.' })

export type SpectacularRequisitionV2 = Schema.Schema.Type<typeof SpectacularRequisitionV2Schema>

export const JwtAuthSecurityScheme = { bearerFormat: 'Bearer', scheme: 'bearer', type: 'http' }

export const getApiV2AccountsPremiumIdTransactionsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'A UUID string identifying this account.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.optionalKey(Schema.String),
      date_from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      date_to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
})

export const getApiV2AccountsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'A UUID string identifying this account.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountV2Schema),
})

export const getApiV2AccountsIdBalancesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'A UUID string identifying this account.',
      }),
    }),
  ),
})

export const getApiV2AccountsIdDetailsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'A UUID string identifying this account.',
      }),
    }),
  ),
})

export const getApiV2AccountsIdTransactionsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'A UUID string identifying this account.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      date_to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
})

export const getApiV2AgreementsEnduserIndexHandler = defineHandler({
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedEndUserAgreementListSchema),
})

export const postApiV2AgreementsEnduserIndexHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_scope: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Unknown.pipe(
                    Schema.withDecodingDefaultType(
                      Effect.succeed(['balances', 'details', 'transactions']),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ).annotate({
        description:
          "Array containing one or several values of ['balances', 'details', 'transactions']",
      }),
      access_valid_for_days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(90))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(90)))
        .annotate({ description: 'Number of days from acceptance that the access can be used.' }),
      institution_id: Schema.String.annotate({ description: 'an Institution ID for this EUA' }),
      max_historical_days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(730))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(90)))
        .annotate({ description: 'Maximum number of days of transaction data to retrieve.' }),
    }).annotate({ description: 'EndUserAgreement.' }),
  ),
  json: Schema.toStandardSchemaV1(EndUserAgreementRequestSchema),
  response: Schema.toStandardSchemaV1(EndUserAgreementSchema),
})

export const getApiV2AgreementsEnduserIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(EndUserAgreementSchema),
})

export const deleteApiV2AgreementsEnduserIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const putApiV2AgreementsEnduserIdAcceptIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  form: Schema.toStandardSchemaV1(EnduserAcceptanceDetailsRequestSchema),
  json: Schema.toStandardSchemaV1(EnduserAcceptanceDetailsRequestSchema),
  response: Schema.toStandardSchemaV1(EndUserAgreementSchema),
})

export const getApiV2InstitutionsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.optionalKey(Schema.String),
      payments_enabled: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IntegrationSchema)),
})

export const getApiV2InstitutionsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(IntegrationSchema),
})

export const getApiV2PaymentsIndexHandler = defineHandler({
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedPaymentReadListSchema),
})

export const postApiV2PaymentsIndexHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      creditor_account: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Registered creditor account',
      }),
      custom_payment_id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 35, {
            expected: 'a string of at most 35 characters',
          }),
        ).annotate({ description: 'Payment Custom Payment ID' }),
      ),
      debtor_account: Schema.Struct({
        account: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Debtor account type identifier' }),
        ),
        address_country: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2, {
              expected: 'a string of at most 2 characters',
            }),
          ).annotate({ description: 'Debtor account address country' }),
        ),
        address_street: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ).annotate({ description: 'Debtor account address street' }),
        ),
        currency: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 3, {
              expected: 'a string of at most 3 characters',
            }),
          ).annotate({ description: 'Debtor account currency' }),
        ),
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 70, {
            expected: 'a string of at most 70 characters',
          }),
        ).annotate({ description: 'Debtor account name' }),
        post_code: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 30, {
              expected: 'a string of at most 30 characters',
            }),
          ).annotate({ description: 'Debtor account post code' }),
        ),
        type: TypeEnumSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('IBAN'))).annotate({
          description: 'Debtor account type',
        }),
        type_number: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Debtor account type identifier' }),
        ),
      })
        .annotate({ description: 'Debtor account write serializer.' })
        .annotate({ description: 'Debtor account', writeOnly: true }),
      description: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('GOCARDLESS')),
      ).annotate({ description: 'Payment description' }),
      institution_id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('SWEDBANK_SANDBOX_SANDLV22')),
      ).annotate({ description: 'Institution ID for Payment', writeOnly: true }),
      instructed_amount: InstructedAmountRequestSchema.annotate({
        description: 'Instructed amount',
      }),
      payment_product: PaymentProductEnumSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ISCT')),
      ).annotate({ description: 'Payment product' }),
      periodic_payment: Schema.Struct({
        day_of_execution: Schema.optionalKey(Schema.String),
        end_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        execution_rule: ExecutionRuleEnumSchema.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('following')),
        ).annotate({ description: 'Behavior when periodic payment dates fall on holiday.' }),
        frequency: FrequencyEnumSchema.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('Monthly')),
        ),
        start_date: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }).annotate({ description: 'Periodic Payment Serializer.' }),
      redirect: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => URL.canParse(input)),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ).annotate({ description: 'Redirect URL to your application after payment is done' }),
      requested_execution_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Payment Execution date (for periodic payments)' }),
      ),
    }).annotate({ description: 'PaymentWriteSerializer.' }),
  ),
  json: Schema.toStandardSchemaV1(PaymentWriteRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentWriteSchema),
})

export const getApiV2PaymentsAccountIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CreditorAccountSchema)),
})

export const getApiV2PaymentsCreditorsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      account: Schema.optionalKey(Schema.String),
      address_country: Schema.optionalKey(Schema.String),
      agent: Schema.optionalKey(Schema.String),
      currency: Schema.optionalKey(Schema.String),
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      name: Schema.optionalKey(Schema.String),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedCreditorAccountListSchema),
})

export const postApiV2PaymentsCreditorsIndexHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      account: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({ description: 'Creditor account type identifier' }),
      address_country: Schema.optionalKey(AddressCountryEnumSchema),
      address_street: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 140, {
            expected: 'a string of at most 140 characters',
          }),
        ).annotate({ description: 'Creditor account address street' }),
      ),
      agent: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ description: 'Creditor account BICFI Identifier' }),
      ),
      agent_name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 140, {
            expected: 'a string of at most 140 characters',
          }),
        ).annotate({ description: 'Creditor account agent name' }),
      ),
      currency: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 3, {
          expected: 'a string of at most 3 characters',
        }),
      ).annotate({ description: 'Creditor account currency' }),
      institution_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'an Institution ID for this CreditorAccount' }),
      ),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 70, {
          expected: 'a string of at most 70 characters',
        }),
      ).annotate({ description: 'Creditor account name' }),
      post_code: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 30, {
            expected: 'a string of at most 30 characters',
          }),
        ).annotate({ description: 'Creditor account address post code' }),
      ),
      type: TypeEnumSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('IBAN'))).annotate({
        description: 'Creditor account type',
      }),
    }).annotate({ description: 'Creditor account write serializer.' }),
  ),
  json: Schema.toStandardSchemaV1(CreditorAccountWriteRequestSchema),
  response: Schema.toStandardSchemaV1(CreditorAccountWriteSchema),
})

export const getApiV2PaymentsCreditorsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique entry ID' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreditorAccountSchema),
})

export const deleteApiV2PaymentsCreditorsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique entry ID' }),
    }),
  ),
})

export const getApiV2PaymentsFieldsInstitutionIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ institution_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'Unspecified response body',
    }),
  ),
})

export const getApiV2PaymentsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique entry ID' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentReadSchema),
})

export const deleteApiV2PaymentsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique entry ID' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'Unspecified response body',
    }),
  ),
})

export const getApiV2RequisitionsIndexHandler = defineHandler({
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedRequisitionV2ListSchema),
})

export const postApiV2RequisitionsIndexHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_selection: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'option to enable account selection view for the end user' }),
      agreement: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'EUA associated with this requisition',
        }),
      ),
      institution_id: Schema.String.annotate({
        description: 'an Institution ID for this Requisition',
      }),
      redirect: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => URL.canParse(input)),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ).annotate({
        description: 'redirect URL to your application after end-user authorization with ASPSP',
      }),
      redirect_immediate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description: 'enable redirect back to the client after account list received',
        }),
      reference: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ description: 'additional ID to identify the end user' }),
      ),
      ssn: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({ description: 'optional SSN field to verify ownership of the account' }),
      ),
      user_language: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 5, {
            expected: 'a string of at most 5 characters',
          }),
        ).annotate({ description: 'A two-letter country code (ISO 639-1)' }),
      ),
    }).annotate({ description: 'RequisitionV2Serializer.' }),
  ),
  json: Schema.toStandardSchemaV1(RequisitionV2RequestSchema),
  response: Schema.toStandardSchemaV1(SpectacularRequisitionV2Schema),
})

export const getApiV2RequisitionsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(RequisitionV2Schema),
})

export const deleteApiV2RequisitionsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const postApiV2TokenNewIndexHandler = defineHandler({
  form: Schema.toStandardSchemaV1(JWTObtainPairRequestSchema),
  json: Schema.toStandardSchemaV1(JWTObtainPairRequestSchema),
  response: Schema.toStandardSchemaV1(SpectacularJWTObtainSchema),
})

export const postApiV2TokenRefreshIndexHandler = defineHandler({
  form: Schema.toStandardSchemaV1(JWTRefreshRequestSchema),
  json: Schema.toStandardSchemaV1(JWTRefreshRequestSchema),
  response: Schema.toStandardSchemaV1(SpectacularJWTRefreshSchema),
})
