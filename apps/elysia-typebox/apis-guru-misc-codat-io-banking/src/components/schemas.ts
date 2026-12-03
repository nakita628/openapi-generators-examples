import { t } from 'elysia'

export const AccountTypeSchema = t.UnionEnum(['Unknown', 'Credit', 'Debit'], {
  title: 'Bank Account Type',
  description:
    'The type of transactions and balances on the account.  \nFor Credit accounts, positive balances are liabilities, and positive transactions **reduce** liabilities.  \nFor Debit accounts, positive balances are assets, and positive transactions **increase** assets.',
  default: undefined,
})

export const DateTimeSchema = t.String({
  example: '2022-10-23T00:00:00Z',
  title: 'Date time',
  description:
    'In Codat\'s data model, dates and times are represented using the <a class="external" href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601 standard</a>. Date and time fields are formatted as strings; for example:\n\n```\n2020-10-08T22:40:50Z\n2021-01-01T00:00:00\n```\n\n\n\nWhen syncing data that contains `DateTime` fields from Codat, make sure you support the following cases when reading time information:\n\n- Coordinated Universal Time (UTC): `2021-11-15T06:00:00Z`\n- Unqualified local time: `2021-11-15T01:00:00`\n- UTC time offsets: `2021-11-15T01:00:00-05:00`\n\n> Time zones\n> \n> Not all dates from Codat will contain information about time zones.  \n> Where it is not available from the underlying platform, Codat will return these as times local to the business whose data has been synced.',
})

export const ModifiedDateSchema = t.Object(
  { modifiedDate: t.Optional(DateTimeSchema) },
  { title: 'ModifiedDate' },
)

export const SourceModifiedDateSchema = t.Object(
  { sourceModifiedDate: t.Optional(DateTimeSchema) },
  { title: 'Source Modified Date' },
)

export const ModifiedDatesSchema = t.Intersect([ModifiedDateSchema, SourceModifiedDateSchema])

export const AccountSchema = t.Intersect(
  [
    t.Object({
      balance: t.Optional(t.Unknown()),
      currency: t.Optional(
        t.String({ minLength: 1, description: 'The currency code for the account.' }),
      ),
      holder: t.Optional(
        t.Union([
          t.String({ description: 'The name of the person or company who holds the account.' }),
          t.Null(),
        ]),
      ),
      id: t.Optional(
        t.String({ minLength: 1, description: 'The ID of the account from the provider.' }),
      ),
      identifiers: t.Optional(t.Unknown()),
      informalName: t.Optional(
        t.Union([
          t.String({
            description:
              'The friendly name of the account, chosen by the holder. This may not have been set by the account holder and therefore is not always available.',
          }),
          t.Null(),
        ]),
      ),
      institution: t.Optional(t.Unknown()),
      name: t.Optional(
        t.String({
          minLength: 1,
          description: 'The name of the account according to the provider.',
        }),
      ),
      type: t.Optional(AccountTypeSchema),
    }),
    ModifiedDatesSchema,
  ],
  {
    examples: [
      {
        results: [
          {
            balance: { available: -459987.97, current: -459964.9, limit: 5000 },
            currency: 'GBP',
            holder: 'Codat Ltd',
            id: '1703194f-7805-4da8-bac0-2ba5da4a4216',
            identifiers: {
              bankCode: '009911',
              bic: 'LOYDGB21006',
              iban: 'GB29 LOYD 4773 2346 7626 29',
              maskedAccountNumber: 'LOYDGB21006',
              number: '46762629',
              subtype: 'checking',
              type: 'Depository',
            },
            informalName: 'Codat',
            institution: { id: 'lloyds-bank', name: 'Lloyds Bank' },
            modifiedDate: '2022-05-23T16:32:50Z',
            name: 'Business Current Account',
            sourceModifiedDate: '2021-08-14T05:04:12',
            type: 'Debit',
          },
        ],
      },
    ],
    title: 'Account',
    description:
      "This data type provides a list of all the SMB's bank accounts, with rich data like balances, account numbers, and institutions holding the accounts.\n\nExplore our [data coverage](https://knowledge.codat.io/supported-features/banking?view=tab-by-data-type&dataType=banking-accounts).\n\nResponses are paged, so you should provide `page` and `pageSize` query parameters in your request.",
  },
)

