import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const authHandler = new Hono()
  .post(
    '/auth/indieauth',
    tbValidator('query', Type.Object({ accessToken: Type.String() })),
    tbValidator('json', Type.Object({ authHost: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/indieauth/callback',
    tbValidator('query', Type.Object({ state: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/provider/indieauth',
    tbValidator(
      'query',
      Type.Object({
        client_id: Type.String(),
        redirect_uri: Type.String(),
        code_challenge: Type.String(),
        state: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/provider/indieauth',
    tbValidator(
      'form',
      Type.Object({
        code: Type.Optional(Type.String()),
        redirect_uri: Type.Optional(Type.String()),
        client_id: Type.Optional(Type.String()),
        codeVerifier: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/fediverse',
    tbValidator('query', Type.Object({ accessToken: Type.String() })),
    tbValidator('json', Type.Object({ account: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/fediverse/verify',
    tbValidator('json', Type.Object({ code: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
