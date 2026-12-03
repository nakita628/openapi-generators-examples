import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const requirementTypesHandler = new Hono()
  .get(
    '/requirement_types',
    sValidator(
      'query',
      type({
        'filter[name][contains]?': 'string',
        'sort[]?': "'created_at' | 'name' | 'updated_at'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/requirement_types/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
