import { Schema, SchemaTransformation } from 'effect'

export const CategoryDTOSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  uuid: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'CategoryDTO' })

export type CategoryDTO = Schema.Schema.Type<typeof CategoryDTOSchema>

export const SourceDTOSchema = Schema.Struct({
  external: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SourceDTO' })

export type SourceDTO = Schema.Schema.Type<typeof SourceDTOSchema>

export const MetadataDTOSchema = Schema.Struct({
  inPos: Schema.Boolean,
  source: Schema.optionalKey(SourceDTOSchema),
}).annotate({ identifier: 'MetadataDTO' })

export type MetadataDTO = Schema.Schema.Type<typeof MetadataDTOSchema>

export const PresentationSchema = Schema.Struct({
  additionalImageUrls: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(25),
    ),
  ),
  displayImageUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  mediaUrls: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(8),
    ),
  ),
}).annotate({ identifier: 'Presentation' })

export type Presentation = Schema.Schema.Type<typeof PresentationSchema>

export const SearchEngineOptimizationSchema = Schema.Struct({
  metaDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 320, {
        expected: 'a string of at most 320 characters',
      }),
    ),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
}).annotate({ identifier: 'SearchEngineOptimization' })

export type SearchEngineOptimization = Schema.Schema.Type<typeof SearchEngineOptimizationSchema>

export const WeightSchema = Schema.Struct({
  unit: Schema.Literals(['kg', 'g', 'oz', 'lb']),
  weight: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
}).annotate({ identifier: 'Weight' })

export type Weight = Schema.Schema.Type<typeof WeightSchema>

export const ShippingSchema = Schema.Struct({
  shippingPricingModel: Schema.optionalKey(Schema.Literals(['FREE', 'STANDARD'])),
  weight: Schema.optionalKey(WeightSchema),
  weightInGrams: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
        Schema.isLessThanOrEqualToBigInt(2147483647n),
      ),
  ),
}).annotate({ identifier: 'Shipping' })

export type Shipping = Schema.Schema.Type<typeof ShippingSchema>

export const OnlinePropertiesSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 3500, {
        expected: 'a string of at most 3500 characters',
      }),
    ),
  ),
  presentation: Schema.optionalKey(PresentationSchema),
  seo: Schema.optionalKey(SearchEngineOptimizationSchema),
  shipping: Schema.optionalKey(ShippingSchema),
  status: Schema.Literals(['ACTIVE', 'HIDDEN']),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
}).annotate({ identifier: 'OnlineProperties' })

export type OnlineProperties = Schema.Schema.Type<typeof OnlinePropertiesSchema>

export const PresentationDTOSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(Schema.String),
  imageUrl: Schema.optionalKey(Schema.String),
  textColor: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PresentationDTO' })

export type PresentationDTO = Schema.Schema.Type<typeof PresentationDTOSchema>

export const VariantOptionPropertiesSchema = Schema.Struct({
  imageUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  value: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
}).annotate({ identifier: 'VariantOptionProperties' })

export type VariantOptionProperties = Schema.Schema.Type<typeof VariantOptionPropertiesSchema>

export const VariantOptionDefinitionSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ),
  properties: Schema.Array(VariantOptionPropertiesSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(99),
  ),
}).annotate({ identifier: 'VariantOptionDefinition' })

export type VariantOptionDefinition = Schema.Schema.Type<typeof VariantOptionDefinitionSchema>

export const VariantOptionDefinitionsSchema = Schema.Struct({
  definitions: Schema.Array(VariantOptionDefinitionSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(3),
  ),
}).annotate({ identifier: 'VariantOptionDefinitions' })

export type VariantOptionDefinitions = Schema.Schema.Type<typeof VariantOptionDefinitionsSchema>

export const PriceSchema = Schema.Struct({
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  currencyId: Schema.Literals([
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
}).annotate({ identifier: 'Price' })

export type Price = Schema.Schema.Type<typeof PriceSchema>

export const VariantOptionSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ),
  value: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
}).annotate({ identifier: 'VariantOption' })

