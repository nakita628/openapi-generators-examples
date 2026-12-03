import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authHandler = new Hono()
  .post(
    '/auth/indieauth',
    sValidator('query', type({ accessToken: 'string' })),
    sValidator('json', type({ 'authHost?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/indieauth/callback', sValidator('query', type({ state: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/provider/indieauth',
    sValidator(
      'query',
      type({
        client_id: 'string',
        redirect_uri: 'string',
        code_challenge: 'string',
        state: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/provider/indieauth',
    sValidator(
      'form',
      type({
        'code?': 'string',
        'redirect_uri?': 'string',
        'client_id?': 'string',
        'codeVerifier?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/fediverse',
    sValidator('query', type({ accessToken: 'string' })),
    sValidator('json', type({ 'account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/fediverse/verify', sValidator('json', type({ 'code?': 'string' })), (c) => { throw new Error('Not implemented') })
