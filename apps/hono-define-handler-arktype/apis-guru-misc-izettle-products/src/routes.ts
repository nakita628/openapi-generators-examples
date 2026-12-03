import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CategoryDTOSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  uuid: 'string.uuid',
})

export type CategoryDTO = typeof CategoryDTOSchema.infer

export const SourceDTOSchema = type({ 'external?': 'boolean', 'name?': 'string' })

export type SourceDTO = typeof SourceDTOSchema.infer

export const MetadataDTOSchema = type({ inPos: 'boolean', 'source?': SourceDTOSchema })

export type MetadataDTO = typeof MetadataDTOSchema.infer

export const PresentationSchema = type({
  'additionalImageUrls?': type('string.url[]').and(type('0 <= unknown[] <= 25')),
  'displayImageUrl?': 'string.url',
  'mediaUrls?': type('string.url[]').and(type('0 <= unknown[] <= 8')),
})

export type Presentation = typeof PresentationSchema.infer

export const SearchEngineOptimizationSchema = type({
  'metaDescription?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
  'slug?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
})

export type SearchEngineOptimization = typeof SearchEngineOptimizationSchema.infer

export const WeightSchema = type({ unit: "'kg' | 'g' | 'oz' | 'lb'", weight: 'number >= 0' })

export type Weight = typeof WeightSchema.infer

export const ShippingSchema = type({
  'shippingPricingModel?': "'FREE' | 'STANDARD'",
  'weight?': WeightSchema,
  'weightInGrams?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647')),
})

export type Shipping = typeof ShippingSchema.infer

export const OnlinePropertiesSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 3500 || ctx.mustBe('at most 3500 characters')),
  'presentation?': PresentationSchema,
  'seo?': SearchEngineOptimizationSchema,
  'shipping?': ShippingSchema,
  status: "'ACTIVE' | 'HIDDEN'",
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
})

export type OnlineProperties = typeof OnlinePropertiesSchema.infer

export const PresentationDTOSchema = type({
  'backgroundColor?': 'string',
  'imageUrl?': 'string',
  'textColor?': 'string',
})

export type PresentationDTO = typeof PresentationDTOSchema.infer

export const VariantOptionPropertiesSchema = type({
  'imageUrl?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  value: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
})

export type VariantOptionProperties = typeof VariantOptionPropertiesSchema.infer

export const VariantOptionDefinitionSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
  properties: type(type(VariantOptionPropertiesSchema).array()).and(type('1 <= unknown[] <= 99')),
})

export type VariantOptionDefinition = typeof VariantOptionDefinitionSchema.infer

export const VariantOptionDefinitionsSchema = type({
  definitions: type(type(VariantOptionDefinitionSchema).array()).and(type('1 <= unknown[] <= 3')),
})

export type VariantOptionDefinitions = typeof VariantOptionDefinitionsSchema.infer

export const PriceSchema = type({
  amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  currencyId: type.enumerated(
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
  ),
})

export type Price = typeof PriceSchema.infer

export const VariantOptionSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
  value: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
})

export type VariantOption = typeof VariantOptionSchema.infer

export const VariantDTOSchema = type({
  'barcode?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'costPrice?': PriceSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'options?': type(type(VariantOptionSchema).array()).and(type('1 <= unknown[] <= 99')),
  'presentation?': PresentationDTOSchema,
  'price?': PriceSchema,
  'sku?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  uuid: 'string.uuid',
  'vatPercentage?': 'number >= 0 & number <= 100',
})

export type VariantDTO = typeof VariantDTOSchema.infer

