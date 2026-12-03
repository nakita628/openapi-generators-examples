import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ConnectionSchema } from '../components'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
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
  .post('/connections', tbValidator('json', ConnectionSchema), (c) => { throw new Error('Not implemented') })
  .post('/connections/test', tbValidator('json', ConnectionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/connections/:connection_id',
    tbValidator('param', Type.Object({ connection_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connections/:connection_id',
    tbValidator('param', Type.Object({ connection_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connections/:connection_id',
    tbValidator('param', Type.Object({ connection_id: Type.String() })),
    tbValidator('query', Type.Object({ update_mask: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
