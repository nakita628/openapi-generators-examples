import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AccountNameSchema, ResourceIDSchema } from '../components'

export const policiesHandler = new Hono()
  .put(
    '/policies/:account/policy/:identifier',
    tbValidator('param', Type.Object({ account: AccountNameSchema, identifier: ResourceIDSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies/:account/policy/:identifier',
    tbValidator('param', Type.Object({ account: AccountNameSchema, identifier: ResourceIDSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/:account/policy/:identifier',
    tbValidator('param', Type.Object({ account: AccountNameSchema, identifier: ResourceIDSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
