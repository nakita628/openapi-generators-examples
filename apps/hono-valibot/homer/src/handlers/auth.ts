import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LoginRequestSchema, OAuth2TokenExchangeSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/sessions', sValidator('json', LoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/auth/sessions/:sessionId',
    sValidator('param', v.object({ sessionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/providers', (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/oauth2/:provider/redirect',
    sValidator('param', v.object({ provider: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/oauth2/:provider/callback',
    sValidator('param', v.object({ provider: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/oauth2/token', sValidator('json', OAuth2TokenExchangeSchema), (c) => { throw new Error('Not implemented') })
