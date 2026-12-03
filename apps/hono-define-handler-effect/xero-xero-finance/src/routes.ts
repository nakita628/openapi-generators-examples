import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ProblemTypeSchema = Schema.Literals([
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

export type ProblemType = Schema.Schema.Type<typeof ProblemTypeSchema>

export const ProblemSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(ProblemTypeSchema),
    title: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    detail: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'title', 'status', 'detail'].includes(key)),
  ),
)

export type Problem = Schema.Schema.Type<typeof ProblemSchema>

export const DataSourceResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    directBankFeed: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.   This gives an indication on the certainty of correctness of the data.',
      }),
    ),
    fileUpload: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data.',
      }),
    ),
    manual: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data.',
      }),
    ),
    directBankFeedPos: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.  This gives an indication on the certainty of correctness of the data.  Only positive transactions are included.',
      }),
    ),
    fileUploadPos: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data. Only positive transactions are included.',
      }),
    ),
    manualPos: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data. Only positive transactions are included.',
      }),
    ),
    directBankFeedNeg: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a direct bank feed in to Xero via an API integration.   This could be from a bank or aggregator.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      }),
    ),
    fileUploadNeg: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all statement lines where the source of the data was a file manually uploaded in to Xero.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      }),
    ),
    manualNeg: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all statement lines where the source of the data was manually input in to Xero.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      }),
    ),
    otherPos: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.  Only positive transactions are included.',
      }),
    ),
    otherNeg: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.  Only negative transactions are included.',
      }),
    ),
    other: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all statement lines where the source of the data was unknown.   This gives an indication on the certainty of correctness of the data.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'directBankFeed',
        'fileUpload',
        'manual',
        'directBankFeedPos',
        'fileUploadPos',
        'manualPos',
        'directBankFeedNeg',
        'fileUploadNeg',
        'manualNeg',
        'otherPos',
        'otherNeg',
        'other',
      ].includes(key),
    ),
  ),
)

export type DataSourceResponse = Schema.Schema.Type<typeof DataSourceResponseSchema>

export const StatementLinesResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    unreconciledAmountPos: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all statement lines where both the reconciled flag is set to FALSE, and the amount is positive.',
      }),
    ),
    unreconciledAmountNeg: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all statement lines where both the reconciled flag is set to FALSE, and the amount is negative.',
      }),
    ),
    unreconciledLines: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Count of all statement lines where the reconciled flag is set to FALSE.',
      }),
    ),
    avgDaysUnreconciledPos: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum-product of age of statement line in days multiplied by transaction amount, divided by the sum of transaction amount - in for those statement lines in which the reconciled flag is set to FALSE, and the amount is positive. Provides an indication of the age of unreconciled transactions.',
      }),
    ),
    avgDaysUnreconciledNeg: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum-product of age of statement line in days multiplied by transaction amount, divided by the sum of transaction amount - in for those statement lines in which the reconciled flag is set to FALSE, and the amount is negative. Provides an indication of the age of unreconciled transactions.',
      }),
    ),
    earliestUnreconciledTransaction: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'UTC Date which is the earliest transaction date of a statement line for which the reconciled flag is set to FALSE.  This date is represented in ISO 8601 format.',
      }),
    ),
    latestUnreconciledTransaction: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'UTC Date which is the latest transaction date of a statement line for which the reconciled flag is set to FALSE.  This date is represented in ISO 8601 format.',
      }),
    ),
    deletedAmount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all deleted statement lines.  Transactions may be deleted due to duplication or otherwise.',
      }),
    ),
    totalAmount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all statement lines.  This is used as a metric of comparison to the unreconciled figures above.',
      }),
    ),
    dataSource: Schema.optionalKey(DataSourceResponseSchema),
    earliestReconciledTransaction: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'UTC Date which is the earliest transaction date of a statement line for which the reconciled flag is set to TRUE.  This date is represented in ISO 8601 format.',
      }),
    ),
    latestReconciledTransaction: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'UTC Date which is the latest transaction date of a statement line for which the reconciled flag is set to TRUE.  This date is represented in ISO 8601 format.',
      }),
    ),
    reconciledAmountPos: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all statement lines where both the reconciled flag is set to TRUE, and the amount is positive.',
      }),
    ),
    reconciledAmountNeg: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Sum of the amounts of all statement lines where both the reconciled flag is set to TRUE, and the amount is negative.',
      }),
    ),
    reconciledLines: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Count of all statement lines where the reconciled flag is set to TRUE',
      }),
    ),
    totalAmountPos: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Sum of the amounts of all statement lines where the amount is positive',
      }),
    ),
    totalAmountNeg: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Sum of the amounts of all statement lines where the amount is negative.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'unreconciledAmountPos',
        'unreconciledAmountNeg',
        'unreconciledLines',
        'avgDaysUnreconciledPos',
        'avgDaysUnreconciledNeg',
        'earliestUnreconciledTransaction',
        'latestUnreconciledTransaction',
        'deletedAmount',
        'totalAmount',
        'dataSource',
        'earliestReconciledTransaction',
        'latestReconciledTransaction',
        'reconciledAmountPos',
        'reconciledAmountNeg',
        'reconciledLines',
        'totalAmountPos',
        'totalAmountNeg',
      ].includes(key),
    ),
  ),
)

