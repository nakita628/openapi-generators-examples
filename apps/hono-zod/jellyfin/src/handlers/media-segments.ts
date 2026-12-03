import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MediaSegmentTypeSchema } from '../components'

export const mediaSegmentsHandler = new Hono().get(
  '/MediaSegments/:itemId',
  sValidator('param', z.object({ itemId: z.uuid() })),
  sValidator(
    'query',
    z.object({
      includeSegmentTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MediaSegmentTypeSchema),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
