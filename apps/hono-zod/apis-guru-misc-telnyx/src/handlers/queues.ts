import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const queuesHandler = new Hono()
  .get('/queues/:queue_name', sValidator('param', z.object({ queue_name: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/queues/:queue_name/calls',
    sValidator('param', z.object({ queue_name: z.string() })),
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queue_name/calls/:call_control_id',
    sValidator('param', z.object({ queue_name: z.string(), call_control_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
