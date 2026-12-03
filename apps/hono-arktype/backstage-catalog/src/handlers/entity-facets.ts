import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { JsonObjectSchema } from '../components'

export const entityFacetsHandler = new Hono()
  .get(
    '/entity-facets',
    sValidator(
      'query',
      type({
        facet: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entity-facets',
    sValidator('json', type({ facets: 'string[]', 'query?': JsonObjectSchema })),
    (c) => { throw new Error('Not implemented') },
  )
