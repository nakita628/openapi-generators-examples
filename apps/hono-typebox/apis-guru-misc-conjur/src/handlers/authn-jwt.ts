import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AccountNameSchema } from '../components'

export const authnJwtHandler = new Hono()
  .post(
    '/authn-jwt/:service_id/:account/authenticate',
    tbValidator('param', Type.Object({ account: AccountNameSchema, service_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        { jwt: Type.Optional(Type.String()) },
        { examples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authn-jwt/:service_id/:account/:id/authenticate',
    tbValidator(
      'param',
      Type.Object({
        account: AccountNameSchema,
        id: Type.String({
          minLength: 1,
          description: 'Represents the user/host identity',
          examples: ['SomeUserID'],
        }),
        service_id: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
    tbValidator(
      'form',
      Paths1authnJwt1ServiceId1Account1authenticatePostRequestBodyContentApplication1xWwwFormUrlencodedSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
