import { Type, type Static } from 'typebox'

export const CategoryDTOSchema = Type.Object(
  { name: Type.String({ minLength: 0, maxLength: 100 }), uuid: Type.String({ format: 'uuid' }) },
  { ref: 'CategoryDTO' },
)

export type CategoryDTO = Static<typeof CategoryDTOSchema>

export const SourceDTOSchema = Type.Object(
  { external: Type.Optional(Type.Boolean()), name: Type.Optional(Type.String()) },
  { ref: 'SourceDTO' },
)

export type SourceDTO = Static<typeof SourceDTOSchema>

export const MetadataDTOSchema = Type.Object(
  { inPos: Type.Boolean(), source: Type.Optional(SourceDTOSchema) },
  { ref: 'MetadataDTO' },
)

export type MetadataDTO = Static<typeof MetadataDTOSchema>

export const PresentationSchema = Type.Object(
  {
    additionalImageUrls: Type.Optional(Type.Array(Type.String(), { minItems: 0, maxItems: 25 })),
    displayImageUrl: Type.Optional(Type.String()),
    mediaUrls: Type.Optional(Type.Array(Type.String(), { minItems: 0, maxItems: 8 })),
  },
  { ref: 'Presentation' },
)

export type Presentation = Static<typeof PresentationSchema>

export const SearchEngineOptimizationSchema = Type.Object(
  {
    metaDescription: Type.Optional(Type.String({ minLength: 0, maxLength: 320 })),
    slug: Type.Optional(Type.String({ minLength: 1, maxLength: 256 })),
    title: Type.Optional(Type.String({ minLength: 0, maxLength: 256 })),
  },
  { ref: 'SearchEngineOptimization' },
)

export type SearchEngineOptimization = Static<typeof SearchEngineOptimizationSchema>

export const WeightSchema = Type.Object(
  {
    unit: Type.Union([
      Type.Literal('kg'),
      Type.Literal('g'),
      Type.Literal('oz'),
      Type.Literal('lb'),
    ]),
    weight: Type.Number({ minimum: 0 }),
  },
  { ref: 'Weight' },
)

export type Weight = Static<typeof WeightSchema>

export const ShippingSchema = Type.Object(
  {
    shippingPricingModel: Type.Optional(
      Type.Union([Type.Literal('FREE'), Type.Literal('STANDARD')]),
    ),
    weight: Type.Optional(WeightSchema),
    weightInGrams: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
  },
  { ref: 'Shipping' },
)

export type Shipping = Static<typeof ShippingSchema>

export const OnlinePropertiesSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 3500 })),
    presentation: Type.Optional(PresentationSchema),
    seo: Type.Optional(SearchEngineOptimizationSchema),
    shipping: Type.Optional(ShippingSchema),
    status: Type.Union([Type.Literal('ACTIVE'), Type.Literal('HIDDEN')]),
    title: Type.Optional(Type.String({ minLength: 0, maxLength: 256 })),
  },
  { ref: 'OnlineProperties' },
)

export type OnlineProperties = Static<typeof OnlinePropertiesSchema>

export const PresentationDTOSchema = Type.Object(
  {
    backgroundColor: Type.Optional(Type.String()),
    imageUrl: Type.Optional(Type.String()),
    textColor: Type.Optional(Type.String()),
  },
  { ref: 'PresentationDTO' },
)

export type PresentationDTO = Static<typeof PresentationDTOSchema>

export const VariantOptionPropertiesSchema = Type.Object(
  {
    imageUrl: Type.Optional(Type.String({ minLength: 1, maxLength: 256 })),
    value: Type.String({ minLength: 1, maxLength: 256 }),
  },
  { ref: 'VariantOptionProperties' },
)

export type VariantOptionProperties = Static<typeof VariantOptionPropertiesSchema>

export const VariantOptionDefinitionSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 30 }),
    properties: Type.Array(VariantOptionPropertiesSchema, { minItems: 1, maxItems: 99 }),
  },
  { ref: 'VariantOptionDefinition' },
)

export type VariantOptionDefinition = Static<typeof VariantOptionDefinitionSchema>

export const VariantOptionDefinitionsSchema = Type.Object(
  { definitions: Type.Array(VariantOptionDefinitionSchema, { minItems: 1, maxItems: 3 }) },
  { ref: 'VariantOptionDefinitions' },
)

