import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CategoryDTOSchema = z.object({ name: z.string().min(0).max(100), uuid: z.uuid() })

export type CategoryDTO = z.infer<typeof CategoryDTOSchema>

export const SourceDTOSchema = z.object({
  external: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
})

export type SourceDTO = z.infer<typeof SourceDTOSchema>

export const MetadataDTOSchema = z.object({
  inPos: z.boolean(),
  source: SourceDTOSchema.exactOptional(),
})

export type MetadataDTO = z.infer<typeof MetadataDTOSchema>

export const PresentationSchema = z.object({
  additionalImageUrls: z.array(z.url()).min(0).max(25).exactOptional(),
  displayImageUrl: z.url().exactOptional(),
  mediaUrls: z.array(z.url()).min(0).max(8).exactOptional(),
})

export type Presentation = z.infer<typeof PresentationSchema>

export const SearchEngineOptimizationSchema = z.object({
  metaDescription: z.string().min(0).max(320).exactOptional(),
  slug: z.string().min(1).max(256).exactOptional(),
  title: z.string().min(0).max(256).exactOptional(),
})

export type SearchEngineOptimization = z.infer<typeof SearchEngineOptimizationSchema>

export const WeightSchema = z.object({
  unit: z.enum(['kg', 'g', 'oz', 'lb']),
  weight: z.number().nonnegative(),
})

export type Weight = z.infer<typeof WeightSchema>

export const ShippingSchema = z.object({
  shippingPricingModel: z.enum(['FREE', 'STANDARD']).exactOptional(),
  weight: WeightSchema.exactOptional(),
  weightInGrams: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n).max(2147483647n))
    .exactOptional(),
})

export type Shipping = z.infer<typeof ShippingSchema>

export const OnlinePropertiesSchema = z.object({
  description: z.string().min(0).max(3500).exactOptional(),
  presentation: PresentationSchema.exactOptional(),
  seo: SearchEngineOptimizationSchema.exactOptional(),
  shipping: ShippingSchema.exactOptional(),
  status: z.enum(['ACTIVE', 'HIDDEN']),
  title: z.string().min(0).max(256).exactOptional(),
})

export type OnlineProperties = z.infer<typeof OnlinePropertiesSchema>

export const PresentationDTOSchema = z.object({
  backgroundColor: z.string().exactOptional(),
  imageUrl: z.string().exactOptional(),
  textColor: z.string().exactOptional(),
})

export type PresentationDTO = z.infer<typeof PresentationDTOSchema>

export const VariantOptionPropertiesSchema = z.object({
  imageUrl: z.string().min(1).max(256).exactOptional(),
  value: z.string().min(1).max(256),
})

export type VariantOptionProperties = z.infer<typeof VariantOptionPropertiesSchema>

export const VariantOptionDefinitionSchema = z.object({
  name: z.string().min(1).max(30),
  properties: z.array(VariantOptionPropertiesSchema).min(1).max(99),
})

export type VariantOptionDefinition = z.infer<typeof VariantOptionDefinitionSchema>

export const VariantOptionDefinitionsSchema = z.object({
  definitions: z.array(VariantOptionDefinitionSchema).min(1).max(3),
})

export type VariantOptionDefinitions = z.infer<typeof VariantOptionDefinitionsSchema>

