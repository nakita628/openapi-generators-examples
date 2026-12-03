import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  IdSchema,
  DataMessageSendSchema,
  DataEditMessageSchema,
  DataEditWebhookSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .delete(
    '/webhooks/:webhook_id/:token/:message_id',
    sValidator('param', type({ webhook_id: IdSchema, token: 'string', message_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id/:token/:message_id',
    sValidator('param', type({ webhook_id: IdSchema, token: 'string', message_id: IdSchema })),
    sValidator('json', DataEditMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id/:token',
    sValidator('param', type({ webhook_id: IdSchema, token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhook_id/:token',
    sValidator('param', type({ webhook_id: IdSchema, token: 'string' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', DataMessageSendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhook_id/:token',
    sValidator('param', type({ webhook_id: IdSchema, token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id/:token',
    sValidator('param', type({ webhook_id: IdSchema, token: 'string' })),
    sValidator('json', DataEditWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/webhooks/:webhook_id', sValidator('param', type({ webhook_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/webhooks/:webhook_id',
    sValidator('param', type({ webhook_id: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id',
    sValidator('param', type({ webhook_id: IdSchema })),
    sValidator('json', DataEditWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhook_id/:token/github',
    sValidator('param', type({ webhook_id: IdSchema, token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