export type VariantOptionDefinitions = Static<typeof VariantOptionDefinitionsSchema>

export const PriceSchema = Type.Object(
  {
    amount: Type.Integer({ minimum: 0 }),
    currencyId: Type.Union([
      Type.Literal('AED'),
      Type.Literal('AFA'),
      Type.Literal('AFN'),
      Type.Literal('ALL'),
      Type.Literal('AMD'),
      Type.Literal('ANG'),
      Type.Literal('AOA'),
      Type.Literal('ARS'),
      Type.Literal('AUD'),
      Type.Literal('AWG'),
      Type.Literal('AZM'),
      Type.Literal('AZN'),
      Type.Literal('BAM'),
      Type.Literal('BBD'),
      Type.Literal('BDT'),
      Type.Literal('BGN'),
      Type.Literal('BHD'),
      Type.Literal('BIF'),
      Type.Literal('BMD'),
      Type.Literal('BND'),
      Type.Literal('BOB'),
      Type.Literal('BRL'),
      Type.Literal('BSD'),
      Type.Literal('BTN'),
      Type.Literal('BWP'),
      Type.Literal('BYR'),
      Type.Literal('BZD'),
      Type.Literal('CAD'),
      Type.Literal('CDF'),
      Type.Literal('CHF'),
      Type.Literal('CLP'),
      Type.Literal('CNY'),
      Type.Literal('COP'),
      Type.Literal('CRC'),
      Type.Literal('CSD'),
      Type.Literal('CUC'),
      Type.Literal('CUP'),
      Type.Literal('CVE'),
      Type.Literal('CYP'),
      Type.Literal('CZK'),
      Type.Literal('DJF'),
      Type.Literal('DKK'),
      Type.Literal('DOP'),
      Type.Literal('DZD'),
      Type.Literal('EEK'),
      Type.Literal('EGP'),
      Type.Literal('ERN'),
      Type.Literal('ETB'),
      Type.Literal('EUR'),
      Type.Literal('FJD'),
      Type.Literal('FKP'),
      Type.Literal('GBP'),
      Type.Literal('GEL'),
      Type.Literal('GGP'),
      Type.Literal('GHC'),
      Type.Literal('GHS'),
      Type.Literal('GIP'),
      Type.Literal('GMD'),
      Type.Literal('GNF'),
      Type.Literal('GTQ'),
      Type.Literal('GYD'),
      Type.Literal('HKD'),
      Type.Literal('HNL'),
      Type.Literal('HRK'),
      Type.Literal('HTG'),
      Type.Literal('HUF'),
      Type.Literal('IDR'),
      Type.Literal('ILS'),
      Type.Literal('IMP'),
      Type.Literal('INR'),
      Type.Literal('IQD'),
      Type.Literal('IRR'),
      Type.Literal('ISK'),
      Type.Literal('JEP'),
      Type.Literal('JMD'),
      Type.Literal('JOD'),
      Type.Literal('JPY'),
      Type.Literal('KES'),
      Type.Literal('KGS'),
      Type.Literal('KHR'),
      Type.Literal('KMF'),
      Type.Literal('KPW'),
      Type.Literal('KRW'),
      Type.Literal('KWD'),
      Type.Literal('KYD'),
      Type.Literal('KZT'),
      Type.Literal('LAK'),
      Type.Literal('LBP'),
      Type.Literal('LKR'),
      Type.Literal('LRD'),
      Type.Literal('LSL'),
      Type.Literal('LTL'),
      Type.Literal('LVL'),
      Type.Literal('LYD'),
      Type.Literal('MAD'),
      Type.Literal('MDL'),
      Type.Literal('MGA'),
      Type.Literal('MKD'),
      Type.Literal('MMK'),
      Type.Literal('MNT'),
      Type.Literal('MOP'),
      Type.Literal('MRO'),
      Type.Literal('MTL'),
      Type.Literal('MUR'),
      Type.Literal('MVR'),
      Type.Literal('MWK'),
      Type.Literal('MXN'),
      Type.Literal('MYR'),
      Type.Literal('MZM'),
      Type.Literal('MZN'),
      Type.Literal('NAD'),
      Type.Literal('NGN'),
      Type.Literal('NIO'),
      Type.Literal('NOK'),
      Type.Literal('NPR'),
      Type.Literal('NZD'),
      Type.Literal('OMR'),
      Type.Literal('PAB'),
      Type.Literal('PEN'),
      Type.Literal('PGK'),
      Type.Literal('PHP'),
      Type.Literal('PKR'),
      Type.Literal('PLN'),
      Type.Literal('PYG'),
      Type.Literal('QAR'),
      Type.Literal('RON'),
      Type.Literal('RSD'),
      Type.Literal('RUB'),
      Type.Literal('RWF'),
      Type.Literal('SAR'),
      Type.Literal('SBD'),
      Type.Literal('SCR'),
      Type.Literal('SDD'),
      Type.Literal('SDG'),
      Type.Literal('SEK'),
      Type.Literal('SGD'),
      Type.Literal('SHP'),
      Type.Literal('SIT'),
      Type.Literal('SKK'),
      Type.Literal('SLL'),
      Type.Literal('SOS'),
      Type.Literal('SPL'),
      Type.Literal('SRD'),
      Type.Literal('SSP'),
      Type.Literal('STD'),
      Type.Literal('SVC'),
      Type.Literal('SYP'),
      Type.Literal('SZL'),
      Type.Literal('THB'),
      Type.Literal('TJS'),
      Type.Literal('TMM'),
      Type.Literal('TMT'),
      Type.Literal('TND'),
      Type.Literal('TOP'),
      Type.Literal('TRL'),
      Type.Literal('TRY'),
      Type.Literal('TTD'),
      Type.Literal('TVD'),
      Type.Literal('TWD'),
      Type.Literal('TZS'),
      Type.Literal('UAH'),
      Type.Literal('UGX'),
      Type.Literal('USD'),
      Type.Literal('UYU'),
      Type.Literal('UZS'),
      Type.Literal('VEB'),
      Type.Literal('VEF'),
      Type.Literal('VND'),
      Type.Literal('VUV'),
      Type.Literal('WST'),
      Type.Literal('XAF'),
      Type.Literal('XAG'),
      Type.Literal('XAU'),
      Type.Literal('XCD'),
      Type.Literal('XDR'),
      Type.Literal('XOF'),
      Type.Literal('XPD'),
      Type.Literal('XPF'),
      Type.Literal('XPT'),
      Type.Literal('YER'),
      Type.Literal('ZAR'),
      Type.Literal('ZMK'),
      Type.Literal('ZMW'),
      Type.Literal('ZWD'),
      Type.Literal('ZWL'),
    ]),
  },
  { ref: 'Price' },
)

