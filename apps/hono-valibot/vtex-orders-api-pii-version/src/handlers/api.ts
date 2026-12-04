import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { InvoiceNotificationRequestSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/orders/extendsearch/orders',
    sValidator(
      'query',
      v.object({
        f_hasInputInvoice: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator(
      'json',
      v.object({
        f_creationDate: v.pipe(
          v.string(),
          v.description(
            'Concatened value sufix {{creationDate}} and range date in Timestamp format.',
          ),
          v.metadata({
            examples: ['creationDate:[2021-11-01T00:00:00.000Z TO 2022-11-10T02:00:00.000Z]'],
          }),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of the page to be retrieved.'),
          v.metadata({ examples: [1] }),
        ),
        per_page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of orders per page.'),
          v.metadata({ examples: [15] }),
        ),
        q: v.optional(
          v.pipe(
            v.string(),
            v.description('Full-text search for the orders.'),
            v.metadata({ examples: ['Postman Test'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/pvt/document/:orderId',
    sValidator(
      'param',
      v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['70caf3941s6df1'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/actions/start-handling',
    sValidator(
      'param',
      v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['70caf3941s6df1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/cancel',
    sValidator(
      'param',
      v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['70caf3941s6df1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          reason: v.pipe(
            v.string(),
            v.description('Reason for cancelling the order.'),
            v.metadata({ examples: ['Unexpected stock shortage'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/invoices',
    sValidator(
      'param',
      v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['70caf3941s6df1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', InvoiceNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/payment/:paymentId/notify-payment',
    sValidator(
      'param',
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['70caf3941s6df1'] })),
        paymentId: v.pipe(v.string(), v.metadata({ examples: ['45hsfg5jkyu1384jdsfgh654sfgj1'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
