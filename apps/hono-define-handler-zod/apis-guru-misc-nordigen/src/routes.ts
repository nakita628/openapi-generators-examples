import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountV2StatusEnumSchema = z.enum([
  'DISCOVERED',
  'PROCESSING',
  'READY',
  'ERROR',
  'SUSPENDED',
])

export type AccountV2StatusEnum = z.infer<typeof AccountV2StatusEnumSchema>

export const AccountV2Schema = z
  .object({
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date & time at which the account object was created.',
        readOnly: true,
      })
      .exactOptional(),
    iban: z.string().meta({ description: 'The Account IBAN', readOnly: true }).exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'The ID of this Account, used to refer to this account in other API calls.',
        readOnly: true,
      })
      .exactOptional(),
    institution_id: z
      .string()
      .meta({ description: 'The ASPSP associated with this account.', readOnly: true })
      .exactOptional(),
    last_accessed: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date & time at which the account object was last accessed.',
        readOnly: true,
      })
      .exactOptional(),
    owner_name: z
      .string()
      .meta({ description: 'The name of the account owner.', readOnly: true })
      .exactOptional(),
    status: AccountV2StatusEnumSchema.meta({
      description: 'The processing status of this account.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'AccountV2Serializer.' })

export type AccountV2 = z.infer<typeof AccountV2Schema>

export const AddressCountryEnumSchema = z.enum([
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

export type AddressCountryEnum = z.infer<typeof AddressCountryEnumSchema>

export const CountryEnumSchema = z.enum([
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

export type CountryEnum = z.infer<typeof CountryEnumSchema>

export const TypeEnumSchema = z.enum(['IBAN', 'SCAN'])

export type TypeEnum = z.infer<typeof TypeEnumSchema>

export const CreditorAccountSchema = z
  .object({
    account: z.string().max(128).meta({ description: 'Creditor account type identifier' }),
    address_country: z
      .string()
      .max(2)
      .meta({ description: 'Creditor account address country' })
      .exactOptional(),
    currency: z.string().max(3).meta({ description: 'Creditor account currency' }),
    id: z.uuid().meta({ description: 'Unique entry ID', readOnly: true }).exactOptional(),
    name: z.string().max(70).meta({ description: 'Creditor account name' }),
    type: TypeEnumSchema.default('IBAN')
      .meta({ description: 'Creditor account type' })
      .exactOptional(),
  })
  .meta({ description: 'Creditor account read serializer.' })

export type CreditorAccount = z.infer<typeof CreditorAccountSchema>

export const CreditorAccountWriteSchema = z
  .object({
    account: z.string().max(128).meta({ description: 'Creditor account type identifier' }),
    address_country: AddressCountryEnumSchema.exactOptional(),
    address_street: z
      .string()
      .max(140)
      .meta({ description: 'Creditor account address street' })
      .exactOptional(),
    agent: z
      .string()
      .max(128)
      .meta({ description: 'Creditor account BICFI Identifier' })
      .exactOptional(),
    agent_name: z
      .string()
      .max(140)
      .meta({ description: 'Creditor account agent name' })
      .exactOptional(),
    currency: z.string().max(3).meta({ description: 'Creditor account currency' }),
    id: z.uuid().meta({ description: 'Unique entry ID', readOnly: true }).exactOptional(),
    institution_id: z
      .string()
      .meta({ description: 'an Institution ID for this CreditorAccount' })
      .exactOptional(),
    name: z.string().max(70).meta({ description: 'Creditor account name' }),
    post_code: z
      .string()
      .max(30)
      .meta({ description: 'Creditor account address post code' })
      .exactOptional(),
    type: TypeEnumSchema.default('IBAN')
      .meta({ description: 'Creditor account type' })
      .exactOptional(),
  })
  .meta({ description: 'Creditor account write serializer.' })

export type CreditorAccountWrite = z.infer<typeof CreditorAccountWriteSchema>

export const CreditorAccountWriteRequestSchema = z
  .object({
    account: z.string().max(128).meta({ description: 'Creditor account type identifier' }),
    address_country: AddressCountryEnumSchema.exactOptional(),
    address_street: z
      .string()
      .max(140)
      .meta({ description: 'Creditor account address street' })
      .exactOptional(),
    agent: z
      .string()
      .max(128)
      .meta({ description: 'Creditor account BICFI Identifier' })
      .exactOptional(),
    agent_name: z
      .string()
      .max(140)
      .meta({ description: 'Creditor account agent name' })
      .exactOptional(),
    currency: z.string().max(3).meta({ description: 'Creditor account currency' }),
    institution_id: z
      .string()
      .meta({ description: 'an Institution ID for this CreditorAccount' })
      .exactOptional(),
    name: z.string().max(70).meta({ description: 'Creditor account name' }),
    post_code: z
      .string()
      .max(30)
      .meta({ description: 'Creditor account address post code' })
      .exactOptional(),
    type: TypeEnumSchema.default('IBAN')
      .meta({ description: 'Creditor account type' })
      .exactOptional(),
  })
  .meta({ description: 'Creditor account write serializer.' })

export type CreditorAccountWriteRequest = z.infer<typeof CreditorAccountWriteRequestSchema>

export const DebtorAccountWriteSchema = z
  .object({
    account: z
      .string()
      .max(128)
      .meta({ description: 'Debtor account type identifier' })
      .exactOptional(),
    address_country: z
      .string()
      .max(2)
      .meta({ description: 'Debtor account address country' })
      .exactOptional(),
    address_street: z
      .string()
      .max(140)
      .meta({ description: 'Debtor account address street' })
      .exactOptional(),
    currency: z.string().max(3).meta({ description: 'Debtor account currency' }).exactOptional(),
    name: z.string().max(70).meta({ description: 'Debtor account name' }),
    post_code: z.string().max(30).meta({ description: 'Debtor account post code' }).exactOptional(),
    type: TypeEnumSchema.default('IBAN')
      .meta({ description: 'Debtor account type' })
      .exactOptional(),
    type_number: z
      .string()
      .max(128)
      .meta({ description: 'Debtor account type identifier' })
      .exactOptional(),
  })
  .meta({ description: 'Debtor account write serializer.' })

export type DebtorAccountWrite = z.infer<typeof DebtorAccountWriteSchema>

export const DebtorAccountWriteRequestSchema = z
  .object({
    account: z
      .string()
      .max(128)
      .meta({ description: 'Debtor account type identifier' })
      .exactOptional(),
    address_country: z
      .string()
      .max(2)
      .meta({ description: 'Debtor account address country' })
      .exactOptional(),
    address_street: z
      .string()
      .max(140)
      .meta({ description: 'Debtor account address street' })
      .exactOptional(),
    currency: z.string().max(3).meta({ description: 'Debtor account currency' }).exactOptional(),
    name: z.string().max(70).meta({ description: 'Debtor account name' }),
    post_code: z.string().max(30).meta({ description: 'Debtor account post code' }).exactOptional(),
    type: TypeEnumSchema.default('IBAN')
      .meta({ description: 'Debtor account type' })
      .exactOptional(),
    type_number: z
      .string()
      .max(128)
      .meta({ description: 'Debtor account type identifier' })
      .exactOptional(),
  })
  .meta({ description: 'Debtor account write serializer.' })

export type DebtorAccountWriteRequest = z.infer<typeof DebtorAccountWriteRequestSchema>

export const EndUserAgreementSchema = z
  .object({
    accepted: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date & time at which the end user accepted the agreement.',
        readOnly: true,
      })
      .exactOptional(),
    access_scope: z
      .array(z.array(z.any().default(['balances', 'details', 'transactions'])))
      .meta({
        description:
          "Array containing one or several values of ['balances', 'details', 'transactions']",
      })
      .exactOptional(),
    access_valid_for_days: z
      .int()
      .min(1)
      .max(90)
      .default(90)
      .meta({ description: 'Number of days from acceptance that the access can be used.' })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date & time at which the end user agreement was created.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description:
          'The ID of this End User Agreement, used to refer to this end user agreement in other API calls.',
        readOnly: true,
      })
      .exactOptional(),
    institution_id: z.string().meta({ description: 'an Institution ID for this EUA' }),
    max_historical_days: z
      .int()
      .min(1)
      .max(730)
      .default(90)
      .meta({ description: 'Maximum number of days of transaction data to retrieve.' })
      .exactOptional(),
  })
  .meta({ description: 'EndUserAgreement.' })

export type EndUserAgreement = z.infer<typeof EndUserAgreementSchema>

export const EndUserAgreementRequestSchema = z
  .object({
    access_scope: z
      .array(z.array(z.any().default(['balances', 'details', 'transactions'])))
      .meta({
        description:
          "Array containing one or several values of ['balances', 'details', 'transactions']",
      })
      .exactOptional(),
    access_valid_for_days: z
      .int()
      .min(1)
      .max(90)
      .default(90)
      .meta({ description: 'Number of days from acceptance that the access can be used.' })
      .exactOptional(),
    institution_id: z.string().meta({ description: 'an Institution ID for this EUA' }),
    max_historical_days: z
      .int()
      .min(1)
      .max(730)
      .default(90)
      .meta({ description: 'Maximum number of days of transaction data to retrieve.' })
      .exactOptional(),
  })
  .meta({ description: 'EndUserAgreement.' })

export type EndUserAgreementRequest = z.infer<typeof EndUserAgreementRequestSchema>

export const EnduserAcceptanceDetailsRequestSchema = z
  .object({ ip_address: z.string(), user_agent: z.string() })
  .meta({ description: 'Represents end-user details.' })

export type EnduserAcceptanceDetailsRequest = z.infer<typeof EnduserAcceptanceDetailsRequestSchema>

export const ExecutionRuleEnumSchema = z.enum(['following', 'preceding'])

export type ExecutionRuleEnum = z.infer<typeof ExecutionRuleEnumSchema>

export const FrequencyEnumSchema = z.enum([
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

export type FrequencyEnum = z.infer<typeof FrequencyEnumSchema>

export const InstructedAmountSchema = z
  .object({
    amount: z
      .string()
      .regex(/^\d{0,10}(\.\d{0,2})?$/)
      .meta({ description: 'Instructed amount' }),
    currency: z.string().max(3).meta({ description: 'Instructed amount currency' }),
  })
  .meta({ description: 'InstructedAmountSerializer.' })

export type InstructedAmount = z.infer<typeof InstructedAmountSchema>

export const InstructedAmountRequestSchema = z
  .object({
    amount: z
      .string()
      .regex(/^\d{0,10}(\.\d{0,2})?$/)
      .meta({ description: 'Instructed amount' }),
    currency: z.string().max(3).meta({ description: 'Instructed amount currency' }),
  })
  .meta({ description: 'InstructedAmountSerializer.' })

export type InstructedAmountRequest = z.infer<typeof InstructedAmountRequestSchema>

export const IntegrationSchema = z
  .object({
    bic: z.string().exactOptional(),
    countries: z.array(z.string()),
    id: z.string(),
    logo: z.string(),
    name: z.string(),
    transaction_total_days: z.string().default('90').exactOptional(),
  })
  .meta({ description: 'Represents an Integration.' })

export type Integration = z.infer<typeof IntegrationSchema>

export const JWTObtainPairRequestSchema = z
  .object({
    secret_id: z.string().meta({ description: 'Secret id from /user-secrets/' }),
    secret_key: z.string().meta({ description: 'Secret key from /user-secrets/' }),
  })
  .meta({ description: 'Obtain JWT pair.' })

export type JWTObtainPairRequest = z.infer<typeof JWTObtainPairRequestSchema>

export const JWTRefreshRequestSchema = z
  .object({ refresh: z.string() })
  .meta({ description: 'Refresh access token.' })

export type JWTRefreshRequest = z.infer<typeof JWTRefreshRequestSchema>

export const PaginatedCreditorAccountListSchema = z.object({
  count: z
    .int()
    .meta({ examples: [123] })
    .exactOptional(),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?offset=400&limit=100'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?offset=200&limit=100'] })
    .exactOptional(),
  results: z.array(CreditorAccountSchema).exactOptional(),
})

export type PaginatedCreditorAccountList = z.infer<typeof PaginatedCreditorAccountListSchema>

export const PaginatedEndUserAgreementListSchema = z.object({
  count: z
    .int()
    .meta({ examples: [123] })
    .exactOptional(),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['https://ob.nordigen.com/api/v2/agreements/enduser/?limit=100&offset=0'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['https://ob.nordigen.com/api/v2/agreements/enduser/?limit=100&offset=0'] })
    .exactOptional(),
  results: z.array(EndUserAgreementSchema).exactOptional(),
})

