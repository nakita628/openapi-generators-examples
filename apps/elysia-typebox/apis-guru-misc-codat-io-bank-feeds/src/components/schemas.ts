import { t } from 'elysia'

export const DateTimeSchema = t.String({
  example: '2022-10-23T00:00:00Z',
  title: 'Date time',
  description:
    'In Codat\'s data model, dates and times are represented using the <a class="external" href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601 standard</a>. Date and time fields are formatted as strings; for example:\n\n```\n2020-10-08T22:40:50Z\n2021-01-01T00:00:00\n```\n\n\n\nWhen syncing data that contains `DateTime` fields from Codat, make sure you support the following cases when reading time information:\n\n- Coordinated Universal Time (UTC): `2021-11-15T06:00:00Z`\n- Unqualified local time: `2021-11-15T01:00:00`\n- UTC time offsets: `2021-11-15T01:00:00-05:00`\n\n> Time zones\n> \n> Not all dates from Codat will contain information about time zones.  \n> Where it is not available from the underlying platform, Codat will return these as times local to the business whose data has been synced.',
})

export const BankFeedAccountSchema = t.Object(
  {
    accountName: t.Optional(
      t.Union([t.String({ description: 'The bank account name' }), t.Null()]),
    ),
    accountNumber: t.Optional(t.Union([t.String({ description: 'The account number' }), t.Null()])),
    accountType: t.Optional(
      t.Union([t.String({ description: 'The type of bank account e.g. Credit' }), t.Null()]),
    ),
    balance: t.Optional(
      t.Union([t.Number({ description: 'The latest balance for the bank account' }), t.Null()]),
    ),
    currency: t.Optional(t.Union([t.String({ description: 'The currency e.g. USD' }), t.Null()])),
    feedStartDate: t.Optional(DateTimeSchema),
    id: t.String({ description: 'Unique ID for the bank feed account' }),
    modifiedDate: t.Optional(DateTimeSchema),
    sortCode: t.Optional(t.Union([t.String({ description: 'The sort code' }), t.Null()])),
    status: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    additionalProperties: false,
    examples: [
      {
        accountName: 'account-081',
        accountNumber: '12345670',
        accountType: 'Credit',
        balance: 99.99,
        currency: 'GBP',
        id: 'acc-002',
        modifiedDate: '2023-01-09T14:14:14.1057478Z',
        sortCode: '123456',
        status: 'pending',
      },
      {
        accountName: 'account-095',
        accountNumber: '12345671',
        accountType: 'Credit',
        balance: 0,
        currency: 'USD',
        id: 'acc-003',
        modifiedDate: '2023-01-09T14:14:14.1057478Z',
        sortCode: '123456',
        status: 'pending',
      },
    ],
    title: 'Bank Feed Account',
    description:
      'The target bank account in a supported accounting package for ingestion into a bank feed.',
  },
)

export const BankFeedAccountsSchema = t.Array(BankFeedAccountSchema)

export const BankTransactionsSchema = t.Object(
  {
    accountId: t.Optional(t.Union([t.String(), t.Null()])),
    transactions: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  },
  {
    title: 'Bank account transactions',
    description:
      '> **Accessing Bank Accounts through Banking API**\n> \n> This datatype was originally used for accessing bank account data both in accounting integrations and open banking aggregators. \n>\n> To view bank account data through the Banking API, please refer to the new datatype [here](https://docs.codat.io/banking-api#/operations/list-all-banking-transactions)\n\n> View the coverage for bank transactions in the <a className="external" href="https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bankTransactions" target="_blank">Data coverage explorer</a>.\n\n## Overview\n\nTransactional banking data for a specific company and account.\n\nBank transactions include the:\n* Amount of the transaction.\n* Current account balance.\n* Transaction type, for example, credit, debit, or transfer.',
  },
)

export const HRefSchema = t.Object(
  { href: t.Optional(t.String({ format: 'uri-reference' })) },
  { title: 'Hypertext reference' },
)

export const LinksSchema = t.Object(
  {
    current: HRefSchema,
    next: t.Optional(HRefSchema),
    previous: t.Optional(HRefSchema),
    self: HRefSchema,
  },
  {
    examples: [
      {
        current: { href: '/companies/{id}/data/{dataType}?page=1&pageSize=10' },
        self: { href: '/companies/{id}/data/{dataType}' },
      },
    ],
  },
)

export const BankTransactionsResponseSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(BankTransactionsSchema)) }),
  t.Object(
    {
      _links: LinksSchema,
      pageNumber: t.Integer({ maximum: 9007199254740991 }),
      pageSize: t.Integer({ maximum: 9007199254740991 }),
      totalResults: t.Integer({ maximum: 9007199254740991 }),
    },
    {
      examples: [
        {
          _links: {
            current: { href: '/companies/{id}/data/{dataType}?page=1&pageSize=10' },
            pageNumber: 1,
            pageSize: 10,
            self: { href: '/companies/{id}/data/{dataType}' },
            totalResults: 1,
          },
        },
      ],
    },
  ),
])

export const DataTypeSchema = t.UnionEnum(
  [
    'accountTransactions',
    'balanceSheet',
    'bankAccounts',
    'bankTransactions',
    'billCreditNotes',
    'billPayments',
    'bills',
    'cashFlowStatement',
    'chartOfAccounts',
    'company',
    'creditNotes',
    'customers',
    'directCosts',
    'directIncomes',
    'invoices',
    'items',
    'journalEntries',
    'journals',
    'paymentMethods',
    'payments',
    'profitAndLoss',
    'purchaseOrders',
    'salesOrders',
    'suppliers',
    'taxRates',
    'trackingCategories',
    'transfers',
    'banking-accountBalances',
    'banking-accounts',
    'banking-transactionCategories',
    'banking-transactions',
    'commerce-companyInfo',
    'commerce-customers',
    'commerce-disputes',
    'commerce-locations',
    'commerce-orders',
    'commerce-paymentMethods',
    'commerce-payments',
    'commerce-productCategories',
    'commerce-products',
    'commerce-taxComponents',
    'commerce-transactions',
  ],
  { example: 'invoices', description: 'Available Data types', default: undefined },
)

export const PushOperationSchema = t.Object({
  changes: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  companyId: t.Unknown(),
  completedOnUtc: t.Optional(DateTimeSchema),
  dataConnectionKey: t.Unknown(),
  dataType: t.Optional(DataTypeSchema),
  errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
  pushOperationKey: t.String({
    format: 'uuid',
    description:
      'A unique identifier generated by Codat to represent this single push operation. This identifier can be used to track the status of the push, and should be persisted.',
  }),
  requestedOnUtc: DateTimeSchema,
  status: t.Unknown(),
  statusCode: t.Integer({ maximum: 9007199254740991 }),
  timeoutInMinutes: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  timeoutInSeconds: t.Optional(
    t.Union([
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, deprecated: true }),
      t.Null(),
    ]),
  ),
  validation: t.Optional(t.Unknown()),
})

export const CreateBankTransactionsResponseSchema = t.Intersect([
  t.Object({ data: t.Optional(BankTransactionsSchema) }),
  PushOperationSchema,
])

export const PushOptionSchema = t.Object(
  {
    description: t.Optional(t.String()),
    displayName: t.String({ minLength: 1 }),
    options: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
    properties: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
    required: t.Boolean(),
    type: t.Unknown(),
    validation: t.Optional(t.Unknown()),
  },
  { title: 'Push Option' },
)
