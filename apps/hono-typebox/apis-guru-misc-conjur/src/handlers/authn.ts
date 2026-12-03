import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AccountNameSchema, RoleTypeSchema } from '../components'

export const authnHandler = new Hono()
  .put(
    '/authn/:account/api_key',
    tbValidator('param', Type.Object({ account: AccountNameSchema })),
    tbValidator('query', Type.Object({ role: Type.Optional(RoleTypeSchema) })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authn/:account/login',
    tbValidator('param', Type.Object({ account: AccountNameSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authn/:account/password',
    tbValidator('param', Type.Object({ account: AccountNameSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authn/:account/:login/authenticate',
    tbValidator(
      'param',
      Type.Object({
        account: AccountNameSchema,
        login: Type.String({ minLength: 1, examples: ['admin'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
        'accept-encoding': Type.Optional(
          Type.Union([Type.Literal('application/json'), Type.Literal('base64')], {
            default: 'application/json',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
