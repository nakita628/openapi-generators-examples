import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  IdSchema,
  DataMessageSendSchema,
  DataEditMessageSchema,
  DataEditWebhookSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .delete(
    '/webhooks/:webhook_id/:token/:message_id',
    sValidator(
      'param',
      v.object({ webhook_id: IdSchema, token: v.string(), message_id: IdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id/:token/:message_id',
    sValidator(
      'param',
      v.object({ webhook_id: IdSchema, token: v.string(), message_id: IdSchema }),
    ),
    sValidator('json', DataEditMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id/:token',
    sValidator('param', v.object({ webhook_id: IdSchema, token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhook_id/:token',
    sValidator('param', v.object({ webhook_id: IdSchema, token: v.string() })),
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', DataMessageSendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhook_id/:token',
    sValidator('param', v.object({ webhook_id: IdSchema, token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id/:token',
    sValidator('param', v.object({ webhook_id: IdSchema, token: v.string() })),
    sValidator('json', DataEditWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/webhooks/:webhook_id', sValidator('param', v.object({ webhook_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/webhooks/:webhook_id',
    sValidator('param', v.object({ webhook_id: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id',
    sValidator('param', v.object({ webhook_id: IdSchema })),
    sValidator('json', DataEditWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhook_id/:token/github',
    sValidator('param', v.object({ webhook_id: IdSchema, token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
