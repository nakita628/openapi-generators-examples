import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const factHandler = new Hono()
  .get('/fact', sValidator('query', type({ 'id?': 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/fact',
    sValidator(
      'query',
      type({ fact: 'string', category: 'string', subcategory: 'string', tags: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/fact', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/fact/categories',
    sValidator(
      'query',
      type({
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/fact/fod', sValidator('query', type({ 'category?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/fact/fod/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/fact/numbers',
    sValidator(
      'query',
      type({
        number: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/onthisday/born',
    sValidator('query', type({ 'month?': 'string', 'day?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/onthisday/died',
    sValidator('query', type({ 'month?': 'string', 'day?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/onthisday/event',
    sValidator('query', type({ 'month?': 'string', 'day?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/random',
    sValidator('query', type({ 'category?': 'string', 'subcategory?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/search',
    sValidator(
      'query',
      type({ 'query?': 'string', 'category?': 'string', 'subcategory?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
