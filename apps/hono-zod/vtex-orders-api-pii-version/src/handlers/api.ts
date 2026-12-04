import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InvoiceNotificationRequestSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/orders/extendsearch/orders',
    sValidator(
      'query',
      z.object({ f_hasInputInvoice: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        f_creationDate: z
          .string()
          .meta({
            description:
              'Concatened value sufix {{creationDate}} and range date in Timestamp format.',
            examples: ['creationDate:[2021-11-01T00:00:00.000Z TO 2022-11-10T02:00:00.000Z]'],
          }),
        page: z.int().meta({ description: 'Number of the page to be retrieved.', examples: [1] }),
        per_page: z.int().meta({ description: 'Number of orders per page.', examples: [15] }),
        q: z
          .string()
          .meta({ description: 'Full-text search for the orders.', examples: ['Postman Test'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/pvt/document/:orderId',
    sValidator('param', z.object({ orderId: z.string().meta({ examples: ['70caf3941s6df1'] }) })),
    sValidator(
      'query',
      z.object({
        reason: z
          .string()
          .meta({ examples: ['data-validation'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/actions/start-handling',
    sValidator('param', z.object({ orderId: z.string().meta({ examples: ['70caf3941s6df1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/cancel',
    sValidator('param', z.object({ orderId: z.string().meta({ examples: ['70caf3941s6df1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        reason: z
          .string()
          .meta({
            description: 'Reason for cancelling the order.',
            examples: ['Unexpected stock shortage'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/invoices',
    sValidator('param', z.object({ orderId: z.string().meta({ examples: ['70caf3941s6df1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', InvoiceNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/payment/:paymentId/notify-payment',
    sValidator(
      'param',
      z.object({
        orderId: z.string().meta({ examples: ['70caf3941s6df1'] }),
        paymentId: z.string().meta({ examples: ['45hsfg5jkyu1384jdsfgh654sfgj1'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
