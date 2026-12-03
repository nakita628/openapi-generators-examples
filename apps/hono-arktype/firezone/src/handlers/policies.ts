import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PolicyCreateRequestSchema, PolicyUpdateRequestSchema } from '../components'

export const policiesHandler = new Hono()
  .get('/policies/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/policies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/policies/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/policies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_cursor?': 'string',
        'group_id?': 'string',
        'resource_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/policies', sValidator('json', PolicyCreateRequestSchema), (c) => { throw new Error('Not implemented') })