export const PriceSchema = z.object({
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n)),
  currencyId: z.enum([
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

export type Price = z.infer<typeof PriceSchema>

export const VariantOptionSchema = z.object({
  name: z.string().min(1).max(30),
  value: z.string().min(1).max(256),
})

export type VariantOption = z.infer<typeof VariantOptionSchema>

export const VariantDTOSchema = z.object({
  barcode: z.string().min(0).max(128).exactOptional(),
  costPrice: PriceSchema.exactOptional(),
  description: z.string().min(0).max(1024).exactOptional(),
  name: z.string().min(0).max(256).exactOptional(),
  options: z.array(VariantOptionSchema).min(1).max(99).exactOptional(),
  presentation: PresentationDTOSchema.exactOptional(),
  price: PriceSchema.exactOptional(),
  sku: z.string().min(0).max(64).exactOptional(),
  uuid: z.uuid(),
  vatPercentage: z.number().min(0).max(100).meta({ deprecated: true }).exactOptional(),
})

export type VariantDTO = z.infer<typeof VariantDTOSchema>

export const FullProductUpdateRequestSchema = z.object({
  categories: z
    .array(z.string())
    .min(0)
    .max(1)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  category: CategoryDTOSchema.exactOptional(),
  description: z.string().min(0).max(1024).exactOptional(),
  externalReference: z.string().exactOptional(),
  imageLookupKeys: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  metadata: MetadataDTOSchema.exactOptional(),
  name: z.string().min(1).max(256),
  online: OnlinePropertiesSchema.exactOptional(),
  presentation: PresentationDTOSchema.exactOptional(),
  taxCode: z.string().exactOptional(),
  taxExempt: z.boolean().exactOptional(),
  taxRates: z
    .array(z.uuid())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  unitName: z.string().exactOptional(),
  uuid: z.uuid(),
  variantOptionDefinitions: VariantOptionDefinitionsSchema.exactOptional(),
  variants: z.array(VariantDTOSchema).exactOptional(),
  vatPercentage: z.number().min(0).max(100).exactOptional(),
})

export type FullProductUpdateRequest = z.infer<typeof FullProductUpdateRequestSchema>

export const BulkImportRequestSchema = z.object({
  products: z.array(FullProductUpdateRequestSchema),
})

export type BulkImportRequest = z.infer<typeof BulkImportRequestSchema>

export const CategoryResponseSchema = z.object({ categories: z.array(CategoryDTOSchema) })

export type CategoryResponse = z.infer<typeof CategoryResponseSchema>

export const ConstraintViolationSchema = z.object({
  constraintType: z
    .enum([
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
    ])
    .exactOptional(),
  developerMessage: z.string().exactOptional(),
  expected: z.string().exactOptional(),
  propertyName: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type ConstraintViolation = z.infer<typeof ConstraintViolationSchema>

export const CreateCategoriesRequestSchema = z.object({ categories: z.array(CategoryDTOSchema) })

export type CreateCategoriesRequest = z.infer<typeof CreateCategoriesRequestSchema>

export const CreateSlugRequestSchema = z.object({ productName: z.string().min(1).max(256) })

export type CreateSlugRequest = z.infer<typeof CreateSlugRequestSchema>

export const DiscountRequestSchema = z.object({
  amount: PriceSchema.exactOptional(),
  description: z.string().min(0).max(128).exactOptional(),
  externalReference: z.string().min(0).max(128).exactOptional(),
  imageLookupKeys: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  name: z.string().min(0).max(64).exactOptional(),
  percentage: z.number().min(0).max(100).exactOptional(),
  uuid: z.uuid(),
})

export type DiscountRequest = z.infer<typeof DiscountRequestSchema>

export const DiscountResponseSchema = z.object({
  amount: PriceSchema.exactOptional(),
  created: z.iso.datetime({ offset: true }),
  description: z.string().exactOptional(),
  etag: z.string(),
  externalReference: z.string().exactOptional(),
  imageLookupKeys: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  name: z.string(),
  percentage: z.number().exactOptional(),
  updated: z.iso.datetime({ offset: true }),
  updatedBy: z.uuid().exactOptional(),
  uuid: z.uuid(),
})

export type DiscountResponse = z.infer<typeof DiscountResponseSchema>

export const ErrorResponseSchema = z.object({
  developerMessage: z.string().exactOptional(),
  errorType: z.string().exactOptional(),
  violations: z
    .array(ConstraintViolationSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const ImportResponseSchema = z.object({
  created: z.iso.datetime({ offset: true }).exactOptional(),
  errorMessage: z.string().exactOptional(),
  finished: z.iso.datetime({ offset: true }).exactOptional(),
  items: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  state: z.enum(['IMPORTING', 'FINISHED_SUCCESS', 'FINISHED_FAILED']).exactOptional(),
  uuid: z.uuid().exactOptional(),
})

export type ImportResponse = z.infer<typeof ImportResponseSchema>

export const LibraryImagesResponseSchema = z.object({
  imageUrls: z.array(z.string()).exactOptional(),
})

export type LibraryImagesResponse = z.infer<typeof LibraryImagesResponseSchema>

export const ProductResponseSchema = z.object({
  categories: z
    .array(z.string())
    .min(0)
    .max(1)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  category: CategoryDTOSchema.exactOptional(),
  created: z.iso.datetime({ offset: true }),
  description: z.string().exactOptional(),
  etag: z.string(),
  externalReference: z.string().exactOptional(),
  imageLookupKeys: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  metadata: MetadataDTOSchema.exactOptional(),
  name: z.string(),
  online: OnlinePropertiesSchema.exactOptional(),
  presentation: PresentationDTOSchema.exactOptional(),
  taxCode: z.string().exactOptional(),
  taxExempt: z.boolean().exactOptional(),
  taxRates: z
    .array(z.uuid())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  unitName: z.string().exactOptional(),
  updated: z.iso.datetime({ offset: true }),
  updatedBy: z.uuid().exactOptional(),
  uuid: z.uuid(),
  variantOptionDefinitions: VariantOptionDefinitionsSchema.exactOptional(),
  variants: z.array(VariantDTOSchema).min(1).max(99),
  vatPercentage: z.number().exactOptional(),
})

export type ProductResponse = z.infer<typeof ProductResponseSchema>

export const LibraryResponseSchema = z.object({
  deletedDiscounts: z
    .array(z.uuid())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  deletedProducts: z
    .array(z.uuid())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  discounts: z
    .array(DiscountResponseSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  fromEventLogUuid: z.uuid().exactOptional(),
  products: z
    .array(ProductResponseSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  untilEventLogUuid: z.uuid().exactOptional(),
})

export type LibraryResponse = z.infer<typeof LibraryResponseSchema>

export const OptionSchema = z.object({
  name: z.string().exactOptional(),
  values: z.array(z.string()).exactOptional(),
})

export type Option = z.infer<typeof OptionSchema>

export const ProductCountResponseSchema = z.object({ productCount: z.int32() })

export type ProductCountResponse = z.infer<typeof ProductCountResponseSchema>

export const ProductCreateRequestSchema = z.object({
  categories: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  category: CategoryDTOSchema.exactOptional(),
  createWithDefaultTax: z.boolean().exactOptional(),
  description: z.string().min(0).max(1024).exactOptional(),
  externalReference: z.string().min(0).max(128).exactOptional(),
  imageLookupKeys: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  metadata: MetadataDTOSchema.exactOptional(),
  name: z.string().min(1).max(256),
  online: OnlinePropertiesSchema.exactOptional(),
  presentation: PresentationDTOSchema.exactOptional(),
  taxCode: z.string().exactOptional(),
  taxExempt: z.boolean().exactOptional(),
  taxRates: z
    .array(z.uuid())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  unitName: z.string().min(0).max(32).exactOptional(),
  uuid: z.uuid(),
  variantOptionDefinitions: VariantOptionDefinitionsSchema.exactOptional(),
  variants: z.array(VariantDTOSchema).exactOptional(),
  vatPercentage: z.number().min(0).max(100).exactOptional(),
})

export type ProductCreateRequest = z.infer<typeof ProductCreateRequestSchema>

export const RenameCategoryRequestSchema = z.object({
  name: z
    .string()
    .regex(/\S|\S.*\S/)
    .min(1)
    .max(100),
})

export type RenameCategoryRequest = z.infer<typeof RenameCategoryRequestSchema>

export const SlugResponseSchema = z.object({
  productName: z.string().exactOptional(),
  slug: z.string().exactOptional(),
})

export type SlugResponse = z.infer<typeof SlugResponseSchema>

export const TaxRateSchema = z.object({
  default: z.boolean().exactOptional(),
  label: z.string().min(0).max(512),
  percentage: z.number().max(100).exactOptional(),
  uuid: z.uuid(),
})

export type TaxRate = z.infer<typeof TaxRateSchema>

export const TaxRateProductCountSchema = z.object({
  count: z.int32().exactOptional(),
  taxRateUuid: z.uuid().exactOptional(),
})

export type TaxRateProductCount = z.infer<typeof TaxRateProductCountSchema>

export const TaxRateProductCountResponseSchema = z.object({
  counts: z.array(TaxRateProductCountSchema).exactOptional(),
})

export type TaxRateProductCountResponse = z.infer<typeof TaxRateProductCountResponseSchema>

export const TaxRateUpdateRequestSchema = z.object({
  default: z.boolean().exactOptional(),
  label: z.string().min(0).max(512).exactOptional(),
  percentage: z.number().max(100).exactOptional(),
})

export type TaxRateUpdateRequest = z.infer<typeof TaxRateUpdateRequestSchema>

export const TaxRatesCreateRequestSchema = z.object({
  taxRates: z.array(TaxRateSchema).min(0).max(15),
})

export type TaxRatesCreateRequest = z.infer<typeof TaxRatesCreateRequestSchema>

export const TaxRatesResponseSchema = z.object({ taxRates: z.array(TaxRateSchema).exactOptional() })

export type TaxRatesResponse = z.infer<typeof TaxRatesResponseSchema>

export const TaxSettingsResponseSchema = z.object({
  organizationUuid: z.uuid().exactOptional(),
  taxationMode: z.enum(['EXCLUSIVE', 'INCLUSIVE']).exactOptional(),
  taxationType: z.enum(['NONE', 'SALES_TAX', 'VAT']).exactOptional(),
})

export type TaxSettingsResponse = z.infer<typeof TaxSettingsResponseSchema>

export const TaxSettingsUpdateRequestSchema = z.object({
  taxationMode: z.enum(['EXCLUSIVE', 'INCLUSIVE']),
})

export type TaxSettingsUpdateRequest = z.infer<typeof TaxSettingsUpdateRequestSchema>

export const VariantOptionsResponseSchema = z.object({
  options: z.array(OptionSchema).exactOptional(),
})

export type VariantOptionsResponse = z.infer<typeof VariantOptionsResponseSchema>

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
  param: z.object({ organizationUuid: z.uuid() }),
  response: CategoryResponseSchema,
})

export const postOrganizationsOrganizationUuidCategoriesV2Handler = defineHandler({
  param: z.object({ organizationUuid: z.uuid() }),
  json: CreateCategoriesRequestSchema,
})

export const deleteOrganizationsOrganizationUuidCategoriesV2CategoryUuidHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid(), categoryUuid: z.uuid() }),
})

export const patchOrganizationsOrganizationUuidCategoriesV2CategoryUuidHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid(), categoryUuid: z.uuid() }),
  json: RenameCategoryRequestSchema,
})

