import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(ProductIncludeEnumSchema)),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
        status: Type.Optional(Type.Array(StatusQuerySchema, { default: ['active'] })),
        tax_category: Type.Optional(Type.Array(TaxCategoryQueryEnumSchema)),
        type: Type.Optional(CatalogTypeQueryEnumSchema),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/products', tbValidator('json', ProductCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/products/:product_id',
    tbValidator('param', Type.Object({ product_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.Array(ProductIncludeEnumSchema)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/products/:product_id',
    tbValidator('param', Type.Object({ product_id: Type.String() })),
    tbValidator('json', ProductUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
