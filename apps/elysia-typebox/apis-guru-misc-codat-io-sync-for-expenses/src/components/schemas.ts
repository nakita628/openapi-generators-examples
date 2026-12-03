import { t } from 'elysia'

export const AccountMappingInfoSchema = t.Object(
  {
    accountType: t.Optional(
      t.Union([
        t.UnionEnum(['Asset', 'Liability', 'Income', 'Expense', 'Equity'], {
          example: 'Expense',
          description: 'Type of the account.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    currency: t.Optional(
      t.Union([t.String({ example: 'GBP', description: 'Currency of the account.' }), t.Null()]),
    ),
    id: t.Optional(
      t.Union([t.String({ example: '6', description: 'Unique identifier of account.' }), t.Null()]),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          example: 'Purchases',
          description: 'Name of the account as it appears in the companies accounting software.',
        }),
        t.Null(),
      ]),
    ),
    validTransactionTypes: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'Payment',
              'Refund',
              'Reward',
              'Chargeback',
              'TransferIn',
              'TransferOut',
              'AdjustmentIn',
              'AdjustmentOut',
            ],
            { example: 'Payment', default: undefined },
          ),
          { minItems: 0, maxItems: 8, description: 'Supported transaction types for the account.' },
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'Account mapping info.' },
)

export const AttachmentSchema = t.Object(
  {
    companyId: t.Optional(
      t.String({ format: 'uuid', description: 'Unique ID of company in Codat' }),
    ),
    id: t.Optional(t.String({ description: 'Unique identifier of attachment' })),
    transactionId: t.Optional(t.String({ description: 'Unique identifier of transaction' })),
  },
  { title: 'Attachment' },
)

export const BankAccountSchema = t.Object({
  id: t.Optional(
    t.String({ example: '32', description: 'The id of the account from which purchases are made' }),
  ),
})

export const CodatErrorMessageSchema = t.Object(
  {
    canBeRetried: t.Optional(t.String()),
    correlationId: t.Optional(t.String()),
    detailedErrorCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    error: t.Optional(t.String()),
    inner: t.Optional(t.String()),
    service: t.Optional(t.String()),
    statusCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    validation: t.Optional(
      t.Object({
        errors: t.Optional(
          t.Array(
            t.Object({
              itemId: t.Optional(t.String()),
              message: t.Optional(t.String()),
              ruleId: t.Optional(t.String()),
              validatorName: t.Optional(t.String()),
            }),
          ),
        ),
        hasErrors: t.Optional(t.Boolean()),
        hasInternals: t.Optional(t.Boolean()),
        hasWarnings: t.Optional(t.Boolean()),
        internals: t.Optional(
          t.Array(
            t.Object({
              itemId: t.Optional(t.String()),
              message: t.Optional(t.String()),
              ruleId: t.Optional(t.String()),
              validatorName: t.Optional(t.String()),
            }),
          ),
        ),
        warnings: t.Optional(
          t.Array(
            t.Object({
              itemId: t.Optional(t.String()),
              message: t.Optional(t.String()),
              ruleId: t.Optional(t.String()),
              validatorName: t.Optional(t.String()),
            }),
          ),
        ),
      }),
    ),
  },
  { title: 'Error message' },
)

export const CustomerSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '142',
      description: 'id of the customer for all income related activities to be associated to.',
    }),
  ),
})

export const SupplierSchema = t.Object({
  id: t.Optional(
    t.String({
      example: '124',
      description: 'id of the supplier for all purchases to be associated to',
    }),
  ),
})

export const CompanyConfigurationSchema = t.Object(
  {
    bankAccount: t.Optional(BankAccountSchema),
    customer: t.Optional(CustomerSchema),
    supplier: t.Optional(SupplierSchema),
  },
  { title: 'Company configuration' },
)