export type StatementLinesResponse = Schema.Schema.Type<typeof StatementLinesResponseSchema>

export const CurrentStatementResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'Looking at the most recent bank statement, this field indicates the first date which transactions on this statement pertain to. This date is represented in ISO 8601 format.',
      }),
    ),
    endDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'Looking at the most recent bank statement, this field indicates the last date which transactions on this statement pertain to. This date is represented in ISO 8601 format.',
      }),
    ),
    startBalance: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Looking at the most recent bank statement, this field indicates the balance before the transactions on the statement are applied (note, this is not always populated by the bank in every single instance (~10%)).',
      }),
    ),
    endBalance: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Looking at the most recent bank statement, this field indicates the balance after the transactions on the statement are applied (note, this is not always populated by the bank in every single instance (~10%)).',
      }),
    ),
    importedDateTimeUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Looking at the most recent bank statement, this field indicates when the document was imported into Xero.  This date is represented in ISO 8601 format.',
      }),
    ),
    importSourceType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Looking at the most recent bank statement, this field indicates the source of the data (direct bank feed, file upload, or manual keying).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'startDate',
        'endDate',
        'startBalance',
        'endBalance',
        'importedDateTimeUtc',
        'importSourceType',
      ].includes(key),
    ),
  ),
)

export type CurrentStatementResponse = Schema.Schema.Type<typeof CurrentStatementResponseSchema>

export const BankStatementResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    statementLines: Schema.optionalKey(StatementLinesResponseSchema),
    currentStatement: Schema.optionalKey(CurrentStatementResponseSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['statementLines', 'currentStatement'].includes(key)),
  ),
)

export type BankStatementResponse = Schema.Schema.Type<typeof BankStatementResponseSchema>

export const CashAccountResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    unreconciledAmountPos: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Total value of transactions in the journals which are not reconciled to bank statement lines, and have a positive (debit) value.',
      }),
    ),
    unreconciledAmountNeg: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Total value of transactions in the journals which are not reconciled to bank statement lines, and have a negative (credit) value.',
      }),
    ),
    startingBalance: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Starting (or historic) balance from the journals (manually keyed in by users on account creation - unverified).',
      }),
    ),
    accountBalance: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Current cash at bank accounting value from the journals.',
      }),
    ),
    balanceCurrency: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Currency which the cashAccount transactions relate to.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'unreconciledAmountPos',
        'unreconciledAmountNeg',
        'startingBalance',
        'accountBalance',
        'balanceCurrency',
      ].includes(key),
    ),
  ),
)

export type CashAccountResponse = Schema.Schema.Type<typeof CashAccountResponseSchema>

export const StatementBalanceResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Total closing balance of the account. This includes both reconciled and unreconciled bank statement lines. The closing balance will always be represented as a positive number, with it’s debit/credit status defined in the statementBalanceDebitCredit field.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The DEBIT or CREDIT status of the account. Cash accounts in credit have a negative balance.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['value', 'type'].includes(key))),
)

export type StatementBalanceResponse = Schema.Schema.Type<typeof StatementBalanceResponseSchema>

