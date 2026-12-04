import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EventRuleMinimalSchema } from '../components'

export const eventrulesHandler = new Hono()
  .get(
    '/eventrules',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'order?': "'ASC' | 'DESC'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventrules',
    sValidator(
      'query',
      type({
        'confidential_data?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', EventRuleMinimalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eventrules/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'confidential_data?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/eventrules/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', EventRuleMinimalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/eventrules/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/eventrules/run/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
