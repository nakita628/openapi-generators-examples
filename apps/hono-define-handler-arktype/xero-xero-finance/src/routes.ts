import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ProblemTypeSchema = type(
  "'NotSet' | 'bank-account-not-found' | 'internal-error' | 'invalid-application' | 'invalid-request' | 'organisation-not-found' | 'organisation-offline' | 'request-timeout' | 'service-unavailable' | 'unauthorized' | 'rate-limit-error'",
)

export type ProblemType = typeof ProblemTypeSchema.infer

export const ProblemSchema = type({
  'type?': ProblemTypeSchema,
  'title?': 'string',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'detail?': 'string',
  '+': 'reject',
})

export type Problem = typeof ProblemSchema.infer

export const DataSourceResponseSchema = type({
  'directBankFeed?': type('number').describe(
    'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.   This gives an indication on the certainty of correctness of the data.',
  ),
  'fileUpload?': type('number').describe(
    'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data.',
  ),
  'manual?': type('number').describe(
    'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data.',
  ),
  'directBankFeedPos?': type('number').describe(
    'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.  This gives an indication on the certainty of correctness of the data.  Only positive transactions are included.',
  ),
  'fileUploadPos?': type('number').describe(
    'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data. Only positive transactions are included.',
  ),
  'manualPos?': type('number').describe(
    'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data. Only positive transactions are included.',
  ),
  'directBankFeedNeg?': type('number').describe(
    'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
  ),
  'fileUploadNeg?': type('number').describe(
    'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
  ),
  'manualNeg?': type('number').describe(
    'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
  ),
  'otherPos?': type('number').describe(
    'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.  Only positive transactions are included.',
  ),
  'otherNeg?': type('number').describe(
    'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
  ),
  'other?': type('number').describe(
    'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.',
  ),
  '+': 'reject',
})

export type DataSourceResponse = typeof DataSourceResponseSchema.infer

export const StatementLinesResponseSchema = type({
  'unreconciledAmountPos?': type('number').describe(
    'Sum of the amounts of all statement lines where both the reconciled flag is set to FALSE, and the amount is positive.',
  ),
  'unreconciledAmountNeg?': type('number').describe(
    'Sum of the amounts of all statement lines where both the reconciled flag is set to FALSE, and the amount is negative.',
  ),
  'unreconciledLines?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Count of all statement lines where the reconciled flag is set to FALSE.'),
  'avgDaysUnreconciledPos?': type('number').describe(
    'Sum-product of age of statement line in days multiplied by transaction amount, divided by the sum of transaction amount - in for those statement lines in which the reconciled flag is set to FALSE, and the amount is positive. Provides an indication of the age of unreconciled transactions.',
  ),
  'avgDaysUnreconciledNeg?': type('number').describe(
    'Sum-product of age of statement line in days multiplied by transaction amount, divided by the sum of transaction amount - in for those statement lines in which the reconciled flag is set to FALSE, and the amount is negative. Provides an indication of the age of unreconciled transactions.',
  ),
  'earliestUnreconciledTransaction?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'UTC Date which is the earliest transaction date of a statement line for which the reconciled flag is set to FALSE.  This date is represented in ISO 8601 format.',
  ),
  'latestUnreconciledTransaction?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'UTC Date which is the latest transaction date of a statement line for which the reconciled flag is set to FALSE.  This date is represented in ISO 8601 format.',
  ),
  'deletedAmount?': type('number').describe(
    'Sum of the amounts of all deleted statement lines.  Transactions may be deleted due to duplication or otherwise.',
  ),
  'totalAmount?': type('number').describe(
    'Sum of the amounts of all statement lines.  This is used as a metric of comparison to the unreconciled figures above.',
  ),
  'dataSource?': DataSourceResponseSchema,
  'earliestReconciledTransaction?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'UTC Date which is the earliest transaction date of a statement line for which the reconciled flag is set to TRUE.  This date is represented in ISO 8601 format.',
  ),
  'latestReconciledTransaction?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'UTC Date which is the latest transaction date of a statement line for which the reconciled flag is set to TRUE.  This date is represented in ISO 8601 format.',
  ),
  'reconciledAmountPos?': type('number').describe(
    'Sum of the amounts of all statement lines where both the reconciled flag is set to TRUE, and the amount is positive.',
  ),
  'reconciledAmountNeg?': type('number').describe(
    'Sum of the amounts of all statement lines where both the reconciled flag is set to TRUE, and the amount is negative.',
  ),
  'reconciledLines?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Count of all statement lines where the reconciled flag is set to TRUE',
  ),
  'totalAmountPos?': type('number').describe(
    'Sum of the amounts of all statement lines where the amount is positive',
  ),
  'totalAmountNeg?': type('number').describe(
    'Sum of the amounts of all statement lines where the amount is negative.',
  ),
  '+': 'reject',
})