export type PaginatedEndUserAgreementList = z.infer<typeof PaginatedEndUserAgreementListSchema>

export const PaymentProductEnumSchema = z.enum(['T2P', 'SCT', 'ISCT', 'CBCT'])

export type PaymentProductEnum = z.infer<typeof PaymentProductEnumSchema>

export const PaymentStatusEnumSchema = z.enum([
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

export type PaymentStatusEnum = z.infer<typeof PaymentStatusEnumSchema>

export const PaymentTypeEnumSchema = z.enum(['single-payment', 'bulk-payment', 'periodic-payment'])

export type PaymentTypeEnum = z.infer<typeof PaymentTypeEnumSchema>

export const PaymentReadSchema = z
  .object({
    creditor_account: z.uuid().meta({ description: 'Registered creditor account' }),
    custom_payment_id: z
      .string()
      .max(35)
      .meta({ description: 'Payment Custom Payment ID' })
      .exactOptional(),
    debtor_account: DebtorAccountWriteSchema,
    description: z
      .string()
      .default('GOCARDLESS')
      .meta({ description: 'Payment description' })
      .exactOptional(),
    instructed_amount: InstructedAmountSchema.meta({ description: 'Instructed amount' }),
    payment_id: z.string().meta({ description: 'Payment ID', readOnly: true }).exactOptional(),
    payment_product: PaymentProductEnumSchema.default('ISCT')
      .meta({ description: 'Payment product' })
      .exactOptional(),
    payment_status: PaymentStatusEnumSchema.meta({
      description: 'Payment end to end identification',
      readOnly: true,
    }).exactOptional(),
    payment_type: PaymentTypeEnumSchema.meta({
      description: 'Payment Type',
      readOnly: true,
    }).exactOptional(),
    redirect: z
      .url()
      .max(1024)
      .nullable()
      .meta({ description: 'Redirect URL to your application after payment is done' }),
  })
  .meta({ description: 'PaymentReadSerializer.' })

export type PaymentRead = z.infer<typeof PaymentReadSchema>

export const PaginatedPaymentReadListSchema = z.object({
  count: z
    .int()
    .meta({ examples: [123] })
    .exactOptional(),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?offset=400&limit=100'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?offset=200&limit=100'] })
    .exactOptional(),
  results: z.array(PaymentReadSchema).exactOptional(),
})

