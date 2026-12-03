import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AccountNameSchema } from '../components'

export const authnLdapHandler = new Hono()
  .get(
    '/authn-ldap/:service_id/:account/login',
    tbValidator('param', Type.Object({ service_id: Type.String(), account: AccountNameSchema })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authn-ldap/:service_id/:account/:login/authenticate',
    tbValidator(
      'param',
      Type.Object({
        service_id: Type.String(),
        account: AccountNameSchema,
        login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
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
