import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const routeHandler = new Hono()
  .get(
    '/route',
    sValidator(
      'query',
      z.object({
        intranet: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route/batch',
    sValidator(
      'query',
      z.object({
        intranet: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    sValidator('json', z.array(z.string()).meta({ examples: [['user1', 'user2', 'user3']] })),
    (c) => { throw new Error('Not implemented') },
  )
