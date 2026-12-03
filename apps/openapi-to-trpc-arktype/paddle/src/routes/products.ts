import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CatalogTypeQueryEnumSchema,
  CatalogTypeSchema,
  CustomDataSchema,
  EmptyStringSchema,
  ImageUrlSchema,
  MetaSchema,
  PaginatedMetaSchema,
  ProductCreateSchema,
  ProductIncludeEnumSchema,
  ProductIncludesSchema,
  ProductSchema,
  StatusQuerySchema,
  StatusSchema,
  TaxCategoryQueryEnumSchema,
  TaxCategorySchema,
} from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'include?': type(ProductIncludeEnumSchema).array(),
        'order_by?': 'string',
        'status?': type(StatusQuerySchema).array(),
        'tax_category?': type(TaxCategoryQueryEnumSchema).array(),
        'type?': CatalogTypeQueryEnumSchema,
      }),
    )
    .output(type({ data: type(ProductIncludesSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProducts: t.procedure
    .input(ProductCreateSchema)
    .output(type({ data: ProductSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsProductId: t.procedure
    .input(type({ 'include?': type(ProductIncludeEnumSchema).array(), product_id: 'string' }))
    .output(type({ data: ProductIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProductsProductId: t.procedure
    .input(
      type({
        product_id: 'string',
        'name?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('Name of this product.'),
        'description?': type('string | null').describe('Short description for this product.'),
        'type?': CatalogTypeSchema,
        'tax_category?': TaxCategorySchema,
        'image_url?': type(type(ImageUrlSchema).or('null'))
          .or(EmptyStringSchema)
          .describe(
            'Image for this product. Included in the checkout and on some customer documents.',
          ),
        'custom_data?': type(CustomDataSchema)
          .or('null')
          .describe('Your own structured key-value data.'),
        'status?': StatusSchema,
      }),
    )
    .output(type({ data: ProductSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
