import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LoginRequestSchema, OAuth2TokenExchangeSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/sessions', sValidator('json', LoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/auth/sessions/:sessionId',
    sValidator('param', type({ sessionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/providers', (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/oauth2/:provider/redirect',
    sValidator('param', type({ provider: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/oauth2/:provider/callback',
    sValidator('param', type({ provider: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/oauth2/token', sValidator('json', OAuth2TokenExchangeSchema), (c) => { throw new Error('Not implemented') })