export type StatementLinesResponse = typeof StatementLinesResponseSchema.infer

export const CurrentStatementResponseSchema = type({
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Looking at the most recent bank statement, this field indicates the first date which transactions on this statement pertain to. This date is represented in ISO 8601 format.',
  ),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Looking at the most recent bank statement, this field indicates the last date which transactions on this statement pertain to. This date is represented in ISO 8601 format.',
  ),
  'startBalance?': type('number').describe(
    'Looking at the most recent bank statement, this field indicates the balance before the transactions on the statement are applied (note, this is not always populated by the bank in every single instance (~10%)).',
  ),
  'endBalance?': type('number').describe(
    'Looking at the most recent bank statement, this field indicates the balance after the transactions on the statement are applied (note, this is not always populated by the bank in every single instance (~10%)).',
  ),
  'importedDateTimeUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Looking at the most recent bank statement, this field indicates when the document was imported into Xero.  This date is represented in ISO 8601 format.',
  ),
  'importSourceType?': type('string').describe(
    'Looking at the most recent bank statement, this field indicates the source of the data (direct bank feed, file upload, or manual keying).',
  ),
  '+': 'reject',
})

export type CurrentStatementResponse = typeof CurrentStatementResponseSchema.infer

export const BankStatementResponseSchema = type({
  'statementLines?': StatementLinesResponseSchema,
  'currentStatement?': CurrentStatementResponseSchema,
  '+': 'reject',
})

export type BankStatementResponse = typeof BankStatementResponseSchema.infer

export const CashAccountResponseSchema = type({
  'unreconciledAmountPos?': type('number').describe(
    'Total value of transactions in the journals which are not reconciled to bank statement lines, and have a positive (debit) value.',
  ),
  'unreconciledAmountNeg?': type('number').describe(
    'Total value of transactions in the journals which are not reconciled to bank statement lines, and have a negative (credit) value.',
  ),
  'startingBalance?': type('number').describe(
    'Starting (or historic) balance from the journals (manually keyed in by users on account creation - unverified).',
  ),
  'accountBalance?': type('number').describe(
    'Current cash at bank accounting value from the journals.',
  ),
  'balanceCurrency?': type('string').describe(
    'Currency which the cashAccount transactions relate to.',
  ),
  '+': 'reject',
})

export type CashAccountResponse = typeof CashAccountResponseSchema.infer

export const StatementBalanceResponseSchema = type({
  'value?': type('number').describe(
    'Total closing balance of the account. This includes both reconciled and unreconciled bank statement lines. The closing balance will always be represented as a positive number, with it’s debit/credit status defined in the statementBalanceDebitCredit field.',
  ),
  'type?': type('string').describe(
    'The DEBIT or CREDIT status of the account. Cash accounts in credit have a negative balance.',
  ),
  '+': 'reject',
})

export type StatementBalanceResponse = typeof StatementBalanceResponseSchema.infer

export const CashValidationResponseSchema = type({
  'accountId?': type('string.uuid').describe('The Xero identifier for an account'),
  'statementBalance?': StatementBalanceResponseSchema,
  'statementBalanceDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'UTC Date when the last bank statement item was entered into Xero. This date is represented in ISO 8601 format.',
  ),
  'bankStatement?': BankStatementResponseSchema,
  'cashAccount?': CashAccountResponseSchema,
  '+': 'reject',
})

export type CashValidationResponse = typeof CashValidationResponseSchema.infer

export const BalanceSheetAccountDetailSchema = type({
  'code?': type('string').describe('Accounting code'),
  'accountID?': type('string.uuid').describe('ID of the account'),
  'name?': type('string').describe('Account name'),
  'reportingCode?': type('string').describe('Reporting code'),
  'total?': type('number').describe('Total movement on this account'),
  '+': 'reject',
})

