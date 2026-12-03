import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const githubHandler = new Hono()
  .get('/github', (c) => { throw new Error('Not implemented') })
  .get('/github/applications', (c) => { throw new Error('Not implemented') })
  .get(
    '/github/callback',
    sValidator(
      'query',
      v.partial(
        v.object({
          code: v.string(),
          state: v.string(),
          error: v.string(),
          error_description: v.string(),
          error_uri: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ cookie: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/github/emails', (c) => { throw new Error('Not implemented') })
  .get('/github/keys', (c) => { throw new Error('Not implemented') })
  .get(
    '/github/link',
    sValidator(
      'query',
      v.partial(v.object({ transactionId: v.string(), redirectUrl: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/github/link', (c) => { throw new Error('Not implemented') })
  .get(
    '/github/login',
    sValidator(
      'query',
      v.partial(v.object({ redirectUrl: v.string(), fromAuthorize: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/github/redeploy',
    sValidator(
      'header',
      v.partial(
        v.object({
          'user-agent': v.string(),
          'x-github-event': v.string(),
          'x-hub-signature': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/signup',
    sValidator(
      'query',
      v.partial(v.object({ redirectUrl: v.string(), fromAuthorize: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/github/signup',
    sValidator(
      'query',
      v.partial(
        v.object({
          transactionId: v.string(),
          name: v.string(),
          otherId: v.string(),
          otherEmail: v.string(),
          password: v.string(),
          autoLink: v.string(),
          terms: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/github/username', (c) => { throw new Error('Not implemented') })
