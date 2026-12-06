import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const PaginationSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
  pageCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  itemCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  ),
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const AssetStatusSchema = Schema.Literals(['Draft', 'Registered', 'Disposed']).annotate({
  description: 'See Asset Status Codes.',
  jsonSchemaExamples: ['Draft'],
})

export type AssetStatus = Schema.Schema.Type<typeof AssetStatusSchema>

export const BookDepreciationSettingSchema = Schema.Struct({
  depreciationMethod: Schema.optionalKey(
    Schema.Literals([
      'NoDepreciation',
      'StraightLine',
      'DiminishingValue100',
      'DiminishingValue150',
      'DiminishingValue200',
      'FullDepreciation',
    ]).annotate({
      description: 'The method of depreciation applied to this asset. See Depreciation Methods',
      jsonSchemaExamples: ['StraightLine'],
    }),
  ),
  averagingMethod: Schema.optionalKey(
    Schema.Literals(['FullMonth', 'ActualDays']).annotate({
      description: 'The method of averaging applied to this asset. See Averaging Methods',
      jsonSchemaExamples: ['ActualDays'],
    }),
  ),
  depreciationRate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The rate of depreciation (e.g. 0.05)',
      jsonSchemaExamples: [0.05],
    }),
  ),
  effectiveLifeYears: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Effective life of the asset in years (e.g. 5)',
      jsonSchemaExamples: [5],
    }),
  ),
  depreciationCalculationMethod: Schema.optionalKey(
    Schema.Literals(['Rate', 'Life', 'None']).annotate({
      description: 'See Depreciation Calculation Methods',
      jsonSchemaExamples: ['None'],
    }),
  ),
  depreciableObjectId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique Xero identifier for the depreciable object',
      jsonSchemaExamples: ['68f17094-af97-4f1b-b36b-013b45b6ad3c'],
    }),
  ),
  depreciableObjectType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of asset object',
      jsonSchemaExamples: ['Asset'],
    }),
  ),
  bookEffectiveDateOfChangeId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique Xero identifier for the effective date change',
      jsonSchemaExamples: ['68f17094-af97-4f1b-b36b-013b45b6ad3c'],
    }),
  ),
})

export type BookDepreciationSetting = Schema.Schema.Type<typeof BookDepreciationSettingSchema>

export const BookDepreciationDetailSchema = Schema.Struct({
  currentCapitalGain: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'When an asset is disposed, this will be the sell price minus the purchase price if a profit was made.',
      jsonSchemaExamples: [5.25],
    }),
  ),
  currentGainLoss: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'When an asset is disposed, this will be the lowest one of sell price or purchase price, minus the current book value.',
      jsonSchemaExamples: [10.5],
    }),
  ),
  depreciationStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'YYYY-MM-DD', jsonSchemaExamples: ['2015-07-01T00:00:00'] }),
  ),
  costLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The value of the asset you want to depreciate, if this is less than the cost of the asset.',
      jsonSchemaExamples: [9000],
    }),
  ),
  residualValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The value of the asset remaining when you've fully depreciated it.",
      jsonSchemaExamples: [10000],
    }),
  ),
  priorAccumDepreciationAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'All depreciation prior to the current financial year.',
      jsonSchemaExamples: [0.45],
    }),
  ),
  currentAccumDepreciationAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'All depreciation occurring in the current financial year.',
      jsonSchemaExamples: [5],
    }),
  ),
  businessUseCapitalGain: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '(New Zealand Orgs Only) The portion of capital gain realised from the disposal of a fixed asset that is attributable to its business use.',
    }),
  ),
  businessUseCurrentGainLoss: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '(New Zealand Orgs Only) Represents the gain or loss from the disposal of the business use portion of a fixed asset. This value records the financial result (profit or loss) related specifically to the asset’s business use.',
    }),
  ),
  privateUseCapitalGain: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '(New Zealand Orgs Only) The portion of capital gain realised from the disposal of a fixed asset that is attributable to its private (non-business) use.',
    }),
  ),
  privateUseCurrentGainLoss: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '(New Zealand Orgs Only) Represents the gain or loss from the disposal of the private use portion of a fixed asset. This value records the financial result (profit or loss) related specifically to the asset’s private use.',
    }),
  ),
  initialDeductionPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: '(New Zealand Orgs Only) The Investment Boost deduction percentage.',
    }),
  ),
})