export const CashValidationResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'The Xero identifier for an account',
      }),
    ),
    statementBalance: Schema.optionalKey(StatementBalanceResponseSchema),
    statementBalanceDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'UTC Date when the last bank statement item was entered into Xero. This date is represented in ISO 8601 format.',
      }),
    ),
    bankStatement: Schema.optionalKey(BankStatementResponseSchema),
    cashAccount: Schema.optionalKey(CashAccountResponseSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountId',
        'statementBalance',
        'statementBalanceDate',
        'bankStatement',
        'cashAccount',
      ].includes(key),
    ),
  ),
)

export type CashValidationResponse = Schema.Schema.Type<typeof CashValidationResponseSchema>

export const BalanceSheetAccountDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(Schema.String.annotate({ description: 'Accounting code' })),
    accountID: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'ID of the account' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Account name' })),
    reportingCode: Schema.optionalKey(Schema.String.annotate({ description: 'Reporting code' })),
    total: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total movement on this account' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['code', 'accountID', 'name', 'reportingCode', 'total'].includes(key),
    ),
  ),
)

export type BalanceSheetAccountDetail = Schema.Schema.Type<typeof BalanceSheetAccountDetailSchema>

export const BalanceSheetAccountTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    accountType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      }),
    ),
    accounts: Schema.optionalKey(
      Schema.Array(BalanceSheetAccountDetailSchema).annotate({
        description:
          'A list of all accounts of this type. Refer to the Account section below for each account element detail.',
      }),
    ),
    total: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total value of all the accounts in this type' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountType', 'accounts', 'total'].includes(key)),
  ),
)

export type BalanceSheetAccountType = Schema.Schema.Type<typeof BalanceSheetAccountTypeSchema>

export const BalanceSheetAccountGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    accountTypes: Schema.optionalKey(Schema.Array(BalanceSheetAccountTypeSchema)),
    total: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total value of all the accounts in this type' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountTypes', 'total'].includes(key)),
  ),
)

export type BalanceSheetAccountGroup = Schema.Schema.Type<typeof BalanceSheetAccountGroupSchema>

export const BalanceSheetResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    balanceDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'Balance date of the report' }),
    ),
    asset: Schema.optionalKey(BalanceSheetAccountGroupSchema),
    liability: Schema.optionalKey(BalanceSheetAccountGroupSchema),
    equity: Schema.optionalKey(BalanceSheetAccountGroupSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['balanceDate', 'asset', 'liability', 'equity'].includes(key),
    ),
  ),
)

export type BalanceSheetResponse = Schema.Schema.Type<typeof BalanceSheetResponseSchema>

export const CashBalanceSchema = Schema.StructWithRest(
  Schema.Struct({
    openingCashBalance: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Opening balance of cash and cash equivalents' }),
    ),
    closingCashBalance: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Closing balance of cash and cash equivalents' }),
    ),
    netCashMovement: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Net movement of cash and cash equivalents for the period',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['openingCashBalance', 'closingCashBalance', 'netCashMovement'].includes(key),
    ),
  ),
)

export type CashBalance = Schema.Schema.Type<typeof CashBalanceSchema>

export const CashflowAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'ID of the account' }),
    ),
    accountType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      }),
    ),
    accountClass: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The class of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountClassTypes'>Account Class Types</a>",
      }),
    ),
    code: Schema.optionalKey(Schema.String.annotate({ description: 'Account code' })),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Account name' })),
    reportingCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'Reporting code used for cash flow classification' }),
    ),
    total: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total amount for the account' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountId',
        'accountType',
        'accountClass',
        'code',
        'name',
        'reportingCode',
        'total',
      ].includes(key),
    ),
  ),
)

export type CashflowAccount = Schema.Schema.Type<typeof CashflowAccountSchema>

export const CashflowTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the activity' })),
    total: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total value of the activity' }),
    ),
    accounts: Schema.optionalKey(
      Schema.Array(CashflowAccountSchema).annotate({
        description: 'List of the accounts in this activity',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'total', 'accounts'].includes(key)),
  ),
)

export type CashflowType = Schema.Schema.Type<typeof CashflowTypeSchema>

export const CashflowActivitySchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Name of the cashflow activity type. It will be either Operating Activities, Investing Activities or Financing Activities',
      }),
    ),
    total: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total value of the activity type' }),
    ),
    cashflowTypes: Schema.optionalKey(Schema.Array(CashflowTypeSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'total', 'cashflowTypes'].includes(key)),
  ),
)

