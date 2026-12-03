import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const PaginationSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer({ examples: [1] })),
    pageSize: Type.Optional(Type.Integer({ examples: [10] })),
    pageCount: Type.Optional(Type.Integer({ examples: [1] })),
    itemCount: Type.Optional(Type.Integer({ examples: [2] })),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const AssetStatusSchema = Type.Union(
  [Type.Literal('Draft'), Type.Literal('Registered'), Type.Literal('Disposed')],
  { ref: 'AssetStatus', description: 'See Asset Status Codes.', examples: ['Draft'] },
)

export type AssetStatus = Static<typeof AssetStatusSchema>

export const BookDepreciationSettingSchema = Type.Object(
  {
    depreciationMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('NoDepreciation'),
          Type.Literal('StraightLine'),
          Type.Literal('DiminishingValue100'),
          Type.Literal('DiminishingValue150'),
          Type.Literal('DiminishingValue200'),
          Type.Literal('FullDepreciation'),
        ],
        {
          description: 'The method of depreciation applied to this asset. See Depreciation Methods',
          examples: ['StraightLine'],
        },
      ),
    ),
    averagingMethod: Type.Optional(
      Type.Union([Type.Literal('FullMonth'), Type.Literal('ActualDays')], {
        description: 'The method of averaging applied to this asset. See Averaging Methods',
        examples: ['ActualDays'],
      }),
    ),
    depreciationRate: Type.Optional(
      Type.Number({ description: 'The rate of depreciation (e.g. 0.05)', examples: [0.05] }),
    ),
    effectiveLifeYears: Type.Optional(
      Type.Integer({ description: 'Effective life of the asset in years (e.g. 5)', examples: [5] }),
    ),
    depreciationCalculationMethod: Type.Optional(
      Type.Union([Type.Literal('Rate'), Type.Literal('Life'), Type.Literal('None')], {
        description: 'See Depreciation Calculation Methods',
        examples: ['None'],
      }),
    ),
    depreciableObjectId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique Xero identifier for the depreciable object',
        examples: ['68f17094-af97-4f1b-b36b-013b45b6ad3c'],
      }),
    ),
    depreciableObjectType: Type.Optional(
      Type.String({ description: 'The type of asset object', examples: ['Asset'] }),
    ),
    bookEffectiveDateOfChangeId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique Xero identifier for the effective date change',
        examples: ['68f17094-af97-4f1b-b36b-013b45b6ad3c'],
      }),
    ),
  },
  { ref: 'BookDepreciationSetting' },
)

export type BookDepreciationSetting = Static<typeof BookDepreciationSettingSchema>

export const BookDepreciationDetailSchema = Type.Object(
  {
    currentCapitalGain: Type.Optional(
      Type.Number({
        description:
          'When an asset is disposed, this will be the sell price minus the purchase price if a profit was made.',
        examples: [5.25],
      }),
    ),
    currentGainLoss: Type.Optional(
      Type.Number({
        description:
          'When an asset is disposed, this will be the lowest one of sell price or purchase price, minus the current book value.',
        examples: [10.5],
      }),
    ),
    depreciationStartDate: Type.Optional(
      Type.String({ format: 'date', description: 'YYYY-MM-DD', examples: ['2015-07-01T00:00:00'] }),
    ),
    costLimit: Type.Optional(
      Type.Number({
        description:
          'The value of the asset you want to depreciate, if this is less than the cost of the asset.',
        examples: [9000],
      }),
    ),
    residualValue: Type.Optional(
      Type.Number({
        description: "The value of the asset remaining when you've fully depreciated it.",
        examples: [10000],
      }),
    ),
    priorAccumDepreciationAmount: Type.Optional(
      Type.Number({
        description: 'All depreciation prior to the current financial year.',
        examples: [0.45],
      }),
    ),
    currentAccumDepreciationAmount: Type.Optional(
      Type.Number({
        description: 'All depreciation occurring in the current financial year.',
        examples: [5],
      }),
    ),
    businessUseCapitalGain: Type.Optional(
      Type.Number({
        description:
          '(New Zealand Orgs Only) The portion of capital gain realised from the disposal of a fixed asset that is attributable to its business use.',
      }),
    ),
    businessUseCurrentGainLoss: Type.Optional(
      Type.Number({
        description:
          '(New Zealand Orgs Only) Represents the gain or loss from the disposal of the business use portion of a fixed asset. This value records the financial result (profit or loss) related specifically to the asset’s business use.',
      }),
    ),
    privateUseCapitalGain: Type.Optional(
      Type.Number({
        description:
          '(New Zealand Orgs Only) The portion of capital gain realised from the disposal of a fixed asset that is attributable to its private (non-business) use.',
      }),
    ),
    privateUseCurrentGainLoss: Type.Optional(
      Type.Number({
        description:
          '(New Zealand Orgs Only) Represents the gain or loss from the disposal of the private use portion of a fixed asset. This value records the financial result (profit or loss) related specifically to the asset’s private use.',
      }),
    ),
    initialDeductionPercentage: Type.Optional(
      Type.Number({
        description: '(New Zealand Orgs Only) The Investment Boost deduction percentage.',
      }),
    ),
  },
  { ref: 'BookDepreciationDetail' },
)

