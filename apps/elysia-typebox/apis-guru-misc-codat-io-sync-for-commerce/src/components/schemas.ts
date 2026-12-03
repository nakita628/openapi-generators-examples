import { t } from 'elysia'

export const AccountOptionSchema = t.Object(
  {
    classification: t.Optional(
      t.Union([
        t.String({
          examples: ['Bank Nominal'],
          description: 'Classification of the type of G/L account.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(
      t.String({ description: 'Identifier for the account, unique for the company.' }),
    ),
    name: t.Optional(t.Union([t.String({ description: 'Name of the account.' }), t.Null()])),
    nominalCode: t.Optional(
      t.Union([
        t.String({
          description:
            "Reference given to each nominal account for a business. It ensures money is allocated to the correct account. This code isn't a unique identifier in the Codat system.",
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'Account option' },
)

export const BrandingSchema = t.Object(
  {
    button: t.Optional(
      t.Object(
        { default: t.Optional(t.Unknown()), hover: t.Optional(t.Unknown()) },
        { description: 'Button branding references.' },
      ),
    ),
    logo: t.Optional(
      t.Object(
        {
          full: t.Optional(
            t.Object(
              {
                image: t.Optional(
                  t.Object(
                    {
                      alt: t.Optional(
                        t.String({ description: 'Alternative text when image is not available.' }),
                      ),
                      src: t.Optional(
                        t.String({ format: 'uri', description: 'Source URL for image.' }),
                      ),
                    },
                    { description: 'Image reference.' },
                  ),
                ),
              },
              { examples: [], title: 'Branding Image' },
            ),
          ),
          square: t.Optional(t.Unknown()),
        },
        { description: 'Logo branding references.' },
      ),
    ),
    sourceId: t.Optional(
      t.String({
        format: 'uuid',
        examples: ['35b92968-9851-4095-ad60-395c95cbcba4'],
        description:
          'A source-specific ID used to distinguish between different sources originating from the same data connection. In general, a data connection is a single data source. However, for TrueLayer, `sourceId` is associated with a specific bank and has a many-to-one relationship with the `integrationId`.',
      }),
    ),
  },
  {
    examples: [
      {
        button: {
          default: {
            image: {
              alt: 'xero default button icon',
              src: 'https://static.codat.io/public/officialButtons/Full/8A156A5A-39CB-4F9D-856E-76EF9Q7A9607.png',
            },
          },
          hover: {
            image: {
              alt: 'xero hover button icon',
              src: 'https://static.codat.io/public/officialLogos/Full/8A156A5A-39CB-4F9D-856E-76EF9B9A9607.png',
            },
          },
        },
        logo: {
          full: {
            image: {
              alt: 'xero full icon',
              src: 'https://static.codat.io/public/officialLogos/Full/8A156A5A-39CB-4F9D-856E-76EF9B9A9607.png',
            },
          },
          square: {
            image: {
              alt: 'xero square icon',
              src: 'https://static.codat.io/public/officialLogos/Square/8A156A5A-39CB-4F9D-856E-76EF9B2W3607.png',
            },
          },
        },
        sourceId: '35b92968-9851-4095-ad60-395c95cbcba4',
      },
    ],
    title: 'Branding',
  },
)

export const ConnectionSchema = t.Object(
  {
    additionalProperties: t.Optional(t.Unknown()),
    connectionInfo: t.Optional(t.Record(t.String(), t.String())),
    created: t.Unknown(),
    dataConnectionErrors: t.Optional(t.Array(t.Unknown())),
    id: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    integrationId: t.String({
      format: 'uuid',
      examples: ['fd321cb6-7963-4506-b873-e99593a45e30'],
      description: 'A Codat ID representing the integration.',
    }),
    integrationKey: t.String({
      description:
        "A unique four-character ID that identifies the platform of the company's data connection. This ensures continuity if the platform changes its name in the future.",
    }),
    lastSync: t.Optional(t.Unknown()),
    linkUrl: t.String({
      format: 'uri',
      examples: [
        'https://link-api.codat.io/companies/86bd88cb-44ab-4dfb-b32f-87b19b14287f/connections/2e2eb431-c1fa-4dc9-93fa-d29781c12bcd/start',
      ],
    }),
    platformName: t.String(),
    sourceId: t.Unknown(),
    sourceType: t.UnionEnum(['Accounting', 'Banking', 'Commerce', 'Other', 'Unknown'], {
      examples: ['Accounting'],
      title: 'Source Type',
      description: 'The type of platform of the connection.',
      default: undefined,
    }),
    status: t.Unknown(),
  },
  {
    examples: [
      {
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
    ],
    title: 'Connection',
    description: 'A connection represents the link between a `company` and a source of data.',
  },
)

export const CompanySchema = t.Object(
  {
    created: t.Optional(
      t.String({
        examples: ['2022-10-23T00:00:00Z'],
        title: 'Date time',
        description:
          'In Codat\'s data model, dates and times are represented using the <a class="external" href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601 standard</a>. Date and time fields are formatted as strings; for example:\n\n```\n2020-10-08T22:40:50Z\n2021-01-01T00:00:00\n```\n\n\n\nWhen syncing data that contains `DateTime` fields from Codat, make sure you support the following cases when reading time information:\n\n- Coordinated Universal Time (UTC): `2021-11-15T06:00:00Z`\n- Unqualified local time: `2021-11-15T01:00:00`\n- UTC time offsets: `2021-11-15T01:00:00-05:00`\n\n> Time zones\n> \n> Not all dates from Codat will contain information about time zones.  \n> Where it is not available from the underlying platform, Codat will return these as times local to the business whose data has been synced.',
      }),
    ),
    createdByUserName: t.Optional(t.String()),
    dataConnections: t.Optional(t.Array(ConnectionSchema)),
    description: t.Optional(
      t.String({
        description:
          'Additional information about the company. This can be used to store foreign IDs, references, etc.',
      }),
    ),
    id: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    lastSync: t.Optional(t.Unknown()),
    name: t.String({ examples: ['Codat Ltd.'], description: 'The name of the company' }),
    platform: t.Optional(t.String({ examples: ['Xero'], deprecated: true })),
    redirect: t.String({
      format: 'uri',
      examples: ['https://link.codat.io/company/27628208-459c-46a2-a705-5641ce25f739'],
      description:
        'The `redirect` [Link URL](https://docs.codat.io/auth-flow/authorize-hosted-link) enabling the customer to start their auth flow journey for the company.',
    }),
  },
  {
    examples: [
      {
        created: '2022-01-01T12:00:00.000Z',
        createdByUserName: 'string',
        dataConnections: [
          {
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
        ],
        id: '0498e921-9b53-4396-a412-4f2f5983b0a2',
        lastSync: '2022-01-01T12:00:00.000Z',
        name: 'string',
        platform: 'string',
        redirect: 'https://link.codat.io/company/27628208-459c-46a2-a705-5641ce25f739',
      },
    ],
    title: 'Company',
    description:
      'A company in Codat represent a small or medium sized business, whose data you wish to share',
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

export const CompaniesSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(CompanySchema)) }),
  PagingInfoSchema,
])

export const ConfigAccountSchema = t.Object(
  {
    accountOptions: t.Optional(
      t.Union([
        t.Array(AccountOptionSchema, { description: 'Object containing account options.' }),
        t.Null(),
      ]),
    ),
    descriptionText: t.Optional(
      t.Union([
        t.String({ description: 'Descriprtive text for sales configuration section.' }),
        t.Null(),
      ]),
    ),
    labelText: t.Optional(
      t.Union([t.String({ description: 'Label text for sales configuration section.' }), t.Null()]),
    ),
    required: t.Optional(t.Boolean({ description: 'Required section to be configured for sync.' })),
    selectedAccountId: t.Optional(
      t.Union([
        t.String({ description: 'Selected account id from the list of available accounts.' }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    title: 'Account configuration',
    description: 'G/L account object for configuration.',
  },
)

export const OptionSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Unique identifier for the option.' })),
    name: t.Optional(t.Union([t.String({ description: 'Name value of the option.' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const FeesSupplierSchema = t.Object(
  {
    selectedSupplierId: t.Optional(
      t.Union([
        t.String({
          description:
            'Selected supplier id from the list of supplier records on the accounting software.',
        }),
        t.Null(),
      ]),
    ),
    supplierOptions: t.Optional(
      t.Union([
        t.Array(OptionSchema, {
          description:
            'List of supplier options from the list of supplier records on the accounting software.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'Supplier fees' },
)

export const FeesSchema = t.Object(
  {
    accounts: t.Optional(t.Union([t.Record(t.String(), ConfigAccountSchema), t.Null()])),
    feesSupplier: t.Optional(FeesSupplierSchema),
    syncFees: t.Optional(t.Boolean({ description: 'Boolean indicator to enable syncing fees.' })),
  },
  { additionalProperties: false },
)

export const NewPaymentsSchema = t.Object(
  {
    accounts: t.Optional(t.Union([t.Record(t.String(), ConfigAccountSchema), t.Null()])),
    syncPayments: t.Optional(t.Boolean({ description: 'Boolean indicator for syncing payments.' })),
  },
  { additionalProperties: false, title: 'New payments' },
)

export const PaymentsSchema = t.Object(
  {
    accounts: t.Optional(t.Union([t.Record(t.String(), ConfigAccountSchema), t.Null()])),
    syncPayments: t.Optional(t.Boolean({ description: 'Boolean indicator for syncing sales.' })),
  },
  { additionalProperties: false },
)

export const InvoiceLevelSelectionSchema = t.Object(
  {
    groupByOptions: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Options for grouping sales.' }), t.Null()]),
    ),
    selectedGroupByOptions: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Selected array of grouping options.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'Invoice level selection' },
)

export const InvoiceLineLevelSelectionSchema = t.Object(
  {
    groupByOptions: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Options for grouping on invoice lines.' }),
        t.Null(),
      ]),
    ),
    selectedGroupByOptions: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Invoice line level selection.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'Invoice line level selection' },
)

export const GroupingLevelsSchema = t.Object(
  {
    invoiceLevel: t.Optional(InvoiceLevelSelectionSchema),
    invoiceLineLevel: t.Optional(InvoiceLineLevelSelectionSchema),
  },
  { additionalProperties: false, title: 'Grouping levels' },
)

export const GroupingPeriodSchema = t.Object(
  {
    groupingPeriodOptions: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Array of grouping period options.' }),
        t.Null(),
      ]),
    ),
    selectedGroupingPeriod: t.Optional(
      t.Union([t.String({ description: 'Grouping period i.e. Daily sales.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'Grouping period' },
)

export const GroupingSchema = t.Object(
  {
    groupingLevels: t.Optional(GroupingLevelsSchema),
    groupingPeriod: t.Optional(GroupingPeriodSchema),
  },
  { additionalProperties: false },
)

export const InvoiceStatusSchema = t.Object(
  {
    invoiceStatusOptions: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Options for invoice statuses.' }), t.Null()]),
    ),
    selectedInvoiceStatus: t.Optional(
      t.Union([
        t.String({
          examples: ['Submitted'],
          description: 'Selected option for invoice status for invoice to be synced.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'Invoice status' },
)

export const TaxRateMappingSchema = t.Object(
  {
    selectedAccountingTaxRateId: t.Optional(
      t.Union([
        t.String({
          description:
            'Selected tax rate id from the list of tax rates on the accounting software.',
        }),
        t.Null(),
      ]),
    ),
    selectedCommerceTaxRateIds: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Selected tax component id from the list of tax components on the commerce software.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'Tax rate mapping' },
)

export const NewTaxRatesSchema = t.Object(
  {
    accountingTaxRateOptions: t.Optional(
      t.Union([
        t.Array(OptionSchema, { description: 'Array of accounting tax rate options.' }),
        t.Null(),
      ]),
    ),
    commerceTaxRateOptions: t.Optional(
      t.Union([
        t.Array(OptionSchema, { description: 'Array of tax component options.' }),
        t.Null(),
      ]),
    ),
    defaultZeroTaxRateOptions: t.Optional(
      t.Union([
        t.Array(OptionSchema, { description: 'Default zero tax rate selected for sync.' }),
        t.Null(),
      ]),
    ),
    selectedDefaultZeroTaxRateId: t.Optional(
      t.Union([t.String({ description: 'Default tax rate selected for sync.' }), t.Null()]),
    ),
    taxRateMappings: t.Optional(
      t.Union([
        t.Array(TaxRateMappingSchema, { description: 'Array of tax component to rate mapppings.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'New tax rates' },
)

export const CustomerSchema = t.Object(
  {
    customerOptions: t.Optional(
      t.Union([
        t.Array(OptionSchema, {
          description:
            'List of customer options from the list of customer records on the accounting software.',
        }),
        t.Null(),
      ]),
    ),
    selectedCustomerId: t.Optional(
      t.Union([
        t.String({
          description:
            'Selected customer id from the list of customer records on the accounting software.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const TaxRateAmountSchema = t.Object(
  {
    selectedTaxRateId: t.Optional(
      t.Union([
        t.String({
          description:
            'Selected tax rate id from the list of tax rates on the accounting software.',
        }),
        t.Null(),
      ]),
    ),
    taxRateOptions: t.Optional(
      t.Union([
        t.Array(OptionSchema, { description: 'Array of tax rate options object.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'Tax rate amount' },
)

export const SalesSchema = t.Object(
  {
    accounts: t.Optional(t.Union([t.Record(t.String(), ConfigAccountSchema), t.Null()])),
    grouping: t.Optional(GroupingSchema),
    invoiceStatus: t.Optional(InvoiceStatusSchema),
    newTaxRates: t.Optional(NewTaxRatesSchema),
    salesCustomer: t.Optional(CustomerSchema),
    syncSales: t.Optional(t.Boolean({ description: 'Boolean indicator for syncing sales.' })),
    taxRates: t.Optional(t.Union([t.Record(t.String(), TaxRateAmountSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ConfigurationSchema = t.Object(
  {
    fees: t.Optional(FeesSchema),
    newPayments: t.Optional(NewPaymentsSchema),
    payments: t.Optional(PaymentsSchema),
    sales: t.Optional(SalesSchema),
  },
  { additionalProperties: false },
)

export const ConnectionsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(ConnectionSchema)) }),
  PagingInfoSchema,
])

export const CreateCompanySchema = t.Object(
  {
    name: t.String({
      examples: ["Bob's Burgers"],
      description: 'Name of the company in Codat with a partner-commerce data connection.',
    }),
  },
  { additionalProperties: false },
)

export const DateRangeSchema = t.Object(
  { finish: t.Optional(t.Unknown()), start: t.Optional(t.Unknown()) },
  { additionalProperties: false, title: 'Data range' },
)

export const IntegrationSchema = t.Object(
  {
    dataProvidedBy: t.Optional(t.String()),
    datatypeFeatures: t.Optional(t.Array(t.Unknown())),
    enabled: t.Boolean({
      description: 'Whether this integration is enabled for your customers to use',
    }),
    integrationId: t.Optional(t.Unknown()),
    isBeta: t.Optional(t.Boolean()),
    isOfflineConnector: t.Optional(t.Boolean()),
    key: t.String({
      pattern: '[a-z]{4}',
      minLength: 4,
      maxLength: 4,
      examples: ['gbol'],
      description:
        'A unique 4-letter key to represent a platform in each integration. View [accounting](https://docs.codat.io/integrations/accounting/accounting-platform-keys), [banking](https://docs.codat.io/integrations/banking/banking-platform-keys), and [commerce](https://docs.codat.io/integrations/commerce/commerce-platform-keys) platform keys. ',
    }),
    logoUrl: t.String({ format: 'uri' }),
    name: t.String({ examples: ['Xero'] }),
    sourceId: t.Optional(t.Unknown()),
    sourceType: t.Optional(t.Unknown()),
  },
  {
    examples: [
      {
        dataProvidedBy: 'string',
        datatypeFeatures: [
          {
            datatype: 'invoices',
            supportedFeatures: [{ featureState: 'release', featureType: 'get' }],
          },
        ],
        enabled: true,
        integrationId: '497a18ca-284e-40c0-985d-f72be35d468e',
        isBeta: true,
        isOfflineConnector: true,
        key: 'gbol',
        logoUrl: 'http://example.com',
        name: 'Xero',
        sourceId: 'accounting',
        sourceType: '8193a927-ab7a-45a3-9dc2-d357a4932dfe',
      },
    ],
    title: 'Integration',
    description: 'An integration that Codat supports',
  },
)

export const IntegrationsSchema = t.Intersect([
  t.Object({ results: t.Optional(t.Array(IntegrationSchema)) }),
  PagingInfoSchema,
])

export const LocalizationSchema = t.Object({
  required: t.Optional(t.Boolean()),
  text: t.Optional(t.Union([t.String({ description: 'Value of the property.' }), t.Null()])),
})

export const LocalizationInfoSchema = t.Record(t.String(), LocalizationSchema, {
  title: 'Localization info.',
})

export const SyncFlowUrlSchema = t.Object(
  {
    url: t.Optional(
      t.String({
        examples: [
          'https://sync-flow-integration.codat.io/57b6fad9-e3ca-447b-89db-e4ffa21e6ef3/aiwb/mqjo/start?otp=836415',
        ],
        description: 'Sync flow URL.',
      }),
    ),
  },
  { title: 'Sync flow url' },
)

export const SyncSummarySchema = t.Object(
  {
    commerceSyncId: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        examples: ['8d0a044e-b683-4fc9-bd0d-bfb2ca5731b7'],
        description: 'Unique identifier for the sync in Codat.',
      }),
    ),
    companyId: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        examples: ['f4637ec9-9fc0-4a02-8df0-c90d6dc86208'],
        description: 'Unique identifier for your SMB in Codat.',
      }),
    ),
    dataConnections: t.Optional(
      t.Union([
        t.Array(ConnectionSchema, {
          description: 'Array of containing objects data connection information for the company.',
        }),
        t.Null(),
      ]),
    ),
    dataPushed: t.Optional(
      t.Boolean({
        examples: [true],
        description: 'Boolean indicator for data being pushed during a sync operation.',
      }),
    ),
    errorMessage: t.Optional(
      t.Union([
        t.String({
          examples: [
            'Customer 3b9bf2ed-a618-4af2-80f2-f2b57fddc748 is not in an Active state. (Archived)',
          ],
          description: 'Friendly error message for the sync operation.',
        }),
        t.Null(),
      ]),
    ),
    syncDateRangeUtc: t.Optional(DateRangeSchema),
    syncExceptionMessage: t.Optional(
      t.Union([
        t.String({
          examples: [
            'Customer 3b9bf2ed-a618-4af2-80f2-f2b57fddc748 is not in an Active state. (Archived)',
          ],
          description: 'Exception message for the sync operation.',
        }),
        t.Null(),
      ]),
    ),
    syncStatus: t.Optional(
      t.Union([
        t.String({
          examples: ['ValidateError, Pending'],
          description: 'Status of the sync of the company data. This is linked to status code.',
        }),
        t.Null(),
      ]),
    ),
    syncStatusCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        examples: [4000],
        description: 'Numerical status code sync of the company data.',
      }),
    ),
    syncUtc: t.Optional(t.Unknown()),
  },
  { additionalProperties: false },
)

export const SyncToLatestArgsSchema = t.Object(
  { syncTo: t.Optional(t.Unknown()) },
  { title: 'Sync To Latest Args' },
)

export const UpdateConnectionSchema = t.Object(
  {
    status: t.Optional(
      t.Union([
        t.String({
          examples: ['Linked'],
          description: 'The current authorization status of the data connection.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const VisibleAccountsSchema = t.Object(
  {
    visibleAccounts: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Visible accounts on sync flow.' }), t.Null()]),
    ),
  },
  { title: 'Visible accounts' },
)