export type BalanceSheetAccountDetail = typeof BalanceSheetAccountDetailSchema.infer

export const BalanceSheetAccountTypeSchema = type({
  'accountType?': type('string').describe(
    "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
  ),
  'accounts?': type(BalanceSheetAccountDetailSchema)
    .array()
    .describe(
      'A list of all accounts of this type. Refer to the Account section below for each account element detail.',
    ),
  'total?': type('number').describe('Total value of all the accounts in this type'),
  '+': 'reject',
})

export type BalanceSheetAccountType = typeof BalanceSheetAccountTypeSchema.infer

export const BalanceSheetAccountGroupSchema = type({
  'accountTypes?': type(BalanceSheetAccountTypeSchema).array(),
  'total?': type('number').describe('Total value of all the accounts in this type'),
  '+': 'reject',
})

export type BalanceSheetAccountGroup = typeof BalanceSheetAccountGroupSchema.infer

export const BalanceSheetResponseSchema = type({
  'balanceDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Balance date of the report'),
  'asset?': BalanceSheetAccountGroupSchema,
  'liability?': BalanceSheetAccountGroupSchema,
  'equity?': BalanceSheetAccountGroupSchema,
  '+': 'reject',
})

export type BalanceSheetResponse = typeof BalanceSheetResponseSchema.infer

export const CashBalanceSchema = type({
  'openingCashBalance?': type('number').describe('Opening balance of cash and cash equivalents'),
  'closingCashBalance?': type('number').describe('Closing balance of cash and cash equivalents'),
  'netCashMovement?': type('number').describe(
    'Net movement of cash and cash equivalents for the period',
  ),
  '+': 'reject',
})

export type CashBalance = typeof CashBalanceSchema.infer

export const CashflowAccountSchema = type({
  'accountId?': type('string.uuid').describe('ID of the account'),
  'accountType?': type('string').describe(
    "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
  ),
  'accountClass?': type('string').describe(
    "The class of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountClassTypes'>Account Class Types</a>",
  ),
  'code?': type('string').describe('Account code'),
  'name?': type('string').describe('Account name'),
  'reportingCode?': type('string').describe('Reporting code used for cash flow classification'),
  'total?': type('number').describe('Total amount for the account'),
  '+': 'reject',
})

export type CashflowAccount = typeof CashflowAccountSchema.infer

export const CashflowTypeSchema = type({
  'name?': type('string').describe('Name of the activity'),
  'total?': type('number').describe('Total value of the activity'),
  'accounts?': type(CashflowAccountSchema)
    .array()
    .describe('List of the accounts in this activity'),
  '+': 'reject',
})

export type CashflowType = typeof CashflowTypeSchema.infer

export const CashflowActivitySchema = type({
  'name?': type('string').describe(
    'Name of the cashflow activity type. It will be either Operating Activities, Investing Activities or Financing Activities',
  ),
  'total?': type('number').describe('Total value of the activity type'),
  'cashflowTypes?': type(CashflowTypeSchema).array(),
  '+': 'reject',
})

export type CashflowActivity = typeof CashflowActivitySchema.infer

export const CashflowResponseSchema = type({
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Start date of the report'),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('End date of the report'),
  'cashBalance?': CashBalanceSchema,
  'cashflowActivities?': type(CashflowActivitySchema)
    .array()
    .describe('Break down of cash and cash equivalents for the period'),
  '+': 'reject',
})

export type CashflowResponse = typeof CashflowResponseSchema.infer

export const PnlAccountSchema = type({
  'accountID?': type('string.uuid').describe('ID of the account'),
  'accountType?': type('string').describe(
    "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
  ),
  'code?': type('string').describe('Account code'),
  'name?': type('string').describe('Account name'),
  'reportingCode?': type('string').describe('Reporting code (Shown if set)'),
  'total?': type('number').describe('Total movement on this account'),
  '+': 'reject',
})

export type PnlAccount = typeof PnlAccountSchema.infer

