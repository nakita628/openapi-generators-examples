import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OrderSchema } from '../components'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    sValidator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        secondarySortByModifiedAt: z.stringbool().default(false).exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/orders/status', sValidator('json', OrderSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/orders/status/batch',
    sValidator(
      'json',
      z.object({
        historical: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Defines whether you want your orders to be considered as live data or as historical data (import of past data, synchronising data). True: orders will not trigger any automation workflows. False: orders will trigger workflows as usual.',
            examples: [true],
          })
          .exactOptional(),
        notifyUrl: z
          .string()
          .meta({
            description: 'Webhook URL to receive the status of the batch request',
            examples: ['https://en.wikipedia.org/wiki/Webhook'],
          })
          .exactOptional(),
        orders: z.array(OrderSchema).meta({ description: 'array of order objects' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
