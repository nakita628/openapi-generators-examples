import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const spotMarketRequestsHandler = new Hono()
  .get(
    '/spot-market-requests/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spot-market-requests/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ force_termination: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
