import { t } from 'elysia'

export const PaginationSchema = t.Object({
  page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
  pageCount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  itemCount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
})

export const AssetStatusSchema = t.UnionEnum(['Draft', 'Registered', 'Disposed'], {
  example: 'Draft',
  description: 'See Asset Status Codes.',
  default: undefined,
})

export const BookDepreciationSettingSchema = t.Object({
  depreciationMethod: t.Optional(
    t.UnionEnum(
      [
        'NoDepreciation',
        'StraightLine',
        'DiminishingValue100',
        'DiminishingValue150',
        'DiminishingValue200',
        'FullDepreciation',
      ],
      {
        example: 'StraightLine',
        description: 'The method of depreciation applied to this asset. See Depreciation Methods',
        default: undefined,
      },
    ),
  ),
  averagingMethod: t.Optional(
    t.UnionEnum(['FullMonth', 'ActualDays'], {
      example: 'ActualDays',
      description: 'The method of averaging applied to this asset. See Averaging Methods',
      default: undefined,
    }),
  ),
  depreciationRate: t.Optional(
    t.Number({
      format: 'double',
      example: 0.05,
      description: 'The rate of depreciation (e.g. 0.05)',
    }),
  ),
  effectiveLifeYears: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description: 'Effective life of the asset in years (e.g. 5)',
    }),
  ),
  depreciationCalculationMethod: t.Optional(
    t.UnionEnum(['Rate', 'Life', 'None'], {
      example: 'None',
      description: 'See Depreciation Calculation Methods',
      default: undefined,
    }),
  ),
  depreciableObjectId: t.Optional(
    t.String({
      format: 'uuid',
      example: '68f17094-af97-4f1b-b36b-013b45b6ad3c',
      description: 'Unique Xero identifier for the depreciable object',
    }),
  ),
  depreciableObjectType: t.Optional(
    t.String({ example: 'Asset', description: 'The type of asset object' }),
  ),
  bookEffectiveDateOfChangeId: t.Optional(
    t.String({
      format: 'uuid',
      example: '68f17094-af97-4f1b-b36b-013b45b6ad3c',
      description: 'Unique Xero identifier for the effective date change',
    }),
  ),
})

export const BookDepreciationDetailSchema = t.Object({
  currentCapitalGain: t.Optional(
    t.Number({
      format: 'double',
      example: 5.25,
      description:
        'When an asset is disposed, this will be the sell price minus the purchase price if a profit was made.',
    }),
  ),
  currentGainLoss: t.Optional(
    t.Number({
      format: 'double',
      example: 10.5,
      description:
        'When an asset is disposed, this will be the lowest one of sell price or purchase price, minus the current book value.',
    }),
  ),
  depreciationStartDate: t.Optional(
    t.Date({ example: '2015-07-01T00:00:00', description: 'YYYY-MM-DD' }),
  ),
  costLimit: t.Optional(
    t.Number({
      format: 'double',
      example: 9000,
      description:
        'The value of the asset you want to depreciate, if this is less than the cost of the asset.',
    }),
  ),
  residualValue: t.Optional(
    t.Number({
      format: 'double',
      example: 10000,
      description: "The value of the asset remaining when you've fully depreciated it.",
    }),
  ),
  priorAccumDepreciationAmount: t.Optional(
    t.Number({
      format: 'double',
      example: 0.45,
      description: 'All depreciation prior to the current financial year.',
    }),
  ),
  currentAccumDepreciationAmount: t.Optional(
    t.Number({
      format: 'double',
      example: 5,
      description: 'All depreciation occurring in the current financial year.',
    }),
  ),
  businessUseCapitalGain: t.Optional(
    t.Number({
      format: 'decimal',
      description:
        '(New Zealand Orgs Only) The portion of capital gain realised from the disposal of a fixed asset that is attributable to its business use.',
    }),
  ),
  businessUseCurrentGainLoss: t.Optional(
    t.Number({
      format: 'decimal',
      description:
        '(New Zealand Orgs Only) Represents the gain or loss from the disposal of the business use portion of a fixed asset. This value records the financial result (profit or loss) related specifically to the asset’s business use.',
    }),
  ),
  privateUseCapitalGain: t.Optional(
    t.Number({
      format: 'decimal',
      description:
        '(New Zealand Orgs Only) The portion of capital gain realised from the disposal of a fixed asset that is attributable to its private (non-business) use.',
    }),
  ),
  privateUseCurrentGainLoss: t.Optional(
    t.Number({
      format: 'decimal',
      description:
        '(New Zealand Orgs Only) Represents the gain or loss from the disposal of the private use portion of a fixed asset. This value records the financial result (profit or loss) related specifically to the asset’s private use.',
    }),
  ),
  initialDeductionPercentage: t.Optional(
    t.Number({
      format: 'decimal',
      description: '(New Zealand Orgs Only) The Investment Boost deduction percentage.',
    }),
  ),
})

