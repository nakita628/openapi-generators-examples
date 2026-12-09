import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ProblemTypeSchema = v.picklist([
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

export type ProblemType = v.InferOutput<typeof ProblemTypeSchema>

export const ProblemSchema = v.partial(
  v.strictObject({
    type: ProblemTypeSchema,
    title: v.string(),
    status: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    detail: v.string(),
  }),
)

export type Problem = v.InferOutput<typeof ProblemSchema>

export const DataSourceResponseSchema = v.partial(
  v.strictObject({
    directBankFeed: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.   This gives an indication on the certainty of correctness of the data.',
      ),
    ),
    fileUpload: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data.',
      ),
    ),
    manual: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data.',
      ),
    ),
    directBankFeedPos: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.  This gives an indication on the certainty of correctness of the data.  Only positive transactions are included.',
      ),
    ),
    fileUploadPos: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data. Only positive transactions are included.',
      ),
    ),
    manualPos: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data. Only positive transactions are included.',
      ),
    ),
    directBankFeedNeg: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      ),
    ),
    fileUploadNeg: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      ),
    ),
    manualNeg: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      ),
    ),
    otherPos: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.  Only positive transactions are included.',
      ),
    ),
    otherNeg: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      ),
    ),
    other: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.',
      ),
    ),
  }),
)

export type DataSourceResponse = v.InferOutput<typeof DataSourceResponseSchema>

export const StatementLinesResponseSchema = v.partial(
  v.strictObject({
    unreconciledAmountPos: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all statement lines where both the reconciled flag is set to FALSE, and the amount is positive.',
      ),
    ),
    unreconciledAmountNeg: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all statement lines where both the reconciled flag is set to FALSE, and the amount is negative.',
      ),
    ),
    unreconciledLines: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Count of all statement lines where the reconciled flag is set to FALSE.'),
    ),
    avgDaysUnreconciledPos: v.pipe(
      v.number(),
      v.description(
        'Sum-product of age of statement line in days multiplied by transaction amount, divided by the sum of transaction amount - in for those statement lines in which the reconciled flag is set to FALSE, and the amount is positive. Provides an indication of the age of unreconciled transactions.',
      ),
    ),
    avgDaysUnreconciledNeg: v.pipe(
      v.number(),
      v.description(
        'Sum-product of age of statement line in days multiplied by transaction amount, divided by the sum of transaction amount - in for those statement lines in which the reconciled flag is set to FALSE, and the amount is negative. Provides an indication of the age of unreconciled transactions.',
      ),
    ),
    earliestUnreconciledTransaction: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'UTC Date which is the earliest transaction date of a statement line for which the reconciled flag is set to FALSE.  This date is represented in ISO 8601 format.',
      ),
    ),
    latestUnreconciledTransaction: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'UTC Date which is the latest transaction date of a statement line for which the reconciled flag is set to FALSE.  This date is represented in ISO 8601 format.',
      ),
    ),
    deletedAmount: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all deleted statement lines.  Transactions may be deleted due to duplication or otherwise.',
      ),
    ),
    totalAmount: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all statement lines.  This is used as a metric of comparison to the unreconciled figures above.',
      ),
    ),
    dataSource: DataSourceResponseSchema,
    earliestReconciledTransaction: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'UTC Date which is the earliest transaction date of a statement line for which the reconciled flag is set to TRUE.  This date is represented in ISO 8601 format.',
      ),
    ),
    latestReconciledTransaction: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'UTC Date which is the latest transaction date of a statement line for which the reconciled flag is set to TRUE.  This date is represented in ISO 8601 format.',
      ),
    ),
    reconciledAmountPos: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all statement lines where both the reconciled flag is set to TRUE, and the amount is positive.',
      ),
    ),
    reconciledAmountNeg: v.pipe(
      v.number(),
      v.description(
        'Sum of the amounts of all statement lines where both the reconciled flag is set to TRUE, and the amount is negative.',
      ),
    ),
    reconciledLines: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Count of all statement lines where the reconciled flag is set to TRUE'),
    ),
    totalAmountPos: v.pipe(
      v.number(),
      v.description('Sum of the amounts of all statement lines where the amount is positive'),
    ),
    totalAmountNeg: v.pipe(
      v.number(),
      v.description('Sum of the amounts of all statement lines where the amount is negative.'),
    ),
  }),
)

