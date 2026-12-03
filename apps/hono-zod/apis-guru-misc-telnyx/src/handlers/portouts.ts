import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const portoutsHandler = new Hono()
  .get(
    '/portouts',
    sValidator(
      'query',
      z.object({
        'filter[carrier_name]': z.string().exactOptional(),
        'filter[spid]': z.string().exactOptional(),
        'filter[status]': z
          .enum(['pending', 'authorized', 'ported', 'rejected', 'rejected-pending', 'canceled'])
          .exactOptional(),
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
  .get('/portouts/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/portouts/:id/comments', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/portouts/:id/comments',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        body: z
          .string()
          .meta({ description: 'Comment to post on this portout request' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/portouts/:id/:status',
    sValidator('param', z.object({ id: z.uuid(), status: z.enum(['authorized', 'rejected']) })),
    (c) => { throw new Error('Not implemented') },
  )