export const AssetSchema = t.Object({
  assetId: t.Optional(
    t.String({
      format: 'uuid',
      example: '3b5b3a38-5649-495f-87a1-14a4e5918634',
      description: 'The Xero-generated Id for the asset',
    }),
  ),
  assetName: t.String({ example: 'Awesome Truck 3', description: 'The name of the asset' }),
  assetTypeId: t.Optional(
    t.String({
      format: 'uuid',
      example: '3b5b3a38-5649-495f-87a1-14a4e5918634',
      description: 'The Xero-generated Id for the asset type',
    }),
  ),
  assetNumber: t.Optional(t.String({ example: 'FA-0013', description: 'Must be unique.' })),
  purchaseDate: t.Optional(
    t.Date({
      example: '2015-07-01T00:00:00',
      description: 'The date the asset was purchased YYYY-MM-DD',
    }),
  ),
  purchasePrice: t.Optional(
    t.Number({
      format: 'double',
      example: '1000.0000',
      description: 'The purchase price of the asset',
    }),
  ),
  disposalDate: t.Optional(
    t.Date({ example: '2020-07-01T00:00:00', description: 'The date the asset was disposed' }),
  ),
  disposalPrice: t.Optional(
    t.Number({
      format: 'double',
      example: '1.0000',
      description: 'The price the asset was disposed at',
    }),
  ),
  assetStatus: t.Optional(AssetStatusSchema),
  warrantyExpiryDate: t.Optional(
    t.String({
      example: 'ca4c6b39-4f4f-43e8-98da-5e1f350a6694',
      description: 'The date the asset’s warranty expires (if needed) YYYY-MM-DD',
    }),
  ),
  serialNumber: t.Optional(
    t.String({
      example: 'ca4c6b39-4f4f-43e8-98da-5e1f350a6694',
      description: "The asset's serial number",
    }),
  ),
  bookDepreciationSetting: t.Optional(BookDepreciationSettingSchema),
  bookDepreciationDetail: t.Optional(BookDepreciationDetailSchema),
  canRollback: t.Optional(
    t.Boolean({
      example: true,
      description:
        "Boolean to indicate whether depreciation can be rolled back for this asset individually. This is true if it doesn't have 'legacy' journal entries and if there is no lock period that would prevent this asset from rolling back.",
    }),
  ),
  accountingBookValue: t.Optional(
    t.Number({ format: 'double', example: 0, description: 'The accounting value of the asset' }),
  ),
  isDeleteEnabledForDate: t.Optional(
    t.Boolean({ example: true, description: 'Boolean to indicate whether delete is enabled' }),
  ),
})

export const AssetsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  items: t.Optional(t.Array(AssetSchema)),
})

export const AssetStatusQueryParamSchema = t.UnionEnum(['DRAFT', 'REGISTERED', 'DISPOSED'], {
  example: 'DRAFT',
  description: 'See Asset Status Codes.',
  default: undefined,
})

