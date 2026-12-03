import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateBroadcastOptionsSchema,
  UpdateBroadcastOptionsSchema,
  SendBroadcastOptionsSchema,
} from '../components'

export const broadcastsHandler = new Hono()
  .get(
    '/broadcasts',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/broadcasts', sValidator('json', CreateBroadcastOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/broadcasts/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/broadcasts/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/broadcasts/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateBroadcastOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcasts/:id/send',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SendBroadcastOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/broadcasts/:id/cancel', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post('/broadcasts/:id/duplicate', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/broadcasts/:id/recipients',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        type: z.enum([
          'sent',
          'delivered',
          'opened',
          'clicked',
          'bounced',
          'complained',
          'unsubscribed',
          'suppressed',
        ]),
        email: z.string().exactOptional(),
        bounce_type: z.enum(['permanent', 'transient', 'undetermined']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/broadcasts/:id/clicked-links',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
