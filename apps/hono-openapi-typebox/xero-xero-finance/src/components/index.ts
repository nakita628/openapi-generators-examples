import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ProblemTypeSchema = Type.Union(
  [
    Type.Literal('NotSet'),
    Type.Literal('bank-account-not-found'),
    Type.Literal('internal-error'),
    Type.Literal('invalid-application'),
    Type.Literal('invalid-request'),
    Type.Literal('organisation-not-found'),
    Type.Literal('organisation-offline'),
    Type.Literal('request-timeout'),
    Type.Literal('service-unavailable'),
    Type.Literal('unauthorized'),
    Type.Literal('rate-limit-error'),
  ],
  { ref: 'ProblemType' },
)

export type ProblemType = Static<typeof ProblemTypeSchema>

export const ProblemSchema = Type.Object(
  {
    type: Type.Optional(ProblemTypeSchema),
    title: Type.Optional(Type.String()),
    status: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    detail: Type.Optional(Type.String()),
  },
  { ref: 'Problem', additionalProperties: false },
)

export type Problem = Static<typeof ProblemSchema>

export const DataSourceResponseSchema = Type.Object(
  {
    directBankFeed: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.   This gives an indication on the certainty of correctness of the data.',
      }),
    ),
    fileUpload: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data.',
      }),
    ),
    manual: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data.',
      }),
    ),
    directBankFeedPos: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.  This gives an indication on the certainty of correctness of the data.  Only positive transactions are included.',
      }),
    ),
    fileUploadPos: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data. Only positive transactions are included.',
      }),
    ),
    manualPos: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data. Only positive transactions are included.',
      }),
    ),
    directBankFeedNeg: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      }),
    ),
    fileUploadNeg: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      }),
    ),
    manualNeg: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      }),
    ),
    otherPos: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.  Only positive transactions are included.',
      }),
    ),
    otherNeg: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      }),
    ),
    other: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.',
      }),
    ),
  },
  { ref: 'DataSourceResponse', additionalProperties: false },
)

export type DataSourceResponse = Static<typeof DataSourceResponseSchema>

export const StatementLinesResponseSchema = Type.Object(
  {
    unreconciledAmountPos: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all statement lines where both the reconciled flag is set to FALSE, and the amount is positive.',
      }),
    ),
    unreconciledAmountNeg: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all statement lines where both the reconciled flag is set to FALSE, and the amount is negative.',
      }),
    ),
    unreconciledLines: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Count of all statement lines where the reconciled flag is set to FALSE.',
      }),
    ),
    avgDaysUnreconciledPos: Type.Optional(
      Type.Number({
        description:
          'Sum-product of age of statement line in days multiplied by transaction amount, divided by the sum of transaction amount - in for those statement lines in which the reconciled flag is set to FALSE, and the amount is positive. Provides an indication of the age of unreconciled transactions.',
      }),
    ),
    avgDaysUnreconciledNeg: Type.Optional(
      Type.Number({
        description:
          'Sum-product of age of statement line in days multiplied by transaction amount, divided by the sum of transaction amount - in for those statement lines in which the reconciled flag is set to FALSE, and the amount is negative. Provides an indication of the age of unreconciled transactions.',
      }),
    ),
    earliestUnreconciledTransaction: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'UTC Date which is the earliest transaction date of a statement line for which the reconciled flag is set to FALSE.  This date is represented in ISO 8601 format.',
      }),
    ),
    latestUnreconciledTransaction: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'UTC Date which is the latest transaction date of a statement line for which the reconciled flag is set to FALSE.  This date is represented in ISO 8601 format.',
      }),
    ),
    deletedAmount: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all deleted statement lines.  Transactions may be deleted due to duplication or otherwise.',
      }),
    ),
    totalAmount: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all statement lines.  This is used as a metric of comparison to the unreconciled figures above.',
      }),
    ),
    dataSource: Type.Optional(DataSourceResponseSchema),
    earliestReconciledTransaction: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'UTC Date which is the earliest transaction date of a statement line for which the reconciled flag is set to TRUE.  This date is represented in ISO 8601 format.',
      }),
    ),
    latestReconciledTransaction: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'UTC Date which is the latest transaction date of a statement line for which the reconciled flag is set to TRUE.  This date is represented in ISO 8601 format.',
      }),
    ),
    reconciledAmountPos: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all statement lines where both the reconciled flag is set to TRUE, and the amount is positive.',
      }),
    ),
    reconciledAmountNeg: Type.Optional(
      Type.Number({
        description:
          'Sum of the amounts of all statement lines where both the reconciled flag is set to TRUE, and the amount is negative.',
      }),
    ),
    reconciledLines: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Count of all statement lines where the reconciled flag is set to TRUE',
      }),
    ),
    totalAmountPos: Type.Optional(
      Type.Number({
        description: 'Sum of the amounts of all statement lines where the amount is positive',
      }),
    ),
    totalAmountNeg: Type.Optional(
      Type.Number({
        description: 'Sum of the amounts of all statement lines where the amount is negative.',
      }),
    ),
  },
  { ref: 'StatementLinesResponse', additionalProperties: false },
)

