import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  StatusQuerySchema,
  DurationIntervalSchema,
  PriceCreateSchema,
  PriceListIncludeEnumSchema,
  CatalogTypeQueryEnumSchema,
  PriceIncludeEnumSchema,
  PriceUpdateSchema,
} from '../components'

export const pricesHandler = new Hono()
  .get(
    '/prices',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'after?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PriceListIncludeEnumSchema).array(),
        ),
        'order_by?': 'string',
        'product_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StatusQuerySchema).array(),
        ),
        'recurring?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'billing_cycle.interval?': DurationIntervalSchema,
        'billing_cycle.frequency?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'type?': CatalogTypeQueryEnumSchema,
      }),
    ),
    sValidator('header', type({ 'skip-count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/prices', sValidator('json', PriceCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/prices/:price_id',
    sValidator('param', type({ price_id: 'string' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PriceIncludeEnumSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/prices/:price_id',
    sValidator('param', type({ price_id: 'string' })),
    sValidator('json', PriceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
