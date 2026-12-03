import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ProblemSchema,
  BalanceSheetResponseSchema,
  CashflowResponseSchema,
  ProfitAndLossResponseSchema,
  TrialBalanceResponseSchema,
  IncomeByContactResponseSchema,
} from '../components'

export const financialStatementsHandler = new Hono()
  .get(
    '/FinancialStatements/BalanceSheet',
    describeRoute({
      security: [{ OAuth2: ['finance.statements.read'] }],
      tags: ['Finance'],
      operationId: 'getFinancialStatementBalanceSheet',
      summary: 'Get Balance Sheet report',
      description:
        'The balance sheet report is a standard financial report which describes the financial position of an organisation at a point in time.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalanceSheetResponseSchema)),
              example: {
                balanceDate: '2021-05-12',
                asset: {
                  accountTypes: [
                    {
                      accountType: 'INVENTORY',
                      accounts: [
                        {
                          code: '630',
                          accountID: 'abcdeabc-80bb-47f5-9418-d1fc2241b838',
                          name: 'Inventory',
                          reportingCode: 'ASS.CUR.INY',
                          total: 3,
                        },
                      ],
                      total: 3,
                    },
                    {
                      accountType: 'CURRENT',
                      accounts: [
                        {
                          code: '610',
                          accountID: 'abcdeabc-b4d1-45a5-82f7-19deda692a31',
                          name: 'Accounts Receivable',
                          reportingCode: 'ASS.CUR.REC.TRA',
                          total: 100,
                        },
                      ],
                      total: 100,
                    },
                    {
                      accountType: 'BANK',
                      accounts: [
                        {
                          accountID: 'abcdeabc-3a6d-4c53-ba82-ea1c92d02ef4',
                          name: 'Buz Acc',
                          reportingCode: 'ASS',
                          total: -42.3,
                        },
                      ],
                      total: -42.3,
                    },
                  ],
                  total: 60.7,
                },
                liability: {
                  accountTypes: [
                    {
                      accountType: 'CURRLIAB',
                      accounts: [
                        {
                          code: '820',
                          accountID: 'abcdeabc-40f7-49f1-ad89-1930c1366e5b',
                          name: 'GST',
                          reportingCode: 'LIA.CUR.TAX.GST',
                          total: 1.59,
                        },
                        {
                          code: '860',
                          accountID: 'abcdeabc-2877-4c00-be7d-475b1ded30d7',
                          name: 'Rounding',
                          reportingCode: 'LIA.CUR',
                          total: -0.1,
                        },
                        {
                          code: '800',
                          accountID: 'abcdeabc-80ba-4b58-8d72-f8e9ca0f2f00',
                          name: 'Accounts Payable',
                          reportingCode: 'LIA.CUR.PAY.TRA',
                          total: 44.4,
                        },
                      ],
                      total: 45.89,
                    },
                  ],
                  total: 45.89,
                },
                equity: {
                  accountTypes: [
                    {
                      accountType: 'EQUITY',
                      accounts: [
                        {
                          accountID: '00000000-0000-0000-0000-000000000000',
                          name: 'Current Year Earnings',
                          total: 14.81,
                        },
                      ],
                      total: 14.81,
                    },
                  ],
                  total: 14.81,
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
              example: {
                type: 'invalid-request',
                title: 'InvalidRequest',
                status: 400,
                detail: 'Organisation xxx does not exist',
              },
            },
          },
        },
        '503': {
          description: 'Server Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
              example: {
                type: 'service-unavailable',
                title: 'ServiceUnavailable',
                status: 503,
                detail: 'Cannot process org xxx at this time. Apologies for inconvenience.',
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ balanceDate: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/Cashflow',
    describeRoute({
      security: [{ OAuth2: ['finance.statements.read'] }],
      tags: ['Finance'],
      operationId: 'getFinancialStatementCashflow',
      summary: 'Get Cash flow report',
      description:
        'The statement of cash flows - direct method, provides the year to date changes in operating, financing and investing cash flow activities for an organisation. Cashflow statement is not available in US region at this stage.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CashflowResponseSchema)),
              example: {
                startDate: '2018-07-01',
                endDate: '2019-06-30',
                cashBalance: {
                  openingCashBalance: 5000,
                  closingCashBalance: -50000,
                  netCashMovement: -55000,
                },
                cashflowActivities: [
                  {
                    name: 'Operating Activities',
                    total: -41000,
                    cashflowTypes: [
                      {
                        name: 'Receipts from customers',
                        total: 34000,
                        accounts: [
                          {
                            accountId: 'abcdefab-4d1e-4d1a-9e4c-68b2c2a278e2',
                            accountType: 'REVENUE',
                            accountClass: 'REVENUE',
                            code: '455',
                            name: 'Cellar Door - Till Variance',
                            reportingCode: 'EXP',
                            total: -1000,
                          },
                          {
                            accountId: 'abcdefab-4d1e-4d1a-9e4c-68b2c2a278e2',
                            accountType: 'CURRENT',
                            accountClass: 'ASSET',
                            code: '123',
                            name: "Loan - Darleen's",
                            reportingCode: 'ASS',
                            total: 35000,
                          },
                        ],
                      },
                      {
                        name: 'Payments to suppliers and employees',
                        total: -75000,
                        accounts: [
                          {
                            accountId: 'abcdefab-4d1e-4d1a-9e4c-68b2c2a278e2',
                            accountType: 'CURRENT',
                            accountClass: 'ASSET',
                            code: '123',
                            name: "Loan - Darleen's",
                            reportingCode: 'ASS',
                            total: -75000,
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'Investing Activities',
                    total: -35000,
                    cashflowTypes: [
                      {
                        name: 'Payment for property, plant and equipment',
                        total: -36000,
                        accounts: [
                          {
                            accountId: 'abcdefab-4d1e-4d1a-9e4c-68b2c2a278e2',
                            accountType: 'FIXED',
                            accountClass: 'ASSET',
                            code: '138',
                            name: 'Motor Vehicles at Cost',
                            reportingCode: 'ASS',
                            total: -1000,
                          },
                          {
                            accountId: 'abcdefab-5353-9d4b-7cad-51b2c2a2754a',
                            accountType: 'FIXED',
                            accountClass: 'ASSET',
                            code: '140',
                            name: 'Equipment at cost',
                            reportingCode: 'ASS',
                            total: -35000,
                          },
                        ],
                      },
                      {
                        name: 'Proceeds from sale of property, plant and equipment',
                        total: 1000,
                        accounts: [
                          {
                            accountId: 'abcdefab-4d1e-4d1a-9e4c-68b2c2a278e2',
                            accountType: 'FIXED',
                            accountClass: 'ASSET',
                            code: '138',
                            name: 'Motor Vehicles at Cost',
                            reportingCode: 'ASS',
                            total: 1000,
                          },
                          {
                            accountId: 'abcdefab-5353-9d4b-7cad-51b2c2a2754a',
                            accountType: 'FIXED',
                            accountClass: 'ASSET',
                            code: '140',
                            name: 'Equipment at cost',
                            reportingCode: 'ASS',
                            total: 0,
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'Financing Activities',
                    total: -14000,
                    cashflowTypes: [
                      {
                        name: 'Proceeds from borrowings',
                        total: 1000.5,
                        accounts: [
                          {
                            accountId: 'abcdefab-4d1e-4d1a-9e4c-68b2c2a278e2',
                            accountType: 'TERMLIAB',
                            accountClass: 'LIABILITY',
                            code: '244',
                            name: 'Loan - Shellcoll Distribution 2019',
                            reportingCode: 'LIA.CUR.LOA',
                            total: 1000.5,
                          },
                        ],
                      },
                      {
                        name: 'Repayment of borrowings',
                        total: -15000.5,
                        accounts: [
                          {
                            accountId: 'abcdefab-4d1e-4d1a-9e4c-68b2c2a278e2',
                            accountType: 'TERMLIAB',
                            accountClass: 'LIABILITY',
                            code: '244',
                            name: 'Loan - Shellcoll Distribution 2019',
                            reportingCode: 'LIA.CUR.LOA',
                            total: -15000.5,
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
              example: {
                type: 'invalid-request',
                title: 'InvalidRequest',
                status: 400,
                detail: 'Organisation xxx does not exist',
              },
            },
          },
        },
        '503': {
          description: 'Server Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
              example: {
                type: 'service-unavailable',
                title: 'ServiceUnavailable',
                status: 503,
                detail: 'Cannot process org xxx at this time. Apologies for inconvenience.',
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/ProfitAndLoss',
    describeRoute({
      security: [{ OAuth2: ['finance.statements.read'] }],
      tags: ['Finance'],
      operationId: 'getFinancialStatementProfitAndLoss',
      summary: 'Get Profit & Loss report',
      description:
        'The profit and loss statement is a standard financial report providing detailed year to date income and expense detail for an organisation.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProfitAndLossResponseSchema)),
              example: {
                startDate: '2020-07-01',
                endDate: '2021-06-30',
                netProfitLoss: 123,
                revenue: {
                  total: 20922.46,
                  accountTypes: [
                    {
                      total: 20825.41,
                      title: 'Trading Income',
                      accounts: [
                        {
                          accountID: 'abcdefab-2006-43c2-a5da-3c0e5f43b452',
                          accountType: 'REVENUE',
                          code: '200',
                          name: 'Sales',
                          reportingCode: 'REV',
                          total: 20825.41,
                        },
                      ],
                    },
                    {
                      total: 97.05,
                      title: 'Other Income',
                      accounts: [
                        {
                          accountID: 'abcdefab-4d63-4af8-937f-04087ae2e36e',
                          accountType: 'OTHERINCOME',
                          code: '270',
                          name: 'Interest Income',
                          reportingCode: 'REV.OTH',
                          total: 97.05,
                        },
                      ],
                    },
                  ],
                },
                expense: {
                  total: 1282.06,
                  accountTypes: [
                    {
                      total: 1137.59,
                      title: 'Direct Cost',
                      accounts: [
                        {
                          accountID: 'abcdefab-d381-4bd6-ba47-7af927d25825',
                          accountType: 'DIRECTCOSTS',
                          code: '300',
                          name: 'Purchases',
                          reportingCode: 'EXP.DC',
                          total: 1137.59,
                        },
                      ],
                    },
                    {
                      total: 144.47,
                      title: 'Operating Expenses',
                      accounts: [
                        {
                          accountID: 'abcdefab-f897-4168-b5d1-2279bf74bb82',
                          accountType: 'EXPENSE',
                          code: '453',
                          name: 'Office Expenses',
                          reportingCode: 'EXP',
                          total: 144.47,
                        },
                      ],
                    },
                  ],
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
              example: {
                type: 'invalid-request',
                title: 'InvalidRequest',
                status: 400,
                detail: 'Organisation xxx does not exist',
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/TrialBalance',
    describeRoute({
      security: [{ OAuth2: ['finance.statements.read'] }],
      tags: ['Finance'],
      operationId: 'getFinancialStatementTrialBalance',
      summary: 'Get Trial Balance report',
      description:
        'The trial balance provides a detailed list of all accounts of an organisation at a point in time, with revenue and expense items being year to date.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrialBalanceResponseSchema)),
              example: {
                startDate: '2020-07-01',
                endDate: '2021-06-30',
                accounts: [
                  {
                    accountId: 'abcdefab-3bbf-4f2a-9e4c-20ec7b8e6b41',
                    accountType: 'ASSET',
                    accountCode: 'ASS',
                    accountClass: 'BANK',
                    status: 'ACTIVE',
                    reportingCode: 'ASS',
                    accountName: 'Everyday transactions',
                    balance: { value: 100, entryType: 'DEBIT' },
                    signedBalance: -23,
                    accountMovement: {
                      debits: 0,
                      credits: 0,
                      movement: { value: 123, entryType: 'CREDIT' },
                      signedMovement: 0,
                    },
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
              example: {
                type: 'invalid-request',
                title: 'InvalidRequest',
                status: 400,
                detail: 'Organisation xxx does not exist',
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ endDate: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/contacts/revenue',
    describeRoute({
      security: [{ OAuth2: ['finance.statements.read'] }],
      tags: ['Finance'],
      operationId: 'getFinancialStatementContactsRevenue',
      summary: 'Get revenue by contacts report',
      description:
        'The revenue by contact report provides a year to date profit and loss for customers and suppliers for a given organisation, including detailed contact information.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IncomeByContactResponseSchema)),
              example: {
                startDate: '2019-10-17',
                endDate: '2020-10-16',
                total: 1200,
                totalDetail: {
                  totalPaid: 400,
                  totalOutstanding: 1000,
                  totalCreditedUnApplied: 200,
                },
                totalOther: { totalOutstandingAged: 1000, totalVoided: 150, totalCredited: 10 },
                contacts: [
                  {
                    id: '1f580fe2-0659-31ee-eeb4-5c49d15d8bfa',
                    name: 'FirstContact',
                    total: 1400,
                    totalDetail: {
                      totalPaid: 400,
                      totalOutstanding: 1000,
                      totalCreditedUnApplied: 0,
                    },
                    totalOther: {
                      totalOutstandingAged: 1000,
                      totalVoided: 150,
                      totalCredited: 0,
                      transactionCount: 3,
                    },
                    accountCodes: ['090', '200', '09-BANK'],
                  },
                  {
                    id: '20e94281-4751-fb7e-ee5e-96b43ae93c8a',
                    name: 'SecondContact',
                    total: -200,
                    totalDetail: {
                      totalPaid: 10,
                      totalOutstanding: 20,
                      totalCreditedUnApplied: 200,
                    },
                    totalOther: {
                      totalOutstandingAged: 2,
                      totalVoided: 3,
                      totalCredited: 4,
                      transactionCount: 1,
                    },
                    accountCodes: ['900'],
                  },
                ],
                manualJournals: { total: -100 },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
              example: {
                type: 'invalid-request',
                title: 'InvalidRequest',
                status: 400,
                detail: 'Organisation xxx does not exist',
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/contacts/expense',
    describeRoute({
      security: [{ OAuth2: ['finance.statements.read'] }],
      tags: ['Finance'],
      operationId: 'getFinancialStatementContactsExpense',
      summary: 'Get expense by contacts report',
      description:
        'The expense by contact report provides a year to date profit and loss for customers and suppliers for a given organisation, including detailed contact information.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IncomeByContactResponseSchema)),
              example: {
                startDate: '2019-10-17',
                endDate: '2020-10-16',
                total: 1200,
                totalDetail: {
                  totalPaid: 400,
                  totalOutstanding: 1000,
                  totalCreditedUnApplied: 200,
                },
                totalOther: { totalOutstandingAged: 1000, totalVoided: 150, totalCredited: 10 },
                contacts: [
                  {
                    id: '1f580fe2-0659-31ee-eeb4-5c49d15d8bfa',
                    name: 'FirstContact',
                    total: 1400,
                    totalDetail: {
                      totalPaid: 400,
                      totalOutstanding: 1000,
                      totalCreditedUnApplied: 0,
                    },
                    totalOther: {
                      totalOutstandingAged: 1000,
                      totalVoided: 150,
                      totalCredited: 0,
                      transactionCount: 3,
                    },
                    accountCodes: ['090', '200', '09-BANK'],
                  },
                  {
                    id: '20e94281-4751-fb7e-ee5e-96b43ae93c8a',
                    name: 'SecondContact',
                    total: -200,
                    totalDetail: { totalPaid: 0, totalOutstanding: 0, totalCreditedUnApplied: 200 },
                    totalOther: {
                      totalOutstandingAged: 2,
                      totalVoided: 3,
                      totalCredited: 4,
                      transactionCount: 1,
                    },
                    accountCodes: ['900'],
                  },
                ],
                manualJournals: { total: -100 },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)),
              example: {
                type: 'invalid-request',
                title: 'InvalidRequest',
                status: 400,
                detail: 'Organisation xxx does not exist',
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
