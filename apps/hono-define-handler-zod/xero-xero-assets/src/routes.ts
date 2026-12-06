import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PaginationSchema = z.object({
  page: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  pageSize: z
    .int()
    .meta({ examples: [10] })
    .exactOptional(),
  pageCount: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  itemCount: z
    .int()
    .meta({ examples: [2] })
    .exactOptional(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const AssetStatusSchema = z
  .enum(['Draft', 'Registered', 'Disposed'])
  .meta({ description: 'See Asset Status Codes.', examples: ['Draft'] })

export type AssetStatus = z.infer<typeof AssetStatusSchema>

export const BookDepreciationSettingSchema = z.object({
  depreciationMethod: z
    .enum([
      'NoDepreciation',
      'StraightLine',
      'DiminishingValue100',
      'DiminishingValue150',
      'DiminishingValue200',
      'FullDepreciation',
    ])
    .meta({
      description: 'The method of depreciation applied to this asset. See Depreciation Methods',
      examples: ['StraightLine'],
    })
    .exactOptional(),
  averagingMethod: z
    .enum(['FullMonth', 'ActualDays'])
    .meta({
      description: 'The method of averaging applied to this asset. See Averaging Methods',
      examples: ['ActualDays'],
    })
    .exactOptional(),
  depreciationRate: z
    .number()
    .meta({ description: 'The rate of depreciation (e.g. 0.05)', examples: [0.05] })
    .exactOptional(),
  effectiveLifeYears: z
    .int()
    .meta({ description: 'Effective life of the asset in years (e.g. 5)', examples: [5] })
    .exactOptional(),
  depreciationCalculationMethod: z
    .enum(['Rate', 'Life', 'None'])
    .meta({ description: 'See Depreciation Calculation Methods', examples: ['None'] })
    .exactOptional(),
  depreciableObjectId: z
    .uuid()
    .meta({
      description: 'Unique Xero identifier for the depreciable object',
      examples: ['68f17094-af97-4f1b-b36b-013b45b6ad3c'],
    })
    .exactOptional(),
  depreciableObjectType: z
    .string()
    .meta({ description: 'The type of asset object', examples: ['Asset'] })
    .exactOptional(),
  bookEffectiveDateOfChangeId: z
    .uuid()
    .meta({
      description: 'Unique Xero identifier for the effective date change',
      examples: ['68f17094-af97-4f1b-b36b-013b45b6ad3c'],
    })
    .exactOptional(),
})

export type BookDepreciationSetting = z.infer<typeof BookDepreciationSettingSchema>

export const BookDepreciationDetailSchema = z.object({
  currentCapitalGain: z
    .number()
    .meta({
      description:
        'When an asset is disposed, this will be the sell price minus the purchase price if a profit was made.',
      examples: [5.25],
    })
    .exactOptional(),
  currentGainLoss: z
    .number()
    .meta({
      description:
        'When an asset is disposed, this will be the lowest one of sell price or purchase price, minus the current book value.',
      examples: [10.5],
    })
    .exactOptional(),
  depreciationStartDate: z.iso
    .date()
    .meta({ description: 'YYYY-MM-DD', examples: ['2015-07-01T00:00:00'] })
    .exactOptional(),
  costLimit: z
    .number()
    .meta({
      description:
        'The value of the asset you want to depreciate, if this is less than the cost of the asset.',
      examples: [9000],
    })
    .exactOptional(),
  residualValue: z
    .number()
    .meta({
      description: "The value of the asset remaining when you've fully depreciated it.",
      examples: [10000],
    })
    .exactOptional(),
  priorAccumDepreciationAmount: z
    .number()
    .meta({
      description: 'All depreciation prior to the current financial year.',
      examples: [0.45],
    })
    .exactOptional(),
  currentAccumDepreciationAmount: z
    .number()
    .meta({
      description: 'All depreciation occurring in the current financial year.',
      examples: [5],
    })
    .exactOptional(),
  businessUseCapitalGain: z
    .number()
    .meta({
      description:
        '(New Zealand Orgs Only) The portion of capital gain realised from the disposal of a fixed asset that is attributable to its business use.',
    })
    .exactOptional(),
  businessUseCurrentGainLoss: z
    .number()
    .meta({
      description:
        '(New Zealand Orgs Only) Represents the gain or loss from the disposal of the business use portion of a fixed asset. This value records the financial result (profit or loss) related specifically to the asset’s business use.',
    })
    .exactOptional(),
  privateUseCapitalGain: z
    .number()
    .meta({
      description:
        '(New Zealand Orgs Only) The portion of capital gain realised from the disposal of a fixed asset that is attributable to its private (non-business) use.',
    })
    .exactOptional(),
  privateUseCurrentGainLoss: z
    .number()
    .meta({
      description:
        '(New Zealand Orgs Only) Represents the gain or loss from the disposal of the private use portion of a fixed asset. This value records the financial result (profit or loss) related specifically to the asset’s private use.',
    })
    .exactOptional(),
  initialDeductionPercentage: z
    .number()
    .meta({ description: '(New Zealand Orgs Only) The Investment Boost deduction percentage.' })
    .exactOptional(),
})

export type BookDepreciationDetail = z.infer<typeof BookDepreciationDetailSchema>

export const AssetSchema = z.object({
  assetId: z
    .uuid()
    .meta({
      description: 'The Xero-generated Id for the asset',
      examples: ['3b5b3a38-5649-495f-87a1-14a4e5918634'],
    })
    .exactOptional(),
  assetName: z
    .string()
    .meta({ description: 'The name of the asset', examples: ['Awesome Truck 3'] }),
  assetTypeId: z
    .uuid()
    .meta({
      description: 'The Xero-generated Id for the asset type',
      examples: ['3b5b3a38-5649-495f-87a1-14a4e5918634'],
    })
    .exactOptional(),
  assetNumber: z
    .string()
    .meta({ description: 'Must be unique.', examples: ['FA-0013'] })
    .exactOptional(),
  purchaseDate: z.iso
    .date()
    .meta({
      description: 'The date the asset was purchased YYYY-MM-DD',
      examples: ['2015-07-01T00:00:00'],
    })
    .exactOptional(),
  purchasePrice: z
    .number()
    .meta({ description: 'The purchase price of the asset', examples: ['1000.0000'] })
    .exactOptional(),
  disposalDate: z.iso
    .date()
    .meta({ description: 'The date the asset was disposed', examples: ['2020-07-01T00:00:00'] })
    .exactOptional(),
  disposalPrice: z
    .number()
    .meta({ description: 'The price the asset was disposed at', examples: ['1.0000'] })
    .exactOptional(),
  assetStatus: AssetStatusSchema.exactOptional(),
  warrantyExpiryDate: z
    .string()
    .meta({
      description: 'The date the asset’s warranty expires (if needed) YYYY-MM-DD',
      examples: ['ca4c6b39-4f4f-43e8-98da-5e1f350a6694'],
    })
    .exactOptional(),
  serialNumber: z
    .string()
    .meta({
      description: "The asset's serial number",
      examples: ['ca4c6b39-4f4f-43e8-98da-5e1f350a6694'],
    })
    .exactOptional(),
  bookDepreciationSetting: BookDepreciationSettingSchema.exactOptional(),
  bookDepreciationDetail: BookDepreciationDetailSchema.exactOptional(),
  canRollback: z
    .boolean()
    .meta({
      description:
        "Boolean to indicate whether depreciation can be rolled back for this asset individually. This is true if it doesn't have 'legacy' journal entries and if there is no lock period that would prevent this asset from rolling back.",
      examples: [true],
    })
    .exactOptional(),
  accountingBookValue: z
    .number()
    .meta({ description: 'The accounting value of the asset', examples: [0] })
    .exactOptional(),
  isDeleteEnabledForDate: z
    .boolean()
    .meta({ description: 'Boolean to indicate whether delete is enabled', examples: [true] })
    .exactOptional(),
})

export type Asset = z.infer<typeof AssetSchema>

export const AssetsSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  items: z.array(AssetSchema).exactOptional(),
})

export type Assets = z.infer<typeof AssetsSchema>

export const AssetStatusQueryParamSchema = z
  .enum(['DRAFT', 'REGISTERED', 'DISPOSED'])
  .meta({ description: 'See Asset Status Codes.', examples: ['DRAFT'] })

export type AssetStatusQueryParam = z.infer<typeof AssetStatusQueryParamSchema>

export const AssetTypeSchema = z.object({
  assetTypeId: z
    .uuid()
    .meta({
      description: 'Xero generated unique identifier for asset types',
      examples: ['5da209c5-5e19-4a43-b925-71b776c49ced'],
    })
    .exactOptional(),
  assetTypeName: z
    .string()
    .meta({ description: 'The name of the asset type', examples: ['Computer Equipment'] }),
  fixedAssetAccountId: z
    .uuid()
    .meta({
      description: 'The asset account for fixed assets of this type',
      examples: ['24e260f1-bfc4-4766-ad7f-8a8ce01de879'],
    })
    .exactOptional(),
  depreciationExpenseAccountId: z
    .uuid()
    .meta({
      description: 'The expense account for the depreciation of fixed assets of this type',
      examples: ['b23fc79b-d66b-44b0-a240-e138e086fcbc'],
    })
    .exactOptional(),
  accumulatedDepreciationAccountId: z
    .uuid()
    .meta({
      description: 'The account for accumulated depreciation of fixed assets of this type',
      examples: ['ca4c6b39-4f4f-43e8-98da-5e1f350a6694'],
    })
    .exactOptional(),
  bookDepreciationSetting: BookDepreciationSettingSchema,
  locks: z
    .int()
    .meta({
      description:
        'All asset types that have accumulated depreciation for any assets that use them are deemed ‘locked’ and cannot be removed.',
      examples: [33],
    })
    .exactOptional(),
})

export type AssetType = z.infer<typeof AssetTypeSchema>

export const SettingSchema = z
  .looseObject({
    assetNumberPrefix: z
      .string()
      .meta({
        description: 'The prefix used for fixed asset numbers (“FA-” by default)',
        examples: ['FA-'],
      })
      .exactOptional(),
    assetNumberSequence: z
      .string()
      .meta({ description: 'The next available sequence number', examples: ['0022'] })
      .exactOptional(),
    assetStartDate: z.iso
      .date()
      .meta({
        description:
          'The date depreciation calculations started on registered fixed assets in Xero',
        examples: ['2015-07-31T00:00:00'],
      })
      .exactOptional(),
    lastDepreciationDate: z.iso
      .date()
      .meta({ description: 'The last depreciation date', examples: ['2015-07-01T00:00:00'] })
      .exactOptional(),
    defaultGainOnDisposalAccountId: z
      .uuid()
      .meta({
        description: 'Default account that gains are posted to',
        examples: ['346ddb97-739a-4274-b43b-66aa3218d17c'],
      })
      .exactOptional(),
    defaultLossOnDisposalAccountId: z
      .uuid()
      .meta({
        description: 'Default account that losses are posted to',
        examples: ['1b798541-24e2-4855-9309-c023a0b576f3'],
      })
      .exactOptional(),
    defaultCapitalGainOnDisposalAccountId: z
      .uuid()
      .meta({
        description: 'Default account that capital gains are posted to',
        examples: ['6d6a0bdb-e118-45d8-a023-2ad617ec1cb7'],
      })
      .exactOptional(),
    optInForTax: z
      .boolean()
      .meta({ description: 'opt in for tax calculation', examples: [false] })
      .exactOptional(),
  })
  .refine((val) => ['name'].every((key) => Object.hasOwn(val, key)))

export type Setting = z.infer<typeof SettingSchema>

export const ResourceValidationErrorsElementSchema = z
  .object({
    resourceName: z
      .string()
      .meta({ description: 'The field name of the erroneous field' })
      .exactOptional(),
    localisedMessage: z
      .string()
      .meta({ description: 'Explanation of the resource validation error' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Internal type of the resource error message' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Title of the resource validation error' })
      .exactOptional(),
    detail: z
      .string()
      .meta({ description: 'Detail of the resource validation error' })
      .exactOptional(),
  })
  .meta({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  })

export type ResourceValidationErrorsElement = z.infer<typeof ResourceValidationErrorsElementSchema>

export const FieldValidationErrorsElementSchema = z
  .object({
    fieldName: z
      .string()
      .meta({ description: 'The field name of the erroneous field' })
      .exactOptional(),
    valueProvided: z.string().meta({ description: 'The provided value' }).exactOptional(),
    localisedMessage: z
      .string()
      .meta({ description: 'Explanation of the field validation error' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Internal type of the field validation error message' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the field validation error' }).exactOptional(),
    detail: z
      .string()
      .meta({ description: 'Detail of the field validation error' })
      .exactOptional(),
  })
  .meta({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  })

export type FieldValidationErrorsElement = z.infer<typeof FieldValidationErrorsElementSchema>

export const ErrorSchema = z
  .object({
    resourceValidationErrors: z
      .array(ResourceValidationErrorsElementSchema)
      .meta({ description: 'Array of elements of resource validation errors' })
      .exactOptional(),
    fieldValidationErrors: z
      .array(FieldValidationErrorsElementSchema)
      .meta({ description: 'Array of elements of field validation errors' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The internal type of error, not accessible externally' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the error' }).exactOptional(),
    detail: z.string().meta({ description: 'Detail of the error' }).exactOptional(),
  })
  .meta({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  })

export type Error = z.infer<typeof ErrorSchema>

export const RequiredHeaderParamsSchema = z.string()
export const IdempotencyKeyParamsSchema = z.string()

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
  query: z.object({
    status: AssetStatusQueryParamSchema,
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [5] })
      .exactOptional(),
    orderBy: z
      .enum([
        'AssetType',
        'AssetName',
        'AssetNumber',
        'PurchaseDate',
        'PurchasePrice',
        'DisposalDate',
        'DisposalPrice',
      ])
      .meta({ examples: ['AssetName'] })
      .exactOptional(),
    sortDirection: z
      .enum(['asc', 'desc'])
      .meta({ examples: ['ASC'] })
      .exactOptional(),
    filterBy: z
      .string()
      .meta({ examples: ['Company Car'] })
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AssetsSchema,
})

export const postAssetsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: AssetSchema,
  response: AssetSchema,
})

export const getAssetsIdHandler = defineHandler({
  param: z.object({ id: z.uuid().meta({ examples: ['00000000-0000-0000-0000-000000000000'] }) }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AssetSchema,
})

export const getAssetTypesHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: z.array(AssetTypeSchema),
})

export const postAssetTypesHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: AssetTypeSchema,
  response: AssetTypeSchema,
})

export const getSettingsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: SettingSchema,
})
