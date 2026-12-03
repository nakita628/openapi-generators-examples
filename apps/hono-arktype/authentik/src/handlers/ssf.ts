import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeliveryMethodEnumSchema } from '../components'

export const ssfHandler = new Hono()
  .get(
    '/ssf/streams/',
    sValidator(
      'query',
      type({
        'delivery_method?': DeliveryMethodEnumSchema,
        'endpoint_url?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ssf/streams/:uuid/', sValidator('param', type({ uuid: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/ssf/streams/:uuid/', sValidator('param', type({ uuid: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
