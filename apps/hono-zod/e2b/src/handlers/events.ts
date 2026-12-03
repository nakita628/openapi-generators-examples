import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WebhookCreateSchema, WebhookConfigurationSchema } from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events/sandboxes/:sandboxID',
    sValidator('param', z.object({ sandboxID: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        orderAsc: z.stringbool().default(false).exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/sandboxes',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        orderAsc: z.stringbool().default(false).exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/events/webhooks', (c) => { throw new Error('Not implemented') })
  .post('/events/webhooks', sValidator('json', WebhookCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/events/webhooks/:webhookID',
    sValidator('param', z.object({ webhookID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/webhooks/:webhookID',
    sValidator('param', z.object({ webhookID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/webhooks/:webhookID',
    sValidator('param', z.object({ webhookID: z.uuid() })),
    sValidator('json', WebhookConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/webhooks/:webhookID/deliveries',
    sValidator('param', z.object({ webhookID: z.uuid() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        orderAsc: z.stringbool().default(false).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        deliveryStatus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['success', 'failed'])),
          )
          .exactOptional(),
        eventType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/webhooks/:webhookID/stats',
    sValidator('param', z.object({ webhookID: z.uuid() })),
    sValidator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
