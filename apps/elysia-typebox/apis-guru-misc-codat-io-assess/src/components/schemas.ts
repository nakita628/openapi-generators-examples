import { t } from 'elysia'

export const AccountCategoriesUpdatedWebhookSchema = t.Object(
  {
    alertId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier of the alert.' }),
    ),
    clientId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier for your client in Codat.' }),
    ),
    clientName: t.Optional(t.String({ description: 'Name of your client in Codat.' })),
    companyId: t.Optional(t.Unknown()),
    data: t.Optional(
      t.Object({
        modifiedDate: t.Optional(
          t.String({
            example: '2022-10-23',
            title: 'Date',
            description: 'The date on which this account categories were last modified in Codat.',
          }),
        ),
      }),
    ),
    dataConnectionId: t.Optional(t.Unknown()),
    message: t.Optional(t.String({ description: 'A human readable message about the webhook.' })),
    ruleId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier for the rule.' }),
    ),
    ruleType: t.Optional(t.String({ description: 'The type of rule.' })),
  },
  {
    examples: [
      {
        alertId: 'a9367074-b5c3-42c4-9be4-be129f43577e',
        clientId: '5e505642-9024-474d-9434-e5a44f505cc5',
        clientName: 'Peach Inc.',
        companyId: 'f1c35bdc-1546-41b9-baf4-3f31135af968',
        data: { modifiedDate: '2019-08-24T14:15:22Z' },
        dataConnectionId: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
        message: 'Account categories updated for company f1c35bdc-1546-41b9-baf4-3f31135af968.',
        ruleId: '70af3071-65d9-4ec3-b3cb-5283e8d55dac',
        ruleType: 'Account Categories Updated',
      },
    ],
    title: 'Account categories updated webhook',
    description: 'Webhook request body for account categories updated.',
  },
)

export const AccountCategorySchema = t.Object(
  {
    detailType: t.Optional(t.String({ description: 'Most granular chart of account type.' })),
    subtype: t.Optional(t.String({ description: 'The account subtype.' })),
    type: t.Optional(t.String({ description: 'The top level account type.' })),
  },
  {
    examples: [
      { detailType: 'Cash', subtype: 'Current', type: 'Asset' },
      { detailType: 'GeneralServices', subtype: 'Operating', type: 'Income' },
    ],
    title: 'Account category',
  },
)

export const CategoriesSchema = t.Array(
  t.Intersect(
    [
      AccountCategorySchema,
      t.Object({
        detailTypeDescription: t.Optional(
          t.String({
            description: 'A description of the fully categorized (to detail type) account.',
          }),
        ),
        detailTypeDisplayName: t.Optional(
          t.String({ description: 'Human readable detailType display name.' }),
        ),
        subtypeDisplayName: t.Optional(
          t.String({ description: 'Human readable subtype display name.' }),
        ),
      }),
    ],
    {
      examples: [
        {
          detailType: 'Cash',
          detailTypeDescription:
            "Use 'Cash' for cash in the bank or held on premise. This should include overdrawn accounts.",
          detailTypeDisplayName: 'Cash',
          subtype: 'Current',
          subtypeDisplayName: 'Current assets',
          type: 'Asset',
        },
        {
          detailType: 'GeneralServices',
          detailTypeDescription:
            "Use 'General services' for income generated from services the company performs or usage fees charged.",
          detailTypeDisplayName: 'General services',
          subtype: 'Operating',
          subtypeDisplayName: 'Operating',
          type: 'Income',
        },
      ],
    },
  ),
)

export const CategorisedAccountSchema = t.Object(
  {
    accountRef: t.Optional(t.Unknown()),
    confirmed: t.Optional(t.Unknown()),
    suggested: t.Optional(t.Unknown()),
  },
  {
    examples: [
      {
        accountRef: { id: '13d946f0-c5d5-42bc-b092-97ece17923ab', name: 'string' },
        confirmed: {
          detailType: 'Cash',
          modifiedDate: '2019-08-24T14:15:22Z',
          subtype: 'Current',
          type: 'Asset',
        },
        suggested: {
          detailType: 'Cash',
          modifiedDate: '2019-08-24T14:15:22Z',
          subtype: 'Current',
          type: 'Asset',
        },
      },
    ],
    title: 'Categorised account',
  },
)

