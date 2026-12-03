import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CustomPageSchema } from '../components'

export const custompagesHandler = new Hono()
  .get(
    '/custompages',
    sValidator(
      'query',
      type({
        'perPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/custompages', sValidator('json', CustomPageSchema), (c) => { throw new Error('Not implemented') })
  .get('/custompages/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/custompages/:slug',
    sValidator('param', type({ slug: 'string' })),
    sValidator('json', CustomPageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/custompages/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
