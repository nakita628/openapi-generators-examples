import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FeatureCreateInputSchema, FeatureUpdateInputSchema } from '../components'

export const featuresHandler = new Hono()
  .get(
    '/features',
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
        'search_term?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/features', sValidator('json', FeatureCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/features/:code', sValidator('param', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/features/:code',
    sValidator('param', type({ code: 'string' })),
    sValidator('json', FeatureUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/features/:code', sValidator('param', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/features/:code/privileges/:privilege_code',
    sValidator('param', type({ code: 'string', privilege_code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
