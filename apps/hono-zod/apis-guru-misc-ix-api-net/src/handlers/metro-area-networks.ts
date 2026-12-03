import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const metroAreaNetworksHandler = new Hono()
  .get(
    '/metro-area-networks',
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
        name: z.string().exactOptional(),
        metro_area: z.string().exactOptional(),
        service_provider: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metro-area-networks/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
