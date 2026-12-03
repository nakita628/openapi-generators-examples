import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AccountNameSchema } from '../components'

export const authnOidcHandler = new Hono().post(
  '/authn-oidc/:service_id/:account/authenticate',
  tbValidator('param', Type.Object({ service_id: Type.String(), account: AccountNameSchema })),
  tbValidator(
    'header',
    Type.Object({
      'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
    }),
  ),
  tbValidator(
    'form',
    Type.Object(
      { id_token: Type.Optional(Type.String()) },
      {
        description: 'OpenID Connect ID token',
        examples: [{ id_token: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
      },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
