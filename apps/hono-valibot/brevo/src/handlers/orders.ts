import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OrderSchema } from '../components'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(100n),
          ),
          '50',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        secondarySortByModifiedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        modifiedSince: v.optional(v.string()),
        createdSince: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/orders/status', sValidator('json', OrderSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/orders/status/batch',
    sValidator(
      'json',
      v.object({
        historical: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Defines whether you want your orders to be considered as live data or as historical data (import of past data, synchronising data). True: orders will not trigger any automation workflows. False: orders will trigger workflows as usual.',
          ),
          v.metadata({ examples: [true] }),
        ),
        notifyUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('Webhook URL to receive the status of the batch request'),
            v.metadata({ examples: ['https://en.wikipedia.org/wiki/Webhook'] }),
          ),
        ),
        orders: v.pipe(v.array(OrderSchema), v.description('array of order objects')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
