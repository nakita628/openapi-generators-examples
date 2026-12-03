import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WebhookBaseInfoSchema } from '../components'

export const webhooksHandler = new Hono()
  .get('/webhooks', sValidator('query', v.partial(v.object({ teamId: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post('/webhooks', sValidator('json', WebhookBaseInfoSchema), (c) => { throw new Error('Not implemented') })
  .get('/webhooks/:webhookId', sValidator('param', v.object({ webhookId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/webhooks/:webhookId',
    sValidator('param', v.object({ webhookId: v.string() })),
    sValidator('json', WebhookBaseInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhookId',
    sValidator('param', v.object({ webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhookId/disable',
    sValidator('param', v.object({ webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhookId/enable',
    sValidator('param', v.object({ webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