export const CompanySyncStatusSchema = t.Object(
  {
    companyId: t.Optional(
      t.Union([
        t.String({
          example: 'd4d73051-ed31-42b6-99f6-d288cd940992',
          description: 'Unique identifier for your SMB in Codat.',
        }),
        t.Null(),
      ]),
    ),
    dataPushed: t.Optional(
      t.Boolean({ description: 'Boolean of whether the sync resulted in data being pushed.' }),
    ),
    errorMessage: t.Optional(
      t.Union([t.String({ description: 'Error message of the sync.' }), t.Null()]),
    ),
    syncExceptionMessage: t.Optional(
      t.Union([t.String({ description: 'Exception message of the sync.' }), t.Null()]),
    ),
    syncId: t.Optional(
      t.Union([
        t.String({
          example: 'a6a22aff-a43a-411d-a910-2dae73217cce',
          description: 'Unique identifier of the sync.',
        }),
        t.Null(),
      ]),
    ),
    syncStatus: t.Optional(
      t.Union([
        t.String({ example: 'Completed', description: 'Text status of the sync.' }),
        t.Null(),
      ]),
    ),
    syncStatusCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 2000,
        description: 'Status code of the sync.',
      }),
    ),
    syncUtc: t.Optional(t.Unknown()),
  },
  { additionalProperties: false, title: 'Company sync status' },
)

export const RecordRefSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '40e3e57c-2322-4898-966c-ca41adfd23fd',
        description: 'identifier of linked reference from mapping options.',
      }),
    ),
  },
  { title: 'Record reference' },
)

export const ExpenseTransactionLineSchema = t.Object(
  {
    accountRef: RecordRefSchema,
    netAmount: t.Number({ example: 110.42, description: 'Amount of the line, exclusive of tax.' }),
    taxAmount: t.Number({ example: 14.43, description: 'Amount of tax for the line.' }),
    taxRateRef: t.Optional(RecordRefSchema),
    trackingRefs: t.Optional(t.Array(RecordRefSchema, { minItems: 1, maxItems: 10 })),
  },
  { title: 'Expense transaction line' },
)

export const ExpenseTransactionSchema = t.Object(
  {
    currency: t.String({
      example: 'GBP',
      description: 'Currency the transaction was recorded in.',
    }),
    currencyRate: t.Optional(
      t.Union([
        t.Number({
          title: 'Currency rate',
          description:
            'Rate to convert the total amount of the payment into the base currency for the company at the time of the payment.\n\nCurrency rates in Codat are implemented as the multiple of foreign currency units to each base currency unit.  \n\nWhere the currency rate is provided by the underlying accounting platform, it will be available from Codat with the same precision (up to a maximum of 9 decimal places). \n\nFor accounting platforms which do not provide an explicit currency rate, it is calculated as `baseCurrency / foreignCurrency` and will be returned to 9 decimal places.\n\n## Examples with base currency of GBP\n\n| Foreign Currency | Foreign Amount | Currency Rate | Base Currency Amount (GBP) |\n| :--------------- | :------------- | :------------ | :------------------------- |\n| **USD**          | $20            | 0.781         | £15.62                     |\n| **EUR**          | €20            | 0.885         | £17.70                     |\n| **RUB**          | ₽20            | 0.011         | £0.22                      |\n\n## Examples with base currency of USD\n\n| Foreign Currency | Foreign Amount | Currency Rate | Base Currency Amount (USD) |\n| :--------------- | :------------- | :------------ | :------------------------- |\n| **GBP**          | £20            | 1.277         | $25.54                     |\n| **EUR**          | €20            | 1.134         | $22.68                     |\n| **RUB**          | ₽20            | 0.015         | $0.30                      |',
        }),
        t.Null(),
      ]),
    ),
    id: t.String({
      format: 'uuid',
      example: '4d7c6929-7770-412b-91bb-44d3bc71d111',
      description: 'Your unique idenfier for the transaction.',
    }),
    issueDate: t.Unknown(),
    lines: t.Optional(
      t.Array(ExpenseTransactionLineSchema, {
        minItems: 1,
        maxItems: 100,
        description: 'Array of transaction lines.',
      }),
    ),
    merchantName: t.Optional(
      t.String({
        example: 'Amazon UK',
        description: 'Name of the merchant where the purchase took place',
      }),
    ),
    notes: t.Optional(
      t.String({
        example: 'APPLE.COM/BILL - 09001077498 - Card Ending: 4590',
        description: 'Any private, company notes about the transaction.',
      }),
    ),
    type: t.UnionEnum(
      [
        'Payment',
        'Refund',
        'Reward',
        'Chargeback',
        'TransferIn',
        'TransferOut',
        'AdjustmentIn',
        'AdjustmentOut',
      ],
      { example: 'Payment', description: 'The type of transaction.', default: undefined },
    ),
  },
  { title: 'Expense transaction' },
)

export const CreateExpenseRequestSchema = t.Object({
  items: t.Optional(t.Array(ExpenseTransactionSchema, { minItems: 1, maxItems: 50 })),
})