export type PaginatedPaymentReadList = z.infer<typeof PaginatedPaymentReadListSchema>

export const Status1c5EnumSchema = z.enum([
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

export type Status1c5Enum = z.infer<typeof Status1c5EnumSchema>

export const RequisitionV2Schema = z
  .object({
    account_selection: z
      .boolean()
      .default(false)
      .meta({ description: 'option to enable account selection view for the end user' })
      .exactOptional(),
    accounts: z
      .array(z.uuid())
      .meta({
        description: 'array of account IDs retrieved within a scope of this requisition',
        readOnly: true,
      })
      .exactOptional(),
    agreement: z
      .uuid()
      .meta({ description: 'EUA associated with this requisition' })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date & time at which the requisition was created.',
        readOnly: true,
      })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    institution_id: z.string().meta({ description: 'an Institution ID for this Requisition' }),
    link: z
      .url()
      .default(
        'https://ob.nordigen.com/psd2/start/3fa85f64-5717-4562-b3fc-2c963f66afa6/{$INSTITUTION_ID}',
      )
      .meta({ description: 'link to initiate authorization with Institution', readOnly: true })
      .exactOptional(),
    redirect: z
      .url()
      .max(1024)
      .nullable()
      .meta({
        description: 'redirect URL to your application after end-user authorization with ASPSP',
      }),
    redirect_immediate: z
      .boolean()
      .default(false)
      .meta({ description: 'enable redirect back to the client after account list received' })
      .exactOptional(),
    reference: z
      .string()
      .max(256)
      .meta({ description: 'additional ID to identify the end user' })
      .exactOptional(),
    ssn: z
      .string()
      .max(64)
      .meta({ description: 'optional SSN field to verify ownership of the account' })
      .exactOptional(),
    status: Status1c5EnumSchema.meta({
      description: 'status of this requisition',
      readOnly: true,
    }).exactOptional(),
    user_language: z
      .string()
      .max(5)
      .meta({ description: 'A two-letter country code (ISO 639-1)' })
      .exactOptional(),
  })
  .meta({ description: 'RequisitionV2Serializer.' })

