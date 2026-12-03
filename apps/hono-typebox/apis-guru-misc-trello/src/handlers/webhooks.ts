import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', WebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/',
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', WebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:idWebhook',
    tbValidator('param', Type.Object({ idWebhook: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook',
    tbValidator('param', Type.Object({ idWebhook: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', WebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:idWebhook',
    tbValidator('param', Type.Object({ idWebhook: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/active',
    tbValidator('param', Type.Object({ idWebhook: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', WebhooksActiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/callbackURL',
    tbValidator('param', Type.Object({ idWebhook: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', WebhooksCallbackURLSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/description',
    tbValidator('param', Type.Object({ idWebhook: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', WebhooksDescriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/idModel',
    tbValidator('param', Type.Object({ idWebhook: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', WebhooksIdModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:idWebhook/:field',
    tbValidator('param', Type.Object({ idWebhook: Type.String(), field: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
