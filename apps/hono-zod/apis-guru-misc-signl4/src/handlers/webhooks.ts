import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WebhookBaseInfoSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhooks', sValidator('json', WebhookBaseInfoSchema), (c) => { throw new Error('Not implemented') })
  .get('/webhooks/:webhookId', sValidator('param', z.object({ webhookId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/webhooks/:webhookId',
    sValidator('param', z.object({ webhookId: z.string() })),
    sValidator('json', WebhookBaseInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhookId',
    sValidator('param', z.object({ webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhookId/disable',
    sValidator('param', z.object({ webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhookId/enable',
    sValidator('param', z.object({ webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