export type StatementLinesResponse = Static<typeof StatementLinesResponseSchema>

export const CurrentStatementResponseSchema = Type.Object(
  {
    startDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Looking at the most recent bank statement, this field indicates the first date which transactions on this statement pertain to. This date is represented in ISO 8601 format.',
      }),
    ),
    endDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Looking at the most recent bank statement, this field indicates the last date which transactions on this statement pertain to. This date is represented in ISO 8601 format.',
      }),
    ),
    startBalance: Type.Optional(
      Type.Number({
        description:
          'Looking at the most recent bank statement, this field indicates the balance before the transactions on the statement are applied (note, this is not always populated by the bank in every single instance (~10%)).',
      }),
    ),
    endBalance: Type.Optional(
      Type.Number({
        description:
          'Looking at the most recent bank statement, this field indicates the balance after the transactions on the statement are applied (note, this is not always populated by the bank in every single instance (~10%)).',
      }),
    ),
    importedDateTimeUtc: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Looking at the most recent bank statement, this field indicates when the document was imported into Xero.  This date is represented in ISO 8601 format.',
      }),
    ),
    importSourceType: Type.Optional(
      Type.String({
        description:
          'Looking at the most recent bank statement, this field indicates the source of the data (direct bank feed, file upload, or manual keying).',
      }),
    ),
  },
  { ref: 'CurrentStatementResponse', additionalProperties: false },
)

export type CurrentStatementResponse = Static<typeof CurrentStatementResponseSchema>

export const BankStatementResponseSchema = Type.Object(
  {
    statementLines: Type.Optional(StatementLinesResponseSchema),
    currentStatement: Type.Optional(CurrentStatementResponseSchema),
  },
  { ref: 'BankStatementResponse', additionalProperties: false },
)

export type BankStatementResponse = Static<typeof BankStatementResponseSchema>

export const CashAccountResponseSchema = Type.Object(
  {
    unreconciledAmountPos: Type.Optional(
      Type.Number({
        description:
          'Total value of transactions in the journals which are not reconciled to bank statement lines, and have a positive (debit) value.',
      }),
    ),
    unreconciledAmountNeg: Type.Optional(
      Type.Number({
        description:
          'Total value of transactions in the journals which are not reconciled to bank statement lines, and have a negative (credit) value.',
      }),
    ),
    startingBalance: Type.Optional(
      Type.Number({
        description:
          'Starting (or historic) balance from the journals (manually keyed in by users on account creation - unverified).',
      }),
    ),
    accountBalance: Type.Optional(
      Type.Number({ description: 'Current cash at bank accounting value from the journals.' }),
    ),
    balanceCurrency: Type.Optional(
      Type.String({ description: 'Currency which the cashAccount transactions relate to.' }),
    ),
  },
  { ref: 'CashAccountResponse', additionalProperties: false },
)

export type CashAccountResponse = Static<typeof CashAccountResponseSchema>

export const StatementBalanceResponseSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Number({
        description:
          'Total closing balance of the account. This includes both reconciled and unreconciled bank statement lines. The closing balance will always be represented as a positive number, with it’s debit/credit status defined in the statementBalanceDebitCredit field.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The DEBIT or CREDIT status of the account. Cash accounts in credit have a negative balance.',
      }),
    ),
  },
  { ref: 'StatementBalanceResponse', additionalProperties: false },
)

export type StatementBalanceResponse = Static<typeof StatementBalanceResponseSchema>