export type BookDepreciationDetail = Static<typeof BookDepreciationDetailSchema>

export const AssetSchema = Type.Object(
  {
    assetId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Xero-generated Id for the asset',
        examples: ['3b5b3a38-5649-495f-87a1-14a4e5918634'],
      }),
    ),
    assetName: Type.String({ description: 'The name of the asset', examples: ['Awesome Truck 3'] }),
    assetTypeId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Xero-generated Id for the asset type',
        examples: ['3b5b3a38-5649-495f-87a1-14a4e5918634'],
      }),
    ),
    assetNumber: Type.Optional(
      Type.String({ description: 'Must be unique.', examples: ['FA-0013'] }),
    ),
    purchaseDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date the asset was purchased YYYY-MM-DD',
        examples: ['2015-07-01T00:00:00'],
      }),
    ),
    purchasePrice: Type.Optional(
      Type.Number({ description: 'The purchase price of the asset', examples: ['1000.0000'] }),
    ),
    disposalDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date the asset was disposed',
        examples: ['2020-07-01T00:00:00'],
      }),
    ),
    disposalPrice: Type.Optional(
      Type.Number({ description: 'The price the asset was disposed at', examples: ['1.0000'] }),
    ),
    assetStatus: Type.Optional(AssetStatusSchema),
    warrantyExpiryDate: Type.Optional(
      Type.String({
        description: 'The date the asset’s warranty expires (if needed) YYYY-MM-DD',
        examples: ['ca4c6b39-4f4f-43e8-98da-5e1f350a6694'],
      }),
    ),
    serialNumber: Type.Optional(
      Type.String({
        description: "The asset's serial number",
        examples: ['ca4c6b39-4f4f-43e8-98da-5e1f350a6694'],
      }),
    ),
    bookDepreciationSetting: Type.Optional(BookDepreciationSettingSchema),
    bookDepreciationDetail: Type.Optional(BookDepreciationDetailSchema),
    canRollback: Type.Optional(
      Type.Boolean({
        description:
          "Boolean to indicate whether depreciation can be rolled back for this asset individually. This is true if it doesn't have 'legacy' journal entries and if there is no lock period that would prevent this asset from rolling back.",
        examples: [true],
      }),
    ),
    accountingBookValue: Type.Optional(
      Type.Number({ description: 'The accounting value of the asset', examples: [0] }),
    ),
    isDeleteEnabledForDate: Type.Optional(
      Type.Boolean({
        description: 'Boolean to indicate whether delete is enabled',
        examples: [true],
      }),
    ),
  },
  { ref: 'Asset' },
)

export type Asset = Static<typeof AssetSchema>

export const AssetsSchema = Type.Object(
  { pagination: Type.Optional(PaginationSchema), items: Type.Optional(Type.Array(AssetSchema)) },
  { ref: 'Assets' },
)

export type Assets = Static<typeof AssetsSchema>

export const AssetStatusQueryParamSchema = Type.Union(
  [Type.Literal('DRAFT'), Type.Literal('REGISTERED'), Type.Literal('DISPOSED')],
  { ref: 'AssetStatusQueryParam', description: 'See Asset Status Codes.', examples: ['DRAFT'] },
)

export type AssetStatusQueryParam = Static<typeof AssetStatusQueryParamSchema>

