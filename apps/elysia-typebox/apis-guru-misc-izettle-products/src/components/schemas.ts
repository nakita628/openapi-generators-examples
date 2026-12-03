import { t } from 'elysia'

export const CategoryDTOSchema = t.Object({
  name: t.String({ minLength: 0, maxLength: 100 }),
  uuid: t.String({ format: 'uuid' }),
})

export const SourceDTOSchema = t.Object({
  external: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
})

export const MetadataDTOSchema = t.Object({
  inPos: t.Boolean(),
  source: t.Optional(SourceDTOSchema),
})

export const PresentationSchema = t.Object({
  additionalImageUrls: t.Optional(
    t.Array(t.String({ format: 'url' }), { minItems: 0, maxItems: 25 }),
  ),
  displayImageUrl: t.Optional(t.String({ format: 'url' })),
  mediaUrls: t.Optional(t.Array(t.String({ format: 'url' }), { minItems: 0, maxItems: 8 })),
})

export const SearchEngineOptimizationSchema = t.Object({
  metaDescription: t.Optional(t.String({ minLength: 0, maxLength: 320 })),
  slug: t.Optional(t.String({ minLength: 1, maxLength: 256 })),
  title: t.Optional(t.String({ minLength: 0, maxLength: 256 })),
})

export const WeightSchema = t.Object({
  unit: t.UnionEnum(['kg', 'g', 'oz', 'lb'], { default: undefined }),
  weight: t.Number({ minimum: 0 }),
})

export const ShippingSchema = t.Object({
  shippingPricingModel: t.Optional(t.UnionEnum(['FREE', 'STANDARD'], { default: undefined })),
  weight: t.Optional(WeightSchema),
  weightInGrams: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 2147483647 })),
})

export const OnlinePropertiesSchema = t.Object({
  description: t.Optional(t.String({ minLength: 0, maxLength: 3500 })),
  presentation: t.Optional(PresentationSchema),
  seo: t.Optional(SearchEngineOptimizationSchema),
  shipping: t.Optional(ShippingSchema),
  status: t.UnionEnum(['ACTIVE', 'HIDDEN'], { default: undefined }),
  title: t.Optional(t.String({ minLength: 0, maxLength: 256 })),
})

export const PresentationDTOSchema = t.Object({
  backgroundColor: t.Optional(t.String()),
  imageUrl: t.Optional(t.String()),
  textColor: t.Optional(t.String()),
})

export const VariantOptionPropertiesSchema = t.Object({
  imageUrl: t.Optional(t.String({ minLength: 1, maxLength: 256 })),
  value: t.String({ minLength: 1, maxLength: 256 }),
})

export const VariantOptionDefinitionSchema = t.Object({
  name: t.String({ minLength: 1, maxLength: 30 }),
  properties: t.Array(VariantOptionPropertiesSchema, { minItems: 1, maxItems: 99 }),
})

export const VariantOptionDefinitionsSchema = t.Object({
  definitions: t.Array(VariantOptionDefinitionSchema, { minItems: 1, maxItems: 3 }),
})