export const CashValidationResponseSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for an account' }),
    ),
    statementBalance: Type.Optional(StatementBalanceResponseSchema),
    statementBalanceDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'UTC Date when the last bank statement item was entered into Xero. This date is represented in ISO 8601 format.',
      }),
    ),
    bankStatement: Type.Optional(BankStatementResponseSchema),
    cashAccount: Type.Optional(CashAccountResponseSchema),
  },
  { ref: 'CashValidationResponse', additionalProperties: false },
)

export type CashValidationResponse = Static<typeof CashValidationResponseSchema>

export const BalanceSheetAccountDetailSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'Accounting code' })),
    accountID: Type.Optional(Type.String({ format: 'uuid', description: 'ID of the account' })),
    name: Type.Optional(Type.String({ description: 'Account name' })),
    reportingCode: Type.Optional(Type.String({ description: 'Reporting code' })),
    total: Type.Optional(Type.Number({ description: 'Total movement on this account' })),
  },
  { ref: 'BalanceSheetAccountDetail', additionalProperties: false },
)

export type BalanceSheetAccountDetail = Static<typeof BalanceSheetAccountDetailSchema>

export const BalanceSheetAccountTypeSchema = Type.Object(
  {
    accountType: Type.Optional(
      Type.String({
        description:
          "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      }),
    ),
    accounts: Type.Optional(
      Type.Array(BalanceSheetAccountDetailSchema, {
        description:
          'A list of all accounts of this type. Refer to the Account section below for each account element detail.',
      }),
    ),
    total: Type.Optional(
      Type.Number({ description: 'Total value of all the accounts in this type' }),
    ),
  },
  { ref: 'BalanceSheetAccountType', additionalProperties: false },
)

export type BalanceSheetAccountType = Static<typeof BalanceSheetAccountTypeSchema>

export const BalanceSheetAccountGroupSchema = Type.Object(
  {
    accountTypes: Type.Optional(Type.Array(BalanceSheetAccountTypeSchema)),
    total: Type.Optional(
      Type.Number({ description: 'Total value of all the accounts in this type' }),
    ),
  },
  { ref: 'BalanceSheetAccountGroup', additionalProperties: false },
)

export type BalanceSheetAccountGroup = Static<typeof BalanceSheetAccountGroupSchema>

export const BalanceSheetResponseSchema = Type.Object(
  {
    balanceDate: Type.Optional(
      Type.String({ format: 'date', description: 'Balance date of the report' }),
    ),
    asset: Type.Optional(BalanceSheetAccountGroupSchema),
    liability: Type.Optional(BalanceSheetAccountGroupSchema),
    equity: Type.Optional(BalanceSheetAccountGroupSchema),
  },
  { ref: 'BalanceSheetResponse', additionalProperties: false },
)

export type BalanceSheetResponse = Static<typeof BalanceSheetResponseSchema>

export const CashBalanceSchema = Type.Object(
  {
    openingCashBalance: Type.Optional(
      Type.Number({ description: 'Opening balance of cash and cash equivalents' }),
    ),
    closingCashBalance: Type.Optional(
      Type.Number({ description: 'Closing balance of cash and cash equivalents' }),
    ),
    netCashMovement: Type.Optional(
      Type.Number({
        description: 'Net movement of cash and cash equivalents for the period',
        readOnly: true,
      }),
    ),
  },
  { ref: 'CashBalance', additionalProperties: false },
)

export type CashBalance = Static<typeof CashBalanceSchema>

export const CashflowAccountSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ format: 'uuid', description: 'ID of the account' })),
    accountType: Type.Optional(
      Type.String({
        description:
          "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      }),
    ),
    accountClass: Type.Optional(
      Type.String({
        description:
          "The class of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountClassTypes'>Account Class Types</a>",
      }),
    ),
    code: Type.Optional(Type.String({ description: 'Account code' })),
    name: Type.Optional(Type.String({ description: 'Account name' })),
    reportingCode: Type.Optional(
      Type.String({ description: 'Reporting code used for cash flow classification' }),
    ),
    total: Type.Optional(Type.Number({ description: 'Total amount for the account' })),
  },
  { ref: 'CashflowAccount', additionalProperties: false },
)

export type CashflowAccount = Static<typeof CashflowAccountSchema>