export const AssetTypeSchema = t.Object({
  assetTypeId: t.Optional(
    t.String({
      format: 'uuid',
      example: '5da209c5-5e19-4a43-b925-71b776c49ced',
      description: 'Xero generated unique identifier for asset types',
    }),
  ),
  assetTypeName: t.String({
    example: 'Computer Equipment',
    description: 'The name of the asset type',
  }),
  fixedAssetAccountId: t.Optional(
    t.String({
      format: 'uuid',
      example: '24e260f1-bfc4-4766-ad7f-8a8ce01de879',
      description: 'The asset account for fixed assets of this type',
    }),
  ),
  depreciationExpenseAccountId: t.Optional(
    t.String({
      format: 'uuid',
      example: 'b23fc79b-d66b-44b0-a240-e138e086fcbc',
      description: 'The expense account for the depreciation of fixed assets of this type',
    }),
  ),
  accumulatedDepreciationAccountId: t.Optional(
    t.String({
      format: 'uuid',
      example: 'ca4c6b39-4f4f-43e8-98da-5e1f350a6694',
      description: 'The account for accumulated depreciation of fixed assets of this type',
    }),
  ),
  bookDepreciationSetting: BookDepreciationSettingSchema,
  locks: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 33,
      description:
        'All asset types that have accumulated depreciation for any assets that use them are deemed ‘locked’ and cannot be removed.',
    }),
  ),
})

export const SettingSchema = t.Object({
  assetNumberPrefix: t.Optional(
    t.String({
      example: 'FA-',
      description: 'The prefix used for fixed asset numbers (“FA-” by default)',
    }),
  ),
  assetNumberSequence: t.Optional(
    t.String({ example: '0022', description: 'The next available sequence number' }),
  ),
  assetStartDate: t.Optional(
    t.Date({
      example: '2015-07-31T00:00:00',
      description: 'The date depreciation calculations started on registered fixed assets in Xero',
    }),
  ),
  lastDepreciationDate: t.Optional(
    t.Date({ example: '2015-07-01T00:00:00', description: 'The last depreciation date' }),
  ),
  defaultGainOnDisposalAccountId: t.Optional(
    t.String({
      format: 'uuid',
      example: '346ddb97-739a-4274-b43b-66aa3218d17c',
      description: 'Default account that gains are posted to',
    }),
  ),
  defaultLossOnDisposalAccountId: t.Optional(
    t.String({
      format: 'uuid',
      example: '1b798541-24e2-4855-9309-c023a0b576f3',
      description: 'Default account that losses are posted to',
    }),
  ),
  defaultCapitalGainOnDisposalAccountId: t.Optional(
    t.String({
      format: 'uuid',
      example: '6d6a0bdb-e118-45d8-a023-2ad617ec1cb7',
      description: 'Default account that capital gains are posted to',
    }),
  ),
  optInForTax: t.Optional(t.Boolean({ example: false, description: 'opt in for tax calculation' })),
})

export const ResourceValidationErrorsElementSchema = t.Object(
  {
    resourceName: t.Optional(t.String({ description: 'The field name of the erroneous field' })),
    localisedMessage: t.Optional(
      t.String({ description: 'Explanation of the resource validation error' }),
    ),
    type: t.Optional(t.String({ description: 'Internal type of the resource error message' })),
    title: t.Optional(t.String({ description: 'Title of the resource validation error' })),
    detail: t.Optional(t.String({ description: 'Detail of the resource validation error' })),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' } },
)

export const FieldValidationErrorsElementSchema = t.Object(
  {
    fieldName: t.Optional(t.String({ description: 'The field name of the erroneous field' })),
    valueProvided: t.Optional(t.String({ description: 'The provided value' })),
    localisedMessage: t.Optional(
      t.String({ description: 'Explanation of the field validation error' }),
    ),
    type: t.Optional(
      t.String({ description: 'Internal type of the field validation error message' }),
    ),
    title: t.Optional(t.String({ description: 'Title of the field validation error' })),
    detail: t.Optional(t.String({ description: 'Detail of the field validation error' })),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' } },
)

export const ErrorSchema = t.Object(
  {
    resourceValidationErrors: t.Optional(
      t.Array(ResourceValidationErrorsElementSchema, {
        description: 'Array of elements of resource validation errors',
      }),
    ),
    fieldValidationErrors: t.Optional(
      t.Array(FieldValidationErrorsElementSchema, {
        description: 'Array of elements of field validation errors',
      }),
    ),
    type: t.Optional(
      t.String({ description: 'The internal type of error, not accessible externally' }),
    ),
    title: t.Optional(t.String({ description: 'Title of the error' })),
    detail: t.Optional(t.String({ description: 'Detail of the error' })),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' } },
)