export type Price = Static<typeof PriceSchema>

export const VariantOptionSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 30 }),
    value: Type.String({ minLength: 1, maxLength: 256 }),
  },
  { ref: 'VariantOption' },
)

export type VariantOption = Static<typeof VariantOptionSchema>

export const VariantDTOSchema = Type.Object(
  {
    barcode: Type.Optional(Type.String({ minLength: 0, maxLength: 128 })),
    costPrice: Type.Optional(PriceSchema),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 1024 })),
    name: Type.Optional(Type.String({ minLength: 0, maxLength: 256 })),
    options: Type.Optional(Type.Array(VariantOptionSchema, { minItems: 1, maxItems: 99 })),
    presentation: Type.Optional(PresentationDTOSchema),
    price: Type.Optional(PriceSchema),
    sku: Type.Optional(Type.String({ minLength: 0, maxLength: 64 })),
    uuid: Type.String({ format: 'uuid' }),
    vatPercentage: Type.Optional(Type.Number({ minimum: 0, maximum: 100, deprecated: true })),
  },
  { ref: 'VariantDTO' },
)

export type VariantDTO = Static<typeof VariantDTOSchema>

export const FullProductUpdateRequestSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(Type.String(), { minItems: 0, maxItems: 1, uniqueItems: true }),
    ),
    category: Type.Optional(CategoryDTOSchema),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 1024 })),
    externalReference: Type.Optional(Type.String()),
    imageLookupKeys: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    metadata: Type.Optional(MetadataDTOSchema),
    name: Type.String({ minLength: 1, maxLength: 256 }),
    online: Type.Optional(OnlinePropertiesSchema),
    presentation: Type.Optional(PresentationDTOSchema),
    taxCode: Type.Optional(Type.String()),
    taxExempt: Type.Optional(Type.Boolean()),
    taxRates: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true })),
    unitName: Type.Optional(Type.String()),
    uuid: Type.String({ format: 'uuid' }),
    variantOptionDefinitions: Type.Optional(VariantOptionDefinitionsSchema),
    variants: Type.Optional(Type.Array(VariantDTOSchema)),
    vatPercentage: Type.Optional(Type.Number({ minimum: 0, maximum: 100 })),
  },
  { ref: 'FullProductUpdateRequest' },
)