export const CreateExpenseResponseSchema = t.Object({
  datasetId: t.Optional(
    t.String({
      format: 'uuid',
      example: 'cd937d46-8e41-43a9-9477-a79158ffd98a',
      description: 'Unique id of dataset created',
    }),
  ),
})

export const DataConnectionSchema = t.Object(
  {
    additionalProperties: t.Optional(t.Unknown()),
    connectionInfo: t.Optional(t.Record(t.String(), t.String())),
    created: t.String({
      example: '2022-10-23T00:00:00Z',
      title: 'Date time',
      description:
        'In Codat\'s data model, dates and times are represented using the <a class="external" href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601 standard</a>. Date and time fields are formatted as strings; for example:\n\n```\n2020-10-08T22:40:50Z\n2021-01-01T00:00:00\n```\n\n\n\nWhen syncing data that contains `DateTime` fields from Codat, make sure you support the following cases when reading time information:\n\n- Coordinated Universal Time (UTC): `2021-11-15T06:00:00Z`\n- Unqualified local time: `2021-11-15T01:00:00`\n- UTC time offsets: `2021-11-15T01:00:00-05:00`\n\n> Time zones\n> \n> Not all dates from Codat will contain information about time zones.  \n> Where it is not available from the underlying platform, Codat will return these as times local to the business whose data has been synced.',
    }),
    dataConnectionErrors: t.Optional(t.Array(t.Unknown())),
    id: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
    integrationId: t.String({
      format: 'uuid',
      example: 'fd321cb6-7963-4506-b873-e99593a45e30',
      description: 'A Codat ID representing the integration.',
    }),
    integrationKey: t.String({
      description:
        "A unique four-character ID that identifies the platform of the company's data connection. This ensures continuity if the platform changes its name in the future.",
    }),
    lastSync: t.Optional(t.Unknown()),
    linkUrl: t.String({
      format: 'uri',
      example:
        'https://link-api.codat.io/companies/86bd88cb-44ab-4dfb-b32f-87b19b14287f/connections/2e2eb431-c1fa-4dc9-93fa-d29781c12bcd/start',
    }),
    platformName: t.String(),
    sourceId: t.String({
      format: 'uuid',
      example: '35b92968-9851-4095-ad60-395c95cbcba4',
      description:
        'A source-specific ID used to distinguish between different sources originating from the same data connection. In general, a data connection is a single data source. However, for TrueLayer, `sourceId` is associated with a specific bank and has a many-to-one relationship with the `integrationId`.',
    }),
    sourceType: t.UnionEnum(['Accounting', 'Banking', 'Commerce', 'Other', 'Unknown'], {
      example: 'Accounting',
      title: 'Source Type',
      description: 'The type of platform of the connection.',
      default: undefined,
    }),
    status: t.Unknown(),
  },
  {
    example: {
      created: '2022-10-27T09:53:29Z',
      id: 'ee2eb431-c0fa-4dc9-93fa-d29781c12bcd',
      integrationId: 'bf083d72-62c7-493e-aec9-81b4dbba7e2c',
      integrationKey: 'dfxm',
      lastSync: '2022-10-27T10:22:43.6464237Z',
      linkUrl:
        'https://link-api.codat.io/companies/86bd88cb-44ab-4dfb-b32f-87b19b14287f/connections/ee2eb431-c0fa-4dc9-93fa-d29781c12bcd/start',
      platformName: 'Basiq',
      sourceId: 'bdd831ce-eebd-4896-89a7-20e5ee8989ee',
      sourceType: 'Banking',
      status: 'Linked',
    },
    title: 'Connection',
    description: 'A connection represents the link between a `company` and a source of data.',
  },
)

export const HalLinkSchema = t.Object(
  { href: t.Optional(t.String({ format: 'uri-reference' })) },
  { title: 'Hypertext reference' },
)

export const IntegrationTypeSchema = t.Union([
  t.UnionEnum(['expenses', 'bankfeeds'], {
    example: 'expenses',
    description: 'Type of transaction that has been processed e.g. Expense or Bank Feed.',
    default: 'expenses',
  }),
  t.Null(),
])