export type StatementLinesResponse = v.InferOutput<typeof StatementLinesResponseSchema>

export const CurrentStatementResponseSchema = v.partial(
  v.strictObject({
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'Looking at the most recent bank statement, this field indicates the first date which transactions on this statement pertain to. This date is represented in ISO 8601 format.',
      ),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'Looking at the most recent bank statement, this field indicates the last date which transactions on this statement pertain to. This date is represented in ISO 8601 format.',
      ),
    ),
    startBalance: v.pipe(
      v.number(),
      v.description(
        'Looking at the most recent bank statement, this field indicates the balance before the transactions on the statement are applied (note, this is not always populated by the bank in every single instance (~10%)).',
      ),
    ),
    endBalance: v.pipe(
      v.number(),
      v.description(
        'Looking at the most recent bank statement, this field indicates the balance after the transactions on the statement are applied (note, this is not always populated by the bank in every single instance (~10%)).',
      ),
    ),
    importedDateTimeUtc: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Looking at the most recent bank statement, this field indicates when the document was imported into Xero.  This date is represented in ISO 8601 format.',
      ),
    ),
    importSourceType: v.pipe(
      v.string(),
      v.description(
        'Looking at the most recent bank statement, this field indicates the source of the data (direct bank feed, file upload, or manual keying).',
      ),
    ),
  }),
)

export type CurrentStatementResponse = v.InferOutput<typeof CurrentStatementResponseSchema>

export const BankStatementResponseSchema = v.partial(
  v.strictObject({
    statementLines: StatementLinesResponseSchema,
    currentStatement: CurrentStatementResponseSchema,
  }),
)

export type BankStatementResponse = v.InferOutput<typeof BankStatementResponseSchema>

export const CashAccountResponseSchema = v.partial(
  v.strictObject({
    unreconciledAmountPos: v.pipe(
      v.number(),
      v.description(
        'Total value of transactions in the journals which are not reconciled to bank statement lines, and have a positive (debit) value.',
      ),
    ),
    unreconciledAmountNeg: v.pipe(
      v.number(),
      v.description(
        'Total value of transactions in the journals which are not reconciled to bank statement lines, and have a negative (credit) value.',
      ),
    ),
    startingBalance: v.pipe(
      v.number(),
      v.description(
        'Starting (or historic) balance from the journals (manually keyed in by users on account creation - unverified).',
      ),
    ),
    accountBalance: v.pipe(
      v.number(),
      v.description('Current cash at bank accounting value from the journals.'),
    ),
    balanceCurrency: v.pipe(
      v.string(),
      v.description('Currency which the cashAccount transactions relate to.'),
    ),
  }),
)

export type CashAccountResponse = v.InferOutput<typeof CashAccountResponseSchema>

export const StatementBalanceResponseSchema = v.partial(
  v.strictObject({
    value: v.pipe(
      v.number(),
      v.description(
        'Total closing balance of the account. This includes both reconciled and unreconciled bank statement lines. The closing balance will always be represented as a positive number, with it’s debit/credit status defined in the statementBalanceDebitCredit field.',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The DEBIT or CREDIT status of the account. Cash accounts in credit have a negative balance.',
      ),
    ),
  }),
)

export type StatementBalanceResponse = v.InferOutput<typeof StatementBalanceResponseSchema>

export const CashValidationResponseSchema = v.partial(
  v.strictObject({
    accountId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for an account'),
    ),
    statementBalance: StatementBalanceResponseSchema,
    statementBalanceDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'UTC Date when the last bank statement item was entered into Xero. This date is represented in ISO 8601 format.',
      ),
    ),
    bankStatement: BankStatementResponseSchema,
    cashAccount: CashAccountResponseSchema,
  }),
)

export type CashValidationResponse = v.InferOutput<typeof CashValidationResponseSchema>

