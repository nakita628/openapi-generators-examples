import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { WebhookBaseInfoSchema } from '../components'

export const webhooksHandler = new Hono()
  .get('/webhooks', sValidator('query', type({ 'teamId?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/webhooks', sValidator('json', WebhookBaseInfoSchema), (c) => { throw new Error('Not implemented') })
  .get('/webhooks/:webhookId', sValidator('param', type({ webhookId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/webhooks/:webhookId',
    sValidator('param', type({ webhookId: 'string' })),
    sValidator('json', WebhookBaseInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/webhooks/:webhookId', sValidator('param', type({ webhookId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/webhooks/:webhookId/disable',
    sValidator('param', type({ webhookId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhookId/enable',
    sValidator('param', type({ webhookId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