export type FullProductUpdateRequest = Static<typeof FullProductUpdateRequestSchema>

export const BulkImportRequestSchema = Type.Object(
  { products: Type.Array(FullProductUpdateRequestSchema) },
  { ref: 'BulkImportRequest' },
)

export type BulkImportRequest = Static<typeof BulkImportRequestSchema>

export const CategoryResponseSchema = Type.Object(
  { categories: Type.Array(CategoryDTOSchema) },
  { ref: 'CategoryResponse' },
)

export type CategoryResponse = Static<typeof CategoryResponseSchema>

export const ConstraintViolationSchema = Type.Object(
  {
    constraintType: Type.Optional(
      Type.Union([
        Type.Literal('MUST_BE_FALSE'),
        Type.Literal('MUST_BE_TRUE'),
        Type.Literal('MUST_BE_LESS_THAN'),
        Type.Literal('MUST_BE_GREATER_THAN'),
        Type.Literal('DIGIT_OUT_OF_BOUNDS'),
        Type.Literal('DATE_MUST_BE_IN_THE_FUTURE'),
        Type.Literal('MUST_BE_LESS_OR_EQUAL_THAN'),
        Type.Literal('MUST_BE_GREATER_OR_EQUAL_TO'),
        Type.Literal('MUST_NOT_BE_NULL'),
        Type.Literal('MUST_BE_NULL'),
        Type.Literal('DATE_MUST_BE_IN_THE_PAST'),
        Type.Literal('MUST_MATCH_PATTERN'),
        Type.Literal('INVALID_SIZE'),
        Type.Literal('INVALID_EMAIL'),
        Type.Literal('MUST_NOT_BE_EMPTY'),
        Type.Literal('INVALID_RANGE'),
        Type.Literal('UNKNOWN'),
      ]),
    ),
    developerMessage: Type.Optional(Type.String()),
    expected: Type.Optional(Type.String()),
    propertyName: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'ConstraintViolation' },
)

export type ConstraintViolation = Static<typeof ConstraintViolationSchema>

export const CreateCategoriesRequestSchema = Type.Object(
  { categories: Type.Array(CategoryDTOSchema) },
  { ref: 'CreateCategoriesRequest' },
)

export type CreateCategoriesRequest = Static<typeof CreateCategoriesRequestSchema>

export const CreateSlugRequestSchema = Type.Object(
  { productName: Type.String({ minLength: 1, maxLength: 256 }) },
  { ref: 'CreateSlugRequest' },
)

export type CreateSlugRequest = Static<typeof CreateSlugRequestSchema>

export const DiscountRequestSchema = Type.Object(
  {
    amount: Type.Optional(PriceSchema),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 128 })),
    externalReference: Type.Optional(Type.String({ minLength: 0, maxLength: 128 })),
    imageLookupKeys: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    name: Type.Optional(Type.String({ minLength: 0, maxLength: 64 })),
    percentage: Type.Optional(Type.Number({ minimum: 0, maximum: 100 })),
    uuid: Type.String({ format: 'uuid' }),
  },
  { ref: 'DiscountRequest' },
)

export type DiscountRequest = Static<typeof DiscountRequestSchema>

export const DiscountResponseSchema = Type.Object(
  {
    amount: Type.Optional(PriceSchema),
    created: Type.String({ format: 'date-time' }),
    description: Type.Optional(Type.String()),
    etag: Type.String(),
    externalReference: Type.Optional(Type.String()),
    imageLookupKeys: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    name: Type.String(),
    percentage: Type.Optional(Type.Number()),
    updated: Type.String({ format: 'date-time' }),
    updatedBy: Type.Optional(Type.String({ format: 'uuid' })),
    uuid: Type.String({ format: 'uuid' }),
  },
  { ref: 'DiscountResponse' },
)

export type DiscountResponse = Static<typeof DiscountResponseSchema>