export const BalanceSheetAccountDetailSchema = v.partial(
  v.strictObject({
    code: v.pipe(v.string(), v.description('Accounting code')),
    accountID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the account'),
    ),
    name: v.pipe(v.string(), v.description('Account name')),
    reportingCode: v.pipe(v.string(), v.description('Reporting code')),
    total: v.pipe(v.number(), v.description('Total movement on this account')),
  }),
)

export type BalanceSheetAccountDetail = v.InferOutput<typeof BalanceSheetAccountDetailSchema>

export const BalanceSheetAccountTypeSchema = v.partial(
  v.strictObject({
    accountType: v.pipe(
      v.string(),
      v.description(
        "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      ),
    ),
    accounts: v.pipe(
      v.array(BalanceSheetAccountDetailSchema),
      v.description(
        'A list of all accounts of this type. Refer to the Account section below for each account element detail.',
      ),
    ),
    total: v.pipe(v.number(), v.description('Total value of all the accounts in this type')),
  }),
)

export type BalanceSheetAccountType = v.InferOutput<typeof BalanceSheetAccountTypeSchema>

export const BalanceSheetAccountGroupSchema = v.partial(
  v.strictObject({
    accountTypes: v.array(BalanceSheetAccountTypeSchema),
    total: v.pipe(v.number(), v.description('Total value of all the accounts in this type')),
  }),
)

export type BalanceSheetAccountGroup = v.InferOutput<typeof BalanceSheetAccountGroupSchema>

export const BalanceSheetResponseSchema = v.partial(
  v.strictObject({
    balanceDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Balance date of the report'),
    ),
    asset: BalanceSheetAccountGroupSchema,
    liability: BalanceSheetAccountGroupSchema,
    equity: BalanceSheetAccountGroupSchema,
  }),
)

export type BalanceSheetResponse = v.InferOutput<typeof BalanceSheetResponseSchema>

