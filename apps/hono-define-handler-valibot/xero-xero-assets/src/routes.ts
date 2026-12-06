import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PaginationSchema = v.partial(
  v.object({
    page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    pageSize: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
    pageCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    itemCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
  }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const AssetStatusSchema = v.pipe(
  v.picklist(['Draft', 'Registered', 'Disposed']),
  v.description('See Asset Status Codes.'),
  v.metadata({ examples: ['Draft'] }),
)

export type AssetStatus = v.InferOutput<typeof AssetStatusSchema>

export const BookDepreciationSettingSchema = v.partial(
  v.object({
    depreciationMethod: v.pipe(
      v.picklist([
        'NoDepreciation',
        'StraightLine',
        'DiminishingValue100',
        'DiminishingValue150',
        'DiminishingValue200',
        'FullDepreciation',
      ]),
      v.description('The method of depreciation applied to this asset. See Depreciation Methods'),
      v.metadata({ examples: ['StraightLine'] }),
    ),
    averagingMethod: v.pipe(
      v.picklist(['FullMonth', 'ActualDays']),
      v.description('The method of averaging applied to this asset. See Averaging Methods'),
      v.metadata({ examples: ['ActualDays'] }),
    ),
    depreciationRate: v.pipe(
      v.number(),
      v.description('The rate of depreciation (e.g. 0.05)'),
      v.metadata({ examples: [0.05] }),
    ),
    effectiveLifeYears: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Effective life of the asset in years (e.g. 5)'),
      v.metadata({ examples: [5] }),
    ),
    depreciationCalculationMethod: v.pipe(
      v.picklist(['Rate', 'Life', 'None']),
      v.description('See Depreciation Calculation Methods'),
      v.metadata({ examples: ['None'] }),
    ),
    depreciableObjectId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique Xero identifier for the depreciable object'),
      v.metadata({ examples: ['68f17094-af97-4f1b-b36b-013b45b6ad3c'] }),
    ),
    depreciableObjectType: v.pipe(
      v.string(),
      v.description('The type of asset object'),
      v.metadata({ examples: ['Asset'] }),
    ),
    bookEffectiveDateOfChangeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique Xero identifier for the effective date change'),
      v.metadata({ examples: ['68f17094-af97-4f1b-b36b-013b45b6ad3c'] }),
    ),
  }),
)

export type BookDepreciationSetting = v.InferOutput<typeof BookDepreciationSettingSchema>

export const BookDepreciationDetailSchema = v.partial(
  v.object({
    currentCapitalGain: v.pipe(
      v.number(),
      v.description(
        'When an asset is disposed, this will be the sell price minus the purchase price if a profit was made.',
      ),
      v.metadata({ examples: [5.25] }),
    ),
    currentGainLoss: v.pipe(
      v.number(),
      v.description(
        'When an asset is disposed, this will be the lowest one of sell price or purchase price, minus the current book value.',
      ),
      v.metadata({ examples: [10.5] }),
    ),
    depreciationStartDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('YYYY-MM-DD'),
      v.metadata({ examples: ['2015-07-01T00:00:00'] }),
    ),
    costLimit: v.pipe(
      v.number(),
      v.description(
        'The value of the asset you want to depreciate, if this is less than the cost of the asset.',
      ),
      v.metadata({ examples: [9000] }),
    ),
    residualValue: v.pipe(
      v.number(),
      v.description("The value of the asset remaining when you've fully depreciated it."),
      v.metadata({ examples: [10000] }),
    ),
    priorAccumDepreciationAmount: v.pipe(
      v.number(),
      v.description('All depreciation prior to the current financial year.'),
      v.metadata({ examples: [0.45] }),
    ),
    currentAccumDepreciationAmount: v.pipe(
      v.number(),
      v.description('All depreciation occurring in the current financial year.'),
      v.metadata({ examples: [5] }),
    ),
    businessUseCapitalGain: v.pipe(
      v.number(),
      v.description(
        '(New Zealand Orgs Only) The portion of capital gain realised from the disposal of a fixed asset that is attributable to its business use.',
      ),
    ),
    businessUseCurrentGainLoss: v.pipe(
      v.number(),
      v.description(
        '(New Zealand Orgs Only) Represents the gain or loss from the disposal of the business use portion of a fixed asset. This value records the financial result (profit or loss) related specifically to the asset’s business use.',
      ),
    ),
    privateUseCapitalGain: v.pipe(
      v.number(),
      v.description(
        '(New Zealand Orgs Only) The portion of capital gain realised from the disposal of a fixed asset that is attributable to its private (non-business) use.',
      ),
    ),
    privateUseCurrentGainLoss: v.pipe(
      v.number(),
      v.description(
        '(New Zealand Orgs Only) Represents the gain or loss from the disposal of the private use portion of a fixed asset. This value records the financial result (profit or loss) related specifically to the asset’s private use.',
      ),
    ),
    initialDeductionPercentage: v.pipe(
      v.number(),
      v.description('(New Zealand Orgs Only) The Investment Boost deduction percentage.'),
    ),
  }),
)

