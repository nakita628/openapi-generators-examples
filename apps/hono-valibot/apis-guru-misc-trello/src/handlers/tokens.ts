import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TokensWebhooksSchema } from '../components'

export const tokensHandler = new Hono()
  .get(
    '/tokens/:token',
    sValidator('param', v.object({ token: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string(), 'all'),
        webhooks: v.optional(v.string()),
        key: v.string(),
        token: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token',
    sValidator('param', v.object({ token: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/member',
    sValidator('param', v.object({ token: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/member/:field',
    sValidator('param', v.object({ token: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks',
    sValidator('param', v.object({ token: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tokens/:token/webhooks',
    sValidator('param', v.object({ token: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', TokensWebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/:token/webhooks',
    sValidator('param', v.object({ token: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', TokensWebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks/:idWebhook',
    sValidator('param', v.object({ token: v.string(), idWebhook: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token/webhooks/:idWebhook',
    sValidator('param', v.object({ token: v.string(), idWebhook: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/:field',
    sValidator('param', v.object({ token: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