export const PnlAccountTypeSchema = type({
  'total?': type('number').describe('Total movement on this account type'),
  'title?': type('string').describe(
    'Name of this account type, it will be either Trading Income or Other Income for Revenue section / Direct Cost or Operating Expenses for Expense section',
  ),
  'accounts?': type(PnlAccountSchema)
    .array()
    .describe(
      'A list of the movement on each account detail during the query period. Refer to the account detail element below',
    ),
  '+': 'reject',
})

export type PnlAccountType = typeof PnlAccountTypeSchema.infer

export const PnlAccountClassSchema = type({
  'total?': type('number').describe('Total revenue/expense value'),
  'accountTypes?': type(PnlAccountTypeSchema)
    .array()
    .describe(
      'Contains trading income and other income for revenue section / operating expenses and direct cost for expense section if the data is available for each section. Refer to the account type element below',
    ),
  '+': 'reject',
})

export type PnlAccountClass = typeof PnlAccountClassSchema.infer

export const ProfitAndLossResponseSchema = type({
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Start date of the report'),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('End date of the report'),
  'netProfitLoss?': type('number').describe('Net profit loss value'),
  'revenue?': PnlAccountClassSchema,
  'expense?': PnlAccountClassSchema,
  '+': 'reject',
})

export type ProfitAndLossResponse = typeof ProfitAndLossResponseSchema.infer

export const TrialBalanceEntrySchema = type({
  'value?': type('number').describe('Net movement or net balance in the account'),
  'entryType?': type('string').describe(
    'Sign (Debit/Credit) of the movement of balance in the account',
  ),
  '+': 'reject',
})

export type TrialBalanceEntry = typeof TrialBalanceEntrySchema.infer

export const TrialBalanceMovementSchema = type({
  'debits?': type('number').describe('Debit amount'),
  'credits?': type('number').describe('Credit amount'),
  'movement?': TrialBalanceEntrySchema,
  'signedMovement?': type('number').describe(
    'Value of movement. Expense and Asset accounts code debits as positive. Revenue, Liability, and Equity accounts code debits as negative',
  ),
  '+': 'reject',
})

export type TrialBalanceMovement = typeof TrialBalanceMovementSchema.infer

export const TrialBalanceAccountSchema = type({
  'accountId?': type('string.uuid').describe('ID of the account'),
  'accountType?': type('string').describe(
    "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
  ),
  'accountCode?': type('string').describe(
    'Customer defined alpha numeric account code e.g 200 or SALES',
  ),
  'accountClass?': type('string').describe(
    "The class of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountClassTypes'>Account Class Types</a>",
  ),
  'status?': type('string').describe(
    "Accounts with a status of ACTIVE can be updated to ARCHIVED. See <a href='https://developer.xero.com/documentation/api/types#AccountStatusCodes'>Account Status Codes</a>",
  ),
  'reportingCode?': type('string').describe('Reporting code (Shown if set)'),
  'accountName?': type('string').describe('Name of the account'),
  'balance?': TrialBalanceEntrySchema,
  'signedBalance?': type('number').describe(
    'Value of balance. Expense and Asset accounts code debits as positive. Revenue, Liability, and Equity accounts code debits as negative',
  ),
  'accountMovement?': TrialBalanceMovementSchema,
  '+': 'reject',
})

export type TrialBalanceAccount = typeof TrialBalanceAccountSchema.infer

export const TrialBalanceResponseSchema = type({
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Start date of the report'),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('End date of the report'),
  'accounts?': type(TrialBalanceAccountSchema)
    .array()
    .describe('Refer to the accounts section below'),
  '+': 'reject',
})

export type TrialBalanceResponse = typeof TrialBalanceResponseSchema.infer

export const TotalDetailSchema = type({
  'totalPaid?': type('number').describe('Total paid invoice and cash value within the period.'),
  'totalOutstanding?': type('number').describe(
    'Total outstanding invoice value within the period.',
  ),
  'totalCreditedUnApplied?': type('number').describe(
    'Total unapplied credited value within the period.',
  ),
  '+': 'reject',
})

export type TotalDetail = typeof TotalDetailSchema.infer

export const TotalOtherSchema = type({
  'totalOutstandingAged?': type('number').describe(
    'Total outstanding invoice value within the period where the invoices are more than 90 days old',
  ),
  'totalVoided?': type('number').describe('Total voided value.'),
  'totalCredited?': type('number').describe('Total credited value.'),
  '+': 'reject',
})

