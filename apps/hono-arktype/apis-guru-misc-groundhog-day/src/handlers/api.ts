import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get('/api/v1', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/groundhogs',
    sValidator(
      'query',
      type({ 'country?': 'string', 'isGroundhog?': "'1' | '0' | 'true' | 'false'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/groundhogs/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/predictions',
    sValidator(
      'query',
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1886'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/spec', (c) => { throw new Error('Not implemented') })
