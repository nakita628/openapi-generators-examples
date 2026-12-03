import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoriesHandler = new Hono()
  .get('/categories', sValidator('query', type({ 'expand?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/categories/keywords', sValidator('query', type({ 'expand?': 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/categories/keywords/:id_keyword',
    sValidator(
      'param',
      type({
        id_keyword: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