export const FullProductUpdateRequestSchema = type({
  'categories?': type('string[]')
    .and(type('0 <= unknown[] <= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'category?': CategoryDTOSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  'externalReference?': 'string',
  'imageLookupKeys?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'metadata?': MetadataDTOSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'online?': OnlinePropertiesSchema,
  'presentation?': PresentationDTOSchema,
  'taxCode?': 'string',
  'taxExempt?': 'boolean',
  'taxRates?': type('string.uuid[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'unitName?': 'string',
  uuid: 'string.uuid',
  'variantOptionDefinitions?': VariantOptionDefinitionsSchema,
  'variants?': type(VariantDTOSchema).array(),
  'vatPercentage?': 'number >= 0 & number <= 100',
})

export type FullProductUpdateRequest = typeof FullProductUpdateRequestSchema.infer

export const BulkImportRequestSchema = type({
  products: type(FullProductUpdateRequestSchema).array(),
})

export type BulkImportRequest = typeof BulkImportRequestSchema.infer

export const CategoryResponseSchema = type({ categories: type(CategoryDTOSchema).array() })

export type CategoryResponse = typeof CategoryResponseSchema.infer

export const ConstraintViolationSchema = type({
  'constraintType?': type.enumerated(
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
  ),
  'developerMessage?': 'string',
  'expected?': 'string',
  'propertyName?': 'string',
  'value?': 'string',
})

export type ConstraintViolation = typeof ConstraintViolationSchema.infer

export const CreateCategoriesRequestSchema = type({ categories: type(CategoryDTOSchema).array() })

export type CreateCategoriesRequest = typeof CreateCategoriesRequestSchema.infer

export const CreateSlugRequestSchema = type({
  productName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
})

export type CreateSlugRequest = typeof CreateSlugRequestSchema.infer

export const DiscountRequestSchema = type({
  'amount?': PriceSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'externalReference?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'imageLookupKeys?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'percentage?': 'number >= 0 & number <= 100',
  uuid: 'string.uuid',
})

export type DiscountRequest = typeof DiscountRequestSchema.infer

export const DiscountResponseSchema = type({
  'amount?': PriceSchema,
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  etag: 'string',
  'externalReference?': 'string',
  'imageLookupKeys?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  name: 'string',
  'percentage?': 'number',
  updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedBy?': 'string.uuid',
  uuid: 'string.uuid',
})

export type DiscountResponse = typeof DiscountResponseSchema.infer

export const ErrorResponseSchema = type({
  'developerMessage?': 'string',
  'errorType?': 'string',
  'violations?': type(ConstraintViolationSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const ImportResponseSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'errorMessage?': 'string',
  'finished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'items?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'state?': "'IMPORTING' | 'FINISHED_SUCCESS' | 'FINISHED_FAILED'",
  'uuid?': 'string.uuid',
})

export type ImportResponse = typeof ImportResponseSchema.infer

export const LibraryImagesResponseSchema = type({ 'imageUrls?': 'string[]' })

export type LibraryImagesResponse = typeof LibraryImagesResponseSchema.infer

export const ProductResponseSchema = type({
  'categories?': type('string[]')
    .and(type('0 <= unknown[] <= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'category?': CategoryDTOSchema,
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  etag: 'string',
  'externalReference?': 'string',
  'imageLookupKeys?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'metadata?': MetadataDTOSchema,
  name: 'string',
  'online?': OnlinePropertiesSchema,
  'presentation?': PresentationDTOSchema,
  'taxCode?': 'string',
  'taxExempt?': 'boolean',
  'taxRates?': type('string.uuid[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'unitName?': 'string',
  updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedBy?': 'string.uuid',
  uuid: 'string.uuid',
  'variantOptionDefinitions?': VariantOptionDefinitionsSchema,
  variants: type(type(VariantDTOSchema).array()).and(type('1 <= unknown[] <= 99')),
  'vatPercentage?': 'number',
})

export type ProductResponse = typeof ProductResponseSchema.infer

export const LibraryResponseSchema = type({
  'deletedDiscounts?': type('string.uuid[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'deletedProducts?': type('string.uuid[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'discounts?': type(DiscountResponseSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'fromEventLogUuid?': 'string.uuid',
  'products?': type(ProductResponseSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'untilEventLogUuid?': 'string.uuid',
})

export type LibraryResponse = typeof LibraryResponseSchema.infer

export const OptionSchema = type({ 'name?': 'string', 'values?': 'string[]' })

export type Option = typeof OptionSchema.infer

export const ProductCountResponseSchema = type({
  productCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ProductCountResponse = typeof ProductCountResponseSchema.infer

export const ProductCreateRequestSchema = type({
  'categories?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'category?': CategoryDTOSchema,
  'createWithDefaultTax?': 'boolean',
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  'externalReference?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'imageLookupKeys?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'metadata?': MetadataDTOSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'online?': OnlinePropertiesSchema,
  'presentation?': PresentationDTOSchema,
  'taxCode?': 'string',
  'taxExempt?': 'boolean',
  'taxRates?': type('string.uuid[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'unitName?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  uuid: 'string.uuid',
  'variantOptionDefinitions?': VariantOptionDefinitionsSchema,
  'variants?': type(VariantDTOSchema).array(),
  'vatPercentage?': 'number >= 0 & number <= 100',
})

export type ProductCreateRequest = typeof ProductCreateRequestSchema.infer

export const RenameCategoryRequestSchema = type({
  name: type('string')
    .and(/\S|\S.*\S/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
})

export type RenameCategoryRequest = typeof RenameCategoryRequestSchema.infer

export const SlugResponseSchema = type({ 'productName?': 'string', 'slug?': 'string' })

export type SlugResponse = typeof SlugResponseSchema.infer

export const TaxRateSchema = type({
  'default?': 'boolean',
  label: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
  'percentage?': 'number <= 100',
  uuid: 'string.uuid',
})

export type TaxRate = typeof TaxRateSchema.infer

export const TaxRateProductCountSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'taxRateUuid?': 'string.uuid',
})

export type TaxRateProductCount = typeof TaxRateProductCountSchema.infer

export const TaxRateProductCountResponseSchema = type({
  'counts?': type(TaxRateProductCountSchema).array(),
})

export type TaxRateProductCountResponse = typeof TaxRateProductCountResponseSchema.infer

export const TaxRateUpdateRequestSchema = type({
  'default?': 'boolean',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
  'percentage?': 'number <= 100',
})

export type TaxRateUpdateRequest = typeof TaxRateUpdateRequestSchema.infer

export const TaxRatesCreateRequestSchema = type({
  taxRates: type(type(TaxRateSchema).array()).and(type('0 <= unknown[] <= 15')),
})

export type TaxRatesCreateRequest = typeof TaxRatesCreateRequestSchema.infer

export const TaxRatesResponseSchema = type({ 'taxRates?': type(TaxRateSchema).array() })

export type TaxRatesResponse = typeof TaxRatesResponseSchema.infer

export const TaxSettingsResponseSchema = type({
  'organizationUuid?': 'string.uuid',
  'taxationMode?': "'EXCLUSIVE' | 'INCLUSIVE'",
  'taxationType?': "'NONE' | 'SALES_TAX' | 'VAT'",
})

export type TaxSettingsResponse = typeof TaxSettingsResponseSchema.infer

export const TaxSettingsUpdateRequestSchema = type({ taxationMode: "'EXCLUSIVE' | 'INCLUSIVE'" })

export type TaxSettingsUpdateRequest = typeof TaxSettingsUpdateRequestSchema.infer

export const VariantOptionsResponseSchema = type({ 'options?': type(OptionSchema).array() })

export type VariantOptionsResponse = typeof VariantOptionsResponseSchema.infer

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

export const getOrganizationsOrganizationUuidCategoriesV2Handler = defineHandler({
  param: { '~standard': type({ organizationUuid: 'string.uuid' })['~standard'] },
  response: { '~standard': CategoryResponseSchema['~standard'] },
})

export const postOrganizationsOrganizationUuidCategoriesV2Handler = defineHandler({
  param: { '~standard': type({ organizationUuid: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateCategoriesRequestSchema['~standard'] },
})

export const deleteOrganizationsOrganizationUuidCategoriesV2CategoryUuidHandler = defineHandler({
  param: {
    '~standard': type({ organizationUuid: 'string.uuid', categoryUuid: 'string.uuid' })[
      '~standard'
    ],
  },
})

export const patchOrganizationsOrganizationUuidCategoriesV2CategoryUuidHandler = defineHandler({
  param: {
    '~standard': type({ organizationUuid: 'string.uuid', categoryUuid: 'string.uuid' })[
      '~standard'
    ],
  },
  json: { '~standard': RenameCategoryRequestSchema['~standard'] },
})

export const getOrganizationsOrganizationUuidDiscountsHandler = defineHandler({
  param: { '~standard': type({ organizationUuid: 'string.uuid' })['~standard'] },
  response: { '~standard': type(DiscountResponseSchema).array()['~standard'] },
})

export const postOrganizationsOrganizationUuidDiscountsHandler = defineHandler({
  param: { '~standard': type({ organizationUuid: 'string.uuid' })['~standard'] },
  json: { '~standard': DiscountRequestSchema['~standard'] },
})

export const getOrganizationsOrganizationUuidDiscountsDiscountUuidHandler = defineHandler({
  param: {
    '~standard': type({ organizationUuid: 'string.uuid', discountUuid: 'string.uuid' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': DiscountResponseSchema['~standard'] },
})

export const putOrganizationsOrganizationUuidDiscountsDiscountUuidHandler = defineHandler({
  param: {
    '~standard': type({ organizationUuid: 'string.uuid', discountUuid: 'string.uuid' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
  json: { '~standard': DiscountRequestSchema['~standard'] },
})

export const deleteOrganizationsOrganizationUuidDiscountsDiscountUuidHandler = defineHandler({
  param: {
    '~standard': type({ organizationUuid: 'string.uuid', discountUuid: 'string.uuid' })[
      '~standard'
    ],
  },
})

export const getOrganizationsOrganizationUuidImagesHandler = defineHandler({
  param: { '~standard': type({ organizationUuid: 'string.uuid' })['~standard'] },
  response: { '~standard': LibraryImagesResponseSchema['~standard'] },
})

export const getOrganizationsOrganizationUuidImportStatusHandler = defineHandler({
  param: { '~standard': type({ organizationUuid: 'string.uuid' })['~standard'] },
  response: { '~standard': ImportResponseSchema['~standard'] },
})

export const getOrganizationsOrganizationUuidImportStatusImportUuidHandler = defineHandler({
  param: {
    '~standard': type({ organizationUuid: 'string.uuid', importUuid: 'string.uuid' })['~standard'],
  },
  response: { '~standard': ImportResponseSchema['~standard'] },
})

export const postOrganizationsOrganizationUuidImportV2Handler = defineHandler({
  param: { '~standard': type({ organizationUuid: 'string.uuid' })['~standard'] },
  json: { '~standard': BulkImportRequestSchema['~standard'] },
  response: { '~standard': ImportResponseSchema['~standard'] },
})

export const getOrganizationsOrganizationUuidLibraryHandler = defineHandler({
  param: { '~standard': type({ organizationUuid: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'eventLogUuid?': 'string.uuid',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
        ),
      'offset?': 'string',
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': LibraryResponseSchema['~standard'] },
})

export const getOrganizationsOrganizationUuidProductsHandler = defineHandler({
  param: { '~standard': type({ organizationUuid: 'string.uuid' })['~standard'] },
  response: { '~standard': type(ProductResponseSchema).array()['~standard'] },
})

export const postOrganizationsOrganizationUuidProductsHandler = defineHandler({
  param: { '~standard': type({ organizationUuid: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'returnEntity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ProductCreateRequestSchema['~standard'] },
  response: { '~standard': ProductResponseSchema['~standard'] },
})

export const deleteOrganizationsOrganizationUuidProductsHandler = defineHandler({
  param: { '~standard': type({ organizationUuid: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      uuid: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
    })['~standard'],
  },
})

export const postOrganizationsOrganizationUuidProductsOnlineSlugHandler = defineHandler({
  param: { '~standard': type({ organizationUuid: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateSlugRequestSchema['~standard'] },
  response: { '~standard': SlugResponseSchema['~standard'] },
})

export const getOrganizationsOrganizationUuidProductsOptionsHandler = defineHandler({
  param: { '~standard': type({ organizationUuid: 'string.uuid' })['~standard'] },
  response: { '~standard': type(VariantOptionsResponseSchema).array()['~standard'] },
})

export const getOrganizationsOrganizationUuidProductsV2Handler = defineHandler({
  param: { '~standard': type({ organizationUuid: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'sort?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(ProductResponseSchema).array()['~standard'] },
})

export const getOrganizationsOrganizationUuidProductsV2CountHandler = defineHandler({
  param: { '~standard': type({ organizationUuid: 'string.uuid' })['~standard'] },
  response: { '~standard': type(ProductCountResponseSchema).array()['~standard'] },
})

export const putOrganizationsOrganizationUuidProductsV2ProductUuidHandler = defineHandler({
  param: {
    '~standard': type({ organizationUuid: 'string.uuid', productUuid: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
  json: { '~standard': FullProductUpdateRequestSchema['~standard'] },
})

export const getOrganizationsOrganizationUuidProductsProductUuidHandler = defineHandler({
  param: {
    '~standard': type({ organizationUuid: 'string.uuid', productUuid: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': ProductResponseSchema['~standard'] },
})

export const deleteOrganizationsOrganizationUuidProductsProductUuidHandler = defineHandler({
  param: {
    '~standard': type({ organizationUuid: 'string.uuid', productUuid: 'string.uuid' })['~standard'],
  },
})

export const getV1TaxesHandler = defineHandler({
  response: { '~standard': type(TaxRatesResponseSchema).array()['~standard'] },
})

export const postV1TaxesHandler = defineHandler({
  json: { '~standard': TaxRatesCreateRequestSchema['~standard'] },
  response: { '~standard': TaxRatesResponseSchema['~standard'] },
})

export const getV1TaxesCountHandler = defineHandler({
  response: { '~standard': TaxRateProductCountResponseSchema['~standard'] },
})

export const getV1TaxesSettingsHandler = defineHandler({
  response: { '~standard': TaxSettingsResponseSchema['~standard'] },
})

export const putV1TaxesSettingsHandler = defineHandler({
  json: { '~standard': TaxSettingsUpdateRequestSchema['~standard'] },
  response: { '~standard': TaxSettingsResponseSchema['~standard'] },
})

export const getV1TaxesTaxRateUuidHandler = defineHandler({
  param: { '~standard': type({ taxRateUuid: 'string.uuid' })['~standard'] },
  response: { '~standard': TaxRateSchema['~standard'] },
})

export const putV1TaxesTaxRateUuidHandler = defineHandler({
  param: { '~standard': type({ taxRateUuid: 'string.uuid' })['~standard'] },
  json: { '~standard': TaxRateUpdateRequestSchema['~standard'] },
  response: { '~standard': TaxRateSchema['~standard'] },
})

export const deleteV1TaxesTaxRateUuidHandler = defineHandler({
  param: { '~standard': type({ taxRateUuid: 'string.uuid' })['~standard'] },
})
