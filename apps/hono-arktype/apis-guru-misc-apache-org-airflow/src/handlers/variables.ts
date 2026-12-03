import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { VariableSchema } from '../components'

export const variablesHandler = new Hono()
  .get(
    '/variables',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order_by?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/variables', sValidator('json', VariableSchema), (c) => { throw new Error('Not implemented') })
  .get('/variables/:variable_key', sValidator('param', type({ variable_key: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/variables/:variable_key',
    sValidator('param', type({ variable_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/variables/:variable_key',
    sValidator('param', type({ variable_key: 'string' })),
    sValidator(
      'query',
      type({
        'update_mask?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