export type VariantOption = Schema.Schema.Type<typeof VariantOptionSchema>

export const VariantDTOSchema = Schema.Struct({
  barcode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  costPrice: Schema.optionalKey(PriceSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  options: Schema.optionalKey(
    Schema.Array(VariantOptionSchema).check(Schema.isMinLength(1), Schema.isMaxLength(99)),
  ),
  presentation: Schema.optionalKey(PresentationDTOSchema),
  price: Schema.optionalKey(PriceSchema),
  sku: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  uuid: Schema.String.check(Schema.isUUID()),
  vatPercentage: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)).annotate(
      { jsonSchemaDeprecated: true },
    ),
  ),
}).annotate({ identifier: 'VariantDTO' })

export type VariantDTO = Schema.Schema.Type<typeof VariantDTOSchema>

export const FullProductUpdateRequestSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
      Schema.isUnique(),
    ),
  ),
  category: Schema.optionalKey(CategoryDTOSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ),
  externalReference: Schema.optionalKey(Schema.String),
  imageLookupKeys: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  metadata: Schema.optionalKey(MetadataDTOSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
  online: Schema.optionalKey(OnlinePropertiesSchema),
  presentation: Schema.optionalKey(PresentationDTOSchema),
  taxCode: Schema.optionalKey(Schema.String),
  taxExempt: Schema.optionalKey(Schema.Boolean),
  taxRates: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
  ),
  unitName: Schema.optionalKey(Schema.String),
  uuid: Schema.String.check(Schema.isUUID()),
  variantOptionDefinitions: Schema.optionalKey(VariantOptionDefinitionsSchema),
  variants: Schema.optionalKey(Schema.Array(VariantDTOSchema)),
  vatPercentage: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
  ),
}).annotate({ identifier: 'FullProductUpdateRequest' })

export type FullProductUpdateRequest = Schema.Schema.Type<typeof FullProductUpdateRequestSchema>

export const BulkImportRequestSchema = Schema.Struct({
  products: Schema.Array(FullProductUpdateRequestSchema),
}).annotate({ identifier: 'BulkImportRequest' })

export type BulkImportRequest = Schema.Schema.Type<typeof BulkImportRequestSchema>

export const CategoryResponseSchema = Schema.Struct({
  categories: Schema.Array(CategoryDTOSchema),
}).annotate({ identifier: 'CategoryResponse' })

export type CategoryResponse = Schema.Schema.Type<typeof CategoryResponseSchema>

