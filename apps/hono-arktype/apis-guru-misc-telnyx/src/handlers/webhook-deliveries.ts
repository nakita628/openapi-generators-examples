import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const webhookDeliveriesHandler = new Hono()
  .get(
    '/webhook_deliveries',
    sValidator(
      'query',
      type({
        'filter[status][eq]?': "'delivered' | 'failed'",
        'filter[webhook][contains]?': 'string',
        'filter[attempts][contains]?': 'string',
        'filter[started_at][gte]?': 'string',
        'filter[started_at][lte]?': 'string',
        'filter[finished_at][gte]?': 'string',
        'filter[finished_at][lte]?': 'string',
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/webhook_deliveries/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