export type CashflowActivity = Schema.Schema.Type<typeof CashflowActivitySchema>

export const CashflowResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'Start date of the report' }),
    ),
    endDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'End date of the report' }),
    ),
    cashBalance: Schema.optionalKey(CashBalanceSchema),
    cashflowActivities: Schema.optionalKey(
      Schema.Array(CashflowActivitySchema).annotate({
        description: 'Break down of cash and cash equivalents for the period',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['startDate', 'endDate', 'cashBalance', 'cashflowActivities'].includes(key),
    ),
  ),
)

export type CashflowResponse = Schema.Schema.Type<typeof CashflowResponseSchema>

export const PnlAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    accountID: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'ID of the account' }),
    ),
    accountType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      }),
    ),
    code: Schema.optionalKey(Schema.String.annotate({ description: 'Account code' })),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Account name' })),
    reportingCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'Reporting code (Shown if set)' }),
    ),
    total: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total movement on this account' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['accountID', 'accountType', 'code', 'name', 'reportingCode', 'total'].includes(key),
    ),
  ),
)

export type PnlAccount = Schema.Schema.Type<typeof PnlAccountSchema>

export const PnlAccountTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    total: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total movement on this account type' }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Name of this account type, it will be either Trading Income or Other Income for Revenue section / Direct Cost or Operating Expenses for Expense section',
      }),
    ),
    accounts: Schema.optionalKey(
      Schema.Array(PnlAccountSchema).annotate({
        description:
          'A list of the movement on each account detail during the query period. Refer to the account detail element below',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['total', 'title', 'accounts'].includes(key)),
  ),
)

export type PnlAccountType = Schema.Schema.Type<typeof PnlAccountTypeSchema>

export const PnlAccountClassSchema = Schema.StructWithRest(
  Schema.Struct({
    total: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total revenue/expense value' }),
    ),
    accountTypes: Schema.optionalKey(
      Schema.Array(PnlAccountTypeSchema).annotate({
        description:
          'Contains trading income and other income for revenue section / operating expenses and direct cost for expense section if the data is available for each section. Refer to the account type element below',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['total', 'accountTypes'].includes(key)),
  ),
)

export type PnlAccountClass = Schema.Schema.Type<typeof PnlAccountClassSchema>

export const ProfitAndLossResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'Start date of the report' }),
    ),
    endDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'End date of the report' }),
    ),
    netProfitLoss: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Net profit loss value' }),
    ),
    revenue: Schema.optionalKey(PnlAccountClassSchema),
    expense: Schema.optionalKey(PnlAccountClassSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['startDate', 'endDate', 'netProfitLoss', 'revenue', 'expense'].includes(key),
    ),
  ),
)

export type ProfitAndLossResponse = Schema.Schema.Type<typeof ProfitAndLossResponseSchema>

export const TrialBalanceEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Net movement or net balance in the account' }),
    ),
    entryType: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Sign (Debit/Credit) of the movement of balance in the account',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['value', 'entryType'].includes(key)),
  ),
)

export type TrialBalanceEntry = Schema.Schema.Type<typeof TrialBalanceEntrySchema>

export const TrialBalanceMovementSchema = Schema.StructWithRest(
  Schema.Struct({
    debits: Schema.optionalKey(Schema.Number.annotate({ description: 'Debit amount' })),
    credits: Schema.optionalKey(Schema.Number.annotate({ description: 'Credit amount' })),
    movement: Schema.optionalKey(TrialBalanceEntrySchema),
    signedMovement: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Value of movement. Expense and Asset accounts code debits as positive. Revenue, Liability, and Equity accounts code debits as negative',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['debits', 'credits', 'movement', 'signedMovement'].includes(key),
    ),
  ),
)

export type TrialBalanceMovement = Schema.Schema.Type<typeof TrialBalanceMovementSchema>

