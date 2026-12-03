import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { RoleSchema } from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles',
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
  .post('/roles', tbValidator('json', RoleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/roles/:role_name',
    tbValidator('param', Type.Object({ role_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:role_name',
    tbValidator('param', Type.Object({ role_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/roles/:role_name',
    tbValidator('param', Type.Object({ role_name: Type.String() })),
    tbValidator('query', Type.Object({ update_mask: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
