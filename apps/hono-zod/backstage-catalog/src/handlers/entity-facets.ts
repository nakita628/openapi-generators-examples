import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { JsonObjectSchema } from '../components'

export const entityFacetsHandler = new Hono()
  .get(
    '/entity-facets',
    sValidator(
      'query',
      z.object({
        facet: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entity-facets',
    sValidator(
      'json',
      z.object({ facets: z.array(z.string()), query: JsonObjectSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