export const AssetTypeSchema = Type.Object(
  {
    assetTypeId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero generated unique identifier for asset types',
        examples: ['5da209c5-5e19-4a43-b925-71b776c49ced'],
      }),
    ),
    assetTypeName: Type.String({
      description: 'The name of the asset type',
      examples: ['Computer Equipment'],
    }),
    fixedAssetAccountId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The asset account for fixed assets of this type',
        examples: ['24e260f1-bfc4-4766-ad7f-8a8ce01de879'],
      }),
    ),
    depreciationExpenseAccountId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The expense account for the depreciation of fixed assets of this type',
        examples: ['b23fc79b-d66b-44b0-a240-e138e086fcbc'],
      }),
    ),
    accumulatedDepreciationAccountId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The account for accumulated depreciation of fixed assets of this type',
        examples: ['ca4c6b39-4f4f-43e8-98da-5e1f350a6694'],
      }),
    ),
    bookDepreciationSetting: BookDepreciationSettingSchema,
    locks: Type.Optional(
      Type.Integer({
        description:
          'All asset types that have accumulated depreciation for any assets that use them are deemed ‘locked’ and cannot be removed.',
        examples: [33],
      }),
    ),
  },
  { ref: 'AssetType' },
)

export type AssetType = Static<typeof AssetTypeSchema>

export const SettingSchema = Type.Object(
  {
    assetNumberPrefix: Type.Optional(
      Type.String({
        description: 'The prefix used for fixed asset numbers (“FA-” by default)',
        examples: ['FA-'],
      }),
    ),
    assetNumberSequence: Type.Optional(
      Type.String({ description: 'The next available sequence number', examples: ['0022'] }),
    ),
    assetStartDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date depreciation calculations started on registered fixed assets in Xero',
        examples: ['2015-07-31T00:00:00'],
      }),
    ),
    lastDepreciationDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The last depreciation date',
        examples: ['2015-07-01T00:00:00'],
      }),
    ),
    defaultGainOnDisposalAccountId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Default account that gains are posted to',
        examples: ['346ddb97-739a-4274-b43b-66aa3218d17c'],
      }),
    ),
    defaultLossOnDisposalAccountId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Default account that losses are posted to',
        examples: ['1b798541-24e2-4855-9309-c023a0b576f3'],
      }),
    ),
    defaultCapitalGainOnDisposalAccountId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Default account that capital gains are posted to',
        examples: ['6d6a0bdb-e118-45d8-a023-2ad617ec1cb7'],
      }),
    ),
    optInForTax: Type.Optional(
      Type.Boolean({ description: 'opt in for tax calculation', examples: [false] }),
    ),
    name: Type.Unknown(),
  },
  { ref: 'Setting' },
)

export type Setting = Static<typeof SettingSchema>

export const ResourceValidationErrorsElementSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.String({ description: 'The field name of the erroneous field' }),
    ),
    localisedMessage: Type.Optional(
      Type.String({ description: 'Explanation of the resource validation error' }),
    ),
    type: Type.Optional(
      Type.String({ description: 'Internal type of the resource error message' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the resource validation error' })),
    detail: Type.Optional(Type.String({ description: 'Detail of the resource validation error' })),
  },
  {
    ref: 'ResourceValidationErrorsElement',
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  },
)

export type ResourceValidationErrorsElement = Static<typeof ResourceValidationErrorsElementSchema>

export const FieldValidationErrorsElementSchema = Type.Object(
  {
    fieldName: Type.Optional(Type.String({ description: 'The field name of the erroneous field' })),
    valueProvided: Type.Optional(Type.String({ description: 'The provided value' })),
    localisedMessage: Type.Optional(
      Type.String({ description: 'Explanation of the field validation error' }),
    ),
    type: Type.Optional(
      Type.String({ description: 'Internal type of the field validation error message' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the field validation error' })),
    detail: Type.Optional(Type.String({ description: 'Detail of the field validation error' })),
  },
  {
    ref: 'FieldValidationErrorsElement',
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  },
)

export type FieldValidationErrorsElement = Static<typeof FieldValidationErrorsElementSchema>

export const ErrorSchema = Type.Object(
  {
    resourceValidationErrors: Type.Optional(
      Type.Array(ResourceValidationErrorsElementSchema, {
        description: 'Array of elements of resource validation errors',
      }),
    ),
    fieldValidationErrors: Type.Optional(
      Type.Array(FieldValidationErrorsElementSchema, {
        description: 'Array of elements of field validation errors',
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'The internal type of error, not accessible externally' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the error' })),
    detail: Type.Optional(Type.String({ description: 'Detail of the error' })),
  },
  {
    ref: 'Error',
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  },
)

export type Error = Static<typeof ErrorSchema>

export const RequiredHeaderParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IdempotencyKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
