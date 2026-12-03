import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  WebhooksWebhookCreatePayloadSchema,
  WebhooksWebhookUpdatePayloadSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator('query', z.object({ filters: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhooks', sValidator('json', WebhooksWebhookCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/webhooks/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WebhooksWebhookUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhooks/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/webhooks/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