export const ErrorResponseSchema = Type.Object(
  {
    developerMessage: Type.Optional(Type.String()),
    errorType: Type.Optional(Type.String()),
    violations: Type.Optional(Type.Array(ConstraintViolationSchema, { uniqueItems: true })),
  },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const ImportResponseSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time' })),
    errorMessage: Type.Optional(Type.String()),
    finished: Type.Optional(Type.String({ format: 'date-time' })),
    items: Type.Optional(Type.Integer()),
    state: Type.Optional(
      Type.Union([
        Type.Literal('IMPORTING'),
        Type.Literal('FINISHED_SUCCESS'),
        Type.Literal('FINISHED_FAILED'),
      ]),
    ),
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'ImportResponse' },
)

export type ImportResponse = Static<typeof ImportResponseSchema>

export const LibraryImagesResponseSchema = Type.Object(
  { imageUrls: Type.Optional(Type.Array(Type.String())) },
  { ref: 'LibraryImagesResponse' },
)

export type LibraryImagesResponse = Static<typeof LibraryImagesResponseSchema>

export const ProductResponseSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(Type.String(), { minItems: 0, maxItems: 1, uniqueItems: true }),
    ),
    category: Type.Optional(CategoryDTOSchema),
    created: Type.String({ format: 'date-time' }),
    description: Type.Optional(Type.String()),
    etag: Type.String(),
    externalReference: Type.Optional(Type.String()),
    imageLookupKeys: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    metadata: Type.Optional(MetadataDTOSchema),
    name: Type.String(),
    online: Type.Optional(OnlinePropertiesSchema),
    presentation: Type.Optional(PresentationDTOSchema),
    taxCode: Type.Optional(Type.String()),
    taxExempt: Type.Optional(Type.Boolean()),
    taxRates: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true })),
    unitName: Type.Optional(Type.String()),
    updated: Type.String({ format: 'date-time' }),
    updatedBy: Type.Optional(Type.String({ format: 'uuid' })),
    uuid: Type.String({ format: 'uuid' }),
    variantOptionDefinitions: Type.Optional(VariantOptionDefinitionsSchema),
    variants: Type.Array(VariantDTOSchema, { minItems: 1, maxItems: 99 }),
    vatPercentage: Type.Optional(Type.Number()),
  },
  { ref: 'ProductResponse' },
)

export type ProductResponse = Static<typeof ProductResponseSchema>

export const LibraryResponseSchema = Type.Object(
  {
    deletedDiscounts: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true }),
    ),
    deletedProducts: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true }),
    ),
    discounts: Type.Optional(Type.Array(DiscountResponseSchema, { uniqueItems: true })),
    fromEventLogUuid: Type.Optional(Type.String({ format: 'uuid' })),
    products: Type.Optional(Type.Array(ProductResponseSchema, { uniqueItems: true })),
    untilEventLogUuid: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'LibraryResponse' },
)

export type LibraryResponse = Static<typeof LibraryResponseSchema>

export const OptionSchema = Type.Object(
  { name: Type.Optional(Type.String()), values: Type.Optional(Type.Array(Type.String())) },
  { ref: 'Option' },
)

export type Option = Static<typeof OptionSchema>

export const ProductCountResponseSchema = Type.Object(
  { productCount: Type.Integer() },
  { ref: 'ProductCountResponse' },
)

export type ProductCountResponse = Static<typeof ProductCountResponseSchema>

export const ProductCreateRequestSchema = Type.Object(
  {
    categories: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    category: Type.Optional(CategoryDTOSchema),
    createWithDefaultTax: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 1024 })),
    externalReference: Type.Optional(Type.String({ minLength: 0, maxLength: 128 })),
    imageLookupKeys: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    metadata: Type.Optional(MetadataDTOSchema),
    name: Type.String({ minLength: 1, maxLength: 256 }),
    online: Type.Optional(OnlinePropertiesSchema),
    presentation: Type.Optional(PresentationDTOSchema),
    taxCode: Type.Optional(Type.String()),
    taxExempt: Type.Optional(Type.Boolean()),
    taxRates: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true })),
    unitName: Type.Optional(Type.String({ minLength: 0, maxLength: 32 })),
    uuid: Type.String({ format: 'uuid' }),
    variantOptionDefinitions: Type.Optional(VariantOptionDefinitionsSchema),
    variants: Type.Optional(Type.Array(VariantDTOSchema)),
    vatPercentage: Type.Optional(Type.Number({ minimum: 0, maximum: 100 })),
  },
  { ref: 'ProductCreateRequest' },
)