export const getOrganizationsOrganizationUuidDiscountsHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid() }),
  response: z.array(DiscountResponseSchema),
})

export const postOrganizationsOrganizationUuidDiscountsHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid() }),
  json: DiscountRequestSchema,
})

export const getOrganizationsOrganizationUuidDiscountsDiscountUuidHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid(), discountUuid: z.uuid() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: DiscountResponseSchema,
})

export const putOrganizationsOrganizationUuidDiscountsDiscountUuidHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid(), discountUuid: z.uuid() }),
  header: z.object({ 'if-match': z.string().exactOptional() }),
  json: DiscountRequestSchema,
})

export const deleteOrganizationsOrganizationUuidDiscountsDiscountUuidHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid(), discountUuid: z.uuid() }),
})

export const getOrganizationsOrganizationUuidImagesHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid() }),
  response: LibraryImagesResponseSchema,
})

export const getOrganizationsOrganizationUuidImportStatusHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid() }),
  response: ImportResponseSchema,
})

export const getOrganizationsOrganizationUuidImportStatusImportUuidHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid(), importUuid: z.uuid() }),
  response: ImportResponseSchema,
})

export const postOrganizationsOrganizationUuidImportV2Handler = defineHandler({
  param: z.object({ organizationUuid: z.uuid() }),
  json: BulkImportRequestSchema,
  response: ImportResponseSchema,
})