export const TrialBalanceAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'ID of the account' }),
    ),
    accountType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The type of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountTypes'>Account Types</a>",
      }),
    ),
    accountCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Customer defined alpha numeric account code e.g 200 or SALES',
      }),
    ),
    accountClass: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The class of the account. See <a href='https://developer.xero.com/documentation/api/types#AccountClassTypes'>Account Class Types</a>",
      }),
    ),
    status: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Accounts with a status of ACTIVE can be updated to ARCHIVED. See <a href='https://developer.xero.com/documentation/api/types#AccountStatusCodes'>Account Status Codes</a>",
      }),
    ),
    reportingCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'Reporting code (Shown if set)' }),
    ),
    accountName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the account' })),
    balance: Schema.optionalKey(TrialBalanceEntrySchema),
    signedBalance: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Value of balance. Expense and Asset accounts code debits as positive. Revenue, Liability, and Equity accounts code debits as negative',
      }),
    ),
    accountMovement: Schema.optionalKey(TrialBalanceMovementSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountId',
        'accountType',
        'accountCode',
        'accountClass',
        'status',
        'reportingCode',
        'accountName',
        'balance',
        'signedBalance',
        'accountMovement',
      ].includes(key),
    ),
  ),
)

export type TrialBalanceAccount = Schema.Schema.Type<typeof TrialBalanceAccountSchema>

export const TrialBalanceResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'Start date of the report' }),
    ),
    endDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'End date of the report' }),
    ),
    accounts: Schema.optionalKey(
      Schema.Array(TrialBalanceAccountSchema).annotate({
        description: 'Refer to the accounts section below',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['startDate', 'endDate', 'accounts'].includes(key)),
  ),
)

export type TrialBalanceResponse = Schema.Schema.Type<typeof TrialBalanceResponseSchema>

export const TotalDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    totalPaid: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Total paid invoice and cash value within the period.',
      }),
    ),
    totalOutstanding: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total outstanding invoice value within the period.' }),
    ),
    totalCreditedUnApplied: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total unapplied credited value within the period.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['totalPaid', 'totalOutstanding', 'totalCreditedUnApplied'].includes(key),
    ),
  ),
)

export type TotalDetail = Schema.Schema.Type<typeof TotalDetailSchema>

export const TotalOtherSchema = Schema.StructWithRest(
  Schema.Struct({
    totalOutstandingAged: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Total outstanding invoice value within the period where the invoices are more than 90 days old',
      }),
    ),
    totalVoided: Schema.optionalKey(Schema.Number.annotate({ description: 'Total voided value.' })),
    totalCredited: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total credited value.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['totalOutstandingAged', 'totalVoided', 'totalCredited'].includes(key),
    ),
  ),
)

export type TotalOther = Schema.Schema.Type<typeof TotalOtherSchema>

export const ContactTotalDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    totalPaid: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Total paid invoice and cash value for the contact within the period.',
      }),
    ),
    totalOutstanding: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Total outstanding invoice value for the contact within the period.',
      }),
    ),
    totalCreditedUnApplied: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Total unapplied credited value for the contact within the period.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['totalPaid', 'totalOutstanding', 'totalCreditedUnApplied'].includes(key),
    ),
  ),
)

export type ContactTotalDetail = Schema.Schema.Type<typeof ContactTotalDetailSchema>

export const ContactTotalOtherSchema = Schema.StructWithRest(
  Schema.Struct({
    totalOutstandingAged: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Total outstanding invoice value for the contact within the period where the invoices are more than 90 days old',
      }),
    ),
    totalVoided: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total voided value for the contact.' }),
    ),
    totalCredited: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total credited value for the contact.' }),
    ),
    transactionCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of transactions for the contact.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['totalOutstandingAged', 'totalVoided', 'totalCredited', 'transactionCount'].includes(key),
    ),
  ),
)

export type ContactTotalOther = Schema.Schema.Type<typeof ContactTotalOtherSchema>

export const ContactDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    contactId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'ID of the contact associated with the transactions.\r\n\r\nTransactions with no contact will be grouped under the special ID: 86793108-198C-46D8-90A3-43C1D12686CE.\r\n\r\nTransactions that are receive or spend bank transfers will be grouped under the special ID: 207322B3-6A58-4BE7-80F1-430123914AD6',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Name of the contact associated with the transactions.\r\n\r\nIf no contact is associated with the transactions this will appear as “None Provided”,\r\n\r\nFor receive or spend bank transfer transactions, this will appear as “Bank Transfer”.',
      }),
    ),
    total: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total value for the contact' }),
    ),
    totalDetail: Schema.optionalKey(ContactTotalDetailSchema),
    totalOther: Schema.optionalKey(ContactTotalOtherSchema),
    accountCodes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'A list of account codes involved in transactions.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['contactId', 'name', 'total', 'totalDetail', 'totalOther', 'accountCodes'].includes(key),
    ),
  ),
)