export const ConstraintViolationSchema = Schema.Struct({
  constraintType: Schema.optionalKey(
    Schema.Literals([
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
  ),
  developerMessage: Schema.optionalKey(Schema.String),
  expected: Schema.optionalKey(Schema.String),
  propertyName: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConstraintViolation' })

export type ConstraintViolation = Schema.Schema.Type<typeof ConstraintViolationSchema>

export const CreateCategoriesRequestSchema = Schema.Struct({
  categories: Schema.Array(CategoryDTOSchema),
}).annotate({ identifier: 'CreateCategoriesRequest' })

export type CreateCategoriesRequest = Schema.Schema.Type<typeof CreateCategoriesRequestSchema>

export const CreateSlugRequestSchema = Schema.Struct({
  productName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
}).annotate({ identifier: 'CreateSlugRequest' })

export type CreateSlugRequest = Schema.Schema.Type<typeof CreateSlugRequestSchema>

export const DiscountRequestSchema = Schema.Struct({
  amount: Schema.optionalKey(PriceSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  externalReference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  imageLookupKeys: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  percentage: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
  ),
  uuid: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'DiscountRequest' })

export type DiscountRequest = Schema.Schema.Type<typeof DiscountRequestSchema>

export const DiscountResponseSchema = Schema.Struct({
  amount: Schema.optionalKey(PriceSchema),
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  etag: Schema.String,
  externalReference: Schema.optionalKey(Schema.String),
  imageLookupKeys: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  name: Schema.String,
  percentage: Schema.optionalKey(Schema.Number),
  updated: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedBy: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  uuid: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'DiscountResponse' })

export type DiscountResponse = Schema.Schema.Type<typeof DiscountResponseSchema>

export const ErrorResponseSchema = Schema.Struct({
  developerMessage: Schema.optionalKey(Schema.String),
  errorType: Schema.optionalKey(Schema.String),
  violations: Schema.optionalKey(Schema.Array(ConstraintViolationSchema).check(Schema.isUnique())),
}).annotate({ identifier: 'ErrorResponse' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const ImportResponseSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  errorMessage: Schema.optionalKey(Schema.String),
  finished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  items: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  state: Schema.optionalKey(Schema.Literals(['IMPORTING', 'FINISHED_SUCCESS', 'FINISHED_FAILED'])),
  uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'ImportResponse' })

export type ImportResponse = Schema.Schema.Type<typeof ImportResponseSchema>

export const LibraryImagesResponseSchema = Schema.Struct({
  imageUrls: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'LibraryImagesResponse' })

export type LibraryImagesResponse = Schema.Schema.Type<typeof LibraryImagesResponseSchema>

export const ProductResponseSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
      Schema.isUnique(),
    ),
  ),
  category: Schema.optionalKey(CategoryDTOSchema),
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  etag: Schema.String,
  externalReference: Schema.optionalKey(Schema.String),
  imageLookupKeys: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  metadata: Schema.optionalKey(MetadataDTOSchema),
  name: Schema.String,
  online: Schema.optionalKey(OnlinePropertiesSchema),
  presentation: Schema.optionalKey(PresentationDTOSchema),
  taxCode: Schema.optionalKey(Schema.String),
  taxExempt: Schema.optionalKey(Schema.Boolean),
  taxRates: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
  ),
  unitName: Schema.optionalKey(Schema.String),
  updated: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedBy: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  uuid: Schema.String.check(Schema.isUUID()),
  variantOptionDefinitions: Schema.optionalKey(VariantOptionDefinitionsSchema),
  variants: Schema.Array(VariantDTOSchema).check(Schema.isMinLength(1), Schema.isMaxLength(99)),
  vatPercentage: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'ProductResponse' })

export type ProductResponse = Schema.Schema.Type<typeof ProductResponseSchema>

export const LibraryResponseSchema = Schema.Struct({
  deletedDiscounts: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
  ),
  deletedProducts: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
  ),
  discounts: Schema.optionalKey(Schema.Array(DiscountResponseSchema).check(Schema.isUnique())),
  fromEventLogUuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  products: Schema.optionalKey(Schema.Array(ProductResponseSchema).check(Schema.isUnique())),
  untilEventLogUuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'LibraryResponse' })

export type LibraryResponse = Schema.Schema.Type<typeof LibraryResponseSchema>

export const OptionSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  values: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'Option' })

export type Option = Schema.Schema.Type<typeof OptionSchema>

export const ProductCountResponseSchema = Schema.Struct({
  productCount: Schema.Number.check(Schema.isInt32()),
}).annotate({ identifier: 'ProductCountResponse' })

export type ProductCountResponse = Schema.Schema.Type<typeof ProductCountResponseSchema>

export const ProductCreateRequestSchema = Schema.Struct({
  categories: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  category: Schema.optionalKey(CategoryDTOSchema),
  createWithDefaultTax: Schema.optionalKey(Schema.Boolean),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ),
  externalReference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  imageLookupKeys: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  metadata: Schema.optionalKey(MetadataDTOSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
  online: Schema.optionalKey(OnlinePropertiesSchema),
  presentation: Schema.optionalKey(PresentationDTOSchema),
  taxCode: Schema.optionalKey(Schema.String),
  taxExempt: Schema.optionalKey(Schema.Boolean),
  taxRates: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
  ),
  unitName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ),
  ),
  uuid: Schema.String.check(Schema.isUUID()),
  variantOptionDefinitions: Schema.optionalKey(VariantOptionDefinitionsSchema),
  variants: Schema.optionalKey(Schema.Array(VariantDTOSchema)),
  vatPercentage: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
  ),
}).annotate({ identifier: 'ProductCreateRequest' })