export type TotalOther = typeof TotalOtherSchema.infer

export const ContactTotalDetailSchema = type({
  'totalPaid?': type('number').describe(
    'Total paid invoice and cash value for the contact within the period.',
  ),
  'totalOutstanding?': type('number').describe(
    'Total outstanding invoice value for the contact within the period.',
  ),
  'totalCreditedUnApplied?': type('number').describe(
    'Total unapplied credited value for the contact within the period.',
  ),
  '+': 'reject',
})

export type ContactTotalDetail = typeof ContactTotalDetailSchema.infer

export const ContactTotalOtherSchema = type({
  'totalOutstandingAged?': type('number').describe(
    'Total outstanding invoice value for the contact within the period where the invoices are more than 90 days old',
  ),
  'totalVoided?': type('number').describe('Total voided value for the contact.'),
  'totalCredited?': type('number').describe('Total credited value for the contact.'),
  'transactionCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of transactions for the contact.'),
  '+': 'reject',
})

export type ContactTotalOther = typeof ContactTotalOtherSchema.infer

export const ContactDetailSchema = type({
  'contactId?': type('string.uuid').describe(
    'ID of the contact associated with the transactions.\r\n\r\nTransactions with no contact will be grouped under the special ID: 86793108-198C-46D8-90A3-43C1D12686CE.\r\n\r\nTransactions that are receive or spend bank transfers will be grouped under the special ID: 207322B3-6A58-4BE7-80F1-430123914AD6',
  ),
  'name?': type('string').describe(
    'Name of the contact associated with the transactions.\r\n\r\nIf no contact is associated with the transactions this will appear as “None Provided”,\r\n\r\nFor receive or spend bank transfer transactions, this will appear as “Bank Transfer”.',
  ),
  'total?': type('number').describe('Total value for the contact'),
  'totalDetail?': ContactTotalDetailSchema,
  'totalOther?': ContactTotalOtherSchema,
  'accountCodes?': type('string[]').describe('A list of account codes involved in transactions.'),
  '+': 'reject',
})

export type ContactDetail = typeof ContactDetailSchema.infer

export const ManualJournalTotalSchema = type({
  'total?': type('number').describe('Total value of manual journals.'),
  '+': 'reject',
})

export type ManualJournalTotal = typeof ManualJournalTotalSchema.infer

export const IncomeByContactResponseSchema = type({
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Start date of the report'),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('End date of the report'),
  'total?': type('number').describe('Total value'),
  'totalDetail?': TotalDetailSchema,
  'totalOther?': TotalOtherSchema,
  'contacts?': type(ContactDetailSchema).array(),
  'manualJournals?': ManualJournalTotalSchema,
  '+': 'reject',
})

export type IncomeByContactResponse = typeof IncomeByContactResponseSchema.infer

export const ContactResponseSchema = type({
  'contactId?': type('string.uuid').describe('Xero Identifier of contact'),
  'contactName?': type('string').describe('Full name of contact/organisation'),
  '+': 'reject',
})

export type ContactResponse = typeof ContactResponseSchema.infer

export const LineItemResponseSchema = type({
  'accountId?': type('string.uuid').describe('Xero Identifier of account'),
  'reportingCode?': type('string').describe('Shown if set'),
  'lineAmount?': type('number').describe('Amount of line item'),
  'accountType?': type('string').describe('Account type'),
  '+': 'reject',
})

export type LineItemResponse = typeof LineItemResponseSchema.infer

export const InvoiceResponseSchema = type({
  'invoiceId?': type('string.uuid').describe('Xero Identifier of invoice'),
  'contact?': ContactResponseSchema,
  'total?': type('number').describe(
    'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
  ),
  'lineItems?': type(LineItemResponseSchema).array().describe('Not included in summary mode'),
  '+': 'reject',
})

export type InvoiceResponse = typeof InvoiceResponseSchema.infer

export const CreditNoteResponseSchema = type({
  'creditNoteId?': type('string.uuid').describe('Xero Identifier of credit note'),
  'contact?': ContactResponseSchema,
  'total?': type('number').describe(
    'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
  ),
  'lineItems?': type(LineItemResponseSchema).array().describe('Not included in summary mode'),
  '+': 'reject',
})