export type BookDepreciationDetail = v.InferOutput<typeof BookDepreciationDetailSchema>

export const AssetSchema = v.object({
  assetId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero-generated Id for the asset'),
      v.metadata({ examples: ['3b5b3a38-5649-495f-87a1-14a4e5918634'] }),
    ),
  ),
  assetName: v.pipe(
    v.string(),
    v.description('The name of the asset'),
    v.metadata({ examples: ['Awesome Truck 3'] }),
  ),
  assetTypeId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero-generated Id for the asset type'),
      v.metadata({ examples: ['3b5b3a38-5649-495f-87a1-14a4e5918634'] }),
    ),
  ),
  assetNumber: v.optional(
    v.pipe(v.string(), v.description('Must be unique.'), v.metadata({ examples: ['FA-0013'] })),
  ),
  purchaseDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date the asset was purchased YYYY-MM-DD'),
      v.metadata({ examples: ['2015-07-01T00:00:00'] }),
    ),
  ),
  purchasePrice: v.optional(
    v.pipe(
      v.number(),
      v.description('The purchase price of the asset'),
      v.metadata({ examples: ['1000.0000'] }),
    ),
  ),
  disposalDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date the asset was disposed'),
      v.metadata({ examples: ['2020-07-01T00:00:00'] }),
    ),
  ),
  disposalPrice: v.optional(
    v.pipe(
      v.number(),
      v.description('The price the asset was disposed at'),
      v.metadata({ examples: ['1.0000'] }),
    ),
  ),
  assetStatus: v.optional(AssetStatusSchema),
  warrantyExpiryDate: v.optional(
    v.pipe(
      v.string(),
      v.description('The date the asset’s warranty expires (if needed) YYYY-MM-DD'),
      v.metadata({ examples: ['ca4c6b39-4f4f-43e8-98da-5e1f350a6694'] }),
    ),
  ),
  serialNumber: v.optional(
    v.pipe(
      v.string(),
      v.description("The asset's serial number"),
      v.metadata({ examples: ['ca4c6b39-4f4f-43e8-98da-5e1f350a6694'] }),
    ),
  ),
  bookDepreciationSetting: v.optional(BookDepreciationSettingSchema),
  bookDepreciationDetail: v.optional(BookDepreciationDetailSchema),
  canRollback: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Boolean to indicate whether depreciation can be rolled back for this asset individually. This is true if it doesn't have 'legacy' journal entries and if there is no lock period that would prevent this asset from rolling back.",
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  accountingBookValue: v.optional(
    v.pipe(
      v.number(),
      v.description('The accounting value of the asset'),
      v.metadata({ examples: [0] }),
    ),
  ),
  isDeleteEnabledForDate: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Boolean to indicate whether delete is enabled'),
      v.metadata({ examples: [true] }),
    ),
  ),
})

export type Asset = v.InferOutput<typeof AssetSchema>

export const AssetsSchema = v.partial(
  v.object({ pagination: PaginationSchema, items: v.array(AssetSchema) }),
)

export type Assets = v.InferOutput<typeof AssetsSchema>

export const AssetStatusQueryParamSchema = v.pipe(
  v.picklist(['DRAFT', 'REGISTERED', 'DISPOSED']),
  v.description('See Asset Status Codes.'),
  v.metadata({ examples: ['DRAFT'] }),
)

export type AssetStatusQueryParam = v.InferOutput<typeof AssetStatusQueryParamSchema>

export const AssetTypeSchema = v.object({
  assetTypeId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero generated unique identifier for asset types'),
      v.metadata({ examples: ['5da209c5-5e19-4a43-b925-71b776c49ced'] }),
    ),
  ),
  assetTypeName: v.pipe(
    v.string(),
    v.description('The name of the asset type'),
    v.metadata({ examples: ['Computer Equipment'] }),
  ),
  fixedAssetAccountId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The asset account for fixed assets of this type'),
      v.metadata({ examples: ['24e260f1-bfc4-4766-ad7f-8a8ce01de879'] }),
    ),
  ),
  depreciationExpenseAccountId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The expense account for the depreciation of fixed assets of this type'),
      v.metadata({ examples: ['b23fc79b-d66b-44b0-a240-e138e086fcbc'] }),
    ),
  ),
  accumulatedDepreciationAccountId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The account for accumulated depreciation of fixed assets of this type'),
      v.metadata({ examples: ['ca4c6b39-4f4f-43e8-98da-5e1f350a6694'] }),
    ),
  ),
  bookDepreciationSetting: BookDepreciationSettingSchema,
  locks: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'All asset types that have accumulated depreciation for any assets that use them are deemed ‘locked’ and cannot be removed.',
      ),
      v.metadata({ examples: [33] }),
    ),
  ),
})

export type AssetType = v.InferOutput<typeof AssetTypeSchema>