export type RequisitionV2 = z.infer<typeof RequisitionV2Schema>

export const PaginatedRequisitionV2ListSchema = z.object({
  count: z
    .int()
    .meta({ examples: [123] })
    .exactOptional(),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['https://ob.nordigen.com/api/v2/requisitions/?limit=100&offset=0'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['https://ob.nordigen.com/api/v2/requisitions/?limit=100&offset=0'] })
    .exactOptional(),
  results: z.array(RequisitionV2Schema).exactOptional(),
})

export type PaginatedRequisitionV2List = z.infer<typeof PaginatedRequisitionV2ListSchema>

export const PeriodicPaymentSchema = z
  .object({
    day_of_execution: z.string().exactOptional(),
    end_date: z.iso.date().exactOptional(),
    execution_rule: ExecutionRuleEnumSchema.default('following')
      .meta({ description: 'Behavior when periodic payment dates fall on holiday.' })
      .exactOptional(),
    frequency: FrequencyEnumSchema.default('Monthly').exactOptional(),
    start_date: z.iso.date(),
  })
  .meta({ description: 'Periodic Payment Serializer.' })

export type PeriodicPayment = z.infer<typeof PeriodicPaymentSchema>

export const PaymentWriteSchema = z
  .object({
    creditor_account: z.uuid().meta({ description: 'Registered creditor account' }),
    custom_payment_id: z
      .string()
      .max(35)
      .meta({ description: 'Payment Custom Payment ID' })
      .exactOptional(),
    description: z
      .string()
      .default('GOCARDLESS')
      .meta({ description: 'Payment description' })
      .exactOptional(),
    instructed_amount: InstructedAmountSchema.meta({ description: 'Instructed amount' }),
    link: z
      .url()
      .default(
        'https://ob.nordigen.com/pis/start/83ca8de5-dbef-45fc-a137-f185d0e7a0d8/{$INSTITUTION_ID}',
      )
      .meta({ description: 'Link to initiate authorization with Institution', readOnly: true })
      .exactOptional(),
    payment_id: z.string().meta({ description: 'Payment ID', readOnly: true }).exactOptional(),
    payment_product: PaymentProductEnumSchema.default('ISCT')
      .meta({ description: 'Payment product' })
      .exactOptional(),
    payment_status: PaymentStatusEnumSchema.meta({
      description: 'Payment end to end identification',
      readOnly: true,
    }).exactOptional(),
    payment_type: PaymentTypeEnumSchema.meta({
      description: 'Payment Type',
      readOnly: true,
    }).exactOptional(),
    periodic_payment: PeriodicPaymentSchema.exactOptional(),
    redirect: z
      .url()
      .max(1024)
      .nullable()
      .meta({ description: 'Redirect URL to your application after payment is done' }),
    requested_execution_date: z.iso
      .date()
      .meta({ description: 'Payment Execution date (for periodic payments)' })
      .exactOptional(),
  })
  .meta({ description: 'PaymentWriteSerializer.' })

