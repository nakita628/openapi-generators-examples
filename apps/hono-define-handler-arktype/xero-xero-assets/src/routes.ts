import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PaginationSchema = type({
  'page?': 'number.integer',
  'pageSize?': 'number.integer',
  'pageCount?': 'number.integer',
  'itemCount?': 'number.integer',
})

export type Pagination = typeof PaginationSchema.infer

export const AssetStatusSchema = type("'Draft' | 'Registered' | 'Disposed'").describe(
  'See Asset Status Codes.',
)

export type AssetStatus = typeof AssetStatusSchema.infer

export const BookDepreciationSettingSchema = type({
  'depreciationMethod?': type(
    "'NoDepreciation' | 'StraightLine' | 'DiminishingValue100' | 'DiminishingValue150' | 'DiminishingValue200' | 'FullDepreciation'",
  ).describe('The method of depreciation applied to this asset. See Depreciation Methods'),
  'averagingMethod?': type("'FullMonth' | 'ActualDays'").describe(
    'The method of averaging applied to this asset. See Averaging Methods',
  ),
  'depreciationRate?': type('number').describe('The rate of depreciation (e.g. 0.05)'),
  'effectiveLifeYears?': type('number.integer').describe(
    'Effective life of the asset in years (e.g. 5)',
  ),
  'depreciationCalculationMethod?': type("'Rate' | 'Life' | 'None'").describe(
    'See Depreciation Calculation Methods',
  ),
  'depreciableObjectId?': type('string.uuid').describe(
    'Unique Xero identifier for the depreciable object',
  ),
  'depreciableObjectType?': type('string').describe('The type of asset object'),
  'bookEffectiveDateOfChangeId?': type('string.uuid').describe(
    'Unique Xero identifier for the effective date change',
  ),
})

export type BookDepreciationSetting = typeof BookDepreciationSettingSchema.infer

export const BookDepreciationDetailSchema = type({
  'currentCapitalGain?': type('number').describe(
    'When an asset is disposed, this will be the sell price minus the purchase price if a profit was made.',
  ),
  'currentGainLoss?': type('number').describe(
    'When an asset is disposed, this will be the lowest one of sell price or purchase price, minus the current book value.',
  ),
  'depreciationStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('YYYY-MM-DD'),
  'costLimit?': type('number').describe(
    'The value of the asset you want to depreciate, if this is less than the cost of the asset.',
  ),
  'residualValue?': type('number').describe(
    "The value of the asset remaining when you've fully depreciated it.",
  ),
  'priorAccumDepreciationAmount?': type('number').describe(
    'All depreciation prior to the current financial year.',
  ),
  'currentAccumDepreciationAmount?': type('number').describe(
    'All depreciation occurring in the current financial year.',
  ),
  'businessUseCapitalGain?': type('number').describe(
    '(New Zealand Orgs Only) The portion of capital gain realised from the disposal of a fixed asset that is attributable to its business use.',
  ),
  'businessUseCurrentGainLoss?': type('number').describe(
    '(New Zealand Orgs Only) Represents the gain or loss from the disposal of the business use portion of a fixed asset. This value records the financial result (profit or loss) related specifically to the asset’s business use.',
  ),
  'privateUseCapitalGain?': type('number').describe(
    '(New Zealand Orgs Only) The portion of capital gain realised from the disposal of a fixed asset that is attributable to its private (non-business) use.',
  ),
  'privateUseCurrentGainLoss?': type('number').describe(
    '(New Zealand Orgs Only) Represents the gain or loss from the disposal of the private use portion of a fixed asset. This value records the financial result (profit or loss) related specifically to the asset’s private use.',
  ),
  'initialDeductionPercentage?': type('number').describe(
    '(New Zealand Orgs Only) The Investment Boost deduction percentage.',
  ),
})

export type BookDepreciationDetail = typeof BookDepreciationDetailSchema.infer

export const AssetSchema = type({
  'assetId?': type('string.uuid').describe('The Xero-generated Id for the asset'),
  assetName: type('string').describe('The name of the asset'),
  'assetTypeId?': type('string.uuid').describe('The Xero-generated Id for the asset type'),
  'assetNumber?': type('string').describe('Must be unique.'),
  'purchaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date the asset was purchased YYYY-MM-DD'),
  'purchasePrice?': type('number').describe('The purchase price of the asset'),
  'disposalDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date the asset was disposed'),
  'disposalPrice?': type('number').describe('The price the asset was disposed at'),
  'assetStatus?': AssetStatusSchema,
  'warrantyExpiryDate?': type('string').describe(
    'The date the asset’s warranty expires (if needed) YYYY-MM-DD',
  ),
  'serialNumber?': type('string').describe("The asset's serial number"),
  'bookDepreciationSetting?': BookDepreciationSettingSchema,
  'bookDepreciationDetail?': BookDepreciationDetailSchema,
  'canRollback?': type('boolean').describe(
    "Boolean to indicate whether depreciation can be rolled back for this asset individually. This is true if it doesn't have 'legacy' journal entries and if there is no lock period that would prevent this asset from rolling back.",
  ),
  'accountingBookValue?': type('number').describe('The accounting value of the asset'),
  'isDeleteEnabledForDate?': type('boolean').describe(
    'Boolean to indicate whether delete is enabled',
  ),
})

