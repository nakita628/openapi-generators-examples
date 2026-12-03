import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ecosystemsHandler = new Hono()
  .get(
    '/ecosystems/:ecosystem_id',
    sValidator('param', type({ ecosystem_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/categories',
    sValidator('param', type({ ecosystem_id: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/categories/:id',
    sValidator('param', type({ ecosystem_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/categories/:id/listings',
    sValidator('param', type({ ecosystem_id: 'string', id: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/collections',
    sValidator('param', type({ ecosystem_id: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/collections/:id',
    sValidator('param', type({ ecosystem_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/collections/:id/listings',
    sValidator('param', type({ ecosystem_id: 'string', id: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/listings',
    sValidator('param', type({ ecosystem_id: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'external_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/listings/:id',
    sValidator('param', type({ ecosystem_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/products',
    sValidator('param', type({ ecosystem_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/products/:id',
    sValidator('param', type({ ecosystem_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/products/:id/listings',
    sValidator('param', type({ ecosystem_id: 'string', id: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
