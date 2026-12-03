import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LoginRequestSchema, OAuth2TokenExchangeSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/sessions', tbValidator('json', LoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/auth/sessions/:sessionId',
    tbValidator('param', Type.Object({ sessionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/providers', (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/oauth2/:provider/redirect',
    tbValidator('param', Type.Object({ provider: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/oauth2/:provider/callback',
    tbValidator('param', Type.Object({ provider: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/oauth2/token', tbValidator('json', OAuth2TokenExchangeSchema), (c) => { throw new Error('Not implemented') })