export type Asset = typeof AssetSchema.infer

export const AssetsSchema = type({
  'pagination?': PaginationSchema,
  'items?': type(AssetSchema).array(),
})

export type Assets = typeof AssetsSchema.infer

export const AssetStatusQueryParamSchema = type("'DRAFT' | 'REGISTERED' | 'DISPOSED'").describe(
  'See Asset Status Codes.',
)

export type AssetStatusQueryParam = typeof AssetStatusQueryParamSchema.infer

export const AssetTypeSchema = type({
  'assetTypeId?': type('string.uuid').describe('Xero generated unique identifier for asset types'),
  assetTypeName: type('string').describe('The name of the asset type'),
  'fixedAssetAccountId?': type('string.uuid').describe(
    'The asset account for fixed assets of this type',
  ),
  'depreciationExpenseAccountId?': type('string.uuid').describe(
    'The expense account for the depreciation of fixed assets of this type',
  ),
  'accumulatedDepreciationAccountId?': type('string.uuid').describe(
    'The account for accumulated depreciation of fixed assets of this type',
  ),
  bookDepreciationSetting: BookDepreciationSettingSchema,
  'locks?': type('number.integer').describe(
    'All asset types that have accumulated depreciation for any assets that use them are deemed ‘locked’ and cannot be removed.',
  ),
})

export type AssetType = typeof AssetTypeSchema.infer

export const SettingSchema = type({
  'assetNumberPrefix?': type('string').describe(
    'The prefix used for fixed asset numbers (“FA-” by default)',
  ),
  'assetNumberSequence?': type('string').describe('The next available sequence number'),
  'assetStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date depreciation calculations started on registered fixed assets in Xero'),
  'lastDepreciationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The last depreciation date'),
  'defaultGainOnDisposalAccountId?': type('string.uuid').describe(
    'Default account that gains are posted to',
  ),
  'defaultLossOnDisposalAccountId?': type('string.uuid').describe(
    'Default account that losses are posted to',
  ),
  'defaultCapitalGainOnDisposalAccountId?': type('string.uuid').describe(
    'Default account that capital gains are posted to',
  ),
  'optInForTax?': type('boolean').describe('opt in for tax calculation'),
  name: 'unknown',
})

export type Setting = typeof SettingSchema.infer

export const ResourceValidationErrorsElementSchema = type({
  'resourceName?': type('string').describe('The field name of the erroneous field'),
  'localisedMessage?': type('string').describe('Explanation of the resource validation error'),
  'type?': type('string').describe('Internal type of the resource error message'),
  'title?': type('string').describe('Title of the resource validation error'),
  'detail?': type('string').describe('Detail of the resource validation error'),
})

export type ResourceValidationErrorsElement = typeof ResourceValidationErrorsElementSchema.infer

export const FieldValidationErrorsElementSchema = type({
  'fieldName?': type('string').describe('The field name of the erroneous field'),
  'valueProvided?': type('string').describe('The provided value'),
  'localisedMessage?': type('string').describe('Explanation of the field validation error'),
  'type?': type('string').describe('Internal type of the field validation error message'),
  'title?': type('string').describe('Title of the field validation error'),
  'detail?': type('string').describe('Detail of the field validation error'),
})

export type FieldValidationErrorsElement = typeof FieldValidationErrorsElementSchema.infer

export const ErrorSchema = type({
  'resourceValidationErrors?': type(ResourceValidationErrorsElementSchema)
    .array()
    .describe('Array of elements of resource validation errors'),
  'fieldValidationErrors?': type(FieldValidationErrorsElementSchema)
    .array()
    .describe('Array of elements of field validation errors'),
  'type?': type('string').describe('The internal type of error, not accessible externally'),
  'title?': type('string').describe('Title of the error'),
  'detail?': type('string').describe('Detail of the error'),
})

export type Error = typeof ErrorSchema.infer

export const RequiredHeaderParamsSchema = type('string')
export const IdempotencyKeyParamsSchema = type('string')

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
  query: {
    '~standard': type({
      status: AssetStatusQueryParamSchema,
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orderBy?':
        "'AssetType' | 'AssetName' | 'AssetNumber' | 'PurchaseDate' | 'PurchasePrice' | 'DisposalDate' | 'DisposalPrice'",
      'sortDirection?': "'asc' | 'desc'",
      'filterBy?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AssetsSchema['~standard'] },
})

export const postAssetsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': AssetSchema['~standard'] },
  response: { '~standard': AssetSchema['~standard'] },
})

export const getAssetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AssetSchema['~standard'] },
})

export const getAssetTypesHandler = defineHandler({
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': type(AssetTypeSchema).array()['~standard'] },
})

export const postAssetTypesHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': AssetTypeSchema['~standard'] },
  response: { '~standard': AssetTypeSchema['~standard'] },
})

export const getSettingsHandler = defineHandler({
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': SettingSchema['~standard'] },
})
