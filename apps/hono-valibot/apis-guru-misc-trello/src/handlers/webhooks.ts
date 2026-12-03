import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', WebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/',
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', WebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:idWebhook',
    sValidator('param', v.object({ idWebhook: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook',
    sValidator('param', v.object({ idWebhook: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', WebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:idWebhook',
    sValidator('param', v.object({ idWebhook: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/active',
    sValidator('param', v.object({ idWebhook: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', WebhooksActiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/callbackURL',
    sValidator('param', v.object({ idWebhook: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', WebhooksCallbackURLSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/description',
    sValidator('param', v.object({ idWebhook: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', WebhooksDescriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/idModel',
    sValidator('param', v.object({ idWebhook: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', WebhooksIdModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:idWebhook/:field',
    sValidator('param', v.object({ idWebhook: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
