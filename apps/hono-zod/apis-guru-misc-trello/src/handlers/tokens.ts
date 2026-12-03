import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TokensWebhooksSchema } from '../components'

export const tokensHandler = new Hono()
  .get(
    '/tokens/:token',
    sValidator('param', z.object({ token: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        webhooks: z.string().exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token',
    sValidator('param', z.object({ token: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/member',
    sValidator('param', z.object({ token: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/member/:field',
    sValidator('param', z.object({ token: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks',
    sValidator('param', z.object({ token: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tokens/:token/webhooks',
    sValidator('param', z.object({ token: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', TokensWebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/:token/webhooks',
    sValidator('param', z.object({ token: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', TokensWebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks/:idWebhook',
    sValidator('param', z.object({ token: z.string(), idWebhook: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token/webhooks/:idWebhook',
    sValidator('param', z.object({ token: z.string(), idWebhook: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/:field',
    sValidator('param', z.object({ token: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