export const CashBalanceSchema = v.partial(
  v.strictObject({
    openingCashBalance: v.pipe(
      v.number(),
      v.description('Opening balance of cash and cash equivalents'),
    ),
    closingCashBalance: v.pipe(
      v.number(),
      v.description('Closing balance of cash and cash equivalents'),
    ),
    netCashMovement: v.pipe(
      v.number(),
      v.description('Net movement of cash and cash equivalents for the period'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type CashBalance = v.InferOutput<typeof CashBalanceSchema>

export const CashflowAccountSchema = v.partial(
  v.strictObject({
    accountId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the account'),
    ),
    accountType: v.pipe(
      v.string(),
      v.description(
        "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      ),
    ),
    accountClass: v.pipe(
      v.string(),
      v.description(
        "The class of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountClassTypes'>Account Class Types</a>",
      ),
    ),
    code: v.pipe(v.string(), v.description('Account code')),
    name: v.pipe(v.string(), v.description('Account name')),
    reportingCode: v.pipe(
      v.string(),
      v.description('Reporting code used for cash flow classification'),
    ),
    total: v.pipe(v.number(), v.description('Total amount for the account')),
  }),
)

export type CashflowAccount = v.InferOutput<typeof CashflowAccountSchema>

export const CashflowTypeSchema = v.partial(
  v.strictObject({
    name: v.pipe(v.string(), v.description('Name of the activity')),
    total: v.pipe(v.number(), v.description('Total value of the activity')),
    accounts: v.pipe(
      v.array(CashflowAccountSchema),
      v.description('List of the accounts in this activity'),
    ),
  }),
)

export type CashflowType = v.InferOutput<typeof CashflowTypeSchema>

export const CashflowActivitySchema = v.partial(
  v.strictObject({
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the cashflow activity type. It will be either Operating Activities, Investing Activities or Financing Activities',
      ),
    ),
    total: v.pipe(v.number(), v.description('Total value of the activity type')),
    cashflowTypes: v.array(CashflowTypeSchema),
  }),
)

export type CashflowActivity = v.InferOutput<typeof CashflowActivitySchema>

export const CashflowResponseSchema = v.partial(
  v.strictObject({
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Start date of the report'),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('End date of the report'),
    ),
    cashBalance: CashBalanceSchema,
    cashflowActivities: v.pipe(
      v.array(CashflowActivitySchema),
      v.description('Break down of cash and cash equivalents for the period'),
    ),
  }),
)

export type CashflowResponse = v.InferOutput<typeof CashflowResponseSchema>

export const PnlAccountSchema = v.partial(
  v.strictObject({
    accountID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the account'),
    ),
    accountType: v.pipe(
      v.string(),
      v.description(
        "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      ),
    ),
    code: v.pipe(v.string(), v.description('Account code')),
    name: v.pipe(v.string(), v.description('Account name')),
    reportingCode: v.pipe(v.string(), v.description('Reporting code (Shown if set)')),
    total: v.pipe(v.number(), v.description('Total movement on this account')),
  }),
)

export type PnlAccount = v.InferOutput<typeof PnlAccountSchema>

export const PnlAccountTypeSchema = v.partial(
  v.strictObject({
    total: v.pipe(v.number(), v.description('Total movement on this account type')),
    title: v.pipe(
      v.string(),
      v.description(
        'Name of this account type, it will be either Trading Income or Other Income for Revenue section / Direct Cost or Operating Expenses for Expense section',
      ),
    ),
    accounts: v.pipe(
      v.array(PnlAccountSchema),
      v.description(
        'A list of the movement on each account detail during the query period. Refer to the account detail element below',
      ),
    ),
  }),
)

export type PnlAccountType = v.InferOutput<typeof PnlAccountTypeSchema>

export const PnlAccountClassSchema = v.partial(
  v.strictObject({
    total: v.pipe(v.number(), v.description('Total revenue/expense value')),
    accountTypes: v.pipe(
      v.array(PnlAccountTypeSchema),
      v.description(
        'Contains trading income and other income for revenue section / operating expenses and direct cost for expense section if the data is available for each section. Refer to the account type element below',
      ),
    ),
  }),
)

export type PnlAccountClass = v.InferOutput<typeof PnlAccountClassSchema>

export const ProfitAndLossResponseSchema = v.partial(
  v.strictObject({
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Start date of the report'),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('End date of the report'),
    ),
    netProfitLoss: v.pipe(v.number(), v.description('Net profit loss value')),
    revenue: PnlAccountClassSchema,
    expense: PnlAccountClassSchema,
  }),
)

export type ProfitAndLossResponse = v.InferOutput<typeof ProfitAndLossResponseSchema>

export const TrialBalanceEntrySchema = v.partial(
  v.strictObject({
    value: v.pipe(v.number(), v.description('Net movement or net balance in the account')),
    entryType: v.pipe(
      v.string(),
      v.description('Sign (Debit/Credit) of the movement of balance in the account'),
    ),
  }),
)

export type TrialBalanceEntry = v.InferOutput<typeof TrialBalanceEntrySchema>

export const TrialBalanceMovementSchema = v.partial(
  v.strictObject({
    debits: v.pipe(v.number(), v.description('Debit amount')),
    credits: v.pipe(v.number(), v.description('Credit amount')),
    movement: TrialBalanceEntrySchema,
    signedMovement: v.pipe(
      v.number(),
      v.description(
        'Value of movement. Expense and Asset accounts code debits as positive. Revenue, Liability, and Equity accounts code debits as negative',
      ),
    ),
  }),
)

export type TrialBalanceMovement = v.InferOutput<typeof TrialBalanceMovementSchema>

export const TrialBalanceAccountSchema = v.partial(
  v.strictObject({
    accountId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the account'),
    ),
    accountType: v.pipe(
      v.string(),
      v.description(
        "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      ),
    ),
    accountCode: v.pipe(
      v.string(),
      v.description('Customer defined alpha numeric account code e.g 200 or SALES'),
    ),
    accountClass: v.pipe(
      v.string(),
      v.description(
        "The class of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountClassTypes'>Account Class Types</a>",
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        "Accounts with a status of ACTIVE can be updated to ARCHIVED. See <a href='https://developer.xero.com/documentation/api/types#AccountStatusCodes'>Account Status Codes</a>",
      ),
    ),
    reportingCode: v.pipe(v.string(), v.description('Reporting code (Shown if set)')),
    accountName: v.pipe(v.string(), v.description('Name of the account')),
    balance: TrialBalanceEntrySchema,
    signedBalance: v.pipe(
      v.number(),
      v.description(
        'Value of balance. Expense and Asset accounts code debits as positive. Revenue, Liability, and Equity accounts code debits as negative',
      ),
    ),
    accountMovement: TrialBalanceMovementSchema,
  }),
)

export type TrialBalanceAccount = v.InferOutput<typeof TrialBalanceAccountSchema>

export const TrialBalanceResponseSchema = v.partial(
  v.strictObject({
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Start date of the report'),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('End date of the report'),
    ),
    accounts: v.pipe(
      v.array(TrialBalanceAccountSchema),
      v.description('Refer to the accounts section below'),
    ),
  }),
)

