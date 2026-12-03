import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { JsonObjectSchema } from '../components'

export const entityFacetsHandler = new Hono()
  .get(
    '/entity-facets',
    sValidator(
      'query',
      v.object({
        facet: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        filter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entity-facets',
    sValidator(
      'json',
      v.object({ facets: v.array(v.string()), query: v.optional(JsonObjectSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
