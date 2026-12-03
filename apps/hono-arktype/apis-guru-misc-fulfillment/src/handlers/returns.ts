import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const returnsHandler = new Hono()
  .get(
    '/returns',
    sValidator(
      'query',
      type({
        fromDate: 'string',
        toDate: 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
  .put(
    '/returns',
    sValidator(
      'json',
      type({
        items: type(type({ quantityExpected: 'number.integer >= 1', sku: 'string' })).array(),
        'merchantOrderId?': 'string',
        recipient: Paths1ordersPostRequestBodyContentApplication1jsonSchemaPropertiesRecipient,
        rmaNumber: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