export type PaymentWrite = z.infer<typeof PaymentWriteSchema>

export const PeriodicPaymentRequestSchema = z
  .object({
    day_of_execution: z.string().exactOptional(),
    end_date: z.iso.date().exactOptional(),
    execution_rule: ExecutionRuleEnumSchema.default('following')
      .meta({ description: 'Behavior when periodic payment dates fall on holiday.' })
      .exactOptional(),
    frequency: FrequencyEnumSchema.default('Monthly').exactOptional(),
    start_date: z.iso.date(),
  })
  .meta({ description: 'Periodic Payment Serializer.' })

export type PeriodicPaymentRequest = z.infer<typeof PeriodicPaymentRequestSchema>

export const PaymentWriteRequestSchema = z
  .object({
    creditor_account: z.uuid().meta({ description: 'Registered creditor account' }),
    custom_payment_id: z
      .string()
      .max(35)
      .meta({ description: 'Payment Custom Payment ID' })
      .exactOptional(),
    debtor_account: DebtorAccountWriteRequestSchema.meta({
      description: 'Debtor account',
      writeOnly: true,
    }).exactOptional(),
    description: z
      .string()
      .default('GOCARDLESS')
      .meta({ description: 'Payment description' })
      .exactOptional(),
    institution_id: z
      .string()
      .default('SWEDBANK_SANDBOX_SANDLV22')
      .meta({ description: 'Institution ID for Payment', writeOnly: true })
      .exactOptional(),
    instructed_amount: InstructedAmountRequestSchema.meta({ description: 'Instructed amount' }),
    payment_product: PaymentProductEnumSchema.default('ISCT')
      .meta({ description: 'Payment product' })
      .exactOptional(),
    periodic_payment: PeriodicPaymentRequestSchema.exactOptional(),
    redirect: z
      .url()
      .max(1024)
      .nullable()
      .meta({ description: 'Redirect URL to your application after payment is done' }),
    requested_execution_date: z.iso
      .date()
      .meta({ description: 'Payment Execution date (for periodic payments)' })
      .exactOptional(),
  })
  .meta({ description: 'PaymentWriteSerializer.' })

