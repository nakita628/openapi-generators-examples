import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CategoryDTOSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
  uuid: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type CategoryDTO = v.InferOutput<typeof CategoryDTOSchema>

export const SourceDTOSchema = v.partial(v.object({ external: v.boolean(), name: v.string() }))

export type SourceDTO = v.InferOutput<typeof SourceDTOSchema>

export const MetadataDTOSchema = v.object({
  inPos: v.boolean(),
  source: v.optional(SourceDTOSchema),
})

export type MetadataDTO = v.InferOutput<typeof MetadataDTOSchema>

export const PresentationSchema = v.partial(
  v.object({
    additionalImageUrls: v.pipe(
      v.array(v.pipe(v.string(), v.url())),
      v.minLength(0),
      v.maxLength(25),
    ),
    displayImageUrl: v.pipe(v.string(), v.url()),
    mediaUrls: v.pipe(v.array(v.pipe(v.string(), v.url())), v.minLength(0), v.maxLength(8)),
  }),
)

export type Presentation = v.InferOutput<typeof PresentationSchema>

export const SearchEngineOptimizationSchema = v.partial(
  v.object({
    metaDescription: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(320)),
    slug: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    title: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  }),
)

export type SearchEngineOptimization = v.InferOutput<typeof SearchEngineOptimizationSchema>

export const WeightSchema = v.object({
  unit: v.picklist(['kg', 'g', 'oz', 'lb']),
  weight: v.pipe(v.number(), v.minValue(0)),
})

export type Weight = v.InferOutput<typeof WeightSchema>

export const ShippingSchema = v.partial(
  v.object({
    shippingPricingModel: v.picklist(['FREE', 'STANDARD']),
    weight: WeightSchema,
    weightInGrams: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
      v.maxValue(2147483647n),
    ),
  }),
)

export type Shipping = v.InferOutput<typeof ShippingSchema>

export const OnlinePropertiesSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(3500))),
  presentation: v.optional(PresentationSchema),
  seo: v.optional(SearchEngineOptimizationSchema),
  shipping: v.optional(ShippingSchema),
  status: v.picklist(['ACTIVE', 'HIDDEN']),
  title: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))),
})

export type OnlineProperties = v.InferOutput<typeof OnlinePropertiesSchema>

export const PresentationDTOSchema = v.partial(
  v.object({ backgroundColor: v.string(), imageUrl: v.string(), textColor: v.string() }),
)

export type PresentationDTO = v.InferOutput<typeof PresentationDTOSchema>

export const VariantOptionPropertiesSchema = v.object({
  imageUrl: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
  value: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
})

export type VariantOptionProperties = v.InferOutput<typeof VariantOptionPropertiesSchema>

export const VariantOptionDefinitionSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
  properties: v.pipe(v.array(VariantOptionPropertiesSchema), v.minLength(1), v.maxLength(99)),
})

export type VariantOptionDefinition = v.InferOutput<typeof VariantOptionDefinitionSchema>

export const VariantOptionDefinitionsSchema = v.object({
  definitions: v.pipe(v.array(VariantOptionDefinitionSchema), v.minLength(1), v.maxLength(3)),
})

export type VariantOptionDefinitions = v.InferOutput<typeof VariantOptionDefinitionsSchema>

export const PriceSchema = v.object({
  amount: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
    v.minValue(0n),
  ),
  currencyId: v.picklist([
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
  ]),
})

export type Price = v.InferOutput<typeof PriceSchema>

export const VariantOptionSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
  value: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
})

export type VariantOption = v.InferOutput<typeof VariantOptionSchema>

export const VariantDTOSchema = v.object({
  barcode: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))),
  costPrice: v.optional(PriceSchema),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
  name: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))),
  options: v.optional(v.pipe(v.array(VariantOptionSchema), v.minLength(1), v.maxLength(99))),
  presentation: v.optional(PresentationDTOSchema),
  price: v.optional(PriceSchema),
  sku: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64))),
  uuid: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  vatPercentage: v.optional(
    v.pipe(v.pipe(v.number(), v.minValue(0), v.maxValue(100)), v.metadata({ deprecated: true })),
  ),
})

export type VariantDTO = v.InferOutput<typeof VariantDTOSchema>