export type TrialBalanceResponse = v.InferOutput<typeof TrialBalanceResponseSchema>

export const TotalDetailSchema = v.partial(
  v.strictObject({
    totalPaid: v.pipe(
      v.number(),
      v.description('Total paid invoice and cash value within the period.'),
    ),
    totalOutstanding: v.pipe(
      v.number(),
      v.description('Total outstanding invoice value within the period.'),
    ),
    totalCreditedUnApplied: v.pipe(
      v.number(),
      v.description('Total unapplied credited value within the period.'),
    ),
  }),
)

export type TotalDetail = v.InferOutput<typeof TotalDetailSchema>

export const TotalOtherSchema = v.partial(
  v.strictObject({
    totalOutstandingAged: v.pipe(
      v.number(),
      v.description(
        'Total outstanding invoice value within the period where the invoices are more than 90 days old',
      ),
    ),
    totalVoided: v.pipe(v.number(), v.description('Total voided value.')),
    totalCredited: v.pipe(v.number(), v.description('Total credited value.')),
  }),
)

export type TotalOther = v.InferOutput<typeof TotalOtherSchema>

export const ContactTotalDetailSchema = v.partial(
  v.strictObject({
    totalPaid: v.pipe(
      v.number(),
      v.description('Total paid invoice and cash value for the contact within the period.'),
    ),
    totalOutstanding: v.pipe(
      v.number(),
      v.description('Total outstanding invoice value for the contact within the period.'),
    ),
    totalCreditedUnApplied: v.pipe(
      v.number(),
      v.description('Total unapplied credited value for the contact within the period.'),
    ),
  }),
)

export type ContactTotalDetail = v.InferOutput<typeof ContactTotalDetailSchema>

export const ContactTotalOtherSchema = v.partial(
  v.strictObject({
    totalOutstandingAged: v.pipe(
      v.number(),
      v.description(
        'Total outstanding invoice value for the contact within the period where the invoices are more than 90 days old',
      ),
    ),
    totalVoided: v.pipe(v.number(), v.description('Total voided value for the contact.')),
    totalCredited: v.pipe(v.number(), v.description('Total credited value for the contact.')),
    transactionCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of transactions for the contact.'),
    ),
  }),
)

export type ContactTotalOther = v.InferOutput<typeof ContactTotalOtherSchema>

export const ContactDetailSchema = v.partial(
  v.strictObject({
    contactId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'ID of the contact associated with the transactions.\r\n\r\nTransactions with no contact will be grouped under the special ID: 86793108-198C-46D8-90A3-43C1D12686CE.\r\n\r\nTransactions that are receive or spend bank transfers will be grouped under the special ID: 207322B3-6A58-4BE7-80F1-430123914AD6',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the contact associated with the transactions.\r\n\r\nIf no contact is associated with the transactions this will appear as “None Provided”,\r\n\r\nFor receive or spend bank transfer transactions, this will appear as “Bank Transfer”.',
      ),
    ),
    total: v.pipe(v.number(), v.description('Total value for the contact')),
    totalDetail: ContactTotalDetailSchema,
    totalOther: ContactTotalOtherSchema,
    accountCodes: v.pipe(
      v.array(v.string()),
      v.description('A list of account codes involved in transactions.'),
    ),
  }),
)

