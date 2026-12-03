import { t } from 'elysia'

export const ProblemTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ProblemSchema = t.Object(
  {
    type: t.Optional(ProblemTypeSchema),
    title: t.Optional(t.String()),
    status: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    detail: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const DataSourceResponseSchema = t.Object(
  {
    directBankFeed: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.   This gives an indication on the certainty of correctness of the data.',
      }),
    ),
    fileUpload: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data.',
      }),
    ),
    manual: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data.',
      }),
    ),
    directBankFeedPos: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.  This gives an indication on the certainty of correctness of the data.  Only positive transactions are included.',
      }),
    ),
    fileUploadPos: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data. Only positive transactions are included.',
      }),
    ),
    manualPos: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data. Only positive transactions are included.',
      }),
    ),
    directBankFeedNeg: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      }),
    ),
    fileUploadNeg: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      }),
    ),
    manualNeg: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      }),
    ),
    otherPos: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.  Only positive transactions are included.',
      }),
    ),
    otherNeg: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      }),
    ),
    other: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StatementLinesResponseSchema = t.Object(
  {
    unreconciledAmountPos: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all statement lines where both the reconciled flag is set to FALSE, and the amount is positive.',
      }),
    ),
    unreconciledAmountNeg: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all statement lines where both the reconciled flag is set to FALSE, and the amount is negative.',
      }),
    ),
    unreconciledLines: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Count of all statement lines where the reconciled flag is set to FALSE.',
      }),
    ),
    avgDaysUnreconciledPos: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum-product of age of statement line in days multiplied by transaction amount, divided by the sum of transaction amount - in for those statement lines in which the reconciled flag is set to FALSE, and the amount is positive. Provides an indication of the age of unreconciled transactions.',
      }),
    ),
    avgDaysUnreconciledNeg: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum-product of age of statement line in days multiplied by transaction amount, divided by the sum of transaction amount - in for those statement lines in which the reconciled flag is set to FALSE, and the amount is negative. Provides an indication of the age of unreconciled transactions.',
      }),
    ),
    earliestUnreconciledTransaction: t.Optional(
      t.Date({
        description:
          'UTC Date which is the earliest transaction date of a statement line for which the reconciled flag is set to FALSE.  This date is represented in ISO 8601 format.',
      }),
    ),
    latestUnreconciledTransaction: t.Optional(
      t.Date({
        description:
          'UTC Date which is the latest transaction date of a statement line for which the reconciled flag is set to FALSE.  This date is represented in ISO 8601 format.',
      }),
    ),
    deletedAmount: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all deleted statement lines.  Transactions may be deleted due to duplication or otherwise.',
      }),
    ),
    totalAmount: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all statement lines.  This is used as a metric of comparison to the unreconciled figures above.',
      }),
    ),
    dataSource: t.Optional(DataSourceResponseSchema),
    earliestReconciledTransaction: t.Optional(
      t.Date({
        description:
          'UTC Date which is the earliest transaction date of a statement line for which the reconciled flag is set to TRUE.  This date is represented in ISO 8601 format.',
      }),
    ),
    latestReconciledTransaction: t.Optional(
      t.Date({
        description:
          'UTC Date which is the latest transaction date of a statement line for which the reconciled flag is set to TRUE.  This date is represented in ISO 8601 format.',
      }),
    ),
    reconciledAmountPos: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all statement lines where both the reconciled flag is set to TRUE, and the amount is positive.',
      }),
    ),
    reconciledAmountNeg: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Sum of the amounts of all statement lines where both the reconciled flag is set to TRUE, and the amount is negative.',
      }),
    ),
    reconciledLines: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Count of all statement lines where the reconciled flag is set to TRUE',
      }),
    ),
    totalAmountPos: t.Optional(
      t.Number({
        format: 'double',
        description: 'Sum of the amounts of all statement lines where the amount is positive',
      }),
    ),
    totalAmountNeg: t.Optional(
      t.Number({
        format: 'double',
        description: 'Sum of the amounts of all statement lines where the amount is negative.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CurrentStatementResponseSchema = t.Object(
  {
    startDate: t.Optional(
      t.Date({
        description:
          'Looking at the most recent bank statement, this field indicates the first date which transactions on this statement pertain to. This date is represented in ISO 8601 format.',
      }),
    ),
    endDate: t.Optional(
      t.Date({
        description:
          'Looking at the most recent bank statement, this field indicates the last date which transactions on this statement pertain to. This date is represented in ISO 8601 format.',
      }),
    ),
    startBalance: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Looking at the most recent bank statement, this field indicates the balance before the transactions on the statement are applied (note, this is not always populated by the bank in every single instance (~10%)).',
      }),
    ),
    endBalance: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Looking at the most recent bank statement, this field indicates the balance after the transactions on the statement are applied (note, this is not always populated by the bank in every single instance (~10%)).',
      }),
    ),
    importedDateTimeUtc: t.Optional(
      t.Date({
        description:
          'Looking at the most recent bank statement, this field indicates when the document was imported into Xero.  This date is represented in ISO 8601 format.',
      }),
    ),
    importSourceType: t.Optional(
      t.String({
        description:
          'Looking at the most recent bank statement, this field indicates the source of the data (direct bank feed, file upload, or manual keying).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BankStatementResponseSchema = t.Object(
  {
    statementLines: t.Optional(StatementLinesResponseSchema),
    currentStatement: t.Optional(CurrentStatementResponseSchema),
  },
  { additionalProperties: false },
)

export const CashAccountResponseSchema = t.Object(
  {
    unreconciledAmountPos: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Total value of transactions in the journals which are not reconciled to bank statement lines, and have a positive (debit) value.',
      }),
    ),
    unreconciledAmountNeg: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Total value of transactions in the journals which are not reconciled to bank statement lines, and have a negative (credit) value.',
      }),
    ),
    startingBalance: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Starting (or historic) balance from the journals (manually keyed in by users on account creation - unverified).',
      }),
    ),
    accountBalance: t.Optional(
      t.Number({
        format: 'double',
        description: 'Current cash at bank accounting value from the journals.',
      }),
    ),
    balanceCurrency: t.Optional(
      t.String({ description: 'Currency which the cashAccount transactions relate to.' }),
    ),
  },
  { additionalProperties: false },
)