export const FullProductUpdateRequestSchema = v.object({
  categories: v.optional(
    v.pipe(
      v.array(v.string()),
      v.minLength(0),
      v.maxLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  category: v.optional(CategoryDTOSchema),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
  externalReference: v.optional(v.string()),
  imageLookupKeys: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  metadata: v.optional(MetadataDTOSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  online: v.optional(OnlinePropertiesSchema),
  presentation: v.optional(PresentationDTOSchema),
  taxCode: v.optional(v.string()),
  taxExempt: v.optional(v.boolean()),
  taxRates: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  unitName: v.optional(v.string()),
  uuid: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  variantOptionDefinitions: v.optional(VariantOptionDefinitionsSchema),
  variants: v.optional(v.array(VariantDTOSchema)),
  vatPercentage: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(100))),
})

export type FullProductUpdateRequest = v.InferOutput<typeof FullProductUpdateRequestSchema>

export const BulkImportRequestSchema = v.object({
  products: v.array(FullProductUpdateRequestSchema),
})

export type BulkImportRequest = v.InferOutput<typeof BulkImportRequestSchema>

export const CategoryResponseSchema = v.object({ categories: v.array(CategoryDTOSchema) })

export type CategoryResponse = v.InferOutput<typeof CategoryResponseSchema>

export const ConstraintViolationSchema = v.partial(
  v.object({
    constraintType: v.picklist([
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
    ]),
    developerMessage: v.string(),
    expected: v.string(),
    propertyName: v.string(),
    value: v.string(),
  }),
)

export type ConstraintViolation = v.InferOutput<typeof ConstraintViolationSchema>

export const CreateCategoriesRequestSchema = v.object({ categories: v.array(CategoryDTOSchema) })

export type CreateCategoriesRequest = v.InferOutput<typeof CreateCategoriesRequestSchema>

export const CreateSlugRequestSchema = v.object({
  productName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
})

export type CreateSlugRequest = v.InferOutput<typeof CreateSlugRequestSchema>

export const DiscountRequestSchema = v.object({
  amount: v.optional(PriceSchema),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))),
  externalReference: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))),
  imageLookupKeys: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64))),
  percentage: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(100))),
  uuid: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DiscountRequest = v.InferOutput<typeof DiscountRequestSchema>

