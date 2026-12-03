import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ProblemTypeSchema = z
  .enum([
    'NotSet',
    'bank-account-not-found',
    'internal-error',
    'invalid-application',
    'invalid-request',
    'organisation-not-found',
    'organisation-offline',
    'request-timeout',
    'service-unavailable',
    'unauthorized',
    'rate-limit-error',
  ])
  .meta({ ref: 'ProblemType' })

export type ProblemType = z.infer<typeof ProblemTypeSchema>

export const ProblemSchema = z
  .strictObject({
    type: ProblemTypeSchema.exactOptional(),
    title: z.string().exactOptional(),
    status: z.int32().exactOptional(),
    detail: z.string().exactOptional(),
  })
  .meta({ ref: 'Problem' })

export type Problem = z.infer<typeof ProblemSchema>

export const DataSourceResponseSchema = z
  .strictObject({
    directBankFeed: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.   This gives an indication on the certainty of correctness of the data.',
      })
      .exactOptional(),
    fileUpload: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data.',
      })
      .exactOptional(),
    manual: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data.',
      })
      .exactOptional(),
    directBankFeedPos: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.  This gives an indication on the certainty of correctness of the data.  Only positive transactions are included.',
      })
      .exactOptional(),
    fileUploadPos: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data. Only positive transactions are included.',
      })
      .exactOptional(),
    manualPos: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data. Only positive transactions are included.',
      })
      .exactOptional(),
    directBankFeedNeg: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      })
      .exactOptional(),
    fileUploadNeg: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      })
      .exactOptional(),
    manualNeg: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      })
      .exactOptional(),
    otherPos: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.  Only positive transactions are included.',
      })
      .exactOptional(),
    otherNeg: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      })
      .exactOptional(),
    other: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DataSourceResponse' })

export type DataSourceResponse = z.infer<typeof DataSourceResponseSchema>