export const HalRefSchema = t.Object(
  { href: t.Optional(t.String({ format: 'uri-reference' })) },
  { title: 'Hypertext reference' },
)

export const LinksSchema = t.Object(
  {
    current: HalRefSchema,
    next: t.Optional(HalRefSchema),
    previous: t.Optional(HalRefSchema),
    self: HalRefSchema,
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

export const CategorisedAccountsSchema = t.Intersect([
  t.Object({
    results: t.Optional(
      t.Array(CategorisedAccountSchema, {
        description: 'A list confirmed and suggested account categories.',
      }),
    ),
  }),
  PagingInfoSchema,
])

export const ConfirmCategoriesSchema = t.Object({
  categories: t.Optional(
    t.Array(
      t.Object({
        accountRef: t.Optional(
          t.Object({
            id: t.String({
              examples: [
                '13d946f0-c5d5-42bc-b092-97ece17923ab',
                '9wg4lep4ush5cxs79pl8sozmsndbaukll3ind4g7buqbm1h2',
                7110701885,
                'EILBDVJVNUAGVKRQ',
              ],
              description: 'A unique, persistent identifier for this record',
            }),
          }),
        ),
        confirmed: t.Optional(AccountCategorySchema),
      }),
      { description: 'List of confirmed account categories set manually by the user. ' },
    ),
  ),
})

export const ConfirmCategorySchema = t.Object({ confirmed: AccountCategorySchema })

export const CurrencySchema = t.String({
  examples: ['GBP', 'USD', 'EUR'],
  title: 'Currency',
  description:
    'The currency data type in Codat is the [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code, e.g. _GBP_.\n\n## Unknown currencies\n\nIn line with the ISO 4217 specification, the code _XXX_ is used when the data source does not return a currency for a transaction. \n\nThere are only a very small number of edge cases where this currency code is returned by the Codat system.',
})

export const CurrencyRateSchema = t.Union([
  t.Number({
    title: 'Currency rate',
    description:
      'Rate to convert the total amount of the payment into the base currency for the company at the time of the payment.\n\nCurrency rates in Codat are implemented as the multiple of foreign currency units to each base currency unit.  \n\nWhere the currency rate is provided by the underlying accounting platform, it will be available from Codat with the same precision (up to a maximum of 9 decimal places). \n\nFor accounting platforms which do not provide an explicit currency rate, it is calculated as `baseCurrency / foreignCurrency` and will be returned to 9 decimal places.\n\n## Examples with base currency of GBP\n\n| Foreign Currency | Foreign Amount | Currency Rate | Base Currency Amount (GBP) |\n| :--------------- | :------------- | :------------ | :------------------------- |\n| **USD**          | $20            | 0.781         | £15.62                     |\n| **EUR**          | €20            | 0.885         | £17.70                     |\n| **RUB**          | ₽20            | 0.011         | £0.22                      |\n\n## Examples with base currency of USD\n\n| Foreign Currency | Foreign Amount | Currency Rate | Base Currency Amount (USD) |\n| :--------------- | :------------- | :------------ | :------------------------- |\n| **GBP**          | £20            | 1.277         | $25.54                     |\n| **EUR**          | €20            | 1.134         | $22.68                     |\n| **RUB**          | ₽20            | 0.015         | $0.30                      |',
  }),
  t.Null(),
])

export const DataIntegrityDetailsSchema = t.Object(
  {
    amount: t.Optional(t.Number({ description: 'The transaction value.' })),
    connectionId: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        description: 'ID GUID representing the connection of the accounting or banking platform.',
        readOnly: true,
      }),
    ),
    currency: t.Optional(CurrencySchema),
    date: t.Optional(t.Unknown()),
    description: t.Optional(t.String({ description: 'The transaction description.' })),
    id: t.Optional(t.String({ description: 'ID GUID of the transaction.' })),
    matches: t.Optional(t.Array(t.Unknown())),
    type: t.Optional(t.String({ description: 'The data type of the record.' })),
  },
  { title: 'Data integrity details' },
)