export type PaymentWriteRequest = z.infer<typeof PaymentWriteRequestSchema>

export const PremiumAccountQuerySchema = z
  .object({
    country: CountryEnumSchema.exactOptional(),
    date_from: z.iso.date().exactOptional(),
    date_to: z.iso.date().exactOptional(),
  })
  .meta({ description: 'Filter country.' })

export type PremiumAccountQuery = z.infer<typeof PremiumAccountQuerySchema>

export const RequisitionLinkParamsRequestSchema = z
  .object({
    aspsp_id: z
      .string()
      .meta({
        description:
          "ASPSP ID. Should match one used while creating EUA, if it's linked to this requisition",
      }),
  })
  .meta({ description: 'RequisitionLinkParamsSerializer.' })

export type RequisitionLinkParamsRequest = z.infer<typeof RequisitionLinkParamsRequestSchema>

export const RequisitionLinksSchema = z
  .object({ initiate: z.url().meta({ readOnly: true }).exactOptional() })
  .meta({ description: 'RequisitionLinksSerializer.' })

export type RequisitionLinks = z.infer<typeof RequisitionLinksSchema>

export const RequisitionV2RequestSchema = z
  .object({
    account_selection: z
      .boolean()
      .default(false)
      .meta({ description: 'option to enable account selection view for the end user' })
      .exactOptional(),
    agreement: z
      .uuid()
      .meta({ description: 'EUA associated with this requisition' })
      .exactOptional(),
    institution_id: z.string().meta({ description: 'an Institution ID for this Requisition' }),
    redirect: z
      .url()
      .max(1024)
      .nullable()
      .meta({
        description: 'redirect URL to your application after end-user authorization with ASPSP',
      }),
    redirect_immediate: z
      .boolean()
      .default(false)
      .meta({ description: 'enable redirect back to the client after account list received' })
      .exactOptional(),
    reference: z
      .string()
      .max(256)
      .meta({ description: 'additional ID to identify the end user' })
      .exactOptional(),
    ssn: z
      .string()
      .max(64)
      .meta({ description: 'optional SSN field to verify ownership of the account' })
      .exactOptional(),
    user_language: z
      .string()
      .max(5)
      .meta({ description: 'A two-letter country code (ISO 639-1)' })
      .exactOptional(),
  })
  .meta({ description: 'RequisitionV2Serializer.' })

export type RequisitionV2Request = z.infer<typeof RequisitionV2RequestSchema>

