import * as v from 'valibot'

export const CategoryDTOSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.metadata({ ref: 'CategoryDTO' }),
)

export type CategoryDTO = v.InferOutput<typeof CategoryDTOSchema>

export const SourceDTOSchema = v.pipe(
  v.partial(v.object({ external: v.boolean(), name: v.string() })),
  v.metadata({ ref: 'SourceDTO' }),
)

export type SourceDTO = v.InferOutput<typeof SourceDTOSchema>

export const MetadataDTOSchema = v.pipe(
  v.object({ inPos: v.boolean(), source: v.optional(SourceDTOSchema) }),
  v.metadata({ ref: 'MetadataDTO' }),
)

export type MetadataDTO = v.InferOutput<typeof MetadataDTOSchema>

export const PresentationSchema = v.pipe(
  v.partial(
    v.object({
      additionalImageUrls: v.pipe(
        v.array(v.pipe(v.string(), v.url())),
        v.minLength(0),
        v.maxLength(25),
      ),
      displayImageUrl: v.pipe(v.string(), v.url()),
      mediaUrls: v.pipe(v.array(v.pipe(v.string(), v.url())), v.minLength(0), v.maxLength(8)),
    }),
  ),
  v.metadata({ ref: 'Presentation' }),
)

export type Presentation = v.InferOutput<typeof PresentationSchema>

export const SearchEngineOptimizationSchema = v.pipe(
  v.partial(
    v.object({
      metaDescription: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(320)),
      slug: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      title: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
    }),
  ),
  v.metadata({ ref: 'SearchEngineOptimization' }),
)

export type SearchEngineOptimization = v.InferOutput<typeof SearchEngineOptimizationSchema>

export const WeightSchema = v.pipe(
  v.object({
    unit: v.picklist(['kg', 'g', 'oz', 'lb']),
    weight: v.pipe(v.number(), v.minValue(0)),
  }),
  v.metadata({ ref: 'Weight' }),
)

export type Weight = v.InferOutput<typeof WeightSchema>

export const ShippingSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Shipping' }),
)

export type Shipping = v.InferOutput<typeof ShippingSchema>

export const OnlinePropertiesSchema = v.pipe(
  v.object({
    description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(3500))),
    presentation: v.optional(PresentationSchema),
    seo: v.optional(SearchEngineOptimizationSchema),
    shipping: v.optional(ShippingSchema),
    status: v.picklist(['ACTIVE', 'HIDDEN']),
    title: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))),
  }),
  v.metadata({ ref: 'OnlineProperties' }),
)

export type OnlineProperties = v.InferOutput<typeof OnlinePropertiesSchema>

export const PresentationDTOSchema = v.pipe(
  v.partial(v.object({ backgroundColor: v.string(), imageUrl: v.string(), textColor: v.string() })),
  v.metadata({ ref: 'PresentationDTO' }),
)

export type PresentationDTO = v.InferOutput<typeof PresentationDTOSchema>

export const VariantOptionPropertiesSchema = v.pipe(
  v.object({
    imageUrl: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
    value: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  }),
  v.metadata({ ref: 'VariantOptionProperties' }),
)

export type VariantOptionProperties = v.InferOutput<typeof VariantOptionPropertiesSchema>

export const VariantOptionDefinitionSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
    properties: v.pipe(v.array(VariantOptionPropertiesSchema), v.minLength(1), v.maxLength(99)),
  }),
  v.metadata({ ref: 'VariantOptionDefinition' }),
)

export type VariantOptionDefinition = v.InferOutput<typeof VariantOptionDefinitionSchema>

export const VariantOptionDefinitionsSchema = v.pipe(
  v.object({
    definitions: v.pipe(v.array(VariantOptionDefinitionSchema), v.minLength(1), v.maxLength(3)),
  }),
  v.metadata({ ref: 'VariantOptionDefinitions' }),
)

export type VariantOptionDefinitions = v.InferOutput<typeof VariantOptionDefinitionsSchema>

export const PriceSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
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
  }),
  v.metadata({ ref: 'Price' }),
)

export type Price = v.InferOutput<typeof PriceSchema>

export const VariantOptionSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
    value: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  }),
  v.metadata({ ref: 'VariantOption' }),
)

export type VariantOption = v.InferOutput<typeof VariantOptionSchema>

export const VariantDTOSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'VariantDTO' }),
)

export type VariantDTO = v.InferOutput<typeof VariantDTOSchema>

export const FullProductUpdateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'FullProductUpdateRequest' }),
)

export type FullProductUpdateRequest = v.InferOutput<typeof FullProductUpdateRequestSchema>

export const BulkImportRequestSchema = v.pipe(
  v.object({ products: v.array(FullProductUpdateRequestSchema) }),
  v.metadata({ ref: 'BulkImportRequest' }),
)

export type BulkImportRequest = v.InferOutput<typeof BulkImportRequestSchema>

export const CategoryResponseSchema = v.pipe(
  v.object({ categories: v.array(CategoryDTOSchema) }),
  v.metadata({ ref: 'CategoryResponse' }),
)

export type CategoryResponse = v.InferOutput<typeof CategoryResponseSchema>

export const ConstraintViolationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ConstraintViolation' }),
)

export type ConstraintViolation = v.InferOutput<typeof ConstraintViolationSchema>