export const StatementBalanceResponseSchema = t.Object(
  {
    value: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Total closing balance of the account. This includes both reconciled and unreconciled bank statement lines. The closing balance will always be represented as a positive number, with it’s debit/credit status defined in the statementBalanceDebitCredit field.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'The DEBIT or CREDIT status of the account. Cash accounts in credit have a negative balance.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CashValidationResponseSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({ format: 'uuid', description: 'The Xero identifier for an account' }),
    ),
    statementBalance: t.Optional(StatementBalanceResponseSchema),
    statementBalanceDate: t.Optional(
      t.Date({
        description:
          'UTC Date when the last bank statement item was entered into Xero. This date is represented in ISO 8601 format.',
      }),
    ),
    bankStatement: t.Optional(BankStatementResponseSchema),
    cashAccount: t.Optional(CashAccountResponseSchema),
  },
  { additionalProperties: false },
)

export const BalanceSheetAccountDetailSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'Accounting code' })),
    accountID: t.Optional(t.String({ format: 'uuid', description: 'ID of the account' })),
    name: t.Optional(t.String({ description: 'Account name' })),
    reportingCode: t.Optional(t.String({ description: 'Reporting code' })),
    total: t.Optional(
      t.Number({ format: 'double', description: 'Total movement on this account' }),
    ),
  },
  { additionalProperties: false },
)