export type ProductCreateRequest = Schema.Schema.Type<typeof ProductCreateRequestSchema>

export const RenameCategoryRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/\S|\S.*\S/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
}).annotate({ identifier: 'RenameCategoryRequest' })

export type RenameCategoryRequest = Schema.Schema.Type<typeof RenameCategoryRequestSchema>

export const SlugResponseSchema = Schema.Struct({
  productName: Schema.optionalKey(Schema.String),
  slug: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SlugResponse' })

export type SlugResponse = Schema.Schema.Type<typeof SlugResponseSchema>

export const TaxRateSchema = Schema.Struct({
  default: Schema.optionalKey(Schema.Boolean),
  label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 512, {
      expected: 'a string of at most 512 characters',
    }),
  ),
  percentage: Schema.optionalKey(Schema.Number.check(Schema.isLessThanOrEqualTo(100))),
  uuid: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'TaxRate' })

export type TaxRate = Schema.Schema.Type<typeof TaxRateSchema>

export const TaxRateProductCountSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  taxRateUuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ identifier: 'TaxRateProductCount' })

export type TaxRateProductCount = Schema.Schema.Type<typeof TaxRateProductCountSchema>

export const TaxRateProductCountResponseSchema = Schema.Struct({
  counts: Schema.optionalKey(Schema.Array(TaxRateProductCountSchema)),
}).annotate({ identifier: 'TaxRateProductCountResponse' })

export type TaxRateProductCountResponse = Schema.Schema.Type<
  typeof TaxRateProductCountResponseSchema
>

export const TaxRateUpdateRequestSchema = Schema.Struct({
  default: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 512, {
        expected: 'a string of at most 512 characters',
      }),
    ),
  ),
  percentage: Schema.optionalKey(Schema.Number.check(Schema.isLessThanOrEqualTo(100))),
}).annotate({ identifier: 'TaxRateUpdateRequest' })

export type TaxRateUpdateRequest = Schema.Schema.Type<typeof TaxRateUpdateRequestSchema>

export const TaxRatesCreateRequestSchema = Schema.Struct({
  taxRates: Schema.Array(TaxRateSchema).check(Schema.isMinLength(0), Schema.isMaxLength(15)),
}).annotate({ identifier: 'TaxRatesCreateRequest' })

export type TaxRatesCreateRequest = Schema.Schema.Type<typeof TaxRatesCreateRequestSchema>

export const TaxRatesResponseSchema = Schema.Struct({
  taxRates: Schema.optionalKey(Schema.Array(TaxRateSchema)),
}).annotate({ identifier: 'TaxRatesResponse' })

export type TaxRatesResponse = Schema.Schema.Type<typeof TaxRatesResponseSchema>

export const TaxSettingsResponseSchema = Schema.Struct({
  organizationUuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  taxationMode: Schema.optionalKey(Schema.Literals(['EXCLUSIVE', 'INCLUSIVE'])),
  taxationType: Schema.optionalKey(Schema.Literals(['NONE', 'SALES_TAX', 'VAT'])),
}).annotate({ identifier: 'TaxSettingsResponse' })

export type TaxSettingsResponse = Schema.Schema.Type<typeof TaxSettingsResponseSchema>

export const TaxSettingsUpdateRequestSchema = Schema.Struct({
  taxationMode: Schema.Literals(['EXCLUSIVE', 'INCLUSIVE']),
}).annotate({ identifier: 'TaxSettingsUpdateRequest' })

export type TaxSettingsUpdateRequest = Schema.Schema.Type<typeof TaxSettingsUpdateRequestSchema>

export const VariantOptionsResponseSchema = Schema.Struct({
  options: Schema.optionalKey(Schema.Array(OptionSchema)),
}).annotate({ identifier: 'VariantOptionsResponse' })

export type VariantOptionsResponse = Schema.Schema.Type<typeof VariantOptionsResponseSchema>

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