export const SpectacularJWTObtainSchema = z
  .object({
    access: z.string().meta({ description: 'Your access token', readOnly: true }).exactOptional(),
    access_expires: z
      .int()
      .default(86400)
      .meta({ description: 'Access token expires in seconds', readOnly: true })
      .exactOptional(),
    refresh: z.string().meta({ description: 'Your refresh token', readOnly: true }).exactOptional(),
    refresh_expires: z
      .int()
      .default(2592000)
      .meta({ description: 'Refresh token expires in seconds', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Obtain new JWT pair.' })

export type SpectacularJWTObtain = z.infer<typeof SpectacularJWTObtainSchema>

export const SpectacularJWTRefreshSchema = z
  .object({
    access: z.string().meta({ description: 'Your access token', readOnly: true }).exactOptional(),
    access_expires: z
      .int()
      .default(86400)
      .meta({ description: 'Access token expires in seconds', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Refresh Access token.' })

export type SpectacularJWTRefresh = z.infer<typeof SpectacularJWTRefreshSchema>

export const SpectacularRequisitionV2Schema = z
  .object({
    account_selection: z
      .boolean()
      .default(false)
      .meta({ description: 'option to enable account selection view for the end user' })
      .exactOptional(),
    accounts: z
      .array(z.any())
      .default([])
      .meta({
        description: 'array of account IDs retrieved within a scope of this requisition',
        readOnly: true,
      })
      .exactOptional(),
    agreement: z
      .uuid()
      .meta({ description: 'EUA associated with this requisition' })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date & time at which the requisition was created.',
        readOnly: true,
      })
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    institution_id: z.string().meta({ description: 'an Institution ID for this Requisition' }),
    link: z
      .url()
      .default(
        'https://ob.nordigen.com/psd2/start/3fa85f64-5717-4562-b3fc-2c963f66afa6/{$INSTITUTION_ID}',
      )
      .meta({ description: 'link to initiate authorization with Institution', readOnly: true })
      .exactOptional(),
    redirect: z
      .url()
      .max(1024)
      .nullable()
      .meta({
        description: 'redirect URL to your application after end-user authorization with ASPSP',
      }),
    redirect_immediate: z
      .boolean()
      .default(false)
      .meta({ description: 'enable redirect back to the client after account list received' })
      .exactOptional(),
    reference: z
      .string()
      .max(256)
      .meta({ description: 'additional ID to identify the end user' })
      .exactOptional(),
    ssn: z
      .string()
      .max(64)
      .meta({ description: 'optional SSN field to verify ownership of the account' })
      .exactOptional(),
    status: Status1c5EnumSchema.meta({
      description: 'status of this requisition',
      readOnly: true,
    }).exactOptional(),
    user_language: z
      .string()
      .max(5)
      .meta({ description: 'A two-letter country code (ISO 639-1)' })
      .exactOptional(),
  })
  .meta({ description: 'Create requisition.' })

export type SpectacularRequisitionV2 = z.infer<typeof SpectacularRequisitionV2Schema>

export const JwtAuthSecurityScheme = { bearerFormat: 'Bearer', scheme: 'bearer', type: 'http' }

export const getApiV2AccountsPremiumIdTransactionsIndexHandler = defineHandler({
  param: z.object({
    id: z.uuid().meta({ description: 'A UUID string identifying this account.' }),
  }),
  query: z.object({
    country: z.string().exactOptional(),
    date_from: z.iso.date().exactOptional(),
    date_to: z.iso.date().exactOptional(),
  }),
})

export const getApiV2AccountsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.uuid().meta({ description: 'A UUID string identifying this account.' }),
  }),
  response: AccountV2Schema,
})

export const getApiV2AccountsIdBalancesIndexHandler = defineHandler({
  param: z.object({
    id: z.uuid().meta({ description: 'A UUID string identifying this account.' }),
  }),
})

export const getApiV2AccountsIdDetailsIndexHandler = defineHandler({
  param: z.object({
    id: z.uuid().meta({ description: 'A UUID string identifying this account.' }),
  }),
})

export const getApiV2AccountsIdTransactionsIndexHandler = defineHandler({
  param: z.object({
    id: z.uuid().meta({ description: 'A UUID string identifying this account.' }),
  }),
  query: z.object({
    date_from: z.iso.date().exactOptional(),
    date_to: z.iso.date().exactOptional(),
  }),
})

export const getApiV2AgreementsEnduserIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
  response: PaginatedEndUserAgreementListSchema,
})

export const postApiV2AgreementsEnduserIndexHandler = defineHandler({
  form: z
    .object({
      access_scope: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.any().default(['balances', 'details', 'transactions'])),
            ),
          ),
        )
        .meta({
          description:
            "Array containing one or several values of ['balances', 'details', 'transactions']",
        })
        .exactOptional(),
      access_valid_for_days: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(90),
        )
        .default(90)
        .meta({ description: 'Number of days from acceptance that the access can be used.' })
        .exactOptional(),
      institution_id: z.string().meta({ description: 'an Institution ID for this EUA' }),
      max_historical_days: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(730),
        )
        .default(90)
        .meta({ description: 'Maximum number of days of transaction data to retrieve.' })
        .exactOptional(),
    })
    .meta({ description: 'EndUserAgreement.' }),
  json: EndUserAgreementRequestSchema,
  response: EndUserAgreementSchema,
})

