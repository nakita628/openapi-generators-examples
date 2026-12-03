import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({ webhook_id: IdSchema, token: z.string(), message_id: IdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id/:token/:message_id',
    sValidator(
      'param',
      z.object({ webhook_id: IdSchema, token: z.string(), message_id: IdSchema }),
    ),
    sValidator('json', DataEditMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id/:token',
    sValidator('param', z.object({ webhook_id: IdSchema, token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhook_id/:token',
    sValidator('param', z.object({ webhook_id: IdSchema, token: z.string() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', DataMessageSendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhook_id/:token',
    sValidator('param', z.object({ webhook_id: IdSchema, token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id/:token',
    sValidator('param', z.object({ webhook_id: IdSchema, token: z.string() })),
    sValidator('json', DataEditWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/webhooks/:webhook_id', sValidator('param', z.object({ webhook_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: IdSchema })),
    sValidator('json', DataEditWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhook_id/:token/github',
    sValidator('param', z.object({ webhook_id: IdSchema, token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
