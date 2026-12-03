import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const authnGcpHandler = new Hono()
  .post(
    '/authn-gcp/:account/authenticate',
    tbValidator('param', Type.Object({ account: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
        'accept-encoding': Type.Optional(Type.Literal('base64')),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        { jwt: Type.Optional(Type.String()) },
        {
          description: 'Google Cloud instance identity token',
          examples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authn-gcp/:account/status',
    tbValidator('param', Type.Object({ account: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
