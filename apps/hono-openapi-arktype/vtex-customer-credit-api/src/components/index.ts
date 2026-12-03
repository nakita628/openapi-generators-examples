import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AddanaccountHolderRequestSchema = type({
  claims: type({ email: 'string' }),
}).configure({ ref: 'AddanaccountHolderRequest' })

export type AddanaccountHolderRequest = typeof AddanaccountHolderRequestSchema.infer

export const ChangeInvoiceRequestSchema = type({
  observation: 'string',
  paymentLink: 'string',
  status: 'string',
}).configure({ ref: 'ChangeInvoiceRequest' })

export type ChangeInvoiceRequest = typeof ChangeInvoiceRequestSchema.infer

export const ChangecreditlimitofanAccountRequestSchema = type({
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ChangecreditlimitofanAccountRequest' })

export type ChangecreditlimitofanAccountRequest =
  typeof ChangecreditlimitofanAccountRequestSchema.infer

export const ChangetoleranceofanaccountRequestSchema = type({ value: 'number' }).configure({
  ref: 'ChangetoleranceofanaccountRequest',
})

export type ChangetoleranceofanaccountRequest = typeof ChangetoleranceofanaccountRequestSchema.infer

export const ClaimsSchema = type({ email: 'string' }).configure({ ref: 'Claims' })

export type Claims = typeof ClaimsSchema.infer

export const CloseanAccountRequestSchema = type({
  document: 'string',
  documentType: 'string',
  email: 'string',
}).configure({ ref: 'CloseanAccountRequest' })

export type CloseanAccountRequest = typeof CloseanAccountRequestSchema.infer

export const CreateaPreAuthorizationRequestSchema = type({
  expirationDate: 'string',
  installments: 'string',
  settle: 'boolean',
  value: 'string',
}).configure({ ref: 'CreateaPreAuthorizationRequest' })

export type CreateaPreAuthorizationRequest = typeof CreateaPreAuthorizationRequestSchema.infer

export const CreateaPreAuthorizationUsingidRequestSchema = type({
  expirationDate: 'string',
  installments: 'string',
  settle: 'boolean',
  value: 'string',
}).configure({ ref: 'CreateaPreAuthorizationUsingidRequest' })

export type CreateaPreAuthorizationUsingidRequest =
  typeof CreateaPreAuthorizationUsingidRequestSchema.infer

export const CreateorUpdateSettlementRequestSchema = type({ value: 'string' }).configure({
  ref: 'CreateorUpdateSettlementRequest',
})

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
}).configure({ ref: 'CreateorchangestoreconfigurationRequest' })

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
}).configure({ ref: 'Datum' })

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
}).configure({ ref: 'Datum1' })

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
}).configure({ ref: 'Datum2' })

export type Datum2 = typeof Datum2Schema.infer

export const DecreasebalanceofanaccountRequestSchema = type({ value: 'string' }).configure({
  ref: 'DecreasebalanceofanaccountRequest',
})

export type DecreasebalanceofanaccountRequest = typeof DecreasebalanceofanaccountRequestSchema.infer

export const GetaccountSchema = type({
  account: 'string',
  balance: 'number',
  creditLimit: 'number',
  description: 'string',
  email: 'string',
  lastUpdate: 'string',
}).configure({ ref: 'Getaccount' })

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
}).configure({ ref: 'Getinvoicesfromacheckingaccount' })

export type Getinvoicesfromacheckingaccount = typeof GetinvoicesfromacheckingaccountSchema.infer

export const IncreasebalanceofanaccountRequestSchema = type({ value: 'string' }).configure({
  ref: 'IncreasebalanceofanaccountRequest',
})

export type IncreasebalanceofanaccountRequest = typeof IncreasebalanceofanaccountRequestSchema.infer

export const MarkaninvoiceasPaidRequestSchema = type({ value: 'string' }).configure({
  ref: 'MarkaninvoiceasPaidRequest',
})

export type MarkaninvoiceasPaidRequest = typeof MarkaninvoiceasPaidRequestSchema.infer

export const OpenanAccountRequestSchema = type({
  creditLimit: 'string',
  description: 'string',
  document: 'string',
  documentType: 'string',
  email: 'string',
  tolerance: 'string',
}).configure({ ref: 'OpenanAccountRequest' })

export type OpenanAccountRequest = typeof OpenanAccountRequestSchema.infer

export const OpenorChangeAccountRequestSchema = type({
  creditLimit: 'string',
  email: 'string',
}).configure({ ref: 'OpenorChangeAccountRequest' })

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
}).configure({ ref: 'Paidinvoices' })

export type Paidinvoices = typeof PaidinvoicesSchema.infer

export const PartialorTotalRefundaSettlementRequestSchema = type({ value: 'string' }).configure({
  ref: 'PartialorTotalRefundaSettlementRequest',
})

export type PartialorTotalRefundaSettlementRequest =
  typeof PartialorTotalRefundaSettlementRequestSchema.infer

export const PostponeaninvoiceRequestSchema = type({ dueDays: 'string' }).configure({
  ref: 'PostponeaninvoiceRequest',
})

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
}).configure({ ref: 'Retrievedinvoice' })

export type Retrievedinvoice = typeof RetrievedinvoiceSchema.infer

export const SavestoreconfigSchema = type({
  dailyInterestRate: 'number',
  invoicePostponementLimit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  taxRate: 'number',
  tolerancePercent: 'number',
}).configure({ ref: 'Savestoreconfig' })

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
}).configure({ ref: 'Searchaccounts' })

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
}).configure({ ref: 'Searchcheckingaccounts' })

export type Searchcheckingaccounts = typeof SearchcheckingaccountsSchema.infer

export const StatementsSchema = type({
  currentBalance: 'number',
  intervalBalance: 'number',
  previousBalance: 'number',
  statements: type(type({ date: 'string', description: 'string', value: 'number' }))
    .array()
    .describe(''),
}).configure({ ref: 'Statements' })

export type Statements = typeof StatementsSchema.infer

export const Statements1Schema = type({
  date: 'string',
  description: 'string',
  value: 'number',
}).configure({ ref: 'Statements1' })

export type Statements1 = typeof Statements1Schema.infer

export const StoreconfigSchema = type({
  dailyInterestRate: 'number',
  invoicePostponementLimit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  taxRate: 'number',
  tolerancePercent: 'number',
}).configure({ ref: 'Storeconfig' })

export type Storeconfig = typeof StoreconfigSchema.infer

export const SummarySchema = type({
  count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  total: 'number',
}).configure({ ref: 'Summary' })

export type Summary = typeof SummarySchema.infer

export const Summary2Schema = type({
  count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Summary2' })

export type Summary2 = typeof Summary2Schema.infer

export const ThisoperationSchema = type({ id: 'string', value: 'number' }).configure({
  ref: 'Thisoperation',
})

export type Thisoperation = typeof ThisoperationSchema.infer

export const UpdateemailanddescriptionofaaccountRequestSchema = type({
  description: 'string',
  email: 'string',
}).configure({ ref: 'UpdateemailanddescriptionofaaccountRequest' })

export type UpdateemailanddescriptionofaaccountRequest =
  typeof UpdateemailanddescriptionofaaccountRequestSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