export const PriceSchema = t.Object({
  amount: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  currencyId: t.UnionEnum(
    [
      'AED',
      'AFA',
      'AFN',
      'ALL',
      'AMD',
      'ANG',
      'AOA',
      'ARS',
      'AUD',
      'AWG',
      'AZM',
      'AZN',
      'BAM',
      'BBD',
      'BDT',
      'BGN',
      'BHD',
      'BIF',
      'BMD',
      'BND',
      'BOB',
      'BRL',
      'BSD',
      'BTN',
      'BWP',
      'BYR',
      'BZD',
      'CAD',
      'CDF',
      'CHF',
      'CLP',
      'CNY',
      'COP',
      'CRC',
      'CSD',
      'CUC',
      'CUP',
      'CVE',
      'CYP',
      'CZK',
      'DJF',
      'DKK',
      'DOP',
      'DZD',
      'EEK',
      'EGP',
      'ERN',
      'ETB',
      'EUR',
      'FJD',
      'FKP',
      'GBP',
      'GEL',
      'GGP',
      'GHC',
      'GHS',
      'GIP',
      'GMD',
      'GNF',
      'GTQ',
      'GYD',
      'HKD',
      'HNL',
      'HRK',
      'HTG',
      'HUF',
      'IDR',
      'ILS',
      'IMP',
      'INR',
      'IQD',
      'IRR',
      'ISK',
      'JEP',
      'JMD',
      'JOD',
      'JPY',
      'KES',
      'KGS',
      'KHR',
      'KMF',
      'KPW',
      'KRW',
      'KWD',
      'KYD',
      'KZT',
      'LAK',
      'LBP',
      'LKR',
      'LRD',
      'LSL',
      'LTL',
      'LVL',
      'LYD',
      'MAD',
      'MDL',
      'MGA',
      'MKD',
      'MMK',
      'MNT',
      'MOP',
      'MRO',
      'MTL',
      'MUR',
      'MVR',
      'MWK',
      'MXN',
      'MYR',
      'MZM',
      'MZN',
      'NAD',
      'NGN',
      'NIO',
      'NOK',
      'NPR',
      'NZD',
      'OMR',
      'PAB',
      'PEN',
      'PGK',
      'PHP',
      'PKR',
      'PLN',
      'PYG',
      'QAR',
      'RON',
      'RSD',
      'RUB',
      'RWF',
      'SAR',
      'SBD',
      'SCR',
      'SDD',
      'SDG',
      'SEK',
      'SGD',
      'SHP',
      'SIT',
      'SKK',
      'SLL',
      'SOS',
      'SPL',
      'SRD',
      'SSP',
      'STD',
      'SVC',
      'SYP',
      'SZL',
      'THB',
      'TJS',
      'TMM',
      'TMT',
      'TND',
      'TOP',
      'TRL',
      'TRY',
      'TTD',
      'TVD',
      'TWD',
      'TZS',
      'UAH',
      'UGX',
      'USD',
      'UYU',
      'UZS',
      'VEB',
      'VEF',
      'VND',
      'VUV',
      'WST',
      'XAF',
      'XAG',
      'XAU',
      'XCD',
      'XDR',
      'XOF',
      'XPD',
      'XPF',
      'XPT',
      'YER',
      'ZAR',
      'ZMK',
      'ZMW',
      'ZWD',
      'ZWL',
    ],
    { default: undefined },
  ),
})

export const VariantOptionSchema = t.Object({
  name: t.String({ minLength: 1, maxLength: 30 }),
  value: t.String({ minLength: 1, maxLength: 256 }),
})

export const VariantDTOSchema = t.Object({
  barcode: t.Optional(t.String({ minLength: 0, maxLength: 128 })),
  costPrice: t.Optional(PriceSchema),
  description: t.Optional(t.String({ minLength: 0, maxLength: 1024 })),
  name: t.Optional(t.String({ minLength: 0, maxLength: 256 })),
  options: t.Optional(t.Array(VariantOptionSchema, { minItems: 1, maxItems: 99 })),
  presentation: t.Optional(PresentationDTOSchema),
  price: t.Optional(PriceSchema),
  sku: t.Optional(t.String({ minLength: 0, maxLength: 64 })),
  uuid: t.String({ format: 'uuid' }),
  vatPercentage: t.Optional(t.Number({ minimum: 0, maximum: 100, deprecated: true })),
})

export const FullProductUpdateRequestSchema = t.Object({
  categories: t.Optional(t.Array(t.String(), { minItems: 0, maxItems: 1, uniqueItems: true })),
  category: t.Optional(CategoryDTOSchema),
  description: t.Optional(t.String({ minLength: 0, maxLength: 1024 })),
  externalReference: t.Optional(t.String()),
  imageLookupKeys: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  metadata: t.Optional(MetadataDTOSchema),
  name: t.String({ minLength: 1, maxLength: 256 }),
  online: t.Optional(OnlinePropertiesSchema),
  presentation: t.Optional(PresentationDTOSchema),
  taxCode: t.Optional(t.String()),
  taxExempt: t.Optional(t.Boolean()),
  taxRates: t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
  unitName: t.Optional(t.String()),
  uuid: t.String({ format: 'uuid' }),
  variantOptionDefinitions: t.Optional(VariantOptionDefinitionsSchema),
  variants: t.Optional(t.Array(VariantDTOSchema)),
  vatPercentage: t.Optional(t.Number({ minimum: 0, maximum: 100 })),
})