export type ContactDetail = v.InferOutput<typeof ContactDetailSchema>

export const ManualJournalTotalSchema = v.partial(
  v.strictObject({ total: v.pipe(v.number(), v.description('Total value of manual journals.')) }),
)

export type ManualJournalTotal = v.InferOutput<typeof ManualJournalTotalSchema>

export const IncomeByContactResponseSchema = v.partial(
  v.strictObject({
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Start date of the report'),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('End date of the report'),
    ),
    total: v.pipe(v.number(), v.description('Total value')),
    totalDetail: TotalDetailSchema,
    totalOther: TotalOtherSchema,
    contacts: v.array(ContactDetailSchema),
    manualJournals: ManualJournalTotalSchema,
  }),
)

export type IncomeByContactResponse = v.InferOutput<typeof IncomeByContactResponseSchema>

export const ContactResponseSchema = v.partial(
  v.strictObject({
    contactId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero Identifier of contact'),
    ),
    contactName: v.pipe(v.string(), v.description('Full name of contact/organisation')),
  }),
)

export type ContactResponse = v.InferOutput<typeof ContactResponseSchema>

export const LineItemResponseSchema = v.partial(
  v.strictObject({
    accountId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero Identifier of account'),
    ),
    reportingCode: v.pipe(v.string(), v.description('Shown if set')),
    lineAmount: v.pipe(v.number(), v.description('Amount of line item')),
    accountType: v.pipe(v.string(), v.description('Account type')),
  }),
)

export type LineItemResponse = v.InferOutput<typeof LineItemResponseSchema>

export const InvoiceResponseSchema = v.partial(
  v.strictObject({
    invoiceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero Identifier of invoice'),
    ),
    contact: ContactResponseSchema,
    total: v.pipe(
      v.number(),
      v.description(
        'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      ),
    ),
    lineItems: v.pipe(
      v.array(LineItemResponseSchema),
      v.description('Not included in summary mode'),
    ),
  }),
)

export type InvoiceResponse = v.InferOutput<typeof InvoiceResponseSchema>

export const CreditNoteResponseSchema = v.partial(
  v.strictObject({
    creditNoteId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero Identifier of credit note'),
    ),
    contact: ContactResponseSchema,
    total: v.pipe(
      v.number(),
      v.description(
        'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      ),
    ),
    lineItems: v.pipe(
      v.array(LineItemResponseSchema),
      v.description('Not included in summary mode'),
    ),
  }),
)

export type CreditNoteResponse = v.InferOutput<typeof CreditNoteResponseSchema>

export const PrepaymentResponseSchema = v.partial(
  v.strictObject({
    prepaymentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero Identifier of prepayment'),
    ),
    contact: ContactResponseSchema,
    total: v.pipe(
      v.number(),
      v.description(
        'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      ),
    ),
    lineItems: v.pipe(
      v.array(LineItemResponseSchema),
      v.description('Not included in summary mode'),
    ),
  }),
)

export type PrepaymentResponse = v.InferOutput<typeof PrepaymentResponseSchema>

export const OverpaymentResponseSchema = v.partial(
  v.strictObject({
    overpaymentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero Identifier of overpayment'),
    ),
    contact: ContactResponseSchema,
    total: v.pipe(
      v.number(),
      v.description(
        'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      ),
    ),
    lineItems: v.pipe(
      v.array(LineItemResponseSchema),
      v.description('Not included in summary mode'),
    ),
  }),
)

export type OverpaymentResponse = v.InferOutput<typeof OverpaymentResponseSchema>

