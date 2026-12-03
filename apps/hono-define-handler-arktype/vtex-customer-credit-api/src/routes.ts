import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddanaccountHolderRequestSchema = type({ claims: type({ email: 'string' }) })

export type AddanaccountHolderRequest = typeof AddanaccountHolderRequestSchema.infer

export const ChangeInvoiceRequestSchema = type({
  observation: 'string',
  paymentLink: 'string',
  status: 'string',
})

export type ChangeInvoiceRequest = typeof ChangeInvoiceRequestSchema.infer

export const ChangecreditlimitofanAccountRequestSchema = type({
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ChangecreditlimitofanAccountRequest =
  typeof ChangecreditlimitofanAccountRequestSchema.infer

export const ChangetoleranceofanaccountRequestSchema = type({ value: 'number' })

export type ChangetoleranceofanaccountRequest = typeof ChangetoleranceofanaccountRequestSchema.infer

export const ClaimsSchema = type({ email: 'string' })

export type Claims = typeof ClaimsSchema.infer

export const CloseanAccountRequestSchema = type({
  document: 'string',
  documentType: 'string',
  email: 'string',
})

export type CloseanAccountRequest = typeof CloseanAccountRequestSchema.infer

export const CreateaPreAuthorizationRequestSchema = type({
  expirationDate: 'string',
  installments: 'string',
  settle: 'boolean',
  value: 'string',
})

export type CreateaPreAuthorizationRequest = typeof CreateaPreAuthorizationRequestSchema.infer

export const CreateaPreAuthorizationUsingidRequestSchema = type({
  expirationDate: 'string',
  installments: 'string',
  settle: 'boolean',
  value: 'string',
})

export type CreateaPreAuthorizationUsingidRequest =
  typeof CreateaPreAuthorizationUsingidRequestSchema.infer

export const CreateorUpdateSettlementRequestSchema = type({ value: 'string' })

export type CreateorUpdateSettlementRequest = typeof CreateorUpdateSettlementRequestSchema.infer

export const CreateorchangestoreconfigurationRequestSchema = type({
  automaticCheckingAccountCreationEnabled: 'boolean',
  dailyInterestRate: 'string',
  defaultCreditValue: 'string',
  invoicePostponementLimit: 'string',
  maxPostponementDays: 'string',
  maxPreAuthorizationGrowthRate: 'string',
  myCreditsEnabled: 'boolean',
  postponementEnabled: 'boolean',
  taxRate: 'string',
  toleranceEnabled: 'boolean',
})

export type CreateorchangestoreconfigurationRequest =
  typeof CreateorchangestoreconfigurationRequestSchema.infer

export const DatumSchema = type({
  checkingAccountId: 'string',
  createdAt: 'string',
  description: 'string',
  dueDate: 'string',
  id: 'string',
  observation: 'string | null',
  originalDueDate: 'string',
  paymentLink: 'string | null',
  status: 'string',
  updatedAt: 'string',
  value: 'number',
})

export type Datum = typeof DatumSchema.infer

export const Datum1Schema = type({
  checkingAccountId: 'string',
  createdAt: 'string',
  description: 'string',
  dueDate: 'string',
  id: 'string',
  observation: 'string',
  originalDueDate: 'string',
  paymentLink: 'string',
  status: 'string',
  updatedAt: 'string',
  value: 'number',
})

export type Datum1 = typeof Datum1Schema.infer

export const Datum2Schema = type({
  account: 'string',
  balance: 'number',
  creditLimit: 'number',
  description: 'string',
  document: 'string',
  documentType: 'string',
  email: 'string',
  lastUpdate: 'string',
})

export type Datum2 = typeof Datum2Schema.infer

export const DecreasebalanceofanaccountRequestSchema = type({ value: 'string' })

export type DecreasebalanceofanaccountRequest = typeof DecreasebalanceofanaccountRequestSchema.infer

export const GetaccountSchema = type({
  account: 'string',
  balance: 'number',
  creditLimit: 'number',
  description: 'string',
  email: 'string',
  lastUpdate: 'string',
})

export type Getaccount = typeof GetaccountSchema.infer

export const GetinvoicesfromacheckingaccountSchema = type({
  data: type(
    type({
      checkingAccountId: 'string',
      createdAt: 'string',
      description: 'string',
      dueDate: 'string',
      id: 'string',
      observation: 'string',
      originalDueDate: 'string',
      paymentLink: 'string',
      status: 'string',
      updatedAt: 'string',
      value: 'number',
    }),
  )
    .array()
    .describe(''),
  summary: type({
    count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    total: 'number',
  }),
})

export type Getinvoicesfromacheckingaccount = typeof GetinvoicesfromacheckingaccountSchema.infer

export const IncreasebalanceofanaccountRequestSchema = type({ value: 'string' })

export type IncreasebalanceofanaccountRequest = typeof IncreasebalanceofanaccountRequestSchema.infer

export const MarkaninvoiceasPaidRequestSchema = type({ value: 'string' })

export type MarkaninvoiceasPaidRequest = typeof MarkaninvoiceasPaidRequestSchema.infer

export const OpenanAccountRequestSchema = type({
  creditLimit: 'string',
  description: 'string',
  document: 'string',
  documentType: 'string',
  email: 'string',
  tolerance: 'string',
})

export type OpenanAccountRequest = typeof OpenanAccountRequestSchema.infer

export const OpenorChangeAccountRequestSchema = type({ creditLimit: 'string', email: 'string' })

export type OpenorChangeAccountRequest = typeof OpenorChangeAccountRequestSchema.infer

export const PaidinvoicesSchema = type({
  data: type(
    type({
      checkingAccountId: 'string',
      createdAt: 'string',
      description: 'string',
      dueDate: 'string',
      id: 'string',
      observation: 'string | null',
      originalDueDate: 'string',
      paymentLink: 'string | null',
      status: 'string',
      updatedAt: 'string',
      value: 'number',
    }),
  )
    .array()
    .describe(''),
  summary: type({
    count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    total: 'number',
  }),
})

export type Paidinvoices = typeof PaidinvoicesSchema.infer

export const PartialorTotalRefundaSettlementRequestSchema = type({ value: 'string' })

export type PartialorTotalRefundaSettlementRequest =
  typeof PartialorTotalRefundaSettlementRequestSchema.infer

export const PostponeaninvoiceRequestSchema = type({ dueDays: 'string' })

export type PostponeaninvoiceRequest = typeof PostponeaninvoiceRequestSchema.infer

export const RetrievedinvoiceSchema = type({
  checkingAccountId: 'string',
  createdAt: 'string',
  description: 'string',
  dueDate: 'string',
  id: 'string',
  observation: 'string',
  originalDueDate: 'string',
  paymentLink: 'string',
  status: 'string',
  updatedAt: 'string',
  value: 'number',
})

export type Retrievedinvoice = typeof RetrievedinvoiceSchema.infer

export const SavestoreconfigSchema = type({
  dailyInterestRate: 'number',
  invoicePostponementLimit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  taxRate: 'number',
  tolerancePercent: 'number',
})

export type Savestoreconfig = typeof SavestoreconfigSchema.infer

export const SearchaccountsSchema = type({
  data: type(
    type({
      account: 'string',
      balance: 'number',
      creditLimit: 'number',
      description: 'string',
      document: 'string',
      documentType: 'string',
      email: 'string',
      lastUpdate: 'string',
    }),
  )
    .array()
    .describe(''),
  summary: type({ count: 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
})

export type Searchaccounts = typeof SearchaccountsSchema.infer

export const SearchcheckingaccountsSchema = type({
  data: type(
    type({
      account: 'string',
      balance: 'number',
      creditLimit: 'number',
      description: 'string',
      document: 'string',
      documentType: 'string',
      email: 'string',
      lastUpdate: 'string',
    }),
  )
    .array()
    .describe(''),
  summary: type({ count: 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
})

export type Searchcheckingaccounts = typeof SearchcheckingaccountsSchema.infer

export const StatementsSchema = type({
  currentBalance: 'number',
  intervalBalance: 'number',
  previousBalance: 'number',
  statements: type(type({ date: 'string', description: 'string', value: 'number' }))
    .array()
    .describe(''),
})

export type Statements = typeof StatementsSchema.infer

export const Statements1Schema = type({ date: 'string', description: 'string', value: 'number' })

export type Statements1 = typeof Statements1Schema.infer

export const StoreconfigSchema = type({
  dailyInterestRate: 'number',
  invoicePostponementLimit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  taxRate: 'number',
  tolerancePercent: 'number',
})

export type Storeconfig = typeof StoreconfigSchema.infer

export const SummarySchema = type({
  count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  total: 'number',
})

export type Summary = typeof SummarySchema.infer

export const Summary2Schema = type({
  count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Summary2 = typeof Summary2Schema.infer

export const ThisoperationSchema = type({ id: 'string', value: 'number' })

export type Thisoperation = typeof ThisoperationSchema.infer

export const UpdateemailanddescriptionofaaccountRequestSchema = type({
  description: 'string',
  email: 'string',
})

export type UpdateemailanddescriptionofaaccountRequest =
  typeof UpdateemailanddescriptionofaaccountRequestSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiCreditcontrolAccountsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCreditcontrolAccountsHandler = defineHandler({
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: {
    '~standard': type({
      creditLimit: 'string',
      description: 'string',
      document: 'string',
      documentType: 'string',
      email: 'string',
      tolerance: 'string',
    })['~standard'],
  },
})

export const putApiCreditcontrolAccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'creditLimit?': type('number.integer').describe(
        "If the user don't set a credit limit, the system will define 100 for default",
      ),
      'document?': 'string',
      email: 'string',
      id: 'string',
    })['~standard'],
  },
})

export const getApiCreditcontrolAccountsCreditAccountIdHandler = defineHandler({
  param: { '~standard': type({ creditAccountId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const putApiCreditcontrolAccountsCreditAccountIdHandler = defineHandler({
  param: { '~standard': type({ creditAccountId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': type({ description: 'string', email: 'string' })['~standard'] },
})

export const deleteApiCreditcontrolAccountsCreditAccountIdHandler = defineHandler({
  param: { '~standard': type({ creditAccountId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: {
    '~standard': type({ 'document?': 'string', 'documentType?': 'string', 'email?': 'string' })[
      '~standard'
    ],
  },
})

export const putApiCreditcontrolAccountsCreditAccountIdCreditlimitHandler = defineHandler({
  param: { '~standard': type({ creditAccountId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': type({ value: 'number.integer' })['~standard'] },
})

export const postApiCreditcontrolAccountsCreditAccountIdHoldersHandler = defineHandler({
  param: { '~standard': type({ creditAccountId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': type({ claims: type({ email: 'string' }) })['~standard'] },
})

export const deleteApiCreditcontrolAccountsCreditAccountIdHoldersHolderIdHandler = defineHandler({
  param: { '~standard': type({ creditAccountId: 'string', holderId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCreditcontrolAccountsCreditAccountIdInvoicesHandler = defineHandler({
  param: { '~standard': type({ creditAccountId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdHandler = defineHandler({
  param: { '~standard': type({ creditAccountId: 'string', invoiceId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const putApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdHandler = defineHandler({
  param: { '~standard': type({ creditAccountId: 'string', invoiceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'friendlyId?': 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: {
    '~standard': type({
      observation: 'string',
      paymentLink: 'string',
      status: type('string').describe(
        "Invoice's status. It must be completed with &quot;Paid&quot;, &quot;Cancelled&quot; or &quot;Open&quot; value.",
      ),
    })['~standard'],
  },
})

export const deleteApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdHandler = defineHandler({
  param: { '~standard': type({ creditAccountId: 'string', invoiceId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPaymentsHandler =
  defineHandler({
    param: { '~standard': type({ creditAccountId: 'string', invoiceId: 'string' })['~standard'] },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
    json: { '~standard': type({ value: 'string' })['~standard'] },
  })

export const putApiCreditcontrolAccountsCreditAccountIdInvoicesInvoiceIdPostponementHandler =
  defineHandler({
    param: { '~standard': type({ creditAccountId: 'string', invoiceId: 'string' })['~standard'] },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
    json: { '~standard': type({ dueDays: 'string' })['~standard'] },
  })

export const getApiCreditcontrolAccountsCreditAccountIdStatementsHandler = defineHandler({
  param: { '~standard': type({ creditAccountId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const putApiCreditcontrolAccountsCreditAccountIdStatementsStatementIdHandler = defineHandler(
  {
    param: { '~standard': type({ creditAccountId: 'string', statementId: 'string' })['~standard'] },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
    json: { '~standard': type({ value: 'string' })['~standard'] },
  },
)

export const putApiCreditcontrolAccountsCreditAccountIdToleranceHandler = defineHandler({
  param: { '~standard': type({ creditAccountId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: { '~standard': type({ value: 'number' })['~standard'] },
})

export const postApiCreditcontrolAccountsCreditAccountIdTransactionHandler = defineHandler({
  param: { '~standard': type({ creditAccountId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: {
    '~standard': type({
      expirationDate: type('string').describe(
        'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
      ),
      installments: 'string',
      settle: 'boolean',
      value: 'string',
    })['~standard'],
  },
})

export const putApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ creditAccountId: 'string', transactionId: 'string' })['~standard'],
    },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
    json: {
      '~standard': type({
        expirationDate: type('string').describe(
          'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
        ),
        installments: 'string',
        settle: 'boolean',
        value: 'string',
      })['~standard'],
    },
  })

export const deleteApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ creditAccountId: 'string', transactionId: 'string' })['~standard'],
    },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  })

export const postApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdRefundsHandler =
  defineHandler({
    param: {
      '~standard': type({ creditAccountId: 'string', transactionId: 'string' })['~standard'],
    },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
    json: { '~standard': type({ value: 'string' })['~standard'] },
    response: { '~standard': type({ id: 'string', value: 'number' })['~standard'] },
  })

export const putApiCreditcontrolAccountsCreditAccountIdTransactionsTransactionIdSettlementHandler =
  defineHandler({
    param: {
      '~standard': type({ creditAccountId: 'string', transactionId: 'string' })['~standard'],
    },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
    json: { '~standard': type({ value: 'string' })['~standard'] },
    response: { '~standard': type({ id: 'string', value: 'number' })['~standard'] },
  })

export const getApiCreditcontrolInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': 'string',
      'to?': 'string',
      'createdDateFrom?': 'string',
      'createdDateTo?': 'string',
      'value?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'status?': 'string',
      'friendlyId?': 'string',
      'creditAccountId?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCreditcontrolStoreconfigHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const putApiCreditcontrolStoreconfigHandler = defineHandler({
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: {
    '~standard': type({
      automaticCheckingAccountCreationEnabled: 'boolean',
      dailyInterestRate: 'string',
      defaultCreditValue: 'string',
      invoicePostponementLimit: 'string',
      maxPostponementDays: 'string',
      maxPreAuthorizationGrowthRate: 'string',
      myCreditsEnabled: 'boolean',
      'notificationsSettings?': type({
        'daysAfter?': type(type({ days: 'number.integer', timeOfDay: 'string' })).array(),
        'daysPrior?': type(type({ days: 'number.integer', timeOfDay: 'string' })).array(),
      }),
      postponementEnabled: 'boolean',
      taxRate: 'string',
      toleranceEnabled: 'boolean',
    })['~standard'],
  },
})