export const DiscountResponseSchema = v.object({
  amount: v.optional(PriceSchema),
  created: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  description: v.optional(v.string()),
  etag: v.string(),
  externalReference: v.optional(v.string()),
  imageLookupKeys: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  name: v.string(),
  percentage: v.optional(v.number()),
  updated: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedBy: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  uuid: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DiscountResponse = v.InferOutput<typeof DiscountResponseSchema>

export const ErrorResponseSchema = v.partial(
  v.object({
    developerMessage: v.string(),
    errorType: v.string(),
    violations: v.pipe(
      v.array(ConstraintViolationSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const ImportResponseSchema = v.partial(
  v.object({
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    errorMessage: v.string(),
    finished: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    items: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    state: v.picklist(['IMPORTING', 'FINISHED_SUCCESS', 'FINISHED_FAILED']),
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type ImportResponse = v.InferOutput<typeof ImportResponseSchema>

export const LibraryImagesResponseSchema = v.partial(v.object({ imageUrls: v.array(v.string()) }))

export type LibraryImagesResponse = v.InferOutput<typeof LibraryImagesResponseSchema>

export const ProductResponseSchema = v.object({
  categories: v.optional(
    v.pipe(
      v.array(v.string()),
      v.minLength(0),
      v.maxLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  category: v.optional(CategoryDTOSchema),
  created: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  description: v.optional(v.string()),
  etag: v.string(),
  externalReference: v.optional(v.string()),
  imageLookupKeys: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  metadata: v.optional(MetadataDTOSchema),
  name: v.string(),
  online: v.optional(OnlinePropertiesSchema),
  presentation: v.optional(PresentationDTOSchema),
  taxCode: v.optional(v.string()),
  taxExempt: v.optional(v.boolean()),
  taxRates: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  unitName: v.optional(v.string()),
  updated: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedBy: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  uuid: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  variantOptionDefinitions: v.optional(VariantOptionDefinitionsSchema),
  variants: v.pipe(v.array(VariantDTOSchema), v.minLength(1), v.maxLength(99)),
  vatPercentage: v.optional(v.number()),
})

export type ProductResponse = v.InferOutput<typeof ProductResponseSchema>

export const LibraryResponseSchema = v.partial(
  v.object({
    deletedDiscounts: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
    deletedProducts: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
    discounts: v.pipe(
      v.array(DiscountResponseSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
    fromEventLogUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    products: v.pipe(
      v.array(ProductResponseSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
    untilEventLogUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type LibraryResponse = v.InferOutput<typeof LibraryResponseSchema>

export const OptionSchema = v.partial(v.object({ name: v.string(), values: v.array(v.string()) }))

export type Option = v.InferOutput<typeof OptionSchema>

export const ProductCountResponseSchema = v.object({
  productCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type ProductCountResponse = v.InferOutput<typeof ProductCountResponseSchema>

export const ProductCreateRequestSchema = v.object({
  categories: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  category: v.optional(CategoryDTOSchema),
  createWithDefaultTax: v.optional(v.boolean()),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
  externalReference: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))),
  imageLookupKeys: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  metadata: v.optional(MetadataDTOSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  online: v.optional(OnlinePropertiesSchema),
  presentation: v.optional(PresentationDTOSchema),
  taxCode: v.optional(v.string()),
  taxExempt: v.optional(v.boolean()),
  taxRates: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  unitName: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(32))),
  uuid: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  variantOptionDefinitions: v.optional(VariantOptionDefinitionsSchema),
  variants: v.optional(v.array(VariantDTOSchema)),
  vatPercentage: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(100))),
})

export type ProductCreateRequest = v.InferOutput<typeof ProductCreateRequestSchema>

export const RenameCategoryRequestSchema = v.object({
  name: v.pipe(v.string(), v.regex(/\S|\S.*\S/), v.minCodePoints(1), v.maxCodePoints(100)),
})

export type RenameCategoryRequest = v.InferOutput<typeof RenameCategoryRequestSchema>

export const SlugResponseSchema = v.partial(v.object({ productName: v.string(), slug: v.string() }))

export type SlugResponse = v.InferOutput<typeof SlugResponseSchema>

export const TaxRateSchema = v.object({
  default: v.optional(v.boolean()),
  label: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
  percentage: v.optional(v.pipe(v.number(), v.maxValue(100))),
  uuid: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type TaxRate = v.InferOutput<typeof TaxRateSchema>

export const TaxRateProductCountSchema = v.partial(
  v.object({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    taxRateUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type TaxRateProductCount = v.InferOutput<typeof TaxRateProductCountSchema>

export const TaxRateProductCountResponseSchema = v.partial(
  v.object({ counts: v.array(TaxRateProductCountSchema) }),
)

export type TaxRateProductCountResponse = v.InferOutput<typeof TaxRateProductCountResponseSchema>

export const TaxRateUpdateRequestSchema = v.partial(
  v.object({
    default: v.boolean(),
    label: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
    percentage: v.pipe(v.number(), v.maxValue(100)),
  }),
)

export type TaxRateUpdateRequest = v.InferOutput<typeof TaxRateUpdateRequestSchema>

export const TaxRatesCreateRequestSchema = v.object({
  taxRates: v.pipe(v.array(TaxRateSchema), v.minLength(0), v.maxLength(15)),
})

export type TaxRatesCreateRequest = v.InferOutput<typeof TaxRatesCreateRequestSchema>

export const TaxRatesResponseSchema = v.partial(v.object({ taxRates: v.array(TaxRateSchema) }))

export type TaxRatesResponse = v.InferOutput<typeof TaxRatesResponseSchema>

export const TaxSettingsResponseSchema = v.partial(
  v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    taxationMode: v.picklist(['EXCLUSIVE', 'INCLUSIVE']),
    taxationType: v.picklist(['NONE', 'SALES_TAX', 'VAT']),
  }),
)

export type TaxSettingsResponse = v.InferOutput<typeof TaxSettingsResponseSchema>

export const TaxSettingsUpdateRequestSchema = v.object({
  taxationMode: v.picklist(['EXCLUSIVE', 'INCLUSIVE']),
})

export type TaxSettingsUpdateRequest = v.InferOutput<typeof TaxSettingsUpdateRequestSchema>

export const VariantOptionsResponseSchema = v.partial(v.object({ options: v.array(OptionSchema) }))

export type VariantOptionsResponse = v.InferOutput<typeof VariantOptionsResponseSchema>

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
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CategoryResponseSchema,
})

export const postOrganizationsOrganizationUuidCategoriesV2Handler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateCategoriesRequestSchema,
})

export const deleteOrganizationsOrganizationUuidCategoriesV2CategoryUuidHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    categoryUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchOrganizationsOrganizationUuidCategoriesV2CategoryUuidHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    categoryUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: RenameCategoryRequestSchema,
})

export const getOrganizationsOrganizationUuidDiscountsHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(DiscountResponseSchema),
})

export const postOrganizationsOrganizationUuidDiscountsHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: DiscountRequestSchema,
})

export const getOrganizationsOrganizationUuidDiscountsDiscountUuidHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    discountUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: DiscountResponseSchema,
})

export const putOrganizationsOrganizationUuidDiscountsDiscountUuidHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    discountUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'if-match': v.string() })),
  json: DiscountRequestSchema,
})

export const deleteOrganizationsOrganizationUuidDiscountsDiscountUuidHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    discountUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getOrganizationsOrganizationUuidImagesHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: LibraryImagesResponseSchema,
})

