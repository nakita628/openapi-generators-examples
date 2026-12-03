import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  IdSchema,
  DataMessageSendSchema,
  DataEditMessageSchema,
  DataEditWebhookSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .delete(
    '/webhooks/:webhook_id/:token/:message_id',
    tbValidator(
      'param',
      Type.Object({ webhook_id: IdSchema, token: Type.String(), message_id: IdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id/:token/:message_id',
    tbValidator(
      'param',
      Type.Object({ webhook_id: IdSchema, token: Type.String(), message_id: IdSchema }),
    ),
    tbValidator('json', DataEditMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id/:token',
    tbValidator('param', Type.Object({ webhook_id: IdSchema, token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhook_id/:token',
    tbValidator('param', Type.Object({ webhook_id: IdSchema, token: Type.String() })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', DataMessageSendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhook_id/:token',
    tbValidator('param', Type.Object({ webhook_id: IdSchema, token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id/:token',
    tbValidator('param', Type.Object({ webhook_id: IdSchema, token: Type.String() })),
    tbValidator('json', DataEditWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: IdSchema })),
    tbValidator('json', DataEditWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhook_id/:token/github',
    tbValidator('param', Type.Object({ webhook_id: IdSchema, token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
