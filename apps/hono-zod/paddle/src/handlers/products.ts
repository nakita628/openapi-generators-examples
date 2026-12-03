import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  StatusQuerySchema,
  ProductCreateSchema,
  CatalogTypeQueryEnumSchema,
  ProductIncludeEnumSchema,
  TaxCategoryQueryEnumSchema,
  ProductUpdateSchema,
} from '../components'

export const productsHandler = new Hono()
  .get(
    '/products',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .default(50)
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ProductIncludeEnumSchema),
          )
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StatusQuerySchema),
          )
          .default(['active'])
          .exactOptional(),
        tax_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TaxCategoryQueryEnumSchema),
          )
          .exactOptional(),
        type: CatalogTypeQueryEnumSchema.exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/products', sValidator('json', ProductCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/products/:product_id',
    sValidator('param', z.object({ product_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ProductIncludeEnumSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/products/:product_id',
    sValidator('param', z.object({ product_id: z.string() })),
    sValidator('json', ProductUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
