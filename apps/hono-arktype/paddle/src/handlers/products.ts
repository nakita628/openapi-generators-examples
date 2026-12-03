import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'after?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ProductIncludeEnumSchema).array(),
        ),
        'order_by?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StatusQuerySchema).array(),
        ),
        'tax_category?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TaxCategoryQueryEnumSchema).array(),
        ),
        'type?': CatalogTypeQueryEnumSchema,
      }),
    ),
    sValidator('header', type({ 'skip-count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/products', sValidator('json', ProductCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/products/:product_id',
    sValidator('param', type({ product_id: 'string' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ProductIncludeEnumSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/products/:product_id',
    sValidator('param', type({ product_id: 'string' })),
    sValidator('json', ProductUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