export const getOrganizationsOrganizationUuidImportStatusHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ImportResponseSchema,
})

export const getOrganizationsOrganizationUuidImportStatusImportUuidHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    importUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ImportResponseSchema,
})

export const postOrganizationsOrganizationUuidImportV2Handler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: BulkImportRequestSchema,
  response: ImportResponseSchema,
})

export const getOrganizationsOrganizationUuidLibraryHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    eventLogUuid: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(500),
        ),
        '500',
      ),
      v.metadata({ default: 500 }),
    ),
    offset: v.optional(v.string()),
    all: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: LibraryResponseSchema,
})

export const getOrganizationsOrganizationUuidProductsHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(ProductResponseSchema),
})

export const postOrganizationsOrganizationUuidProductsHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    returnEntity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ProductCreateRequestSchema,
  response: ProductResponseSchema,
})

export const deleteOrganizationsOrganizationUuidProductsHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    uuid: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
  }),
})

export const postOrganizationsOrganizationUuidProductsOnlineSlugHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateSlugRequestSchema,
  response: SlugResponseSchema,
})

export const getOrganizationsOrganizationUuidProductsOptionsHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(VariantOptionsResponseSchema),
})

export const getOrganizationsOrganizationUuidProductsV2Handler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      sort: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(ProductResponseSchema),
})

export const getOrganizationsOrganizationUuidProductsV2CountHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(ProductCountResponseSchema),
})

export const putOrganizationsOrganizationUuidProductsV2ProductUuidHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    productUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'if-match': v.string() })),
  json: FullProductUpdateRequestSchema,
})

export const getOrganizationsOrganizationUuidProductsProductUuidHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    productUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: ProductResponseSchema,
})

export const deleteOrganizationsOrganizationUuidProductsProductUuidHandler = defineHandler({
  param: v.object({
    organizationUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    productUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getV1TaxesHandler = defineHandler({ response: v.array(TaxRatesResponseSchema) })

export const postV1TaxesHandler = defineHandler({
  json: TaxRatesCreateRequestSchema,
  response: TaxRatesResponseSchema,
})

export const getV1TaxesCountHandler = defineHandler({ response: TaxRateProductCountResponseSchema })

export const getV1TaxesSettingsHandler = defineHandler({ response: TaxSettingsResponseSchema })

export const putV1TaxesSettingsHandler = defineHandler({
  json: TaxSettingsUpdateRequestSchema,
  response: TaxSettingsResponseSchema,
})

export const getV1TaxesTaxRateUuidHandler = defineHandler({
  param: v.object({
    taxRateUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: TaxRateSchema,
})

export const putV1TaxesTaxRateUuidHandler = defineHandler({
  param: v.object({
    taxRateUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: TaxRateUpdateRequestSchema,
  response: TaxRateSchema,
})

export const deleteV1TaxesTaxRateUuidHandler = defineHandler({
  param: v.object({
    taxRateUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})