export const BulkImportRequestSchema = t.Object({
  products: t.Array(FullProductUpdateRequestSchema),
})

export const CategoryResponseSchema = t.Object({ categories: t.Array(CategoryDTOSchema) })

export const ConstraintViolationSchema = t.Object({
  constraintType: t.Optional(
    t.UnionEnum(
      [
        'MUST_BE_FALSE',
        'MUST_BE_TRUE',
        'MUST_BE_LESS_THAN',
        'MUST_BE_GREATER_THAN',
        'DIGIT_OUT_OF_BOUNDS',
        'DATE_MUST_BE_IN_THE_FUTURE',
        'MUST_BE_LESS_OR_EQUAL_THAN',
        'MUST_BE_GREATER_OR_EQUAL_TO',
        'MUST_NOT_BE_NULL',
        'MUST_BE_NULL',
        'DATE_MUST_BE_IN_THE_PAST',
        'MUST_MATCH_PATTERN',
        'INVALID_SIZE',
        'INVALID_EMAIL',
        'MUST_NOT_BE_EMPTY',
        'INVALID_RANGE',
        'UNKNOWN',
      ],
      { default: undefined },
    ),
  ),
  developerMessage: t.Optional(t.String()),
  expected: t.Optional(t.String()),
  propertyName: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const CreateCategoriesRequestSchema = t.Object({ categories: t.Array(CategoryDTOSchema) })

export const CreateSlugRequestSchema = t.Object({
  productName: t.String({ minLength: 1, maxLength: 256 }),
})

export const DiscountRequestSchema = t.Object({
  amount: t.Optional(PriceSchema),
  description: t.Optional(t.String({ minLength: 0, maxLength: 128 })),
  externalReference: t.Optional(t.String({ minLength: 0, maxLength: 128 })),
  imageLookupKeys: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  name: t.Optional(t.String({ minLength: 0, maxLength: 64 })),
  percentage: t.Optional(t.Number({ minimum: 0, maximum: 100 })),
  uuid: t.String({ format: 'uuid' }),
})

export const DiscountResponseSchema = t.Object({
  amount: t.Optional(PriceSchema),
  created: t.Date(),
  description: t.Optional(t.String()),
  etag: t.String(),
  externalReference: t.Optional(t.String()),
  imageLookupKeys: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  name: t.String(),
  percentage: t.Optional(t.Number()),
  updated: t.Date(),
  updatedBy: t.Optional(t.String({ format: 'uuid' })),
  uuid: t.String({ format: 'uuid' }),
})

export const ErrorResponseSchema = t.Object({
  developerMessage: t.Optional(t.String()),
  errorType: t.Optional(t.String()),
  violations: t.Optional(t.Array(ConstraintViolationSchema, { uniqueItems: true })),
})

export const ImportResponseSchema = t.Object({
  created: t.Optional(t.Date()),
  errorMessage: t.Optional(t.String()),
  finished: t.Optional(t.Date()),
  items: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  state: t.Optional(
    t.UnionEnum(['IMPORTING', 'FINISHED_SUCCESS', 'FINISHED_FAILED'], { default: undefined }),
  ),
  uuid: t.Optional(t.String({ format: 'uuid' })),
})

export const LibraryImagesResponseSchema = t.Object({ imageUrls: t.Optional(t.Array(t.String())) })

export const ProductResponseSchema = t.Object({
  categories: t.Optional(t.Array(t.String(), { minItems: 0, maxItems: 1, uniqueItems: true })),
  category: t.Optional(CategoryDTOSchema),
  created: t.Date(),
  description: t.Optional(t.String()),
  etag: t.String(),
  externalReference: t.Optional(t.String()),
  imageLookupKeys: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  metadata: t.Optional(MetadataDTOSchema),
  name: t.String(),
  online: t.Optional(OnlinePropertiesSchema),
  presentation: t.Optional(PresentationDTOSchema),
  taxCode: t.Optional(t.String()),
  taxExempt: t.Optional(t.Boolean()),
  taxRates: t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
  unitName: t.Optional(t.String()),
  updated: t.Date(),
  updatedBy: t.Optional(t.String({ format: 'uuid' })),
  uuid: t.String({ format: 'uuid' }),
  variantOptionDefinitions: t.Optional(VariantOptionDefinitionsSchema),
  variants: t.Array(VariantDTOSchema, { minItems: 1, maxItems: 99 }),
  vatPercentage: t.Optional(t.Number()),
})

export const LibraryResponseSchema = t.Object({
  deletedDiscounts: t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
  deletedProducts: t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
  discounts: t.Optional(t.Array(DiscountResponseSchema, { uniqueItems: true })),
  fromEventLogUuid: t.Optional(t.String({ format: 'uuid' })),
  products: t.Optional(t.Array(ProductResponseSchema, { uniqueItems: true })),
  untilEventLogUuid: t.Optional(t.String({ format: 'uuid' })),
})

export const OptionSchema = t.Object({
  name: t.Optional(t.String()),
  values: t.Optional(t.Array(t.String())),
})

export const ProductCountResponseSchema = t.Object({
  productCount: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const ProductCreateRequestSchema = t.Object({
  categories: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  category: t.Optional(CategoryDTOSchema),
  createWithDefaultTax: t.Optional(t.Boolean()),
  description: t.Optional(t.String({ minLength: 0, maxLength: 1024 })),
  externalReference: t.Optional(t.String({ minLength: 0, maxLength: 128 })),
  imageLookupKeys: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  metadata: t.Optional(MetadataDTOSchema),
  name: t.String({ minLength: 1, maxLength: 256 }),
  online: t.Optional(OnlinePropertiesSchema),
  presentation: t.Optional(PresentationDTOSchema),
  taxCode: t.Optional(t.String()),
  taxExempt: t.Optional(t.Boolean()),
  taxRates: t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
  unitName: t.Optional(t.String({ minLength: 0, maxLength: 32 })),
  uuid: t.String({ format: 'uuid' }),
  variantOptionDefinitions: t.Optional(VariantOptionDefinitionsSchema),
  variants: t.Optional(t.Array(VariantDTOSchema)),
  vatPercentage: t.Optional(t.Number({ minimum: 0, maximum: 100 })),
})

export const RenameCategoryRequestSchema = t.Object({
  name: t.String({ pattern: '\\S|\\S.*\\S', minLength: 1, maxLength: 100 }),
})

export const SlugResponseSchema = t.Object({
  productName: t.Optional(t.String()),
  slug: t.Optional(t.String()),
})

export const TaxRateSchema = t.Object({
  default: t.Optional(t.Boolean()),
  label: t.String({ minLength: 0, maxLength: 512 }),
  percentage: t.Optional(t.Number({ maximum: 100 })),
  uuid: t.String({ format: 'uuid' }),
})

export const TaxRateProductCountSchema = t.Object({
  count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  taxRateUuid: t.Optional(t.String({ format: 'uuid' })),
})

export const TaxRateProductCountResponseSchema = t.Object({
  counts: t.Optional(t.Array(TaxRateProductCountSchema)),
})

export const TaxRateUpdateRequestSchema = t.Object({
  default: t.Optional(t.Boolean()),
  label: t.Optional(t.String({ minLength: 0, maxLength: 512 })),
  percentage: t.Optional(t.Number({ maximum: 100 })),
})

export const TaxRatesCreateRequestSchema = t.Object({
  taxRates: t.Array(TaxRateSchema, { minItems: 0, maxItems: 15 }),
})

export const TaxRatesResponseSchema = t.Object({ taxRates: t.Optional(t.Array(TaxRateSchema)) })

export const TaxSettingsResponseSchema = t.Object({
  organizationUuid: t.Optional(t.String({ format: 'uuid' })),
  taxationMode: t.Optional(t.UnionEnum(['EXCLUSIVE', 'INCLUSIVE'], { default: undefined })),
  taxationType: t.Optional(t.UnionEnum(['NONE', 'SALES_TAX', 'VAT'], { default: undefined })),
})

export const TaxSettingsUpdateRequestSchema = t.Object({
  taxationMode: t.UnionEnum(['EXCLUSIVE', 'INCLUSIVE'], { default: undefined }),
})

export const VariantOptionsResponseSchema = t.Object({ options: t.Optional(t.Array(OptionSchema)) })