export type ProductCreateRequest = Static<typeof ProductCreateRequestSchema>

export const RenameCategoryRequestSchema = Type.Object(
  { name: Type.String({ pattern: '\\S|\\S.*\\S', minLength: 1, maxLength: 100 }) },
  { ref: 'RenameCategoryRequest' },
)

export type RenameCategoryRequest = Static<typeof RenameCategoryRequestSchema>

export const SlugResponseSchema = Type.Object(
  { productName: Type.Optional(Type.String()), slug: Type.Optional(Type.String()) },
  { ref: 'SlugResponse' },
)

export type SlugResponse = Static<typeof SlugResponseSchema>

export const TaxRateSchema = Type.Object(
  {
    default: Type.Optional(Type.Boolean()),
    label: Type.String({ minLength: 0, maxLength: 512 }),
    percentage: Type.Optional(Type.Number({ maximum: 100 })),
    uuid: Type.String({ format: 'uuid' }),
  },
  { ref: 'TaxRate' },
)

export type TaxRate = Static<typeof TaxRateSchema>

export const TaxRateProductCountSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    taxRateUuid: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'TaxRateProductCount' },
)

export type TaxRateProductCount = Static<typeof TaxRateProductCountSchema>

export const TaxRateProductCountResponseSchema = Type.Object(
  { counts: Type.Optional(Type.Array(TaxRateProductCountSchema)) },
  { ref: 'TaxRateProductCountResponse' },
)

export type TaxRateProductCountResponse = Static<typeof TaxRateProductCountResponseSchema>

export const TaxRateUpdateRequestSchema = Type.Object(
  {
    default: Type.Optional(Type.Boolean()),
    label: Type.Optional(Type.String({ minLength: 0, maxLength: 512 })),
    percentage: Type.Optional(Type.Number({ maximum: 100 })),
  },
  { ref: 'TaxRateUpdateRequest' },
)

export type TaxRateUpdateRequest = Static<typeof TaxRateUpdateRequestSchema>

export const TaxRatesCreateRequestSchema = Type.Object(
  { taxRates: Type.Array(TaxRateSchema, { minItems: 0, maxItems: 15 }) },
  { ref: 'TaxRatesCreateRequest' },
)

export type TaxRatesCreateRequest = Static<typeof TaxRatesCreateRequestSchema>

export const TaxRatesResponseSchema = Type.Object(
  { taxRates: Type.Optional(Type.Array(TaxRateSchema)) },
  { ref: 'TaxRatesResponse' },
)

export type TaxRatesResponse = Static<typeof TaxRatesResponseSchema>

export const TaxSettingsResponseSchema = Type.Object(
  {
    organizationUuid: Type.Optional(Type.String({ format: 'uuid' })),
    taxationMode: Type.Optional(Type.Union([Type.Literal('EXCLUSIVE'), Type.Literal('INCLUSIVE')])),
    taxationType: Type.Optional(
      Type.Union([Type.Literal('NONE'), Type.Literal('SALES_TAX'), Type.Literal('VAT')]),
    ),
  },
  { ref: 'TaxSettingsResponse' },
)

export type TaxSettingsResponse = Static<typeof TaxSettingsResponseSchema>

export const TaxSettingsUpdateRequestSchema = Type.Object(
  { taxationMode: Type.Union([Type.Literal('EXCLUSIVE'), Type.Literal('INCLUSIVE')]) },
  { ref: 'TaxSettingsUpdateRequest' },
)

export type TaxSettingsUpdateRequest = Static<typeof TaxSettingsUpdateRequestSchema>

export const VariantOptionsResponseSchema = Type.Object(
  { options: Type.Optional(Type.Array(OptionSchema)) },
  { ref: 'VariantOptionsResponse' },
)

export type VariantOptionsResponse = Static<typeof VariantOptionsResponseSchema>

export const ZettleOauthSecurityScheme = {
  description:
    'For more information about authorization API visit: https://developer.zettle.com/docs/api/oauth/overview',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://oauth.zettle.com/authorize',
      scopes: {
        'READ:PRODUCT': 'Access to read product library data',
        'WRITE:PRODUCT': 'Access to write product library data',
      },
      tokenUrl: 'https://oauth.zettle.com/token',
    },
  },
  type: 'oauth2',
}