export const BalanceSheetAccountTypeSchema = t.Object(
  {
    accountType: t.Optional(
      t.String({
        description:
          "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      }),
    ),
    accounts: t.Optional(
      t.Array(BalanceSheetAccountDetailSchema, {
        description:
          'A list of all accounts of this type. Refer to the Account section below for each account element detail.',
      }),
    ),
    total: t.Optional(
      t.Number({ format: 'double', description: 'Total value of all the accounts in this type' }),
    ),
  },
  { additionalProperties: false },
)

export const BalanceSheetAccountGroupSchema = t.Object(
  {
    accountTypes: t.Optional(t.Array(BalanceSheetAccountTypeSchema)),
    total: t.Optional(
      t.Number({ format: 'double', description: 'Total value of all the accounts in this type' }),
    ),
  },
  { additionalProperties: false },
)

export const BalanceSheetResponseSchema = t.Object(
  {
    balanceDate: t.Optional(t.Date({ description: 'Balance date of the report' })),
    asset: t.Optional(BalanceSheetAccountGroupSchema),
    liability: t.Optional(BalanceSheetAccountGroupSchema),
    equity: t.Optional(BalanceSheetAccountGroupSchema),
  },
  { additionalProperties: false },
)

export const CashBalanceSchema = t.Object(
  {
    openingCashBalance: t.Optional(
      t.Number({ format: 'double', description: 'Opening balance of cash and cash equivalents' }),
    ),
    closingCashBalance: t.Optional(
      t.Number({ format: 'double', description: 'Closing balance of cash and cash equivalents' }),
    ),
    netCashMovement: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Net movement of cash and cash equivalents for the period',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const CashflowAccountSchema = t.Object(
  {
    accountId: t.Optional(t.String({ format: 'uuid', description: 'ID of the account' })),
    accountType: t.Optional(
      t.String({
        description:
          "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      }),
    ),
    accountClass: t.Optional(
      t.String({
        description:
          "The class of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountClassTypes'>Account Class Types</a>",
      }),
    ),
    code: t.Optional(t.String({ description: 'Account code' })),
    name: t.Optional(t.String({ description: 'Account name' })),
    reportingCode: t.Optional(
      t.String({ description: 'Reporting code used for cash flow classification' }),
    ),
    total: t.Optional(t.Number({ format: 'double', description: 'Total amount for the account' })),
  },
  { additionalProperties: false },
)

export const CashflowTypeSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of the activity' })),
    total: t.Optional(t.Number({ format: 'double', description: 'Total value of the activity' })),
    accounts: t.Optional(
      t.Array(CashflowAccountSchema, { description: 'List of the accounts in this activity' }),
    ),
  },
  { additionalProperties: false },
)

export const CashflowActivitySchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Name of the cashflow activity type. It will be either Operating Activities, Investing Activities or Financing Activities',
      }),
    ),
    total: t.Optional(
      t.Number({ format: 'double', description: 'Total value of the activity type' }),
    ),
    cashflowTypes: t.Optional(t.Array(CashflowTypeSchema)),
  },
  { additionalProperties: false },
)