export const CashflowTypeSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the activity' })),
    total: Type.Optional(Type.Number({ description: 'Total value of the activity' })),
    accounts: Type.Optional(
      Type.Array(CashflowAccountSchema, { description: 'List of the accounts in this activity' }),
    ),
  },
  { ref: 'CashflowType', additionalProperties: false },
)

export type CashflowType = Static<typeof CashflowTypeSchema>

export const CashflowActivitySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name of the cashflow activity type. It will be either Operating Activities, Investing Activities or Financing Activities',
      }),
    ),
    total: Type.Optional(Type.Number({ description: 'Total value of the activity type' })),
    cashflowTypes: Type.Optional(Type.Array(CashflowTypeSchema)),
  },
  { ref: 'CashflowActivity', additionalProperties: false },
)

export type CashflowActivity = Static<typeof CashflowActivitySchema>

export const CashflowResponseSchema = Type.Object(
  {
    startDate: Type.Optional(
      Type.String({ format: 'date', description: 'Start date of the report' }),
    ),
    endDate: Type.Optional(Type.String({ format: 'date', description: 'End date of the report' })),
    cashBalance: Type.Optional(CashBalanceSchema),
    cashflowActivities: Type.Optional(
      Type.Array(CashflowActivitySchema, {
        description: 'Break down of cash and cash equivalents for the period',
      }),
    ),
  },
  { ref: 'CashflowResponse', additionalProperties: false },
)

export type CashflowResponse = Static<typeof CashflowResponseSchema>

export const PnlAccountSchema = Type.Object(
  {
    accountID: Type.Optional(Type.String({ format: 'uuid', description: 'ID of the account' })),
    accountType: Type.Optional(
      Type.String({
        description:
          "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      }),
    ),
    code: Type.Optional(Type.String({ description: 'Account code' })),
    name: Type.Optional(Type.String({ description: 'Account name' })),
    reportingCode: Type.Optional(Type.String({ description: 'Reporting code (Shown if set)' })),
    total: Type.Optional(Type.Number({ description: 'Total movement on this account' })),
  },
  { ref: 'PnlAccount', additionalProperties: false },
)

export type PnlAccount = Static<typeof PnlAccountSchema>

export const PnlAccountTypeSchema = Type.Object(
  {
    total: Type.Optional(Type.Number({ description: 'Total movement on this account type' })),
    title: Type.Optional(
      Type.String({
        description:
          'Name of this account type, it will be either Trading Income or Other Income for Revenue section / Direct Cost or Operating Expenses for Expense section',
      }),
    ),
    accounts: Type.Optional(
      Type.Array(PnlAccountSchema, {
        description:
          'A list of the movement on each account detail during the query period. Refer to the account detail element below',
      }),
    ),
  },
  { ref: 'PnlAccountType', additionalProperties: false },
)

export type PnlAccountType = Static<typeof PnlAccountTypeSchema>

export const PnlAccountClassSchema = Type.Object(
  {
    total: Type.Optional(Type.Number({ description: 'Total revenue/expense value' })),
    accountTypes: Type.Optional(
      Type.Array(PnlAccountTypeSchema, {
        description:
          'Contains trading income and other income for revenue section / operating expenses and direct cost for expense section if the data is available for each section. Refer to the account type element below',
      }),
    ),
  },
  { ref: 'PnlAccountClass', additionalProperties: false },
)

export type PnlAccountClass = Static<typeof PnlAccountClassSchema>

export const ProfitAndLossResponseSchema = Type.Object(
  {
    startDate: Type.Optional(
      Type.String({ format: 'date', description: 'Start date of the report' }),
    ),
    endDate: Type.Optional(Type.String({ format: 'date', description: 'End date of the report' })),
    netProfitLoss: Type.Optional(Type.Number({ description: 'Net profit loss value' })),
    revenue: Type.Optional(PnlAccountClassSchema),
    expense: Type.Optional(PnlAccountClassSchema),
  },
  { ref: 'ProfitAndLossResponse', additionalProperties: false },
)

export type ProfitAndLossResponse = Static<typeof ProfitAndLossResponseSchema>

export const TrialBalanceEntrySchema = Type.Object(
  {
    value: Type.Optional(
      Type.Number({ description: 'Net movement or net balance in the account' }),
    ),
    entryType: Type.Optional(
      Type.String({ description: 'Sign (Debit/Credit) of the movement of balance in the account' }),
    ),
  },
  { ref: 'TrialBalanceEntry', additionalProperties: false },
)

export type TrialBalanceEntry = Static<typeof TrialBalanceEntrySchema>

export const TrialBalanceMovementSchema = Type.Object(
  {
    debits: Type.Optional(Type.Number({ description: 'Debit amount' })),
    credits: Type.Optional(Type.Number({ description: 'Credit amount' })),
    movement: Type.Optional(TrialBalanceEntrySchema),
    signedMovement: Type.Optional(
      Type.Number({
        description:
          'Value of movement. Expense and Asset accounts code debits as positive. Revenue, Liability, and Equity accounts code debits as negative',
      }),
    ),
  },
  { ref: 'TrialBalanceMovement', additionalProperties: false },
)

export type TrialBalanceMovement = Static<typeof TrialBalanceMovementSchema>

export const TrialBalanceAccountSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ format: 'uuid', description: 'ID of the account' })),
    accountType: Type.Optional(
      Type.String({
        description:
          "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      }),
    ),
    accountCode: Type.Optional(
      Type.String({ description: 'Customer defined alpha numeric account code e.g 200 or SALES' }),
    ),
    accountClass: Type.Optional(
      Type.String({
        description:
          "The class of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountClassTypes'>Account Class Types</a>",
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          "Accounts with a status of ACTIVE can be updated to ARCHIVED. See <a href='https://developer.xero.com/documentation/api/types#AccountStatusCodes'>Account Status Codes</a>",
      }),
    ),
    reportingCode: Type.Optional(Type.String({ description: 'Reporting code (Shown if set)' })),
    accountName: Type.Optional(Type.String({ description: 'Name of the account' })),
    balance: Type.Optional(TrialBalanceEntrySchema),
    signedBalance: Type.Optional(
      Type.Number({
        description:
          'Value of balance. Expense and Asset accounts code debits as positive. Revenue, Liability, and Equity accounts code debits as negative',
      }),
    ),
    accountMovement: Type.Optional(TrialBalanceMovementSchema),
  },
  { ref: 'TrialBalanceAccount', additionalProperties: false },
)