export type ContactDetail = Schema.Schema.Type<typeof ContactDetailSchema>

export const ManualJournalTotalSchema = Schema.StructWithRest(
  Schema.Struct({
    total: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total value of manual journals.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['total'].includes(key))))

export type ManualJournalTotal = Schema.Schema.Type<typeof ManualJournalTotalSchema>

export const IncomeByContactResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'Start date of the report' }),
    ),
    endDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'End date of the report' }),
    ),
    total: Schema.optionalKey(Schema.Number.annotate({ description: 'Total value' })),
    totalDetail: Schema.optionalKey(TotalDetailSchema),
    totalOther: Schema.optionalKey(TotalOtherSchema),
    contacts: Schema.optionalKey(Schema.Array(ContactDetailSchema)),
    manualJournals: Schema.optionalKey(ManualJournalTotalSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'startDate',
        'endDate',
        'total',
        'totalDetail',
        'totalOther',
        'contacts',
        'manualJournals',
      ].includes(key),
    ),
  ),
)

export type IncomeByContactResponse = Schema.Schema.Type<typeof IncomeByContactResponseSchema>

export const ContactResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    contactId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Xero Identifier of contact' }),
    ),
    contactName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Full name of contact/organisation' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['contactId', 'contactName'].includes(key)),
  ),
)

export type ContactResponse = Schema.Schema.Type<typeof ContactResponseSchema>

export const LineItemResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Xero Identifier of account' }),
    ),
    reportingCode: Schema.optionalKey(Schema.String.annotate({ description: 'Shown if set' })),
    lineAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount of line item' })),
    accountType: Schema.optionalKey(Schema.String.annotate({ description: 'Account type' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['accountId', 'reportingCode', 'lineAmount', 'accountType'].includes(key),
    ),
  ),
)

export type LineItemResponse = Schema.Schema.Type<typeof LineItemResponseSchema>

export const InvoiceResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    invoiceId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Xero Identifier of invoice' }),
    ),
    contact: Schema.optionalKey(ContactResponseSchema),
    total: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      }),
    ),
    lineItems: Schema.optionalKey(
      Schema.Array(LineItemResponseSchema).annotate({
        description: 'Not included in summary mode',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['invoiceId', 'contact', 'total', 'lineItems'].includes(key)),
  ),
)

export type InvoiceResponse = Schema.Schema.Type<typeof InvoiceResponseSchema>

export const CreditNoteResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    creditNoteId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Xero Identifier of credit note',
      }),
    ),
    contact: Schema.optionalKey(ContactResponseSchema),
    total: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      }),
    ),
    lineItems: Schema.optionalKey(
      Schema.Array(LineItemResponseSchema).annotate({
        description: 'Not included in summary mode',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['creditNoteId', 'contact', 'total', 'lineItems'].includes(key),
    ),
  ),
)

export type CreditNoteResponse = Schema.Schema.Type<typeof CreditNoteResponseSchema>

export const PrepaymentResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    prepaymentId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Xero Identifier of prepayment',
      }),
    ),
    contact: Schema.optionalKey(ContactResponseSchema),
    total: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      }),
    ),
    lineItems: Schema.optionalKey(
      Schema.Array(LineItemResponseSchema).annotate({
        description: 'Not included in summary mode',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['prepaymentId', 'contact', 'total', 'lineItems'].includes(key),
    ),
  ),
)

export type PrepaymentResponse = Schema.Schema.Type<typeof PrepaymentResponseSchema>

export const OverpaymentResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    overpaymentId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Xero Identifier of overpayment',
      }),
    ),
    contact: Schema.optionalKey(ContactResponseSchema),
    total: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax); Not included in summary mode',
      }),
    ),
    lineItems: Schema.optionalKey(
      Schema.Array(LineItemResponseSchema).annotate({
        description: 'Not included in summary mode',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['overpaymentId', 'contact', 'total', 'lineItems'].includes(key),
    ),
  ),
)

export type OverpaymentResponse = Schema.Schema.Type<typeof OverpaymentResponseSchema>