export type CreditNoteResponse = typeof CreditNoteResponseSchema.infer

export const PrepaymentResponseSchema = type({
  'prepaymentId?': type('string.uuid').describe('Xero Identifier of prepayment'),
  'contact?': ContactResponseSchema,
  'total?': type('number').describe(
    'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
  ),
  'lineItems?': type(LineItemResponseSchema).array().describe('Not included in summary mode'),
  '+': 'reject',
})

export type PrepaymentResponse = typeof PrepaymentResponseSchema.infer

export const OverpaymentResponseSchema = type({
  'overpaymentId?': type('string.uuid').describe('Xero Identifier of overpayment'),
  'contact?': ContactResponseSchema,
  'total?': type('number').describe(
    'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
  ),
  'lineItems?': type(LineItemResponseSchema).array().describe('Not included in summary mode'),
  '+': 'reject',
})

export type OverpaymentResponse = typeof OverpaymentResponseSchema.infer

export const PaymentResponseSchema = type({
  'paymentId?': type('string.uuid').describe('Xero Identifier of payment'),
  'batchPaymentId?': type('string.uuid').describe(
    'Xero Identifier of batch payment. Present if the payment was created as part of a batch.',
  ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'),
  'amount?': type('number').describe('The amount of the payment'),
  'bankAmount?': type('number').describe('The bank amount of the payment'),
  'currencyRate?': type('number').describe(
    'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
  ),
  'invoice?': InvoiceResponseSchema,
  'creditNote?': CreditNoteResponseSchema,
  'prepayment?': PrepaymentResponseSchema,
  'overpayment?': OverpaymentResponseSchema,
  '+': 'reject',
})

export type PaymentResponse = typeof PaymentResponseSchema.infer

export const BankTransactionResponseSchema = type({
  'bankTransactionId?': type('string.uuid').describe('Xero Identifier of transaction'),
  'batchPaymentId?': type('string.uuid').describe(
    'Xero Identifier of batch payment. Present if the transaction is part of a batch.',
  ),
  'contact?': ContactResponseSchema,
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date of transaction - YYYY-MM-DD'),
  'amount?': type('number').describe('Amount of transaction'),
  'lineItems?': type(LineItemResponseSchema)
    .array()
    .describe(
      'The LineItems element can contain any number of individual LineItem sub-elements. Not included in summary mode',
    ),
  '+': 'reject',
})

export type BankTransactionResponse = typeof BankTransactionResponseSchema.infer

export const StatementLineResponseSchema = type({
  'statementLineId?': type('string.uuid').describe('Xero Identifier of statement line'),
  'postedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date of when statement line was posted'),
  'payee?': type('string').describe('Payee description of statement line'),
  'reference?': type('string').describe('Reference description of statement line'),
  'notes?': type('string').describe('Notes description of statement line'),
  'chequeNo?': type('string').describe('Cheque number of statement line'),
  'amount?': type('number').describe('Amount of statement line'),
  'transactionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Transaction date of statement line'),
  'type?': type('string').describe('Type of statement line'),
  'isReconciled?': type('boolean').describe('Boolean to show if statement line is reconciled'),
  'isDuplicate?': type('boolean').describe('Boolean to show if statement line is duplicate'),
  'isDeleted?': type('boolean').describe('Boolean to show if statement line is deleted'),
  'payments?': type(PaymentResponseSchema)
    .array()
    .describe('List of payments associated with reconciled statement lines'),
  'bankTransactions?': type(BankTransactionResponseSchema)
    .array()
    .describe('List of bank transactions associated with reconciled statement lines'),
  '+': 'reject',
})

export type StatementLineResponse = typeof StatementLineResponseSchema.infer