export const DataIntegrityStatusSchema = t.Intersect(
  [
    t.Unknown(),
    t.Object({
      amounts: t.Optional(t.Unknown()),
      connectionIds: t.Optional(t.Unknown()),
      dates: t.Optional(t.Unknown()),
      statusInfo: t.Optional(t.Unknown()),
    }),
  ],
  {
    examples: [
      {
        amounts: { currency: 'GBP', max: 2450, min: 130 },
        connectionIds: {
          source: ['d5a8d1b2-b38a-4e44-8641-548ad43be6bb', 'da8c9f39-8af9-4a98-964b-f1e207942837'],
          target: ['3d7ce25a-c107-44bc-8e0c-36c10bdd14e0', 'a5300eac-01fa-4a77-b5b0-ea0b86a3be69'],
        },
        dates: {
          maxDate: '2021-12-16T12:12:53.441Z',
          maxOverlappingDate: '2021-11-27T12:19:33.441Z',
          minDate: '2021-09-17T12:09:33.441Z',
          minOverlappingDate: '2021-09-30T12:09:13.441Z',
        },
        statusInfo: {
          currentStatus: 'Unknown',
          lastMatched: '2021-10-24T14:15:22Z',
          statusMessage: 'string',
        },
        type: 'string',
      },
    ],
    title: 'Data integrity status',
  },
)

export const DataIntegritySummarySchema = t.Intersect(
  [t.Unknown(), t.Object({ byAmount: t.Optional(t.Unknown()), byCount: t.Optional(t.Unknown()) })],
  { title: 'Data integrity summary' },
)

export const DetailsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(DataIntegrityDetailsSchema)) }),
  PagingInfoSchema,
])

export const EnhancedCashFlowTransactionsSchema = t.Object(
  {
    dataSources: t.Optional(t.Array(t.Unknown())),
    reportInfo: t.Optional(t.Unknown()),
    reportItems: t.Optional(t.Array(t.Unknown())),
  },
  { title: 'Enhanced cash flow transactions', description: '' },
)

export const EnhancedInvoicesReportSchema = t.Object(
  {
    reportInfo: t.Optional(t.Unknown()),
    reportItems: t.Optional(t.Array(t.Object({ invoices: t.Optional(t.Array(t.Unknown())) }))),
  },
  {
    title: 'Enhanced invoices report',
    description:
      'The enhanced invoices report takes the key elements of the Invoices report verifying those marked as paid in the accounting platform have actually been paid by matching with the bank statement.',
  },
)

export const EnhancedReportSchema = t.Object(
  {
    reportInfo: t.Optional(t.Unknown()),
    reportItems: t.Optional(
      t.Array(
        t.Object(
          {
            accountCategory: t.Optional(t.Unknown()),
            accountId: t.Optional(t.String({ description: 'The unique account ID.' })),
            accountName: t.Optional(t.String({ description: 'Name of the account.' })),
            balance: t.Optional(
              t.Number({
                description:
                  'Balance of the account as reported on the profit and loss or Balance sheet.',
              }),
            ),
            date: t.Optional(t.Unknown()),
          },
          { title: 'Report item' },
        ),
        { description: 'An array of report items.' },
      ),
    ),
  },
  {
    examples: [
      {
        reportInfo: {
          companyName: 'ABC LTD',
          generatedDate: '2022-01-01',
          reportName: 'EnhancedProfitAndLossAccounts',
        },
        reportItems: [
          {
            accountCategory: {
              levels: [
                { confidence: 0.95, levelName: 'Income' },
                { confidence: 0.9, levelName: 'Revenue' },
              ],
              status: 'Suggested',
            },
            accountId: '13931cbf-ea06-4d6e-9538-a8457fa66011',
            accountName: 'Sales UK',
            balance: 70,
            date: '2022-01-01',
          },
          {
            accountCategory: {
              lastUpdated: '2022-01-02',
              levels: [
                { confidence: 0.95, levelName: 'Income' },
                { confidence: 0.9, levelName: 'Revenue' },
              ],
              status: 'Suggested',
            },
            accountId: '13931cbf-ea06-4d6e-9538-a8457fa66011',
            accountName: 'Sales US',
            balance: 30,
            date: '2022-01-01',
          },
          {
            accountCategory: {
              lastUpdated: '2022-01-02',
              levels: [
                { confidence: 0.95, levelName: 'Income' },
                { confidence: 0.95, levelName: 'Revenue' },
                { confidence: 0.8, levelName: 'Online' },
              ],
              status: 'Suggested',
            },
            accountId: '13931cbf-ea06-4d6e-9538-a8457fa66011',
            accountName: 'Amazon',
            balance: 70,
            date: '2022-01-01',
          },
        ],
      },
    ],
    title: 'Enhanced report',
  },
)