export type BookDepreciationDetail = Schema.Schema.Type<typeof BookDepreciationDetailSchema>

export const AssetSchema = Schema.Struct({
  assetId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero-generated Id for the asset',
      jsonSchemaExamples: ['3b5b3a38-5649-495f-87a1-14a4e5918634'],
    }),
  ),
  assetName: Schema.String.annotate({
    description: 'The name of the asset',
    jsonSchemaExamples: ['Awesome Truck 3'],
  }),
  assetTypeId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero-generated Id for the asset type',
      jsonSchemaExamples: ['3b5b3a38-5649-495f-87a1-14a4e5918634'],
    }),
  ),
  assetNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Must be unique.', jsonSchemaExamples: ['FA-0013'] }),
  ),
  purchaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date the asset was purchased YYYY-MM-DD',
      jsonSchemaExamples: ['2015-07-01T00:00:00'],
    }),
  ),
  purchasePrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The purchase price of the asset',
      jsonSchemaExamples: ['1000.0000'],
    }),
  ),
  disposalDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date the asset was disposed',
      jsonSchemaExamples: ['2020-07-01T00:00:00'],
    }),
  ),
  disposalPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The price the asset was disposed at',
      jsonSchemaExamples: ['1.0000'],
    }),
  ),
  assetStatus: Schema.optionalKey(AssetStatusSchema),
  warrantyExpiryDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the asset’s warranty expires (if needed) YYYY-MM-DD',
      jsonSchemaExamples: ['ca4c6b39-4f4f-43e8-98da-5e1f350a6694'],
    }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: "The asset's serial number",
      jsonSchemaExamples: ['ca4c6b39-4f4f-43e8-98da-5e1f350a6694'],
    }),
  ),
  bookDepreciationSetting: Schema.optionalKey(BookDepreciationSettingSchema),
  bookDepreciationDetail: Schema.optionalKey(BookDepreciationDetailSchema),
  canRollback: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Boolean to indicate whether depreciation can be rolled back for this asset individually. This is true if it doesn't have 'legacy' journal entries and if there is no lock period that would prevent this asset from rolling back.",
      jsonSchemaExamples: [true],
    }),
  ),
  accountingBookValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The accounting value of the asset',
      jsonSchemaExamples: [0],
    }),
  ),
  isDeleteEnabledForDate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean to indicate whether delete is enabled',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type Asset = Schema.Schema.Type<typeof AssetSchema>

export const AssetsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  items: Schema.optionalKey(Schema.Array(AssetSchema)),
})

export type Assets = Schema.Schema.Type<typeof AssetsSchema>

export const AssetStatusQueryParamSchema = Schema.Literals([
  'DRAFT',
  'REGISTERED',
  'DISPOSED',
]).annotate({ description: 'See Asset Status Codes.', jsonSchemaExamples: ['DRAFT'] })

export type AssetStatusQueryParam = Schema.Schema.Type<typeof AssetStatusQueryParamSchema>

export const AssetTypeSchema = Schema.Struct({
  assetTypeId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero generated unique identifier for asset types',
      jsonSchemaExamples: ['5da209c5-5e19-4a43-b925-71b776c49ced'],
    }),
  ),
  assetTypeName: Schema.String.annotate({
    description: 'The name of the asset type',
    jsonSchemaExamples: ['Computer Equipment'],
  }),
  fixedAssetAccountId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The asset account for fixed assets of this type',
      jsonSchemaExamples: ['24e260f1-bfc4-4766-ad7f-8a8ce01de879'],
    }),
  ),
  depreciationExpenseAccountId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The expense account for the depreciation of fixed assets of this type',
      jsonSchemaExamples: ['b23fc79b-d66b-44b0-a240-e138e086fcbc'],
    }),
  ),
  accumulatedDepreciationAccountId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The account for accumulated depreciation of fixed assets of this type',
      jsonSchemaExamples: ['ca4c6b39-4f4f-43e8-98da-5e1f350a6694'],
    }),
  ),
  bookDepreciationSetting: BookDepreciationSettingSchema,
  locks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'All asset types that have accumulated depreciation for any assets that use them are deemed ‘locked’ and cannot be removed.',
      jsonSchemaExamples: [33],
    }),
  ),
})

