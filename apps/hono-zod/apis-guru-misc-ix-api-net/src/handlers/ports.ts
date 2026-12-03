import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const portsHandler = new Hono()
  .get(
    '/ports',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        state: z.string().exactOptional(),
        state__is_not: z.string().exactOptional(),
        media_type: z.string().exactOptional(),
        pop: z.string().exactOptional(),
        name: z.string().exactOptional(),
        external_ref: z.string().exactOptional(),
        device: z.string().exactOptional(),
        speed: z.string().exactOptional(),
        connection: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ports/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
