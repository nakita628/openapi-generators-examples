import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  WebhooksSchema,
  WebhooksActiveSchema,
  WebhooksCallbackURLSchema,
  WebhooksDescriptionSchema,
  WebhooksIdModelSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .post(
    '/webhooks',
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', WebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/',
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', WebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:idWebhook',
    sValidator('param', z.object({ idWebhook: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook',
    sValidator('param', z.object({ idWebhook: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', WebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:idWebhook',
    sValidator('param', z.object({ idWebhook: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/active',
    sValidator('param', z.object({ idWebhook: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', WebhooksActiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/callbackURL',
    sValidator('param', z.object({ idWebhook: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', WebhooksCallbackURLSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/description',
    sValidator('param', z.object({ idWebhook: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', WebhooksDescriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/idModel',
    sValidator('param', z.object({ idWebhook: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', WebhooksIdModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:idWebhook/:field',
    sValidator('param', z.object({ idWebhook: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