export const getOrganizationsOrganizationUuidLibraryHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid() }),
  query: z.object({
    eventLogUuid: z.uuid().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(500),
      )
      .default(500)
      .exactOptional(),
    offset: z.string().exactOptional(),
    all: z.stringbool().exactOptional(),
  }),
  response: LibraryResponseSchema,
})

export const getOrganizationsOrganizationUuidProductsHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid() }),
  response: z.array(ProductResponseSchema),
})

export const postOrganizationsOrganizationUuidProductsHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid() }),
  query: z.object({ returnEntity: z.stringbool().default(false).exactOptional() }),
  json: ProductCreateRequestSchema,
  response: ProductResponseSchema,
})

export const deleteOrganizationsOrganizationUuidProductsHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid() }),
  query: z.object({
    uuid: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.uuid()),
    ),
  }),
})

export const postOrganizationsOrganizationUuidProductsOnlineSlugHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid() }),
  json: CreateSlugRequestSchema,
  response: SlugResponseSchema,
})

export const getOrganizationsOrganizationUuidProductsOptionsHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid() }),
  response: z.array(VariantOptionsResponseSchema),
})

export const getOrganizationsOrganizationUuidProductsV2Handler = defineHandler({
  param: z.object({ organizationUuid: z.uuid() }),
  query: z.object({ sort: z.stringbool().exactOptional() }),
  response: z.array(ProductResponseSchema),
})

export const getOrganizationsOrganizationUuidProductsV2CountHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid() }),
  response: z.array(ProductCountResponseSchema),
})

export const putOrganizationsOrganizationUuidProductsV2ProductUuidHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid(), productUuid: z.uuid() }),
  header: z.object({ 'if-match': z.string().exactOptional() }),
  json: FullProductUpdateRequestSchema,
})

export const getOrganizationsOrganizationUuidProductsProductUuidHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid(), productUuid: z.uuid() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: ProductResponseSchema,
})

export const deleteOrganizationsOrganizationUuidProductsProductUuidHandler = defineHandler({
  param: z.object({ organizationUuid: z.uuid(), productUuid: z.uuid() }),
})

export const getV1TaxesHandler = defineHandler({ response: z.array(TaxRatesResponseSchema) })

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
  param: z.object({ taxRateUuid: z.uuid() }),
  response: TaxRateSchema,
})

export const putV1TaxesTaxRateUuidHandler = defineHandler({
  param: z.object({ taxRateUuid: z.uuid() }),
  json: TaxRateUpdateRequestSchema,
  response: TaxRateSchema,
})

export const deleteV1TaxesTaxRateUuidHandler = defineHandler({
  param: z.object({ taxRateUuid: z.uuid() }),
})