export const PaymentResponseSchema = v.partial(
  v.strictObject({
    paymentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero Identifier of payment'),
    ),
    batchPaymentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Xero Identifier of batch payment. Present if the payment was created as part of a batch.',
      ),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'),
    ),
    amount: v.pipe(v.number(), v.description('The amount of the payment')),
    bankAmount: v.pipe(v.number(), v.description('The bank amount of the payment')),
    currencyRate: v.pipe(
      v.number(),
      v.description(
        'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
      ),
    ),
    invoice: InvoiceResponseSchema,
    creditNote: CreditNoteResponseSchema,
    prepayment: PrepaymentResponseSchema,
    overpayment: OverpaymentResponseSchema,
  }),
)

export type PaymentResponse = v.InferOutput<typeof PaymentResponseSchema>

export const BankTransactionResponseSchema = v.partial(
  v.strictObject({
    bankTransactionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero Identifier of transaction'),
    ),
    batchPaymentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Xero Identifier of batch payment. Present if the transaction is part of a batch.',
      ),
    ),
    contact: ContactResponseSchema,
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Date of transaction - YYYY-MM-DD'),
    ),
    amount: v.pipe(v.number(), v.description('Amount of transaction')),
    lineItems: v.pipe(
      v.array(LineItemResponseSchema),
      v.description(
        'The LineItems element can contain any number of individual LineItem sub-elements. Not included in summary mode',
      ),
    ),
  }),
)

export type BankTransactionResponse = v.InferOutput<typeof BankTransactionResponseSchema>

export const StatementLineResponseSchema = v.partial(
  v.strictObject({
    statementLineId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero Identifier of statement line'),
    ),
    postedDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Date of when statement line was posted'),
    ),
    payee: v.pipe(v.string(), v.description('Payee description of statement line')),
    reference: v.pipe(v.string(), v.description('Reference description of statement line')),
    notes: v.pipe(v.string(), v.description('Notes description of statement line')),
    chequeNo: v.pipe(v.string(), v.description('Cheque number of statement line')),
    amount: v.pipe(v.number(), v.description('Amount of statement line')),
    transactionDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Transaction date of statement line'),
    ),
    type: v.pipe(v.string(), v.description('Type of statement line')),
    isReconciled: v.pipe(
      v.boolean(),
      v.description('Boolean to show if statement line is reconciled'),
    ),
    isDuplicate: v.pipe(
      v.boolean(),
      v.description('Boolean to show if statement line is duplicate'),
    ),
    isDeleted: v.pipe(v.boolean(), v.description('Boolean to show if statement line is deleted')),
    payments: v.pipe(
      v.array(PaymentResponseSchema),
      v.description('List of payments associated with reconciled statement lines'),
    ),
    bankTransactions: v.pipe(
      v.array(BankTransactionResponseSchema),
      v.description('List of bank transactions associated with reconciled statement lines'),
    ),
  }),
)

export type StatementLineResponse = v.InferOutput<typeof StatementLineResponseSchema>

export const StatementResponseSchema = v.partial(
  v.strictObject({
    statementId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero Identifier of statement'),
    ),
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Start date of statement'),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('End date of statement'),
    ),
    importedDateTimeUtc: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Utc date time of when the statement was imported in Xero'),
    ),
    importSource: v.pipe(
      v.string(),
      v.description(
        'Identifies where the statement data in Xero was sourced, 1) direct bank feed, automatically loaded from the bank (eg STMTIMPORTSRC/CBAFEED); 2) indirect bank feed, automatically loaded from a 3rd party provider (eg STMTIMPORTSRC/YODLEE); 3) manually uploaded bank feed (eg STMTIMPORTSRC/CSV) or 4) manually entered statement data (STMTIMPORTSRC/MANUAL).',
      ),
    ),
    startBalance: v.pipe(
      v.number(),
      v.description(
        'Opening balance sourced from imported bank statements (if supplied). Note, for manually uploaded statements, this balance is also manual and usually not supplied. Where not supplied, the value will be 0.',
      ),
    ),
    endBalance: v.pipe(
      v.number(),
      v.description(
        'Closing balance sourced from imported bank statements (if supplied). Note, for manually uploaded statements, this balance is also manual and usually not supplied. Where not supplied, the value will be 0.',
      ),
    ),
    indicativeStartBalance: v.pipe(
      v.number(),
      v.description(
        "Opening statement balance calculated in Xero (= bank account conversion balance plus sum of imported bank statement lines). Note: If indicative statement balance doesn't match imported statement balance for the same date, either the conversion (opening at inception) balance in Xero is wrong or there's an error in the bank statement lines in Xero. Ref: https://central.xero.com/s/article/Compare-the-statement-balance-in-Xero-to-your-actual-bank-balance?userregion=true\n",
      ),
    ),
    indicativeEndBalance: v.pipe(
      v.number(),
      v.description(
        "Closing statement balance calculated in Xero (= bank account conversion balance plus sum of imported bank statement lines). Note: If indicative statement balance doesn't match imported statement balance for the same date, either the conversion (opening at inception) balance in Xero is wrong or there's an error in the bank statement lines in Xero. Ref: https://central.xero.com/s/article/Compare-the-statement-balance-in-Xero-to-your-actual-bank-balance?userregion=true \n",
      ),
    ),
    statementLines: v.pipe(
      v.array(StatementLineResponseSchema),
      v.description('List of statement lines'),
    ),
  }),
)