export const PaymentResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    paymentId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Xero Identifier of payment' }),
    ),
    batchPaymentId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'Xero Identifier of batch payment. Present if the payment was created as part of a batch.',
      }),
    ),
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06' }),
    ),
    amount: Schema.optionalKey(
      Schema.Number.annotate({ description: 'The amount of the payment' }),
    ),
    bankAmount: Schema.optionalKey(
      Schema.Number.annotate({ description: 'The bank amount of the payment' }),
    ),
    currencyRate: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
      }),
    ),
    invoice: Schema.optionalKey(InvoiceResponseSchema),
    creditNote: Schema.optionalKey(CreditNoteResponseSchema),
    prepayment: Schema.optionalKey(PrepaymentResponseSchema),
    overpayment: Schema.optionalKey(OverpaymentResponseSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'paymentId',
        'batchPaymentId',
        'date',
        'amount',
        'bankAmount',
        'currencyRate',
        'invoice',
        'creditNote',
        'prepayment',
        'overpayment',
      ].includes(key),
    ),
  ),
)

export type PaymentResponse = Schema.Schema.Type<typeof PaymentResponseSchema>

export const BankTransactionResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    bankTransactionId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Xero Identifier of transaction',
      }),
    ),
    batchPaymentId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'Xero Identifier of batch payment. Present if the transaction is part of a batch.',
      }),
    ),
    contact: Schema.optionalKey(ContactResponseSchema),
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'Date of transaction - YYYY-MM-DD' }),
    ),
    amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount of transaction' })),
    lineItems: Schema.optionalKey(
      Schema.Array(LineItemResponseSchema).annotate({
        description:
          'The LineItems element can contain any number of individual LineItem sub-elements. Not included in summary mode',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['bankTransactionId', 'batchPaymentId', 'contact', 'date', 'amount', 'lineItems'].includes(
        key,
      ),
    ),
  ),
)

export type BankTransactionResponse = Schema.Schema.Type<typeof BankTransactionResponseSchema>

export const StatementLineResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    statementLineId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Xero Identifier of statement line',
      }),
    ),
    postedDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'Date of when statement line was posted' }),
    ),
    payee: Schema.optionalKey(
      Schema.String.annotate({ description: 'Payee description of statement line' }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Reference description of statement line' }),
    ),
    notes: Schema.optionalKey(
      Schema.String.annotate({ description: 'Notes description of statement line' }),
    ),
    chequeNo: Schema.optionalKey(
      Schema.String.annotate({ description: 'Cheque number of statement line' }),
    ),
    amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount of statement line' })),
    transactionDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'Transaction date of statement line' }),
    ),
    type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of statement line' })),
    isReconciled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Boolean to show if statement line is reconciled' }),
    ),
    isDuplicate: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Boolean to show if statement line is duplicate' }),
    ),
    isDeleted: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Boolean to show if statement line is deleted' }),
    ),
    payments: Schema.optionalKey(
      Schema.Array(PaymentResponseSchema).annotate({
        description: 'List of payments associated with reconciled statement lines',
      }),
    ),
    bankTransactions: Schema.optionalKey(
      Schema.Array(BankTransactionResponseSchema).annotate({
        description: 'List of bank transactions associated with reconciled statement lines',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'statementLineId',
        'postedDate',
        'payee',
        'reference',
        'notes',
        'chequeNo',
        'amount',
        'transactionDate',
        'type',
        'isReconciled',
        'isDuplicate',
        'isDeleted',
        'payments',
        'bankTransactions',
      ].includes(key),
    ),
  ),
)

export type StatementLineResponse = Schema.Schema.Type<typeof StatementLineResponseSchema>