export type TrialBalanceAccount = Static<typeof TrialBalanceAccountSchema>

export const TrialBalanceResponseSchema = Type.Object(
  {
    startDate: Type.Optional(
      Type.String({ format: 'date', description: 'Start date of the report' }),
    ),
    endDate: Type.Optional(Type.String({ format: 'date', description: 'End date of the report' })),
    accounts: Type.Optional(
      Type.Array(TrialBalanceAccountSchema, { description: 'Refer to the accounts section below' }),
    ),
  },
  { ref: 'TrialBalanceResponse', additionalProperties: false },
)

export type TrialBalanceResponse = Static<typeof TrialBalanceResponseSchema>

export const TotalDetailSchema = Type.Object(
  {
    totalPaid: Type.Optional(
      Type.Number({ description: 'Total paid invoice and cash value within the period.' }),
    ),
    totalOutstanding: Type.Optional(
      Type.Number({ description: 'Total outstanding invoice value within the period.' }),
    ),
    totalCreditedUnApplied: Type.Optional(
      Type.Number({ description: 'Total unapplied credited value within the period.' }),
    ),
  },
  { ref: 'TotalDetail', additionalProperties: false },
)

export type TotalDetail = Static<typeof TotalDetailSchema>

export const TotalOtherSchema = Type.Object(
  {
    totalOutstandingAged: Type.Optional(
      Type.Number({
        description:
          'Total outstanding invoice value within the period where the invoices are more than 90 days old',
      }),
    ),
    totalVoided: Type.Optional(Type.Number({ description: 'Total voided value.' })),
    totalCredited: Type.Optional(Type.Number({ description: 'Total credited value.' })),
  },
  { ref: 'TotalOther', additionalProperties: false },
)

export type TotalOther = Static<typeof TotalOtherSchema>

export const ContactTotalDetailSchema = Type.Object(
  {
    totalPaid: Type.Optional(
      Type.Number({
        description: 'Total paid invoice and cash value for the contact within the period.',
      }),
    ),
    totalOutstanding: Type.Optional(
      Type.Number({
        description: 'Total outstanding invoice value for the contact within the period.',
      }),
    ),
    totalCreditedUnApplied: Type.Optional(
      Type.Number({
        description: 'Total unapplied credited value for the contact within the period.',
      }),
    ),
  },
  { ref: 'ContactTotalDetail', additionalProperties: false },
)

