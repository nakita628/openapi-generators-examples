import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OrderSchema } from '../components'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
        'secondarySortByModifiedAt?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'modifiedSince?': 'string',
        'createdSince?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/orders/status', sValidator('json', OrderSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/orders/status/batch',
    sValidator(
      'json',
      type({
        'historical?': type('boolean').describe(
          'Defines whether you want your orders to be considered as live data or as historical data (import of past data, synchronising data). True: orders will not trigger any automation workflows. False: orders will trigger workflows as usual.',
        ),
        'notifyUrl?': type('string').describe(
          'Webhook URL to receive the status of the batch request',
        ),
        orders: type(OrderSchema).array().describe('array of order objects'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