export const TaxRateMappingInfoSchema = t.Object(
  {
    code: t.Optional(
      t.Union([
        t.String({
          example: 'UK Standard Rate (Bills)',
          description: 'Code for the tax rate from the accounting platform.',
        }),
        t.Null(),
      ]),
    ),
    effectiveTaxRate: t.Optional(t.Number({ example: 20, description: 'Effective tax rate.' })),
    id: t.Optional(
      t.Union([
        t.String({ example: '59_Bills', description: 'Unique identifier of tax rate.' }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          example: 'UK Standard Rate (Bills) Bills',
          description: 'Name of the tax rate in the accounting platform.',
        }),
        t.Null(),
      ]),
    ),
    totalTaxRate: t.Optional(
      t.Number({
        example: 20,
        description: 'Total (not compounded) sum of the components of a tax rate.',
      }),
    ),
    validTransactionTypes: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'Payment',
              'Refund',
              'Reward',
              'Chargeback',
              'TransferIn',
              'TransferOut',
              'AdjustmentIn',
              'AdjustmentOut',
            ],
            { example: 'Payment', default: undefined },
          ),
          { minItems: 0, maxItems: 8, description: 'Supported transaction types for the account.' },
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'Tax rate mapping info.' },
)

export const TrackingCategoryMappingInfoSchema = t.Object(
  {
    hasChildren: t.Optional(
      t.Boolean({ description: 'Boolean of whether the tracking category has child categories.' }),
    ),
    id: t.Optional(
      t.Union([
        t.String({
          example: 'DEPARTMENT_2',
          description: 'Unique identifier of the tracking category.',
        }),
        t.Null(),
      ]),
    ),
    modifiedDate: t.Optional(t.Unknown()),
    name: t.Optional(
      t.Union([
        t.String({
          example: 'New York',
          description: 'Name of the tracking category as it appears in the accounting software.',
        }),
        t.Null(),
      ]),
    ),
    parentId: t.Optional(
      t.Union([
        t.String({ example: 'DEPARTMENTS', description: 'ID of the parent tracking category' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'Tracking category mapping info.' },
)

export const MappingOptionsSchema = t.Object(
  {
    accounts: t.Optional(
      t.Union([
        t.Array(AccountMappingInfoSchema, {
          description: 'Array of available accounts for mapping.',
        }),
        t.Null(),
      ]),
    ),
    expenseProvider: t.Optional(
      t.Union([
        t.String({ example: 'Partner Expense', description: 'Name of the expense integration.' }),
        t.Null(),
      ]),
    ),
    taxRates: t.Optional(
      t.Union([
        t.Array(TaxRateMappingInfoSchema, {
          description: 'Array of available tax rates for mapping.',
        }),
        t.Null(),
      ]),
    ),
    trackingCategories: t.Optional(
      t.Union([
        t.Array(TrackingCategoryMappingInfoSchema, {
          description: 'Array of available tracking categories for mapping.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'Mapping options' },
)

export const PagingInfoSchema = t.Object(
  {
    _links: t.Object(
      {
        current: HalLinkSchema,
        next: t.Optional(HalLinkSchema),
        previous: t.Optional(HalLinkSchema),
        self: HalLinkSchema,
      },
      {
        examples: [
          {
            current: { href: '/companies/{id}/data/{dataType}?page=1&pageSize=10' },
            self: { href: '/companies/{id}/data/{dataType}' },
          },
        ],
      },
    ),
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

export const PostSyncSchema = t.Object(
  {
    datasetIds: t.Optional(
      t.Union([t.Array(t.String({ format: 'uuid' }), { minItems: 1 }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'Post sync' },
)

export const SyncInitiatedSchema = t.Object(
  { syncId: t.Optional(t.String({ format: 'uuid' })) },
  { additionalProperties: false, title: 'Sync initiated' },
)

export const TransactionStatusSchema = t.Union([
  t.UnionEnum(['Unknown', 'Pending', 'ValidationError', 'Completed', 'PushError'], {
    example: 'Completed',
    description: 'Status of the transaction.',
    default: undefined,
  }),
  t.Null(),
])

export const TransactionMetadataSchema = t.Object(
  {
    integrationType: t.Optional(IntegrationTypeSchema),
    message: t.Optional(
      t.Union([
        t.String({
          description:
            'Metadata such as validation errors or the resulting record created in the accounting software.',
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(TransactionStatusSchema),
    transactionId: t.Optional(
      t.Union([
        t.String({
          example: 'aa02271d-ed5f-47f5-be76-778d5905225a',
          description: 'Your unique idenfier of the transaction.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'Transaction metadata' },
)

export const TransactionMetadataListSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(TransactionMetadataSchema)) }),
  PagingInfoSchema,
])
