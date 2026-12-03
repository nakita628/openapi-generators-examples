import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CategoryDTOSchema,
  CategoryResponseSchema,
  DiscountResponseSchema,
  FullProductUpdateRequestSchema,
  ImportResponseSchema,
  LibraryImagesResponseSchema,
  LibraryResponseSchema,
  MetadataDTOSchema,
  OnlinePropertiesSchema,
  PresentationDTOSchema,
  PriceSchema,
  ProductCountResponseSchema,
  ProductResponseSchema,
  SlugResponseSchema,
  VariantDTOSchema,
  VariantOptionDefinitionsSchema,
  VariantOptionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsOrganizationUuidCategoriesV2: t.procedure
    .input(type({ organizationUuid: 'string.uuid' }))
    .output(CategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationUuidCategoriesV2: t.procedure
    .input(type({ organizationUuid: 'string.uuid', categories: type(CategoryDTOSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationUuidCategoriesV2CategoryUuid: t.procedure
    .input(type({ organizationUuid: 'string.uuid', categoryUuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationUuidCategoriesV2CategoryUuid: t.procedure
    .input(
      type({
        organizationUuid: 'string.uuid',
        categoryUuid: 'string.uuid',
        name: type('string')
          .and(/\S|\S.*\S/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidDiscounts: t.procedure
    .input(type({ organizationUuid: 'string.uuid' }))
    .output(type(DiscountResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationUuidDiscounts: t.procedure
    .input(
      type({
        organizationUuid: 'string.uuid',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidDiscountsDiscountUuid: t.procedure
    .input(type({ organizationUuid: 'string.uuid', discountUuid: 'string.uuid' }))
    .output(DiscountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationUuidDiscountsDiscountUuid: t.procedure
    .input(
      type({
        organizationUuid: 'string.uuid',
        discountUuid: 'string.uuid',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationUuidDiscountsDiscountUuid: t.procedure
    .input(type({ organizationUuid: 'string.uuid', discountUuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidImages: t.procedure
    .input(type({ organizationUuid: 'string.uuid' }))
    .output(LibraryImagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidImportStatus: t.procedure
    .input(type({ organizationUuid: 'string.uuid' }))
    .output(ImportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidImportStatusImportUuid: t.procedure
    .input(type({ organizationUuid: 'string.uuid', importUuid: 'string.uuid' }))
    .output(ImportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationUuidImportV2: t.procedure
    .input(
      type({
        organizationUuid: 'string.uuid',
        products: type(FullProductUpdateRequestSchema).array(),
      }),
    )
    .output(ImportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidLibrary: t.procedure
    .input(
      type({
        organizationUuid: 'string.uuid',
        'eventLogUuid?': 'string.uuid',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
        'offset?': 'string',
        'all?': 'boolean',
      }),
    )
    .output(LibraryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidProducts: t.procedure
    .input(type({ organizationUuid: 'string.uuid' }))
    .output(type(ProductResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationUuidProducts: t.procedure
    .input(
      type({
        organizationUuid: 'string.uuid',
        'returnEntity?': 'boolean',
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
      }),
    )
    .output(ProductResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationUuidProducts: t.procedure
    .input(type({ organizationUuid: 'string.uuid', uuid: 'string.uuid[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationUuidProductsOnlineSlug: t.procedure
    .input(
      type({
        organizationUuid: 'string.uuid',
        productName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(SlugResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidProductsOptions: t.procedure
    .input(type({ organizationUuid: 'string.uuid' }))
    .output(type(VariantOptionsResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidProductsV2: t.procedure
    .input(type({ organizationUuid: 'string.uuid', 'sort?': 'boolean' }))
    .output(type(ProductResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidProductsV2Count: t.procedure
    .input(type({ organizationUuid: 'string.uuid' }))
    .output(type(ProductCountResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationUuidProductsV2ProductUuid: t.procedure
    .input(
      type({
        organizationUuid: 'string.uuid',
        productUuid: 'string.uuid',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidProductsProductUuid: t.procedure
    .input(type({ organizationUuid: 'string.uuid', productUuid: 'string.uuid' }))
    .output(ProductResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationUuidProductsProductUuid: t.procedure
    .input(type({ organizationUuid: 'string.uuid', productUuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
