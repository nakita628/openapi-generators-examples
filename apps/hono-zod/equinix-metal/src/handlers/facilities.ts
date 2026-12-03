import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FindFacilitiesIncludeParameterInnerSchema } from '../components'

export const facilitiesHandler = new Hono().get(
  '/facilities',
  sValidator(
    'query',
    z.object({
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(FindFacilitiesIncludeParameterInnerSchema),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(FindFacilitiesIncludeParameterInnerSchema),
        )
        .default(['address'])
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
