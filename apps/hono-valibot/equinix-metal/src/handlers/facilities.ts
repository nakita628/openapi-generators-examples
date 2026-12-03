import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FindFacilitiesIncludeParameterInnerSchema } from '../components'

export const facilitiesHandler = new Hono().get(
  '/facilities',
  sValidator(
    'query',
    v.object({
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(FindFacilitiesIncludeParameterInnerSchema),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(FindFacilitiesIncludeParameterInnerSchema),
        ),
        ['address'],
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
