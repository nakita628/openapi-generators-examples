import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bgpHandler = new Hono()
  .get(
    '/bgp/sessions/:id',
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
  .put(
    '/bgp/sessions/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', z.boolean()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/bgp/sessions/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