export const CreateCategoriesRequestSchema = v.pipe(
  v.object({ categories: v.array(CategoryDTOSchema) }),
  v.metadata({ ref: 'CreateCategoriesRequest' }),
)

export type CreateCategoriesRequest = v.InferOutput<typeof CreateCategoriesRequestSchema>

export const CreateSlugRequestSchema = v.pipe(
  v.object({ productName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)) }),
  v.metadata({ ref: 'CreateSlugRequest' }),
)

export type CreateSlugRequest = v.InferOutput<typeof CreateSlugRequestSchema>

export const DiscountRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DiscountRequest' }),
)

export type DiscountRequest = v.InferOutput<typeof DiscountRequestSchema>

export const DiscountResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DiscountResponse' }),
)

export type DiscountResponse = v.InferOutput<typeof DiscountResponseSchema>

export const ErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      developerMessage: v.string(),
      errorType: v.string(),
      violations: v.pipe(
        v.array(ConstraintViolationSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const ImportResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ImportResponse' }),
)

export type ImportResponse = v.InferOutput<typeof ImportResponseSchema>

export const LibraryImagesResponseSchema = v.pipe(
  v.partial(v.object({ imageUrls: v.array(v.string()) })),
  v.metadata({ ref: 'LibraryImagesResponse' }),
)

export type LibraryImagesResponse = v.InferOutput<typeof LibraryImagesResponseSchema>

export const ProductResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ProductResponse' }),
)

export type ProductResponse = v.InferOutput<typeof ProductResponseSchema>

export const LibraryResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LibraryResponse' }),
)

export type LibraryResponse = v.InferOutput<typeof LibraryResponseSchema>

export const OptionSchema = v.pipe(
  v.partial(v.object({ name: v.string(), values: v.array(v.string()) })),
  v.metadata({ ref: 'Option' }),
)

export type Option = v.InferOutput<typeof OptionSchema>

export const ProductCountResponseSchema = v.pipe(
  v.object({
    productCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ ref: 'ProductCountResponse' }),
)

export type ProductCountResponse = v.InferOutput<typeof ProductCountResponseSchema>

export const ProductCreateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ProductCreateRequest' }),
)

export type ProductCreateRequest = v.InferOutput<typeof ProductCreateRequestSchema>

export const RenameCategoryRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.regex(/\S|\S.*\S/), v.minCodePoints(1), v.maxCodePoints(100)),
  }),
  v.metadata({ ref: 'RenameCategoryRequest' }),
)

export type RenameCategoryRequest = v.InferOutput<typeof RenameCategoryRequestSchema>

export const SlugResponseSchema = v.pipe(
  v.partial(v.object({ productName: v.string(), slug: v.string() })),
  v.metadata({ ref: 'SlugResponse' }),
)

export type SlugResponse = v.InferOutput<typeof SlugResponseSchema>

export const TaxRateSchema = v.pipe(
  v.object({
    default: v.optional(v.boolean()),
    label: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
    percentage: v.optional(v.pipe(v.number(), v.maxValue(100))),
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.metadata({ ref: 'TaxRate' }),
)

export type TaxRate = v.InferOutput<typeof TaxRateSchema>

export const TaxRateProductCountSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      taxRateUuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TaxRateProductCount' }),
)

export type TaxRateProductCount = v.InferOutput<typeof TaxRateProductCountSchema>

export const TaxRateProductCountResponseSchema = v.pipe(
  v.partial(v.object({ counts: v.array(TaxRateProductCountSchema) })),
  v.metadata({ ref: 'TaxRateProductCountResponse' }),
)

export type TaxRateProductCountResponse = v.InferOutput<typeof TaxRateProductCountResponseSchema>

export const TaxRateUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      default: v.boolean(),
      label: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
      percentage: v.pipe(v.number(), v.maxValue(100)),
    }),
  ),
  v.metadata({ ref: 'TaxRateUpdateRequest' }),
)

export type TaxRateUpdateRequest = v.InferOutput<typeof TaxRateUpdateRequestSchema>

export const TaxRatesCreateRequestSchema = v.pipe(
  v.object({ taxRates: v.pipe(v.array(TaxRateSchema), v.minLength(0), v.maxLength(15)) }),
  v.metadata({ ref: 'TaxRatesCreateRequest' }),
)

export type TaxRatesCreateRequest = v.InferOutput<typeof TaxRatesCreateRequestSchema>

export const TaxRatesResponseSchema = v.pipe(
  v.partial(v.object({ taxRates: v.array(TaxRateSchema) })),
  v.metadata({ ref: 'TaxRatesResponse' }),
)

export type TaxRatesResponse = v.InferOutput<typeof TaxRatesResponseSchema>

export const TaxSettingsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TaxSettingsResponse' }),
)

export type TaxSettingsResponse = v.InferOutput<typeof TaxSettingsResponseSchema>

export const TaxSettingsUpdateRequestSchema = v.pipe(
  v.object({ taxationMode: v.picklist(['EXCLUSIVE', 'INCLUSIVE']) }),
  v.metadata({ ref: 'TaxSettingsUpdateRequest' }),
)

export type TaxSettingsUpdateRequest = v.InferOutput<typeof TaxSettingsUpdateRequestSchema>

export const VariantOptionsResponseSchema = v.pipe(
  v.partial(v.object({ options: v.array(OptionSchema) })),
  v.metadata({ ref: 'VariantOptionsResponse' }),
)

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
