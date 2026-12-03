import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authHandler = new Hono()
  .post(
    '/auth/indieauth',
    sValidator('query', z.object({ accessToken: z.string() })),
    sValidator('json', z.object({ authHost: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/indieauth/callback', sValidator('query', z.object({ state: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/provider/indieauth',
    sValidator(
      'query',
      z.object({
        client_id: z.string(),
        redirect_uri: z.string(),
        code_challenge: z.string(),
        state: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/provider/indieauth',
    sValidator(
      'form',
      z.object({
        code: z.string().exactOptional(),
        redirect_uri: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        codeVerifier: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/fediverse',
    sValidator('query', z.object({ accessToken: z.string() })),
    sValidator('json', z.object({ account: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/fediverse/verify',
    sValidator('json', z.object({ code: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