export const SettingSchema = v.pipe(
  v.looseObject({
    assetNumberPrefix: v.optional(
      v.pipe(
        v.string(),
        v.description('The prefix used for fixed asset numbers (“FA-” by default)'),
        v.metadata({ examples: ['FA-'] }),
      ),
    ),
    assetNumberSequence: v.optional(
      v.pipe(
        v.string(),
        v.description('The next available sequence number'),
        v.metadata({ examples: ['0022'] }),
      ),
    ),
    assetStartDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date depreciation calculations started on registered fixed assets in Xero',
        ),
        v.metadata({ examples: ['2015-07-31T00:00:00'] }),
      ),
    ),
    lastDepreciationDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The last depreciation date'),
        v.metadata({ examples: ['2015-07-01T00:00:00'] }),
      ),
    ),
    defaultGainOnDisposalAccountId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Default account that gains are posted to'),
        v.metadata({ examples: ['346ddb97-739a-4274-b43b-66aa3218d17c'] }),
      ),
    ),
    defaultLossOnDisposalAccountId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Default account that losses are posted to'),
        v.metadata({ examples: ['1b798541-24e2-4855-9309-c023a0b576f3'] }),
      ),
    ),
    defaultCapitalGainOnDisposalAccountId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Default account that capital gains are posted to'),
        v.metadata({ examples: ['6d6a0bdb-e118-45d8-a023-2ad617ec1cb7'] }),
      ),
    ),
    optInForTax: v.optional(
      v.pipe(
        v.boolean(),
        v.description('opt in for tax calculation'),
        v.metadata({ examples: [false] }),
      ),
    ),
  }),
  v.check((input) => ['name'].every((key) => Object.hasOwn(input, key))),
)

export type Setting = v.InferOutput<typeof SettingSchema>

export const ResourceValidationErrorsElementSchema = v.pipe(
  v.partial(
    v.object({
      resourceName: v.pipe(v.string(), v.description('The field name of the erroneous field')),
      localisedMessage: v.pipe(
        v.string(),
        v.description('Explanation of the resource validation error'),
      ),
      type: v.pipe(v.string(), v.description('Internal type of the resource error message')),
      title: v.pipe(v.string(), v.description('Title of the resource validation error')),
      detail: v.pipe(v.string(), v.description('Detail of the resource validation error')),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  }),
)

export type ResourceValidationErrorsElement = v.InferOutput<
  typeof ResourceValidationErrorsElementSchema
>

export const FieldValidationErrorsElementSchema = v.pipe(
  v.partial(
    v.object({
      fieldName: v.pipe(v.string(), v.description('The field name of the erroneous field')),
      valueProvided: v.pipe(v.string(), v.description('The provided value')),
      localisedMessage: v.pipe(
        v.string(),
        v.description('Explanation of the field validation error'),
      ),
      type: v.pipe(
        v.string(),
        v.description('Internal type of the field validation error message'),
      ),
      title: v.pipe(v.string(), v.description('Title of the field validation error')),
      detail: v.pipe(v.string(), v.description('Detail of the field validation error')),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  }),
)

export type FieldValidationErrorsElement = v.InferOutput<typeof FieldValidationErrorsElementSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      resourceValidationErrors: v.pipe(
        v.array(ResourceValidationErrorsElementSchema),
        v.description('Array of elements of resource validation errors'),
      ),
      fieldValidationErrors: v.pipe(
        v.array(FieldValidationErrorsElementSchema),
        v.description('Array of elements of field validation errors'),
      ),
      type: v.pipe(
        v.string(),
        v.description('The internal type of error, not accessible externally'),
      ),
      title: v.pipe(v.string(), v.description('Title of the error')),
      detail: v.pipe(v.string(), v.description('Detail of the error')),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const RequiredHeaderParamsSchema = v.string()
export const IdempotencyKeyParamsSchema = v.string()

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
        assets: 'Grant read-write access to fixed assets',
        'assets.read': 'Grant read-only access to fixed assets',
      },
    },
  },
}

export const getAssetsHandler = defineHandler({
  query: v.object({
    status: AssetStatusQueryParamSchema,
    page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', examples: [1] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    pageSize: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', examples: [5] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [5] }),
      ),
    ),
    orderBy: v.optional(
      v.pipe(
        v.picklist([
          'AssetType',
          'AssetName',
          'AssetNumber',
          'PurchaseDate',
          'PurchasePrice',
          'DisposalDate',
          'DisposalPrice',
        ]),
        v.metadata({ examples: ['AssetName'] }),
      ),
    ),
    sortDirection: v.optional(
      v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['ASC'] })),
    ),
    filterBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Company Car'] }))),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AssetsSchema,
})

export const postAssetsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: AssetSchema,
  response: AssetSchema,
})

export const getAssetsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AssetSchema,
})

export const getAssetTypesHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: v.array(AssetTypeSchema),
})

export const postAssetTypesHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: AssetTypeSchema,
  response: AssetTypeSchema,
})

export const getSettingsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: SettingSchema,
})
