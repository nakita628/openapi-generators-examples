import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { InvoiceNotificationRequestSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/orders/extendsearch/orders',
    sValidator(
      'query',
      type({
        'f_hasInputInvoice?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        f_creationDate: type('string').describe(
          'Concatened value sufix {{creationDate}} and range date in Timestamp format.',
        ),
        page: type('number.integer').describe('Number of the page to be retrieved.'),
        per_page: type('number.integer').describe('Number of orders per page.'),
        'q?': type('string').describe('Full-text search for the orders.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/pvt/document/:orderId',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('query', type({ 'reason?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/actions/start-handling',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/cancel',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({ 'reason?': type('string').describe('Reason for cancelling the order.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/invoices',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', InvoiceNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/pvt/document/:orderId/payment/:paymentId/notify-payment',
    sValidator('param', type({ orderId: 'string', paymentId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
