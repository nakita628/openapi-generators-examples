import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', WebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/',
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', WebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:idWebhook',
    sValidator('param', type({ idWebhook: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook',
    sValidator('param', type({ idWebhook: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', WebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:idWebhook',
    sValidator('param', type({ idWebhook: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/active',
    sValidator('param', type({ idWebhook: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', WebhooksActiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/callbackURL',
    sValidator('param', type({ idWebhook: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', WebhooksCallbackURLSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/description',
    sValidator('param', type({ idWebhook: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', WebhooksDescriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/idModel',
    sValidator('param', type({ idWebhook: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', WebhooksIdModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:idWebhook/:field',
    sValidator('param', type({ idWebhook: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