export const StatementResponseSchema = type({
  'statementId?': type('string.uuid').describe('Xero Identifier of statement'),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Start date of statement'),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('End date of statement'),
  'importedDateTimeUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Utc date time of when the statement was imported in Xero'),
  'importSource?': type('string').describe(
    'Identifies where the statement data in Xero was sourced, 1) direct bank feed, automatically loaded from the bank (eg STMTIMPORTSRC/CBAFEED); 2) indirect bank feed, automatically loaded from a 3rd party provider (eg STMTIMPORTSRC/YODLEE); 3) manually uploaded bank feed (eg STMTIMPORTSRC/CSV) or 4) manually entered statement data (STMTIMPORTSRC/MANUAL).',
  ),
  'startBalance?': type('number').describe(
    'Opening balance sourced from imported bank statements (if supplied). Note, for manually uploaded statements, this balance is also manual and usually not supplied. Where not supplied, the value will be 0.',
  ),
  'endBalance?': type('number').describe(
    'Closing balance sourced from imported bank statements (if supplied). Note, for manually uploaded statements, this balance is also manual and usually not supplied. Where not supplied, the value will be 0.',
  ),
  'indicativeStartBalance?': type('number').describe(
    "Opening statement balance calculated in Xero (= bank account conversion balance plus sum of imported bank statement lines). Note: If indicative statement balance doesn't match imported statement balance for the same date, either the conversion (opening at inception) balance in Xero is wrong or there's an error in the bank statement lines in Xero. Ref: https://central.xero.com/s/article/Compare-the-statement-balance-in-Xero-to-your-actual-bank-balance?userregion=true\n",
  ),
  'indicativeEndBalance?': type('number').describe(
    "Closing statement balance calculated in Xero (= bank account conversion balance plus sum of imported bank statement lines). Note: If indicative statement balance doesn't match imported statement balance for the same date, either the conversion (opening at inception) balance in Xero is wrong or there's an error in the bank statement lines in Xero. Ref: https://central.xero.com/s/article/Compare-the-statement-balance-in-Xero-to-your-actual-bank-balance?userregion=true \n",
  ),
  'statementLines?': type(StatementLineResponseSchema).array().describe('List of statement lines'),
  '+': 'reject',
})

export type StatementResponse = typeof StatementResponseSchema.infer

export const BankStatementAccountingResponseSchema = type({
  'bankAccountId?': type('string.uuid').describe('Xero Identifier of bank account'),
  'bankAccountName?': type('string').describe('Name of bank account'),
  'bankAccountCurrencyCode?': type('string').describe('Currency code of the bank account'),
  'statements?': type(StatementResponseSchema)
    .array()
    .describe('List of bank statements and linked accounting data for the requested period'),
  '+': 'reject',
})

export type BankStatementAccountingResponse = typeof BankStatementAccountingResponseSchema.infer

export const RequiredHeaderParamsSchema = type('string')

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

export const getCashValidationHandler = defineHandler({
  query: {
    '~standard': type({
      'balanceDate?': 'string',
      'asAtSystemDate?': 'string',
      'beginDate?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': type(CashValidationResponseSchema).array()['~standard'] },
})

export const getFinancialStatementsBalanceSheetHandler = defineHandler({
  query: { '~standard': type({ 'balanceDate?': 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': BalanceSheetResponseSchema['~standard'] },
})

export const getFinancialStatementsCashflowHandler = defineHandler({
  query: { '~standard': type({ 'startDate?': 'string', 'endDate?': 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': CashflowResponseSchema['~standard'] },
})

export const getFinancialStatementsProfitAndLossHandler = defineHandler({
  query: { '~standard': type({ 'startDate?': 'string', 'endDate?': 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ProfitAndLossResponseSchema['~standard'] },
})

export const getFinancialStatementsTrialBalanceHandler = defineHandler({
  query: { '~standard': type({ 'endDate?': 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TrialBalanceResponseSchema['~standard'] },
})

export const getFinancialStatementsContactsRevenueHandler = defineHandler({
  query: {
    '~standard': type({
      'contactIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'includeManualJournals?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'startDate?': 'string',
      'endDate?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': IncomeByContactResponseSchema['~standard'] },
})

export const getFinancialStatementsContactsExpenseHandler = defineHandler({
  query: {
    '~standard': type({
      'contactIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'includeManualJournals?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'startDate?': 'string',
      'endDate?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': IncomeByContactResponseSchema['~standard'] },
})

export const getBankStatementsPlusStatementsHandler = defineHandler({
  query: {
    '~standard': type({
      BankAccountID: 'string.uuid',
      FromDate: 'string',
      ToDate: 'string',
      'SummaryOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': BankStatementAccountingResponseSchema['~standard'] },
})
