import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PoolSchema } from '../components'

export const poolsHandler = new Hono()
  .get(
    '/pools',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order_by: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/pools', tbValidator('json', PoolSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/pools/:pool_name',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pools/:pool_name',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pools/:pool_name',
    tbValidator('param', Type.Object({ pool_name: Type.String() })),
    tbValidator('query', Type.Object({ update_mask: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', PoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