export const AccountBalanceSchema = t.Intersect(
  [
    t.Object({
      accountId: t.Optional(
        t.String({ minLength: 1, description: 'The unique identifier of the account.' }),
      ),
      balance: t.Optional(t.Unknown()),
      date: t.Optional(DateTimeSchema),
    }),
    ModifiedDatesSchema,
  ],
  {
    examples: [
      {
        accountBalances: [
          {
            accountId: 'cce404db-27f7-4286-95db-622b53596cf4',
            balance: { available: 714374.48, current: 714374.57, limit: 5000 },
            date: '2021-03-18T00:00:00',
          },
          {
            accountId: 'cce404db-27f7-4286-95db-622b53596cf4',
            balance: { available: 714374.48, current: 714374.57, limit: 5000 },
            date: '2021-03-19T00:00:00',
          },
          {
            accountId: 'cce404db-27f7-4286-95db-622b53596cf4',
            balance: { available: 714195.66, current: 714204.39, limit: 5000 },
            date: '2021-03-22T00:00:00',
          },
          {
            accountId: '2f593774-1075-4805-a552-84eecc7eb264',
            balance: { available: -644945.42, current: -644925.84, limit: 0 },
            date: '2022-03-09T00:00:00',
          },
        ],
      },
    ],
    title: 'Account Balance',
    description:
      'The Banking Account Balances data type provides a list of balances for a bank account including end-of-day batch balance or running balances per transaction.\n\nResponses are paged, so you should provide `page` and `pageSize` query parameters in your request.\n\n> **How often should I pull Account Balances?**\n>\n> Because these balances are closing balances, we recommend you pull Account Balance no more frequently than daily. If you require a live intraday balance, this can be found for each account on the [Account](https://docs.codat.io/banking-api#/schemas/Account) data type.\n> \n> Whilst you can choose to sync hourly, this may incur usage charges from Plaid or TrueLayer.',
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

export const PagingInfoSchema = t.Object(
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
)

export const AccountBalancesSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(AccountBalanceSchema)) }),
  PagingInfoSchema,
])

export const AccountsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(AccountSchema)) }),
  PagingInfoSchema,
])

export const TransactionSchema = t.Intersect(
  [
    t.Object({
      accountId: t.Optional(
        t.String({ minLength: 1, description: 'The unique identifier of the bank account.' }),
      ),
      amount: t.Optional(t.Number({ description: 'The amount of the bank transaction.' })),
      authorizedDate: t.Optional(DateTimeSchema),
      code: t.Optional(t.Unknown()),
      currency: t.Optional(
        t.String({ minLength: 1, description: 'The currency of the bank transaction.' }),
      ),
      description: t.Optional(
        t.Union([t.String({ description: 'The description of the bank transaction.' }), t.Null()]),
      ),
      id: t.Optional(
        t.String({ minLength: 1, description: 'The unique identifier of the bank transaction.' }),
      ),
      merchantName: t.Optional(
        t.Union([t.String({ description: 'The name of the merchant.' }), t.Null()]),
      ),
      postedDate: t.Optional(DateTimeSchema),
      transactionCategoryRef: t.Optional(t.Unknown()),
    }),
    ModifiedDatesSchema,
  ],
  {
    examples: [
      {
        accountId: '1703194f-7805-4da8-bac0-2ba5da4a4216',
        amount: 5062.39,
        authorizedDate: '2021-07-06T00:00:00',
        currency: 'GBP',
        description: 'Payments for direct income ce149943-c157-43fc-aac7-42a716b655b6',
        id: '0130b5bb-1419-40f6-8a27-7362d0381229',
        merchantName: 'New Look',
        modifiedDate: '2022-05-23T16:32:50Z',
        postedDate: '2021-07-06T00:00:00',
        sourceModifiedDate: '2021-06-28T10:48:12',
        transactionCategoryRef: { id: 'health-and-fitness-sports' },
      },
    ],
    title: 'Transaction',
    description:
      'The Banking Transactions data type provides an immutable source of up-to-date information on income and expenditure.\n\nResponses are paged, so you should provide `page` and `pageSize` query parameters in your request.\n\nView the coverage for banking transactions in the [Data Coverage Explorer](https://knowledge.codat.io/supported-features/banking?view=tab-by-data-type&dataType=banking-transactions).',
  },
)

export const TransactionCategorySchema = t.Intersect(
  [
    t.Object(
      {
        hasChildren: t.Optional(
          t.Boolean({
            description:
              'A Boolean indicating whether there are other bank transaction categories beneath this one in the hierarchy.',
          }),
        ),
        id: t.Optional(
          t.String({
            minLength: 1,
            description: 'The unique identifier of the bank transaction category.',
          }),
        ),
        name: t.Optional(
          t.String({ minLength: 1, description: 'The name of the bank transaction category.' }),
        ),
        parentId: t.Optional(
          t.Union([
            t.String({
              description: 'The unique identifier of the parent bank transaction category.',
            }),
            t.Null(),
          ]),
        ),
        status: t.Optional(t.Unknown()),
      },
      { description: 'Status of the bank transaction category.' },
    ),
    ModifiedDatesSchema,
  ],
  {
    examples: [
      {
        hasChildren: true,
        id: 'auto-and-transport',
        modifiedDate: '2022-05-23T16:32:50',
        name: 'Auto & Transport',
        sourceModifiedDate: '2021-04-24T07:59:10',
        status: 'Active',
      },
    ],
    title: 'Transaction Category',
    description:
      'The Banking Transaction Categories data type provides a list of hierarchical categories associated with a transaction for greater contextual meaning to transaction activity.\n\nResponses are paged, so you should provide `page` and `pageSize` query parameters in your request.',
  },
)

export const TransactionCategoriesSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(TransactionCategorySchema)) }),
  PagingInfoSchema,
])

export const TransactionsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(TransactionSchema)) }),
  PagingInfoSchema,
])