export type ContactTotalDetail = Static<typeof ContactTotalDetailSchema>

export const ContactTotalOtherSchema = Type.Object(
  {
    totalOutstandingAged: Type.Optional(
      Type.Number({
        description:
          'Total outstanding invoice value for the contact within the period where the invoices are more than 90 days old',
      }),
    ),
    totalVoided: Type.Optional(Type.Number({ description: 'Total voided value for the contact.' })),
    totalCredited: Type.Optional(
      Type.Number({ description: 'Total credited value for the contact.' }),
    ),
    transactionCount: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of transactions for the contact.',
      }),
    ),
  },
  { ref: 'ContactTotalOther', additionalProperties: false },
)

export type ContactTotalOther = Static<typeof ContactTotalOtherSchema>

export const ContactDetailSchema = Type.Object(
  {
    contactId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'ID of the contact associated with the transactions.\r\n\r\nTransactions with no contact will be grouped under the special ID: 86793108-198C-46D8-90A3-43C1D12686CE.\r\n\r\nTransactions that are receive or spend bank transfers will be grouped under the special ID: 207322B3-6A58-4BE7-80F1-430123914AD6',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the contact associated with the transactions.\r\n\r\nIf no contact is associated with the transactions this will appear as “None Provided”,\r\n\r\nFor receive or spend bank transfer transactions, this will appear as “Bank Transfer”.',
      }),
    ),
    total: Type.Optional(Type.Number({ description: 'Total value for the contact' })),
    totalDetail: Type.Optional(ContactTotalDetailSchema),
    totalOther: Type.Optional(ContactTotalOtherSchema),
    accountCodes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of account codes involved in transactions.',
      }),
    ),
  },
  { ref: 'ContactDetail', additionalProperties: false },
)

export type ContactDetail = Static<typeof ContactDetailSchema>

export const ManualJournalTotalSchema = Type.Object(
  { total: Type.Optional(Type.Number({ description: 'Total value of manual journals.' })) },
  { ref: 'ManualJournalTotal', additionalProperties: false },
)

export type ManualJournalTotal = Static<typeof ManualJournalTotalSchema>

export const IncomeByContactResponseSchema = Type.Object(
  {
    startDate: Type.Optional(
      Type.String({ format: 'date', description: 'Start date of the report' }),
    ),
    endDate: Type.Optional(Type.String({ format: 'date', description: 'End date of the report' })),
    total: Type.Optional(Type.Number({ description: 'Total value' })),
    totalDetail: Type.Optional(TotalDetailSchema),
    totalOther: Type.Optional(TotalOtherSchema),
    contacts: Type.Optional(Type.Array(ContactDetailSchema)),
    manualJournals: Type.Optional(ManualJournalTotalSchema),
  },
  { ref: 'IncomeByContactResponse', additionalProperties: false },
)

export type IncomeByContactResponse = Static<typeof IncomeByContactResponseSchema>

export const ContactResponseSchema = Type.Object(
  {
    contactId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero Identifier of contact' }),
    ),
    contactName: Type.Optional(Type.String({ description: 'Full name of contact/organisation' })),
  },
  { ref: 'ContactResponse', additionalProperties: false },
)

export type ContactResponse = Static<typeof ContactResponseSchema>

export const LineItemResponseSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero Identifier of account' }),
    ),
    reportingCode: Type.Optional(Type.String({ description: 'Shown if set' })),
    lineAmount: Type.Optional(Type.Number({ description: 'Amount of line item' })),
    accountType: Type.Optional(Type.String({ description: 'Account type' })),
  },
  { ref: 'LineItemResponse', additionalProperties: false },
)

export type LineItemResponse = Static<typeof LineItemResponseSchema>