export const CashflowResponseSchema = t.Object(
  {
    startDate: t.Optional(t.Date({ description: 'Start date of the report' })),
    endDate: t.Optional(t.Date({ description: 'End date of the report' })),
    cashBalance: t.Optional(CashBalanceSchema),
    cashflowActivities: t.Optional(
      t.Array(CashflowActivitySchema, {
        description: 'Break down of cash and cash equivalents for the period',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PnlAccountSchema = t.Object(
  {
    accountID: t.Optional(t.String({ format: 'uuid', description: 'ID of the account' })),
    accountType: t.Optional(
      t.String({
        description:
          "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      }),
    ),
    code: t.Optional(t.String({ description: 'Account code' })),
    name: t.Optional(t.String({ description: 'Account name' })),
    reportingCode: t.Optional(t.String({ description: 'Reporting code (Shown if set)' })),
    total: t.Optional(
      t.Number({ format: 'double', description: 'Total movement on this account' }),
    ),
  },
  { additionalProperties: false },
)

export const PnlAccountTypeSchema = t.Object(
  {
    total: t.Optional(
      t.Number({ format: 'double', description: 'Total movement on this account type' }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Name of this account type, it will be either Trading Income or Other Income for Revenue section / Direct Cost or Operating Expenses for Expense section',
      }),
    ),
    accounts: t.Optional(
      t.Array(PnlAccountSchema, {
        description:
          'A list of the movement on each account detail during the query period. Refer to the account detail element below',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PnlAccountClassSchema = t.Object(
  {
    total: t.Optional(t.Number({ format: 'double', description: 'Total revenue/expense value' })),
    accountTypes: t.Optional(
      t.Array(PnlAccountTypeSchema, {
        description:
          'Contains trading income and other income for revenue section / operating expenses and direct cost for expense section if the data is available for each section. Refer to the account type element below',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ProfitAndLossResponseSchema = t.Object(
  {
    startDate: t.Optional(t.Date({ description: 'Start date of the report' })),
    endDate: t.Optional(t.Date({ description: 'End date of the report' })),
    netProfitLoss: t.Optional(t.Number({ format: 'double', description: 'Net profit loss value' })),
    revenue: t.Optional(PnlAccountClassSchema),
    expense: t.Optional(PnlAccountClassSchema),
  },
  { additionalProperties: false },
)

export const TrialBalanceEntrySchema = t.Object(
  {
    value: t.Optional(
      t.Number({ format: 'double', description: 'Net movement or net balance in the account' }),
    ),
    entryType: t.Optional(
      t.String({ description: 'Sign (Debit/Credit) of the movement of balance in the account' }),
    ),
  },
  { additionalProperties: false },
)

export const TrialBalanceMovementSchema = t.Object(
  {
    debits: t.Optional(t.Number({ format: 'double', description: 'Debit amount' })),
    credits: t.Optional(t.Number({ format: 'double', description: 'Credit amount' })),
    movement: t.Optional(TrialBalanceEntrySchema),
    signedMovement: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Value of movement. Expense and Asset accounts code debits as positive. Revenue, Liability, and Equity accounts code debits as negative',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TrialBalanceAccountSchema = t.Object(
  {
    accountId: t.Optional(t.String({ format: 'uuid', description: 'ID of the account' })),
    accountType: t.Optional(
      t.String({
        description:
          "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      }),
    ),
    accountCode: t.Optional(
      t.String({ description: 'Customer defined alpha numeric account code e.g 200 or SALES' }),
    ),
    accountClass: t.Optional(
      t.String({
        description:
          "The class of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountClassTypes'>Account Class Types</a>",
      }),
    ),
    status: t.Optional(
      t.String({
        description:
          "Accounts with a status of ACTIVE can be updated to ARCHIVED. See <a href='https://developer.xero.com/documentation/api/types#AccountStatusCodes'>Account Status Codes</a>",
      }),
    ),
    reportingCode: t.Optional(t.String({ description: 'Reporting code (Shown if set)' })),
    accountName: t.Optional(t.String({ description: 'Name of the account' })),
    balance: t.Optional(TrialBalanceEntrySchema),
    signedBalance: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Value of balance. Expense and Asset accounts code debits as positive. Revenue, Liability, and Equity accounts code debits as negative',
      }),
    ),
    accountMovement: t.Optional(TrialBalanceMovementSchema),
  },
  { additionalProperties: false },
)

export const TrialBalanceResponseSchema = t.Object(
  {
    startDate: t.Optional(t.Date({ description: 'Start date of the report' })),
    endDate: t.Optional(t.Date({ description: 'End date of the report' })),
    accounts: t.Optional(
      t.Array(TrialBalanceAccountSchema, { description: 'Refer to the accounts section below' }),
    ),
  },
  { additionalProperties: false },
)

export const TotalDetailSchema = t.Object(
  {
    totalPaid: t.Optional(
      t.Number({
        format: 'double',
        description: 'Total paid invoice and cash value within the period.',
      }),
    ),
    totalOutstanding: t.Optional(
      t.Number({
        format: 'double',
        description: 'Total outstanding invoice value within the period.',
      }),
    ),
    totalCreditedUnApplied: t.Optional(
      t.Number({
        format: 'double',
        description: 'Total unapplied credited value within the period.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TotalOtherSchema = t.Object(
  {
    totalOutstandingAged: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Total outstanding invoice value within the period where the invoices are more than 90 days old',
      }),
    ),
    totalVoided: t.Optional(t.Number({ format: 'double', description: 'Total voided value.' })),
    totalCredited: t.Optional(t.Number({ format: 'double', description: 'Total credited value.' })),
  },
  { additionalProperties: false },
)

export const ContactTotalDetailSchema = t.Object(
  {
    totalPaid: t.Optional(
      t.Number({
        format: 'double',
        description: 'Total paid invoice and cash value for the contact within the period.',
      }),
    ),
    totalOutstanding: t.Optional(
      t.Number({
        format: 'double',
        description: 'Total outstanding invoice value for the contact within the period.',
      }),
    ),
    totalCreditedUnApplied: t.Optional(
      t.Number({
        format: 'double',
        description: 'Total unapplied credited value for the contact within the period.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ContactTotalOtherSchema = t.Object(
  {
    totalOutstandingAged: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Total outstanding invoice value for the contact within the period where the invoices are more than 90 days old',
      }),
    ),
    totalVoided: t.Optional(
      t.Number({ format: 'double', description: 'Total voided value for the contact.' }),
    ),
    totalCredited: t.Optional(
      t.Number({ format: 'double', description: 'Total credited value for the contact.' }),
    ),
    transactionCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of transactions for the contact.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ContactDetailSchema = t.Object(
  {
    contactId: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'ID of the contact associated with the transactions.\r\n\r\nTransactions with no contact will be grouped under the special ID: 86793108-198C-46D8-90A3-43C1D12686CE.\r\n\r\nTransactions that are receive or spend bank transfers will be grouped under the special ID: 207322B3-6A58-4BE7-80F1-430123914AD6',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the contact associated with the transactions.\r\n\r\nIf no contact is associated with the transactions this will appear as “None Provided”,\r\n\r\nFor receive or spend bank transfer transactions, this will appear as “Bank Transfer”.',
      }),
    ),
    total: t.Optional(t.Number({ format: 'double', description: 'Total value for the contact' })),
    totalDetail: t.Optional(ContactTotalDetailSchema),
    totalOther: t.Optional(ContactTotalOtherSchema),
    accountCodes: t.Optional(
      t.Array(t.String(), { description: 'A list of account codes involved in transactions.' }),
    ),
  },
  { additionalProperties: false },
)

export const ManualJournalTotalSchema = t.Object(
  {
    total: t.Optional(
      t.Number({ format: 'double', description: 'Total value of manual journals.' }),
    ),
  },
  { additionalProperties: false },
)

export const IncomeByContactResponseSchema = t.Object(
  {
    startDate: t.Optional(t.Date({ description: 'Start date of the report' })),
    endDate: t.Optional(t.Date({ description: 'End date of the report' })),
    total: t.Optional(t.Number({ format: 'double', description: 'Total value' })),
    totalDetail: t.Optional(TotalDetailSchema),
    totalOther: t.Optional(TotalOtherSchema),
    contacts: t.Optional(t.Array(ContactDetailSchema)),
    manualJournals: t.Optional(ManualJournalTotalSchema),
  },
  { additionalProperties: false },
)

export const ContactResponseSchema = t.Object(
  {
    contactId: t.Optional(t.String({ format: 'uuid', description: 'Xero Identifier of contact' })),
    contactName: t.Optional(t.String({ description: 'Full name of contact/organisation' })),
  },
  { additionalProperties: false },
)

export const LineItemResponseSchema = t.Object(
  {
    accountId: t.Optional(t.String({ format: 'uuid', description: 'Xero Identifier of account' })),
    reportingCode: t.Optional(t.String({ description: 'Shown if set' })),
    lineAmount: t.Optional(t.Number({ format: 'double', description: 'Amount of line item' })),
    accountType: t.Optional(t.String({ description: 'Account type' })),
  },
  { additionalProperties: false },
)

export const InvoiceResponseSchema = t.Object(
  {
    invoiceId: t.Optional(t.String({ format: 'uuid', description: 'Xero Identifier of invoice' })),
    contact: t.Optional(ContactResponseSchema),
    total: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      }),
    ),
    lineItems: t.Optional(
      t.Array(LineItemResponseSchema, { description: 'Not included in summary mode' }),
    ),
  },
  { additionalProperties: false },
)

export const CreditNoteResponseSchema = t.Object(
  {
    creditNoteId: t.Optional(
      t.String({ format: 'uuid', description: 'Xero Identifier of credit note' }),
    ),
    contact: t.Optional(ContactResponseSchema),
    total: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      }),
    ),
    lineItems: t.Optional(
      t.Array(LineItemResponseSchema, { description: 'Not included in summary mode' }),
    ),
  },
  { additionalProperties: false },
)

export const PrepaymentResponseSchema = t.Object(
  {
    prepaymentId: t.Optional(
      t.String({ format: 'uuid', description: 'Xero Identifier of prepayment' }),
    ),
    contact: t.Optional(ContactResponseSchema),
    total: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      }),
    ),
    lineItems: t.Optional(
      t.Array(LineItemResponseSchema, { description: 'Not included in summary mode' }),
    ),
  },
  { additionalProperties: false },
)

export const OverpaymentResponseSchema = t.Object(
  {
    overpaymentId: t.Optional(
      t.String({ format: 'uuid', description: 'Xero Identifier of overpayment' }),
    ),
    contact: t.Optional(ContactResponseSchema),
    total: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      }),
    ),
    lineItems: t.Optional(
      t.Array(LineItemResponseSchema, { description: 'Not included in summary mode' }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentResponseSchema = t.Object(
  {
    paymentId: t.Optional(t.String({ format: 'uuid', description: 'Xero Identifier of payment' })),
    batchPaymentId: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Xero Identifier of batch payment. Present if the payment was created as part of a batch.',
      }),
    ),
    date: t.Optional(
      t.Date({ description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06' }),
    ),
    amount: t.Optional(t.Number({ format: 'double', description: 'The amount of the payment' })),
    bankAmount: t.Optional(
      t.Number({ format: 'double', description: 'The bank amount of the payment' }),
    ),
    currencyRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
      }),
    ),
    invoice: t.Optional(InvoiceResponseSchema),
    creditNote: t.Optional(CreditNoteResponseSchema),
    prepayment: t.Optional(PrepaymentResponseSchema),
    overpayment: t.Optional(OverpaymentResponseSchema),
  },
  { additionalProperties: false },
)

export const BankTransactionResponseSchema = t.Object(
  {
    bankTransactionId: t.Optional(
      t.String({ format: 'uuid', description: 'Xero Identifier of transaction' }),
    ),
    batchPaymentId: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Xero Identifier of batch payment. Present if the transaction is part of a batch.',
      }),
    ),
    contact: t.Optional(ContactResponseSchema),
    date: t.Optional(t.Date({ description: 'Date of transaction - YYYY-MM-DD' })),
    amount: t.Optional(t.Number({ format: 'double', description: 'Amount of transaction' })),
    lineItems: t.Optional(
      t.Array(LineItemResponseSchema, {
        description:
          'The LineItems element can contain any number of individual LineItem sub-elements. Not included in summary mode',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StatementLineResponseSchema = t.Object(
  {
    statementLineId: t.Optional(
      t.String({ format: 'uuid', description: 'Xero Identifier of statement line' }),
    ),
    postedDate: t.Optional(t.Date({ description: 'Date of when statement line was posted' })),
    payee: t.Optional(t.String({ description: 'Payee description of statement line' })),
    reference: t.Optional(t.String({ description: 'Reference description of statement line' })),
    notes: t.Optional(t.String({ description: 'Notes description of statement line' })),
    chequeNo: t.Optional(t.String({ description: 'Cheque number of statement line' })),
    amount: t.Optional(t.Number({ format: 'double', description: 'Amount of statement line' })),
    transactionDate: t.Optional(t.Date({ description: 'Transaction date of statement line' })),
    type: t.Optional(t.String({ description: 'Type of statement line' })),
    isReconciled: t.Optional(
      t.Boolean({ description: 'Boolean to show if statement line is reconciled' }),
    ),
    isDuplicate: t.Optional(
      t.Boolean({ description: 'Boolean to show if statement line is duplicate' }),
    ),
    isDeleted: t.Optional(
      t.Boolean({ description: 'Boolean to show if statement line is deleted' }),
    ),
    payments: t.Optional(
      t.Array(PaymentResponseSchema, {
        description: 'List of payments associated with reconciled statement lines',
      }),
    ),
    bankTransactions: t.Optional(
      t.Array(BankTransactionResponseSchema, {
        description: 'List of bank transactions associated with reconciled statement lines',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StatementResponseSchema = t.Object(
  {
    statementId: t.Optional(
      t.String({ format: 'uuid', description: 'Xero Identifier of statement' }),
    ),
    startDate: t.Optional(t.Date({ description: 'Start date of statement' })),
    endDate: t.Optional(t.Date({ description: 'End date of statement' })),
    importedDateTimeUtc: t.Optional(
      t.Date({ description: 'Utc date time of when the statement was imported in Xero' }),
    ),
    importSource: t.Optional(
      t.String({
        description:
          'Identifies where the statement data in Xero was sourced, 1) direct bank feed, automatically loaded from the bank (eg STMTIMPORTSRC/CBAFEED); 2) indirect bank feed, automatically loaded from a 3rd party provider (eg STMTIMPORTSRC/YODLEE); 3) manually uploaded bank feed (eg STMTIMPORTSRC/CSV) or 4) manually entered statement data (STMTIMPORTSRC/MANUAL).',
      }),
    ),
    startBalance: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Opening balance sourced from imported bank statements (if supplied). Note, for manually uploaded statements, this balance is also manual and usually not supplied. Where not supplied, the value will be 0.',
      }),
    ),
    endBalance: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Closing balance sourced from imported bank statements (if supplied). Note, for manually uploaded statements, this balance is also manual and usually not supplied. Where not supplied, the value will be 0.',
      }),
    ),
    indicativeStartBalance: t.Optional(
      t.Number({
        format: 'double',
        description:
          "Opening statement balance calculated in Xero (= bank account conversion balance plus sum of imported bank statement lines). Note: If indicative statement balance doesn't match imported statement balance for the same date, either the conversion (opening at inception) balance in Xero is wrong or there's an error in the bank statement lines in Xero. Ref: https://central.xero.com/s/article/Compare-the-statement-balance-in-Xero-to-your-actual-bank-balance?userregion=true\n",
      }),
    ),
    indicativeEndBalance: t.Optional(
      t.Number({
        format: 'double',
        description:
          "Closing statement balance calculated in Xero (= bank account conversion balance plus sum of imported bank statement lines). Note: If indicative statement balance doesn't match imported statement balance for the same date, either the conversion (opening at inception) balance in Xero is wrong or there's an error in the bank statement lines in Xero. Ref: https://central.xero.com/s/article/Compare-the-statement-balance-in-Xero-to-your-actual-bank-balance?userregion=true \n",
      }),
    ),
    statementLines: t.Optional(
      t.Array(StatementLineResponseSchema, { description: 'List of statement lines' }),
    ),
  },
  { additionalProperties: false },
)

export const BankStatementAccountingResponseSchema = t.Object(
  {
    bankAccountId: t.Optional(
      t.String({ format: 'uuid', description: 'Xero Identifier of bank account' }),
    ),
    bankAccountName: t.Optional(t.String({ description: 'Name of bank account' })),
    bankAccountCurrencyCode: t.Optional(
      t.String({ description: 'Currency code of the bank account' }),
    ),
    statements: t.Optional(
      t.Array(StatementResponseSchema, {
        description: 'List of bank statements and linked accounting data for the requested period',
      }),
    ),
  },
  { additionalProperties: false },
)