export const getApiV2AgreementsEnduserIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: EndUserAgreementSchema,
})

export const deleteApiV2AgreementsEnduserIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
})

export const putApiV2AgreementsEnduserIdAcceptIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  form: EnduserAcceptanceDetailsRequestSchema,
  json: EnduserAcceptanceDetailsRequestSchema,
  response: EndUserAgreementSchema,
})

export const getApiV2InstitutionsIndexHandler = defineHandler({
  query: z.object({
    country: z.string().exactOptional(),
    payments_enabled: z.string().exactOptional(),
  }),
  response: z.array(IntegrationSchema),
})

export const getApiV2InstitutionsIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: IntegrationSchema,
})

export const getApiV2PaymentsIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
  response: PaginatedPaymentReadListSchema,
})

export const postApiV2PaymentsIndexHandler = defineHandler({
  form: PaymentWriteRequestSchema,
  json: PaymentWriteRequestSchema,
  response: PaymentWriteSchema,
})

export const getApiV2PaymentsAccountIndexHandler = defineHandler({
  response: z.array(CreditorAccountSchema),
})

export const getApiV2PaymentsCreditorsIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    address_country: z.string().exactOptional(),
    agent: z.string().exactOptional(),
    currency: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(100)
      .exactOptional(),
    name: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: PaginatedCreditorAccountListSchema,
})

export const postApiV2PaymentsCreditorsIndexHandler = defineHandler({
  form: CreditorAccountWriteRequestSchema,
  json: CreditorAccountWriteRequestSchema,
  response: CreditorAccountWriteSchema,
})

export const getApiV2PaymentsCreditorsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) }),
  response: CreditorAccountSchema,
})

export const deleteApiV2PaymentsCreditorsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) }),
})

export const getApiV2PaymentsFieldsInstitutionIdIndexHandler = defineHandler({
  param: z.object({ institution_id: z.string() }),
  response: z.record(z.string(), z.any()).meta({ description: 'Unspecified response body' }),
})

export const getApiV2PaymentsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) }),
  response: PaymentReadSchema,
})

export const deleteApiV2PaymentsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) }),
  response: z.record(z.string(), z.any()).meta({ description: 'Unspecified response body' }),
})

export const getApiV2RequisitionsIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
  response: PaginatedRequisitionV2ListSchema,
})

export const postApiV2RequisitionsIndexHandler = defineHandler({
  form: z
    .object({
      account_selection: z
        .stringbool()
        .default(false)
        .meta({ description: 'option to enable account selection view for the end user' })
        .exactOptional(),
      agreement: z
        .uuid()
        .meta({ description: 'EUA associated with this requisition' })
        .exactOptional(),
      institution_id: z.string().meta({ description: 'an Institution ID for this Requisition' }),
      redirect: z
        .url()
        .max(1024)
        .nullable()
        .meta({
          description: 'redirect URL to your application after end-user authorization with ASPSP',
        }),
      redirect_immediate: z
        .stringbool()
        .default(false)
        .meta({ description: 'enable redirect back to the client after account list received' })
        .exactOptional(),
      reference: z
        .string()
        .max(256)
        .meta({ description: 'additional ID to identify the end user' })
        .exactOptional(),
      ssn: z
        .string()
        .max(64)
        .meta({ description: 'optional SSN field to verify ownership of the account' })
        .exactOptional(),
      user_language: z
        .string()
        .max(5)
        .meta({ description: 'A two-letter country code (ISO 639-1)' })
        .exactOptional(),
    })
    .meta({ description: 'RequisitionV2Serializer.' }),
  json: RequisitionV2RequestSchema,
  response: SpectacularRequisitionV2Schema,
})

export const getApiV2RequisitionsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: RequisitionV2Schema,
})

export const deleteApiV2RequisitionsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
})

export const postApiV2TokenNewIndexHandler = defineHandler({
  form: JWTObtainPairRequestSchema,
  json: JWTObtainPairRequestSchema,
  response: SpectacularJWTObtainSchema,
})

export const postApiV2TokenRefreshIndexHandler = defineHandler({
  form: JWTRefreshRequestSchema,
  json: JWTRefreshRequestSchema,
  response: SpectacularJWTRefreshSchema,
})
