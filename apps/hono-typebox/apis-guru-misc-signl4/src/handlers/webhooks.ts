import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { WebhookBaseInfoSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhooks', tbValidator('json', WebhookBaseInfoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    tbValidator('json', WebhookBaseInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhookId/disable',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhookId/enable',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