export type StatementResponse = v.InferOutput<typeof StatementResponseSchema>

export const BankStatementAccountingResponseSchema = v.partial(
  v.strictObject({
    bankAccountId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero Identifier of bank account'),
    ),
    bankAccountName: v.pipe(v.string(), v.description('Name of bank account')),
    bankAccountCurrencyCode: v.pipe(v.string(), v.description('Currency code of the bank account')),
    statements: v.pipe(
      v.array(StatementResponseSchema),
      v.description('List of bank statements and linked accounting data for the requested period'),
    ),
  }),
)

export type BankStatementAccountingResponse = v.InferOutput<
  typeof BankStatementAccountingResponseSchema
>

export const RequiredHeaderParamsSchema = v.string()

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
  query: v.partial(
    v.object({ balanceDate: v.string(), asAtSystemDate: v.string(), beginDate: v.string() }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: v.array(CashValidationResponseSchema),
})

export const getFinancialStatementsBalanceSheetHandler = defineHandler({
  query: v.partial(v.object({ balanceDate: v.string() })),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: BalanceSheetResponseSchema,
})

export const getFinancialStatementsCashflowHandler = defineHandler({
  query: v.partial(v.object({ startDate: v.string(), endDate: v.string() })),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: CashflowResponseSchema,
})

export const getFinancialStatementsProfitAndLossHandler = defineHandler({
  query: v.partial(v.object({ startDate: v.string(), endDate: v.string() })),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ProfitAndLossResponseSchema,
})

export const getFinancialStatementsTrialBalanceHandler = defineHandler({
  query: v.partial(v.object({ endDate: v.string() })),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: TrialBalanceResponseSchema,
})

export const getFinancialStatementsContactsRevenueHandler = defineHandler({
  query: v.partial(
    v.object({
      contactIds: v.pipe(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: { type: 'string', format: 'uuid' },
            examples: [
              ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
            ],
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        v.metadata({
          examples: [
            ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
          ],
        }),
      ),
      includeManualJournals: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      startDate: v.string(),
      endDate: v.string(),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: IncomeByContactResponseSchema,
})

export const getFinancialStatementsContactsExpenseHandler = defineHandler({
  query: v.partial(
    v.object({
      contactIds: v.pipe(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: { type: 'string', format: 'uuid' },
            examples: [
              ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
            ],
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        v.metadata({
          examples: [
            ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
          ],
        }),
      ),
      includeManualJournals: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      startDate: v.string(),
      endDate: v.string(),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: IncomeByContactResponseSchema,
})

export const getBankStatementsPlusStatementsHandler = defineHandler({
  query: v.object({
    BankAccountID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FromDate: v.pipe(v.string(), v.metadata({ examples: ['2020-07-01'] })),
    ToDate: v.pipe(v.string(), v.metadata({ examples: ['2021-06-30'] })),
    SummaryOnly: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: BankStatementAccountingResponseSchema,
})
