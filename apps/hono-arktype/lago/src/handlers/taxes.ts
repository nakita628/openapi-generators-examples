import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TaxCreateInputSchema, TaxUpdateInputSchema } from '../components'

export const taxesHandler = new Hono()
  .get(
    '/taxes',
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
  .post('/taxes', sValidator('json', TaxCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/taxes/:code', sValidator('param', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/taxes/:code',
    sValidator('param', type({ code: 'string' })),
    sValidator('json', TaxUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/taxes/:code', sValidator('param', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