export const StatementLinesResponseSchema = z
  .strictObject({
    unreconciledAmountPos: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all statement lines where both the reconciled flag is set to FALSE, and the amount is positive.',
      })
      .exactOptional(),
    unreconciledAmountNeg: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all statement lines where both the reconciled flag is set to FALSE, and the amount is negative.',
      })
      .exactOptional(),
    unreconciledLines: z
      .int32()
      .meta({
        description: 'Count of all statement lines where the reconciled flag is set to FALSE.',
      })
      .exactOptional(),
    avgDaysUnreconciledPos: z
      .number()
      .meta({
        description:
          'Sum-product of age of statement line in days multiplied by transaction amount, divided by the sum of transaction amount - in for those statement lines in which the reconciled flag is set to FALSE, and the amount is positive. Provides an indication of the age of unreconciled transactions.',
      })
      .exactOptional(),
    avgDaysUnreconciledNeg: z
      .number()
      .meta({
        description:
          'Sum-product of age of statement line in days multiplied by transaction amount, divided by the sum of transaction amount - in for those statement lines in which the reconciled flag is set to FALSE, and the amount is negative. Provides an indication of the age of unreconciled transactions.',
      })
      .exactOptional(),
    earliestUnreconciledTransaction: z.iso
      .date()
      .meta({
        description:
          'UTC Date which is the earliest transaction date of a statement line for which the reconciled flag is set to FALSE.  This date is represented in ISO 8601 format.',
      })
      .exactOptional(),
    latestUnreconciledTransaction: z.iso
      .date()
      .meta({
        description:
          'UTC Date which is the latest transaction date of a statement line for which the reconciled flag is set to FALSE.  This date is represented in ISO 8601 format.',
      })
      .exactOptional(),
    deletedAmount: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all deleted statement lines.  Transactions may be deleted due to duplication or otherwise.',
      })
      .exactOptional(),
    totalAmount: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all statement lines.  This is used as a metric of comparison to the unreconciled figures above.',
      })
      .exactOptional(),
    dataSource: DataSourceResponseSchema.exactOptional(),
    earliestReconciledTransaction: z.iso
      .date()
      .meta({
        description:
          'UTC Date which is the earliest transaction date of a statement line for which the reconciled flag is set to TRUE.  This date is represented in ISO 8601 format.',
      })
      .exactOptional(),
    latestReconciledTransaction: z.iso
      .date()
      .meta({
        description:
          'UTC Date which is the latest transaction date of a statement line for which the reconciled flag is set to TRUE.  This date is represented in ISO 8601 format.',
      })
      .exactOptional(),
    reconciledAmountPos: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all statement lines where both the reconciled flag is set to TRUE, and the amount is positive.',
      })
      .exactOptional(),
    reconciledAmountNeg: z
      .number()
      .meta({
        description:
          'Sum of the amounts of all statement lines where both the reconciled flag is set to TRUE, and the amount is negative.',
      })
      .exactOptional(),
    reconciledLines: z
      .int32()
      .meta({
        description: 'Count of all statement lines where the reconciled flag is set to TRUE',
      })
      .exactOptional(),
    totalAmountPos: z
      .number()
      .meta({
        description: 'Sum of the amounts of all statement lines where the amount is positive',
      })
      .exactOptional(),
    totalAmountNeg: z
      .number()
      .meta({
        description: 'Sum of the amounts of all statement lines where the amount is negative.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'StatementLinesResponse' })

export type StatementLinesResponse = z.infer<typeof StatementLinesResponseSchema>

export const CurrentStatementResponseSchema = z
  .strictObject({
    startDate: z.iso
      .date()
      .meta({
        description:
          'Looking at the most recent bank statement, this field indicates the first date which transactions on this statement pertain to. This date is represented in ISO 8601 format.',
      })
      .exactOptional(),
    endDate: z.iso
      .date()
      .meta({
        description:
          'Looking at the most recent bank statement, this field indicates the last date which transactions on this statement pertain to. This date is represented in ISO 8601 format.',
      })
      .exactOptional(),
    startBalance: z
      .number()
      .meta({
        description:
          'Looking at the most recent bank statement, this field indicates the balance before the transactions on the statement are applied (note, this is not always populated by the bank in every single instance (~10%)).',
      })
      .exactOptional(),
    endBalance: z
      .number()
      .meta({
        description:
          'Looking at the most recent bank statement, this field indicates the balance after the transactions on the statement are applied (note, this is not always populated by the bank in every single instance (~10%)).',
      })
      .exactOptional(),
    importedDateTimeUtc: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Looking at the most recent bank statement, this field indicates when the document was imported into Xero.  This date is represented in ISO 8601 format.',
      })
      .exactOptional(),
    importSourceType: z
      .string()
      .meta({
        description:
          'Looking at the most recent bank statement, this field indicates the source of the data (direct bank feed, file upload, or manual keying).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CurrentStatementResponse' })

export type CurrentStatementResponse = z.infer<typeof CurrentStatementResponseSchema>

export const BankStatementResponseSchema = z
  .strictObject({
    statementLines: StatementLinesResponseSchema.exactOptional(),
    currentStatement: CurrentStatementResponseSchema.exactOptional(),
  })
  .meta({ ref: 'BankStatementResponse' })

export type BankStatementResponse = z.infer<typeof BankStatementResponseSchema>

export const CashAccountResponseSchema = z
  .strictObject({
    unreconciledAmountPos: z
      .number()
      .meta({
        description:
          'Total value of transactions in the journals which are not reconciled to bank statement lines, and have a positive (debit) value.',
      })
      .exactOptional(),
    unreconciledAmountNeg: z
      .number()
      .meta({
        description:
          'Total value of transactions in the journals which are not reconciled to bank statement lines, and have a negative (credit) value.',
      })
      .exactOptional(),
    startingBalance: z
      .number()
      .meta({
        description:
          'Starting (or historic) balance from the journals (manually keyed in by users on account creation - unverified).',
      })
      .exactOptional(),
    accountBalance: z
      .number()
      .meta({ description: 'Current cash at bank accounting value from the journals.' })
      .exactOptional(),
    balanceCurrency: z
      .string()
      .meta({ description: 'Currency which the cashAccount transactions relate to.' })
      .exactOptional(),
  })
  .meta({ ref: 'CashAccountResponse' })

export type CashAccountResponse = z.infer<typeof CashAccountResponseSchema>

export const StatementBalanceResponseSchema = z
  .strictObject({
    value: z
      .number()
      .meta({
        description:
          'Total closing balance of the account. This includes both reconciled and unreconciled bank statement lines. The closing balance will always be represented as a positive number, with it’s debit/credit status defined in the statementBalanceDebitCredit field.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The DEBIT or CREDIT status of the account. Cash accounts in credit have a negative balance.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'StatementBalanceResponse' })

export type StatementBalanceResponse = z.infer<typeof StatementBalanceResponseSchema>

export const CashValidationResponseSchema = z
  .strictObject({
    accountId: z.uuid().meta({ description: 'The Xero identifier for an account' }).exactOptional(),
    statementBalance: StatementBalanceResponseSchema.exactOptional(),
    statementBalanceDate: z.iso
      .date()
      .meta({
        description:
          'UTC Date when the last bank statement item was entered into Xero. This date is represented in ISO 8601 format.',
      })
      .exactOptional(),
    bankStatement: BankStatementResponseSchema.exactOptional(),
    cashAccount: CashAccountResponseSchema.exactOptional(),
  })
  .meta({ ref: 'CashValidationResponse' })

export type CashValidationResponse = z.infer<typeof CashValidationResponseSchema>

export const BalanceSheetAccountDetailSchema = z
  .strictObject({
    code: z.string().meta({ description: 'Accounting code' }).exactOptional(),
    accountID: z.uuid().meta({ description: 'ID of the account' }).exactOptional(),
    name: z.string().meta({ description: 'Account name' }).exactOptional(),
    reportingCode: z.string().meta({ description: 'Reporting code' }).exactOptional(),
    total: z.number().meta({ description: 'Total movement on this account' }).exactOptional(),
  })
  .meta({ ref: 'BalanceSheetAccountDetail' })

export type BalanceSheetAccountDetail = z.infer<typeof BalanceSheetAccountDetailSchema>

export const BalanceSheetAccountTypeSchema = z
  .strictObject({
    accountType: z
      .string()
      .meta({
        description:
          "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      })
      .exactOptional(),
    accounts: z
      .array(BalanceSheetAccountDetailSchema)
      .meta({
        description:
          'A list of all accounts of this type. Refer to the Account section below for each account element detail.',
      })
      .exactOptional(),
    total: z
      .number()
      .meta({ description: 'Total value of all the accounts in this type' })
      .exactOptional(),
  })
  .meta({ ref: 'BalanceSheetAccountType' })

export type BalanceSheetAccountType = z.infer<typeof BalanceSheetAccountTypeSchema>

export const BalanceSheetAccountGroupSchema = z
  .strictObject({
    accountTypes: z.array(BalanceSheetAccountTypeSchema).exactOptional(),
    total: z
      .number()
      .meta({ description: 'Total value of all the accounts in this type' })
      .exactOptional(),
  })
  .meta({ ref: 'BalanceSheetAccountGroup' })

export type BalanceSheetAccountGroup = z.infer<typeof BalanceSheetAccountGroupSchema>

export const BalanceSheetResponseSchema = z
  .strictObject({
    balanceDate: z.iso.date().meta({ description: 'Balance date of the report' }).exactOptional(),
    asset: BalanceSheetAccountGroupSchema.exactOptional(),
    liability: BalanceSheetAccountGroupSchema.exactOptional(),
    equity: BalanceSheetAccountGroupSchema.exactOptional(),
  })
  .meta({ ref: 'BalanceSheetResponse' })

export type BalanceSheetResponse = z.infer<typeof BalanceSheetResponseSchema>

export const CashBalanceSchema = z
  .strictObject({
    openingCashBalance: z
      .number()
      .meta({ description: 'Opening balance of cash and cash equivalents' })
      .exactOptional(),
    closingCashBalance: z
      .number()
      .meta({ description: 'Closing balance of cash and cash equivalents' })
      .exactOptional(),
    netCashMovement: z
      .number()
      .meta({
        description: 'Net movement of cash and cash equivalents for the period',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CashBalance' })

export type CashBalance = z.infer<typeof CashBalanceSchema>

export const CashflowAccountSchema = z
  .strictObject({
    accountId: z.uuid().meta({ description: 'ID of the account' }).exactOptional(),
    accountType: z
      .string()
      .meta({
        description:
          "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      })
      .exactOptional(),
    accountClass: z
      .string()
      .meta({
        description:
          "The class of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountClassTypes'>Account Class Types</a>",
      })
      .exactOptional(),
    code: z.string().meta({ description: 'Account code' }).exactOptional(),
    name: z.string().meta({ description: 'Account name' }).exactOptional(),
    reportingCode: z
      .string()
      .meta({ description: 'Reporting code used for cash flow classification' })
      .exactOptional(),
    total: z.number().meta({ description: 'Total amount for the account' }).exactOptional(),
  })
  .meta({ ref: 'CashflowAccount' })

export type CashflowAccount = z.infer<typeof CashflowAccountSchema>

export const CashflowTypeSchema = z
  .strictObject({
    name: z.string().meta({ description: 'Name of the activity' }).exactOptional(),
    total: z.number().meta({ description: 'Total value of the activity' }).exactOptional(),
    accounts: z
      .array(CashflowAccountSchema)
      .meta({ description: 'List of the accounts in this activity' })
      .exactOptional(),
  })
  .meta({ ref: 'CashflowType' })

export type CashflowType = z.infer<typeof CashflowTypeSchema>

export const CashflowActivitySchema = z
  .strictObject({
    name: z
      .string()
      .meta({
        description:
          'Name of the cashflow activity type. It will be either Operating Activities, Investing Activities or Financing Activities',
      })
      .exactOptional(),
    total: z.number().meta({ description: 'Total value of the activity type' }).exactOptional(),
    cashflowTypes: z.array(CashflowTypeSchema).exactOptional(),
  })
  .meta({ ref: 'CashflowActivity' })

export type CashflowActivity = z.infer<typeof CashflowActivitySchema>

export const CashflowResponseSchema = z
  .strictObject({
    startDate: z.iso.date().meta({ description: 'Start date of the report' }).exactOptional(),
    endDate: z.iso.date().meta({ description: 'End date of the report' }).exactOptional(),
    cashBalance: CashBalanceSchema.exactOptional(),
    cashflowActivities: z
      .array(CashflowActivitySchema)
      .meta({ description: 'Break down of cash and cash equivalents for the period' })
      .exactOptional(),
  })
  .meta({ ref: 'CashflowResponse' })

export type CashflowResponse = z.infer<typeof CashflowResponseSchema>

export const PnlAccountSchema = z
  .strictObject({
    accountID: z.uuid().meta({ description: 'ID of the account' }).exactOptional(),
    accountType: z
      .string()
      .meta({
        description:
          "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      })
      .exactOptional(),
    code: z.string().meta({ description: 'Account code' }).exactOptional(),
    name: z.string().meta({ description: 'Account name' }).exactOptional(),
    reportingCode: z
      .string()
      .meta({ description: 'Reporting code (Shown if set)' })
      .exactOptional(),
    total: z.number().meta({ description: 'Total movement on this account' }).exactOptional(),
  })
  .meta({ ref: 'PnlAccount' })

export type PnlAccount = z.infer<typeof PnlAccountSchema>

export const PnlAccountTypeSchema = z
  .strictObject({
    total: z.number().meta({ description: 'Total movement on this account type' }).exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Name of this account type, it will be either Trading Income or Other Income for Revenue section / Direct Cost or Operating Expenses for Expense section',
      })
      .exactOptional(),
    accounts: z
      .array(PnlAccountSchema)
      .meta({
        description:
          'A list of the movement on each account detail during the query period. Refer to the account detail element below',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PnlAccountType' })

export type PnlAccountType = z.infer<typeof PnlAccountTypeSchema>

export const PnlAccountClassSchema = z
  .strictObject({
    total: z.number().meta({ description: 'Total revenue/expense value' }).exactOptional(),
    accountTypes: z
      .array(PnlAccountTypeSchema)
      .meta({
        description:
          'Contains trading income and other income for revenue section / operating expenses and direct cost for expense section if the data is available for each section. Refer to the account type element below',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PnlAccountClass' })

export type PnlAccountClass = z.infer<typeof PnlAccountClassSchema>

export const ProfitAndLossResponseSchema = z
  .strictObject({
    startDate: z.iso.date().meta({ description: 'Start date of the report' }).exactOptional(),
    endDate: z.iso.date().meta({ description: 'End date of the report' }).exactOptional(),
    netProfitLoss: z.number().meta({ description: 'Net profit loss value' }).exactOptional(),
    revenue: PnlAccountClassSchema.exactOptional(),
    expense: PnlAccountClassSchema.exactOptional(),
  })
  .meta({ ref: 'ProfitAndLossResponse' })

export type ProfitAndLossResponse = z.infer<typeof ProfitAndLossResponseSchema>

export const TrialBalanceEntrySchema = z
  .strictObject({
    value: z
      .number()
      .meta({ description: 'Net movement or net balance in the account' })
      .exactOptional(),
    entryType: z
      .string()
      .meta({ description: 'Sign (Debit/Credit) of the movement of balance in the account' })
      .exactOptional(),
  })
  .meta({ ref: 'TrialBalanceEntry' })

export type TrialBalanceEntry = z.infer<typeof TrialBalanceEntrySchema>

export const TrialBalanceMovementSchema = z
  .strictObject({
    debits: z.number().meta({ description: 'Debit amount' }).exactOptional(),
    credits: z.number().meta({ description: 'Credit amount' }).exactOptional(),
    movement: TrialBalanceEntrySchema.exactOptional(),
    signedMovement: z
      .number()
      .meta({
        description:
          'Value of movement. Expense and Asset accounts code debits as positive. Revenue, Liability, and Equity accounts code debits as negative',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TrialBalanceMovement' })

export type TrialBalanceMovement = z.infer<typeof TrialBalanceMovementSchema>

export const TrialBalanceAccountSchema = z
  .strictObject({
    accountId: z.uuid().meta({ description: 'ID of the account' }).exactOptional(),
    accountType: z
      .string()
      .meta({
        description:
          "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      })
      .exactOptional(),
    accountCode: z
      .string()
      .meta({ description: 'Customer defined alpha numeric account code e.g 200 or SALES' })
      .exactOptional(),
    accountClass: z
      .string()
      .meta({
        description:
          "The class of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountClassTypes'>Account Class Types</a>",
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          "Accounts with a status of ACTIVE can be updated to ARCHIVED. See <a href='https://developer.xero.com/documentation/api/types#AccountStatusCodes'>Account Status Codes</a>",
      })
      .exactOptional(),
    reportingCode: z
      .string()
      .meta({ description: 'Reporting code (Shown if set)' })
      .exactOptional(),
    accountName: z.string().meta({ description: 'Name of the account' }).exactOptional(),
    balance: TrialBalanceEntrySchema.exactOptional(),
    signedBalance: z
      .number()
      .meta({
        description:
          'Value of balance. Expense and Asset accounts code debits as positive. Revenue, Liability, and Equity accounts code debits as negative',
      })
      .exactOptional(),
    accountMovement: TrialBalanceMovementSchema.exactOptional(),
  })
  .meta({ ref: 'TrialBalanceAccount' })

export type TrialBalanceAccount = z.infer<typeof TrialBalanceAccountSchema>

export const TrialBalanceResponseSchema = z
  .strictObject({
    startDate: z.iso.date().meta({ description: 'Start date of the report' }).exactOptional(),
    endDate: z.iso.date().meta({ description: 'End date of the report' }).exactOptional(),
    accounts: z
      .array(TrialBalanceAccountSchema)
      .meta({ description: 'Refer to the accounts section below' })
      .exactOptional(),
  })
  .meta({ ref: 'TrialBalanceResponse' })

export type TrialBalanceResponse = z.infer<typeof TrialBalanceResponseSchema>

export const TotalDetailSchema = z
  .strictObject({
    totalPaid: z
      .number()
      .meta({ description: 'Total paid invoice and cash value within the period.' })
      .exactOptional(),
    totalOutstanding: z
      .number()
      .meta({ description: 'Total outstanding invoice value within the period.' })
      .exactOptional(),
    totalCreditedUnApplied: z
      .number()
      .meta({ description: 'Total unapplied credited value within the period.' })
      .exactOptional(),
  })
  .meta({ ref: 'TotalDetail' })

export type TotalDetail = z.infer<typeof TotalDetailSchema>

export const TotalOtherSchema = z
  .strictObject({
    totalOutstandingAged: z
      .number()
      .meta({
        description:
          'Total outstanding invoice value within the period where the invoices are more than 90 days old',
      })
      .exactOptional(),
    totalVoided: z.number().meta({ description: 'Total voided value.' }).exactOptional(),
    totalCredited: z.number().meta({ description: 'Total credited value.' }).exactOptional(),
  })
  .meta({ ref: 'TotalOther' })

export type TotalOther = z.infer<typeof TotalOtherSchema>

export const ContactTotalDetailSchema = z
  .strictObject({
    totalPaid: z
      .number()
      .meta({ description: 'Total paid invoice and cash value for the contact within the period.' })
      .exactOptional(),
    totalOutstanding: z
      .number()
      .meta({ description: 'Total outstanding invoice value for the contact within the period.' })
      .exactOptional(),
    totalCreditedUnApplied: z
      .number()
      .meta({ description: 'Total unapplied credited value for the contact within the period.' })
      .exactOptional(),
  })
  .meta({ ref: 'ContactTotalDetail' })

export type ContactTotalDetail = z.infer<typeof ContactTotalDetailSchema>

export const ContactTotalOtherSchema = z
  .strictObject({
    totalOutstandingAged: z
      .number()
      .meta({
        description:
          'Total outstanding invoice value for the contact within the period where the invoices are more than 90 days old',
      })
      .exactOptional(),
    totalVoided: z
      .number()
      .meta({ description: 'Total voided value for the contact.' })
      .exactOptional(),
    totalCredited: z
      .number()
      .meta({ description: 'Total credited value for the contact.' })
      .exactOptional(),
    transactionCount: z
      .int32()
      .meta({ description: 'Number of transactions for the contact.' })
      .exactOptional(),
  })
  .meta({ ref: 'ContactTotalOther' })

export type ContactTotalOther = z.infer<typeof ContactTotalOtherSchema>

export const ContactDetailSchema = z
  .strictObject({
    contactId: z
      .uuid()
      .meta({
        description:
          'ID of the contact associated with the transactions.\r\n\r\nTransactions with no contact will be grouped under the special ID: 86793108-198C-46D8-90A3-43C1D12686CE.\r\n\r\nTransactions that are receive or spend bank transfers will be grouped under the special ID: 207322B3-6A58-4BE7-80F1-430123914AD6',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the contact associated with the transactions.\r\n\r\nIf no contact is associated with the transactions this will appear as “None Provided”,\r\n\r\nFor receive or spend bank transfer transactions, this will appear as “Bank Transfer”.',
      })
      .exactOptional(),
    total: z.number().meta({ description: 'Total value for the contact' }).exactOptional(),
    totalDetail: ContactTotalDetailSchema.exactOptional(),
    totalOther: ContactTotalOtherSchema.exactOptional(),
    accountCodes: z
      .array(z.string())
      .meta({ description: 'A list of account codes involved in transactions.' })
      .exactOptional(),
  })
  .meta({ ref: 'ContactDetail' })

export type ContactDetail = z.infer<typeof ContactDetailSchema>

export const ManualJournalTotalSchema = z
  .strictObject({
    total: z.number().meta({ description: 'Total value of manual journals.' }).exactOptional(),
  })
  .meta({ ref: 'ManualJournalTotal' })

export type ManualJournalTotal = z.infer<typeof ManualJournalTotalSchema>

export const IncomeByContactResponseSchema = z
  .strictObject({
    startDate: z.iso.date().meta({ description: 'Start date of the report' }).exactOptional(),
    endDate: z.iso.date().meta({ description: 'End date of the report' }).exactOptional(),
    total: z.number().meta({ description: 'Total value' }).exactOptional(),
    totalDetail: TotalDetailSchema.exactOptional(),
    totalOther: TotalOtherSchema.exactOptional(),
    contacts: z.array(ContactDetailSchema).exactOptional(),
    manualJournals: ManualJournalTotalSchema.exactOptional(),
  })
  .meta({ ref: 'IncomeByContactResponse' })

export type IncomeByContactResponse = z.infer<typeof IncomeByContactResponseSchema>

export const ContactResponseSchema = z
  .strictObject({
    contactId: z.uuid().meta({ description: 'Xero Identifier of contact' }).exactOptional(),
    contactName: z
      .string()
      .meta({ description: 'Full name of contact/organisation' })
      .exactOptional(),
  })
  .meta({ ref: 'ContactResponse' })

export type ContactResponse = z.infer<typeof ContactResponseSchema>

export const LineItemResponseSchema = z
  .strictObject({
    accountId: z.uuid().meta({ description: 'Xero Identifier of account' }).exactOptional(),
    reportingCode: z.string().meta({ description: 'Shown if set' }).exactOptional(),
    lineAmount: z.number().meta({ description: 'Amount of line item' }).exactOptional(),
    accountType: z.string().meta({ description: 'Account type' }).exactOptional(),
  })
  .meta({ ref: 'LineItemResponse' })

export type LineItemResponse = z.infer<typeof LineItemResponseSchema>

export const InvoiceResponseSchema = z
  .strictObject({
    invoiceId: z.uuid().meta({ description: 'Xero Identifier of invoice' }).exactOptional(),
    contact: ContactResponseSchema.exactOptional(),
    total: z
      .number()
      .meta({
        description:
          'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      })
      .exactOptional(),
    lineItems: z
      .array(LineItemResponseSchema)
      .meta({ description: 'Not included in summary mode' })
      .exactOptional(),
  })
  .meta({ ref: 'InvoiceResponse' })

export type InvoiceResponse = z.infer<typeof InvoiceResponseSchema>

export const CreditNoteResponseSchema = z
  .strictObject({
    creditNoteId: z.uuid().meta({ description: 'Xero Identifier of credit note' }).exactOptional(),
    contact: ContactResponseSchema.exactOptional(),
    total: z
      .number()
      .meta({
        description:
          'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      })
      .exactOptional(),
    lineItems: z
      .array(LineItemResponseSchema)
      .meta({ description: 'Not included in summary mode' })
      .exactOptional(),
  })
  .meta({ ref: 'CreditNoteResponse' })

export type CreditNoteResponse = z.infer<typeof CreditNoteResponseSchema>

export const PrepaymentResponseSchema = z
  .strictObject({
    prepaymentId: z.uuid().meta({ description: 'Xero Identifier of prepayment' }).exactOptional(),
    contact: ContactResponseSchema.exactOptional(),
    total: z
      .number()
      .meta({
        description:
          'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      })
      .exactOptional(),
    lineItems: z
      .array(LineItemResponseSchema)
      .meta({ description: 'Not included in summary mode' })
      .exactOptional(),
  })
  .meta({ ref: 'PrepaymentResponse' })

export type PrepaymentResponse = z.infer<typeof PrepaymentResponseSchema>

export const OverpaymentResponseSchema = z
  .strictObject({
    overpaymentId: z.uuid().meta({ description: 'Xero Identifier of overpayment' }).exactOptional(),
    contact: ContactResponseSchema.exactOptional(),
    total: z
      .number()
      .meta({
        description:
          'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      })
      .exactOptional(),
    lineItems: z
      .array(LineItemResponseSchema)
      .meta({ description: 'Not included in summary mode' })
      .exactOptional(),
  })
  .meta({ ref: 'OverpaymentResponse' })

export type OverpaymentResponse = z.infer<typeof OverpaymentResponseSchema>

export const PaymentResponseSchema = z
  .strictObject({
    paymentId: z.uuid().meta({ description: 'Xero Identifier of payment' }).exactOptional(),
    batchPaymentId: z
      .uuid()
      .meta({
        description:
          'Xero Identifier of batch payment. Present if the payment was created as part of a batch.',
      })
      .exactOptional(),
    date: z.iso
      .date()
      .meta({ description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06' })
      .exactOptional(),
    amount: z.number().meta({ description: 'The amount of the payment' }).exactOptional(),
    bankAmount: z.number().meta({ description: 'The bank amount of the payment' }).exactOptional(),
    currencyRate: z
      .number()
      .meta({
        description:
          'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
      })
      .exactOptional(),
    invoice: InvoiceResponseSchema.exactOptional(),
    creditNote: CreditNoteResponseSchema.exactOptional(),
    prepayment: PrepaymentResponseSchema.exactOptional(),
    overpayment: OverpaymentResponseSchema.exactOptional(),
  })
  .meta({ ref: 'PaymentResponse' })

export type PaymentResponse = z.infer<typeof PaymentResponseSchema>

export const BankTransactionResponseSchema = z
  .strictObject({
    bankTransactionId: z
      .uuid()
      .meta({ description: 'Xero Identifier of transaction' })
      .exactOptional(),
    batchPaymentId: z
      .uuid()
      .meta({
        description:
          'Xero Identifier of batch payment. Present if the transaction is part of a batch.',
      })
      .exactOptional(),
    contact: ContactResponseSchema.exactOptional(),
    date: z.iso.date().meta({ description: 'Date of transaction - YYYY-MM-DD' }).exactOptional(),
    amount: z.number().meta({ description: 'Amount of transaction' }).exactOptional(),
    lineItems: z
      .array(LineItemResponseSchema)
      .meta({
        description:
          'The LineItems element can contain any number of individual LineItem sub-elements. Not included in summary mode',
      })
      .exactOptional(),
  })
  .meta({ ref: 'BankTransactionResponse' })

export type BankTransactionResponse = z.infer<typeof BankTransactionResponseSchema>

export const StatementLineResponseSchema = z
  .strictObject({
    statementLineId: z
      .uuid()
      .meta({ description: 'Xero Identifier of statement line' })
      .exactOptional(),
    postedDate: z.iso
      .date()
      .meta({ description: 'Date of when statement line was posted' })
      .exactOptional(),
    payee: z.string().meta({ description: 'Payee description of statement line' }).exactOptional(),
    reference: z
      .string()
      .meta({ description: 'Reference description of statement line' })
      .exactOptional(),
    notes: z.string().meta({ description: 'Notes description of statement line' }).exactOptional(),
    chequeNo: z.string().meta({ description: 'Cheque number of statement line' }).exactOptional(),
    amount: z.number().meta({ description: 'Amount of statement line' }).exactOptional(),
    transactionDate: z.iso
      .date()
      .meta({ description: 'Transaction date of statement line' })
      .exactOptional(),
    type: z.string().meta({ description: 'Type of statement line' }).exactOptional(),
    isReconciled: z
      .boolean()
      .meta({ description: 'Boolean to show if statement line is reconciled' })
      .exactOptional(),
    isDuplicate: z
      .boolean()
      .meta({ description: 'Boolean to show if statement line is duplicate' })
      .exactOptional(),
    isDeleted: z
      .boolean()
      .meta({ description: 'Boolean to show if statement line is deleted' })
      .exactOptional(),
    payments: z
      .array(PaymentResponseSchema)
      .meta({ description: 'List of payments associated with reconciled statement lines' })
      .exactOptional(),
    bankTransactions: z
      .array(BankTransactionResponseSchema)
      .meta({ description: 'List of bank transactions associated with reconciled statement lines' })
      .exactOptional(),
  })
  .meta({ ref: 'StatementLineResponse' })

export type StatementLineResponse = z.infer<typeof StatementLineResponseSchema>

export const StatementResponseSchema = z
  .strictObject({
    statementId: z.uuid().meta({ description: 'Xero Identifier of statement' }).exactOptional(),
    startDate: z.iso.date().meta({ description: 'Start date of statement' }).exactOptional(),
    endDate: z.iso.date().meta({ description: 'End date of statement' }).exactOptional(),
    importedDateTimeUtc: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Utc date time of when the statement was imported in Xero' })
      .exactOptional(),
    importSource: z
      .string()
      .meta({
        description:
          'Identifies where the statement data in Xero was sourced, 1) direct bank feed, automatically loaded from the bank (eg STMTIMPORTSRC/CBAFEED); 2) indirect bank feed, automatically loaded from a 3rd party provider (eg STMTIMPORTSRC/YODLEE); 3) manually uploaded bank feed (eg STMTIMPORTSRC/CSV) or 4) manually entered statement data (STMTIMPORTSRC/MANUAL).',
      })
      .exactOptional(),
    startBalance: z
      .number()
      .meta({
        description:
          'Opening balance sourced from imported bank statements (if supplied). Note, for manually uploaded statements, this balance is also manual and usually not supplied. Where not supplied, the value will be 0.',
      })
      .exactOptional(),
    endBalance: z
      .number()
      .meta({
        description:
          'Closing balance sourced from imported bank statements (if supplied). Note, for manually uploaded statements, this balance is also manual and usually not supplied. Where not supplied, the value will be 0.',
      })
      .exactOptional(),
    indicativeStartBalance: z
      .number()
      .meta({
        description:
          "Opening statement balance calculated in Xero (= bank account conversion balance plus sum of imported bank statement lines). Note: If indicative statement balance doesn't match imported statement balance for the same date, either the conversion (opening at inception) balance in Xero is wrong or there's an error in the bank statement lines in Xero. Ref: https://central.xero.com/s/article/Compare-the-statement-balance-in-Xero-to-your-actual-bank-balance?userregion=true\n",
      })
      .exactOptional(),
    indicativeEndBalance: z
      .number()
      .meta({
        description:
          "Closing statement balance calculated in Xero (= bank account conversion balance plus sum of imported bank statement lines). Note: If indicative statement balance doesn't match imported statement balance for the same date, either the conversion (opening at inception) balance in Xero is wrong or there's an error in the bank statement lines in Xero. Ref: https://central.xero.com/s/article/Compare-the-statement-balance-in-Xero-to-your-actual-bank-balance?userregion=true \n",
      })
      .exactOptional(),
    statementLines: z
      .array(StatementLineResponseSchema)
      .meta({ description: 'List of statement lines' })
      .exactOptional(),
  })
  .meta({ ref: 'StatementResponse' })

export type StatementResponse = z.infer<typeof StatementResponseSchema>

export const BankStatementAccountingResponseSchema = z
  .strictObject({
    bankAccountId: z
      .uuid()
      .meta({ description: 'Xero Identifier of bank account' })
      .exactOptional(),
    bankAccountName: z.string().meta({ description: 'Name of bank account' }).exactOptional(),
    bankAccountCurrencyCode: z
      .string()
      .meta({ description: 'Currency code of the bank account' })
      .exactOptional(),
    statements: z
      .array(StatementResponseSchema)
      .meta({
        description: 'List of bank statements and linked accounting data for the requested period',
      })
      .exactOptional(),
  })
  .meta({ ref: 'BankStatementAccountingResponse' })

export type BankStatementAccountingResponse = z.infer<typeof BankStatementAccountingResponseSchema>

export const RequiredHeaderParamsSchema = resolver(z.string())

export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description: 'For more information',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://login.xero.com/identity/connect/authorize',
      tokenUrl: 'https://identity.xero.com/connect/token',
      scopes: {
        email: 'Grant read-only access to your email',
        openid: 'Grant read-only access to your open id',
        profile: 'your profile information',
        'finance.statements.read': 'Grant read-only access to finacial statements',
        'finance.cashvalidation.read':
          'Grant read-only access to bank statement and reconcilation data',
        'finance.bankstatementsplus.read':
          'Grant read-only access to bank statements accounting data',
      },
    },
  },
}