export const InvoiceResponseSchema = Type.Object(
  {
    invoiceId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero Identifier of invoice' }),
    ),
    contact: Type.Optional(ContactResponseSchema),
    total: Type.Optional(
      Type.Number({
        description:
          'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(LineItemResponseSchema, { description: 'Not included in summary mode' }),
    ),
  },
  { ref: 'InvoiceResponse', additionalProperties: false },
)

export type InvoiceResponse = Static<typeof InvoiceResponseSchema>

export const CreditNoteResponseSchema = Type.Object(
  {
    creditNoteId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero Identifier of credit note' }),
    ),
    contact: Type.Optional(ContactResponseSchema),
    total: Type.Optional(
      Type.Number({
        description:
          'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(LineItemResponseSchema, { description: 'Not included in summary mode' }),
    ),
  },
  { ref: 'CreditNoteResponse', additionalProperties: false },
)

export type CreditNoteResponse = Static<typeof CreditNoteResponseSchema>

export const PrepaymentResponseSchema = Type.Object(
  {
    prepaymentId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero Identifier of prepayment' }),
    ),
    contact: Type.Optional(ContactResponseSchema),
    total: Type.Optional(
      Type.Number({
        description:
          'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(LineItemResponseSchema, { description: 'Not included in summary mode' }),
    ),
  },
  { ref: 'PrepaymentResponse', additionalProperties: false },
)

export type PrepaymentResponse = Static<typeof PrepaymentResponseSchema>

export const OverpaymentResponseSchema = Type.Object(
  {
    overpaymentId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero Identifier of overpayment' }),
    ),
    contact: Type.Optional(ContactResponseSchema),
    total: Type.Optional(
      Type.Number({
        description:
          'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(LineItemResponseSchema, { description: 'Not included in summary mode' }),
    ),
  },
  { ref: 'OverpaymentResponse', additionalProperties: false },
)

export type OverpaymentResponse = Static<typeof OverpaymentResponseSchema>

export const PaymentResponseSchema = Type.Object(
  {
    paymentId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero Identifier of payment' }),
    ),
    batchPaymentId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Xero Identifier of batch payment. Present if the payment was created as part of a batch.',
      }),
    ),
    date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
      }),
    ),
    amount: Type.Optional(Type.Number({ description: 'The amount of the payment' })),
    bankAmount: Type.Optional(Type.Number({ description: 'The bank amount of the payment' })),
    currencyRate: Type.Optional(
      Type.Number({
        description:
          'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
      }),
    ),
    invoice: Type.Optional(InvoiceResponseSchema),
    creditNote: Type.Optional(CreditNoteResponseSchema),
    prepayment: Type.Optional(PrepaymentResponseSchema),
    overpayment: Type.Optional(OverpaymentResponseSchema),
  },
  { ref: 'PaymentResponse', additionalProperties: false },
)

export type PaymentResponse = Static<typeof PaymentResponseSchema>

export const BankTransactionResponseSchema = Type.Object(
  {
    bankTransactionId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero Identifier of transaction' }),
    ),
    batchPaymentId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Xero Identifier of batch payment. Present if the transaction is part of a batch.',
      }),
    ),
    contact: Type.Optional(ContactResponseSchema),
    date: Type.Optional(
      Type.String({ format: 'date', description: 'Date of transaction - YYYY-MM-DD' }),
    ),
    amount: Type.Optional(Type.Number({ description: 'Amount of transaction' })),
    lineItems: Type.Optional(
      Type.Array(LineItemResponseSchema, {
        description:
          'The LineItems element can contain any number of individual LineItem sub-elements. Not included in summary mode',
      }),
    ),
  },
  { ref: 'BankTransactionResponse', additionalProperties: false },
)

export type BankTransactionResponse = Static<typeof BankTransactionResponseSchema>

export const StatementLineResponseSchema = Type.Object(
  {
    statementLineId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero Identifier of statement line' }),
    ),
    postedDate: Type.Optional(
      Type.String({ format: 'date', description: 'Date of when statement line was posted' }),
    ),
    payee: Type.Optional(Type.String({ description: 'Payee description of statement line' })),
    reference: Type.Optional(
      Type.String({ description: 'Reference description of statement line' }),
    ),
    notes: Type.Optional(Type.String({ description: 'Notes description of statement line' })),
    chequeNo: Type.Optional(Type.String({ description: 'Cheque number of statement line' })),
    amount: Type.Optional(Type.Number({ description: 'Amount of statement line' })),
    transactionDate: Type.Optional(
      Type.String({ format: 'date', description: 'Transaction date of statement line' }),
    ),
    type: Type.Optional(Type.String({ description: 'Type of statement line' })),
    isReconciled: Type.Optional(
      Type.Boolean({ description: 'Boolean to show if statement line is reconciled' }),
    ),
    isDuplicate: Type.Optional(
      Type.Boolean({ description: 'Boolean to show if statement line is duplicate' }),
    ),
    isDeleted: Type.Optional(
      Type.Boolean({ description: 'Boolean to show if statement line is deleted' }),
    ),
    payments: Type.Optional(
      Type.Array(PaymentResponseSchema, {
        description: 'List of payments associated with reconciled statement lines',
      }),
    ),
    bankTransactions: Type.Optional(
      Type.Array(BankTransactionResponseSchema, {
        description: 'List of bank transactions associated with reconciled statement lines',
      }),
    ),
  },
  { ref: 'StatementLineResponse', additionalProperties: false },
)

