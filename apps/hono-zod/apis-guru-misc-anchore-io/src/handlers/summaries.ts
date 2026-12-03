import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const summariesHandler = new Hono().get(
  '/summaries/imagetags',
  sValidator(
    'query',
    z.object({
      image_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['all', 'active', 'deleting'])),
        )
        .default(['active'])
        .exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
