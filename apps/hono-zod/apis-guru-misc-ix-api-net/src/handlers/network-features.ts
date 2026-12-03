import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const networkFeaturesHandler = new Hono()
  .get(
    '/network-features',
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
        type: z.literal('route_server').exactOptional(),
        required: z.string().exactOptional(),
        network_service: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-features/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
