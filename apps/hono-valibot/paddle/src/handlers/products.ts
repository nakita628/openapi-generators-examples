import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ProductIncludeEnumSchema),
          ),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StatusQuerySchema),
          ),
          ['active'],
        ),
        tax_category: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TaxCategoryQueryEnumSchema),
          ),
        ),
        type: v.optional(CatalogTypeQueryEnumSchema),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/products', sValidator('json', ProductCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/products/:product_id',
    sValidator('param', v.object({ product_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ProductIncludeEnumSchema),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/products/:product_id',
    sValidator('param', v.object({ product_id: v.string() })),
    sValidator('json', ProductUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
