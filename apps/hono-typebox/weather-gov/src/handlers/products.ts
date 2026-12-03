import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const productsHandler = new Hono()
  .get(
    '/products',
    tbValidator(
      'query',
      Type.Object({
        location: Type.Optional(Type.Array(Type.String())),
        start: Type.Optional(Type.String({ format: 'date-time' })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        office: Type.Optional(Type.Array(Type.String({ pattern: '^[A-Z]{4}$' }))),
        wmoid: Type.Optional(Type.Array(Type.String({ pattern: '^[A-Z]{4}\\d{2}$' }))),
        type: Type.Optional(Type.Array(Type.String({ pattern: '^\\w{3}$' }))),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/locations', (c) => { throw new Error('Not implemented') })
  .get('/products/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/products/:productId',
    tbValidator('param', Type.Object({ productId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/types/:typeId',
    tbValidator('param', Type.Object({ typeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/types/:typeId/locations',
    tbValidator('param', Type.Object({ typeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/locations/:locationId/types',
    tbValidator('param', Type.Object({ locationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/types/:typeId/locations/:locationId',
    tbValidator('param', Type.Object({ typeId: Type.String(), locationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/types/:typeId/locations/:locationId/latest',
    tbValidator('param', Type.Object({ typeId: Type.String(), locationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
