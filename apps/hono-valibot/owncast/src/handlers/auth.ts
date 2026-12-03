import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authHandler = new Hono()
  .post(
    '/auth/indieauth',
    sValidator('query', v.object({ accessToken: v.string() })),
    sValidator('json', v.partial(v.object({ authHost: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/indieauth/callback', sValidator('query', v.object({ state: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/provider/indieauth',
    sValidator(
      'query',
      v.object({
        client_id: v.string(),
        redirect_uri: v.string(),
        code_challenge: v.string(),
        state: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/provider/indieauth',
    sValidator(
      'form',
      v.partial(
        v.object({
          code: v.string(),
          redirect_uri: v.string(),
          client_id: v.string(),
          codeVerifier: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/fediverse',
    sValidator('query', v.object({ accessToken: v.string() })),
    sValidator('json', v.partial(v.object({ account: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/fediverse/verify',
    sValidator('json', v.partial(v.object({ code: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
