import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const githubHandler = new Hono()
  .get('/github', (c) => { throw new Error('Not implemented') })
  .get('/github/applications', (c) => { throw new Error('Not implemented') })
  .get(
    '/github/callback',
    sValidator(
      'query',
      z.object({
        code: z.string().exactOptional(),
        state: z.string().exactOptional(),
        error: z.string().exactOptional(),
        error_description: z.string().exactOptional(),
        error_uri: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ cookie: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/github/emails', (c) => { throw new Error('Not implemented') })
  .get('/github/keys', (c) => { throw new Error('Not implemented') })
  .get(
    '/github/link',
    sValidator(
      'query',
      z.object({
        transactionId: z.string().exactOptional(),
        redirectUrl: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/github/link', (c) => { throw new Error('Not implemented') })
  .get(
    '/github/login',
    sValidator(
      'query',
      z.object({
        redirectUrl: z.string().exactOptional(),
        fromAuthorize: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/github/redeploy',
    sValidator(
      'header',
      z.object({
        'user-agent': z.string().exactOptional(),
        'x-github-event': z.string().exactOptional(),
        'x-hub-signature': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github/signup',
    sValidator(
      'query',
      z.object({
        redirectUrl: z.string().exactOptional(),
        fromAuthorize: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/github/signup',
    sValidator(
      'query',
      z.object({
        transactionId: z.string().exactOptional(),
        name: z.string().exactOptional(),
        otherId: z.string().exactOptional(),
        otherEmail: z.string().exactOptional(),
        password: z.string().exactOptional(),
        autoLink: z.string().exactOptional(),
        terms: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/github/username', (c) => { throw new Error('Not implemented') })