export const ExcelStatusSchema = t.Object(
  {
    errorMessage: t.Optional(t.String()),
    fileSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    inProgress: t.Optional(t.Boolean()),
    lastGenerated: t.Optional(
      t.String({
        example: '2022-10-23T00:00:00Z',
        title: 'Date time',
        description:
          'In Codat\'s data model, dates and times are represented using the <a class="external" href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601 standard</a>. Date and time fields are formatted as strings; for example:\n\n```\n2020-10-08T22:40:50Z\n2021-01-01T00:00:00\n```\n\n\n\nWhen syncing data that contains `DateTime` fields from Codat, make sure you support the following cases when reading time information:\n\n- Coordinated Universal Time (UTC): `2021-11-15T06:00:00Z`\n- Unqualified local time: `2021-11-15T01:00:00`\n- UTC time offsets: `2021-11-15T01:00:00-05:00`\n\n> Time zones\n> \n> Not all dates from Codat will contain information about time zones.  \n> Where it is not available from the underlying platform, Codat will return these as times local to the business whose data has been synced.',
      }),
    ),
    lastInvocationId: t.Optional(t.String()),
    queued: t.Optional(t.String()),
    reportType: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  },
  {
    examples: {
      'Example 1': {
        value: {
          errorMessage: 'string',
          fileSize: 0,
          inProgress: true,
          lastGenerated: '2023-01-25T22:36:05.125Z',
          lastInvocationId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
          queued: '2023-01-25T22:36:05.125Z',
          reportType: 'string',
          success: true,
        },
      },
    },
    title: 'Excel status',
  },
)

export const FinancialMetricsSchema = t.Object(
  {
    currency: t.Optional(CurrencySchema),
    errors: t.Optional(
      t.Array(t.Unknown(), { description: 'If there are no errors, an empty array is returned.' }),
    ),
    metrics: t.Optional(t.Array(t.Unknown())),
    periodUnit: t.Optional(t.UnionEnum(['Month', 'Week', 'Day'], { default: undefined })),
  },
  { title: 'Enhanced financial metrics' },
)

export const ReportSchema = t.Object(
  {
    dimensions: t.Optional(t.Array(t.Unknown())),
    errors: t.Optional(t.Array(t.Unknown())),
    measures: t.Optional(t.Array(t.Unknown())),
    reportData: t.Optional(t.Array(t.Unknown())),
    reportInfo: t.Optional(t.Record(t.String(), t.String())),
  },
  {
    title: 'Assess report',
    description:
      'Assess reports follow a consistent structure. Reports contain four sections of information:\n\n1. Report definition information such as:\n  a. The report info (e.g. enhanced_profit_and_loss).\n  b. The display name of the report (e.g. Enhanced Profit and Loss).\n2. Information about the dimension contained in the reports such as:\n  a. The type of dimension (e.g. datetime, recordRef).\n  b. The display name of the dimension (e.g. Period, Category type, Category sub type).\n  c. The details about each item within the dimension (e.g. displayName:"Jan 2022", start:"...", end:"...", id:"...", name:"...").\n3. Information about the measures contained in the report such as:\n  a. The display name of the measure (e.g. value of account, percentage change).\n  b. The type of the measure (e.g. currency, percentage).\n  c. The unit of the measure (e.g. %, GBP).\n4. The data for the report. When the *includeDisplayName* parameter is set to *true*, it shows the *dimensionDisplayName* and *itemDisplayName* to make the data human-readable. The default setting for *includeDisplayName* is *false*.\n\nReports can be rendered as follows (ordering is implicit rather than explicit):\n\n![A table showing an example of how a report can be rendered](https://files.readme.io/1fa20ca-Report1.png)\n\n# Data model\n\n## Dimensions',
  },
)

export const StatusSchema = t.Object({ metadata: t.Optional(t.Array(DataIntegrityStatusSchema)) })

export const SummariesSchema = t.Object({
  summaries: t.Optional(t.Array(DataIntegritySummarySchema)),
})
