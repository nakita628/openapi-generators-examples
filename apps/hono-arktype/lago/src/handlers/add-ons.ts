import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AddOnCreateInputSchema, AddOnUpdateInputSchema } from '../components'

export const addOnsHandler = new Hono()
  .get(
    '/add_ons',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/add_ons', sValidator('json', AddOnCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/add_ons/:code', sValidator('param', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/add_ons/:code',
    sValidator('param', type({ code: 'string' })),
    sValidator('json', AddOnUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/add_ons/:code', sValidator('param', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
