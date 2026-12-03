import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .put(
    '/user',
    tbValidator(
      'json',
      Type.Object({
        email: Type.Optional(Type.String({ format: 'email' })),
        phone: Type.Optional(Type.String()),
        password: Type.Optional(Type.String()),
        nonce: Type.Optional(Type.String()),
        data: Type.Optional(Type.Object({})),
        app_metadata: Type.Optional(Type.Object({})),
        channel: Type.Optional(Type.Union([Type.Literal('sms'), Type.Literal('whatsapp')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/identities/authorize',
    tbValidator(
      'query',
      Type.Object({
        provider: Type.String({ pattern: '^[a-zA-Z0-9]+$' }),
        scopes: Type.String({ pattern: '[^ ]+( +[^ ]+)*' }),
        redirect_to: Type.Optional(Type.String({ format: 'uri' })),
        code_challenge_method: Type.Optional(
          Type.Union([Type.Literal('plain'), Type.Literal('s256')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/identities/:identityId',
    tbValidator('param', Type.Object({ identityId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/oauth/grants', (c) => { throw new Error('Not implemented') })
  .delete(
    '/user/oauth/grants',
    tbValidator('query', Type.Object({ client_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