export const StatementResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    statementId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Xero Identifier of statement',
      }),
    ),
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'Start date of statement' }),
    ),
    endDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'End date of statement' }),
    ),
    importedDateTimeUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Utc date time of when the statement was imported in Xero' }),
    ),
    importSource: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Identifies where the statement data in Xero was sourced, 1) direct bank feed, automatically loaded from the bank (eg STMTIMPORTSRC/CBAFEED); 2) indirect bank feed, automatically loaded from a 3rd party provider (eg STMTIMPORTSRC/YODLEE); 3) manually uploaded bank feed (eg STMTIMPORTSRC/CSV) or 4) manually entered statement data (STMTIMPORTSRC/MANUAL).',
      }),
    ),
    startBalance: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Opening balance sourced from imported bank statements (if supplied). Note, for manually uploaded statements, this balance is also manual and usually not supplied. Where not supplied, the value will be 0.',
      }),
    ),
    endBalance: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Closing balance sourced from imported bank statements (if supplied). Note, for manually uploaded statements, this balance is also manual and usually not supplied. Where not supplied, the value will be 0.',
      }),
    ),
    indicativeStartBalance: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Opening statement balance calculated in Xero (= bank account conversion balance plus sum of imported bank statement lines). Note: If indicative statement balance doesn't match imported statement balance for the same date, either the conversion (opening at inception) balance in Xero is wrong or there's an error in the bank statement lines in Xero. Ref: https://central.xero.com/s/article/Compare-the-statement-balance-in-Xero-to-your-actual-bank-balance?userregion=true\n",
      }),
    ),
    indicativeEndBalance: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Closing statement balance calculated in Xero (= bank account conversion balance plus sum of imported bank statement lines). Note: If indicative statement balance doesn't match imported statement balance for the same date, either the conversion (opening at inception) balance in Xero is wrong or there's an error in the bank statement lines in Xero. Ref: https://central.xero.com/s/article/Compare-the-statement-balance-in-Xero-to-your-actual-bank-balance?userregion=true \n",
      }),
    ),
    statementLines: Schema.optionalKey(
      Schema.Array(StatementLineResponseSchema).annotate({
        description: 'List of statement lines',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'statementId',
        'startDate',
        'endDate',
        'importedDateTimeUtc',
        'importSource',
        'startBalance',
        'endBalance',
        'indicativeStartBalance',
        'indicativeEndBalance',
        'statementLines',
      ].includes(key),
    ),
  ),
)

export type StatementResponse = Schema.Schema.Type<typeof StatementResponseSchema>

export const BankStatementAccountingResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    bankAccountId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Xero Identifier of bank account',
      }),
    ),
    bankAccountName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of bank account' }),
    ),
    bankAccountCurrencyCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'Currency code of the bank account' }),
    ),
    statements: Schema.optionalKey(
      Schema.Array(StatementResponseSchema).annotate({
        description: 'List of bank statements and linked accounting data for the requested period',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['bankAccountId', 'bankAccountName', 'bankAccountCurrencyCode', 'statements'].includes(key),
    ),
  ),
)

export type BankStatementAccountingResponse = Schema.Schema.Type<
  typeof BankStatementAccountingResponseSchema
>

export const RequiredHeaderParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      balanceDate: Schema.optionalKey(Schema.String),
      asAtSystemDate: Schema.optionalKey(Schema.String),
      beginDate: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(CashValidationResponseSchema)),
})

export const getFinancialStatementsBalanceSheetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ balanceDate: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(BalanceSheetResponseSchema),
})

export const getFinancialStatementsCashflowHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startDate: Schema.optionalKey(Schema.String),
      endDate: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(CashflowResponseSchema),
})

export const getFinancialStatementsProfitAndLossHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startDate: Schema.optionalKey(Schema.String),
      endDate: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ProfitAndLossResponseSchema),
})

export const getFinancialStatementsTrialBalanceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ endDate: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TrialBalanceResponseSchema),
})

export const getFinancialStatementsContactsRevenueHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      contactIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
        ).annotate({
          jsonSchemaExamples: [
            ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
          ],
        }),
      ),
      includeManualJournals: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      startDate: Schema.optionalKey(Schema.String),
      endDate: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(IncomeByContactResponseSchema),
})

export const getFinancialStatementsContactsExpenseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      contactIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
        ).annotate({
          jsonSchemaExamples: [
            ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
          ],
        }),
      ),
      includeManualJournals: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      startDate: Schema.optionalKey(Schema.String),
      endDate: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(IncomeByContactResponseSchema),
})

export const getBankStatementsPlusStatementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      BankAccountID: Schema.String.check(Schema.isUUID()),
      FromDate: Schema.String.annotate({ jsonSchemaExamples: ['2020-07-01'] }),
      ToDate: Schema.String.annotate({ jsonSchemaExamples: ['2021-06-30'] }),
      SummaryOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(BankStatementAccountingResponseSchema),
})