export type StatementLineResponse = Static<typeof StatementLineResponseSchema>

export const StatementResponseSchema = Type.Object(
  {
    statementId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero Identifier of statement' }),
    ),
    startDate: Type.Optional(
      Type.String({ format: 'date', description: 'Start date of statement' }),
    ),
    endDate: Type.Optional(Type.String({ format: 'date', description: 'End date of statement' })),
    importedDateTimeUtc: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Utc date time of when the statement was imported in Xero',
      }),
    ),
    importSource: Type.Optional(
      Type.String({
        description:
          'Identifies where the statement data in Xero was sourced, 1) direct bank feed, automatically loaded from the bank (eg STMTIMPORTSRC/CBAFEED); 2) indirect bank feed, automatically loaded from a 3rd party provider (eg STMTIMPORTSRC/YODLEE); 3) manually uploaded bank feed (eg STMTIMPORTSRC/CSV) or 4) manually entered statement data (STMTIMPORTSRC/MANUAL).',
      }),
    ),
    startBalance: Type.Optional(
      Type.Number({
        description:
          'Opening balance sourced from imported bank statements (if supplied). Note, for manually uploaded statements, this balance is also manual and usually not supplied. Where not supplied, the value will be 0.',
      }),
    ),
    endBalance: Type.Optional(
      Type.Number({
        description:
          'Closing balance sourced from imported bank statements (if supplied). Note, for manually uploaded statements, this balance is also manual and usually not supplied. Where not supplied, the value will be 0.',
      }),
    ),
    indicativeStartBalance: Type.Optional(
      Type.Number({
        description:
          "Opening statement balance calculated in Xero (= bank account conversion balance plus sum of imported bank statement lines). Note: If indicative statement balance doesn't match imported statement balance for the same date, either the conversion (opening at inception) balance in Xero is wrong or there's an error in the bank statement lines in Xero. Ref: https://central.xero.com/s/article/Compare-the-statement-balance-in-Xero-to-your-actual-bank-balance?userregion=true\n",
      }),
    ),
    indicativeEndBalance: Type.Optional(
      Type.Number({
        description:
          "Closing statement balance calculated in Xero (= bank account conversion balance plus sum of imported bank statement lines). Note: If indicative statement balance doesn't match imported statement balance for the same date, either the conversion (opening at inception) balance in Xero is wrong or there's an error in the bank statement lines in Xero. Ref: https://central.xero.com/s/article/Compare-the-statement-balance-in-Xero-to-your-actual-bank-balance?userregion=true \n",
      }),
    ),
    statementLines: Type.Optional(
      Type.Array(StatementLineResponseSchema, { description: 'List of statement lines' }),
    ),
  },
  { ref: 'StatementResponse', additionalProperties: false },
)

export type StatementResponse = Static<typeof StatementResponseSchema>

export const BankStatementAccountingResponseSchema = Type.Object(
  {
    bankAccountId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero Identifier of bank account' }),
    ),
    bankAccountName: Type.Optional(Type.String({ description: 'Name of bank account' })),
    bankAccountCurrencyCode: Type.Optional(
      Type.String({ description: 'Currency code of the bank account' }),
    ),
    statements: Type.Optional(
      Type.Array(StatementResponseSchema, {
        description: 'List of bank statements and linked accounting data for the requested period',
      }),
    ),
  },
  { ref: 'BankStatementAccountingResponse', additionalProperties: false },
)

export type BankStatementAccountingResponse = Static<typeof BankStatementAccountingResponseSchema>

export const RequiredHeaderParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