export type AssetType = Schema.Schema.Type<typeof AssetTypeSchema>

export const SettingSchema = Schema.StructWithRest(
  Schema.Struct({
    assetNumberPrefix: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The prefix used for fixed asset numbers (“FA-” by default)',
        jsonSchemaExamples: ['FA-'],
      }),
    ),
    assetNumberSequence: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The next available sequence number',
        jsonSchemaExamples: ['0022'],
      }),
    ),
    assetStartDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'The date depreciation calculations started on registered fixed assets in Xero',
        jsonSchemaExamples: ['2015-07-31T00:00:00'],
      }),
    ),
    lastDepreciationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description: 'The last depreciation date',
        jsonSchemaExamples: ['2015-07-01T00:00:00'],
      }),
    ),
    defaultGainOnDisposalAccountId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Default account that gains are posted to',
        jsonSchemaExamples: ['346ddb97-739a-4274-b43b-66aa3218d17c'],
      }),
    ),
    defaultLossOnDisposalAccountId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Default account that losses are posted to',
        jsonSchemaExamples: ['1b798541-24e2-4855-9309-c023a0b576f3'],
      }),
    ),
    defaultCapitalGainOnDisposalAccountId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Default account that capital gains are posted to',
        jsonSchemaExamples: ['6d6a0bdb-e118-45d8-a023-2ad617ec1cb7'],
      }),
    ),
    optInForTax: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'opt in for tax calculation',
        jsonSchemaExamples: [false],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['name'].every((key) => Object.hasOwn(input, key))))

export type Setting = Schema.Schema.Type<typeof SettingSchema>

export const ResourceValidationErrorsElementSchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The field name of the erroneous field' }),
  ),
  localisedMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Explanation of the resource validation error' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal type of the resource error message' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the resource validation error' }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Detail of the resource validation error' }),
  ),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'https://developer.xero.com/documentation/api/http-response-codes',
  },
})

export type ResourceValidationErrorsElement = Schema.Schema.Type<
  typeof ResourceValidationErrorsElementSchema
>

export const FieldValidationErrorsElementSchema = Schema.Struct({
  fieldName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The field name of the erroneous field' }),
  ),
  valueProvided: Schema.optionalKey(Schema.String.annotate({ description: 'The provided value' })),
  localisedMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Explanation of the field validation error' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal type of the field validation error message' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the field validation error' }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Detail of the field validation error' }),
  ),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'https://developer.xero.com/documentation/api/http-response-codes',
  },
})

export type FieldValidationErrorsElement = Schema.Schema.Type<
  typeof FieldValidationErrorsElementSchema
>

export const ErrorSchema = Schema.Struct({
  resourceValidationErrors: Schema.optionalKey(
    Schema.Array(ResourceValidationErrorsElementSchema).annotate({
      description: 'Array of elements of resource validation errors',
    }),
  ),
  fieldValidationErrors: Schema.optionalKey(
    Schema.Array(FieldValidationErrorsElementSchema).annotate({
      description: 'Array of elements of field validation errors',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The internal type of error, not accessible externally',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the error' })),
  detail: Schema.optionalKey(Schema.String.annotate({ description: 'Detail of the error' })),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'https://developer.xero.com/documentation/api/http-response-codes',
  },
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const RequiredHeaderParamsSchema = Schema.String
export const IdempotencyKeyParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: AssetStatusQueryParamSchema,
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [5] }),
      ),
      orderBy: Schema.optionalKey(
        Schema.Literals([
          'AssetType',
          'AssetName',
          'AssetNumber',
          'PurchaseDate',
          'PurchasePrice',
          'DisposalDate',
          'DisposalPrice',
        ]).annotate({ jsonSchemaExamples: ['AssetName'] }),
      ),
      sortDirection: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['ASC'] }),
      ),
      filterBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Company Car'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AssetsSchema),
})

export const postAssetsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AssetSchema),
  response: Schema.toStandardSchemaV1(AssetSchema),
})

export const getAssetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AssetSchema),
})

export const getAssetTypesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AssetTypeSchema)),
})

export const postAssetTypesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AssetTypeSchema),
  response: Schema.toStandardSchemaV1(AssetTypeSchema),
})

export const getSettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(SettingSchema),
})
