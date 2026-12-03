import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AddLogRequestSchema,
  CommititemfeedorderstatusRequestSchema,
  FeedConfigurationRequestSchema,
  HookConfigurationRequestSchema,
  InvoiceNotificationRequestSchema,
  RegisterChangeRequestSchema,
  TestJSONataExpressionSchema,
  UpdateTrackingStatusRequestSchema,
  UpdatepartialinvoiceSendTrackingNumberRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        waitingTime: type('number.integer').describe(
          'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/admin/reports/completed',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/admin/reports/inprogress',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/feed/orders/status',
    sValidator('query', type({ maxLot: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders',
    sValidator(
      'query',
      type({
        'orderBy?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        f_creationDate: 'string',
        'f_hasInputInvoice?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'q?': 'string',
        'utc?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'f_shippingEstimate?': 'string',
        'f_invoicedDate?': 'string',
        'f_authorizedDate?': 'string',
        'f_UtmSource?': 'string',
        'f_sellerNames?': 'string',
        'f_callCenterOperatorName?': 'string',
        'f_salesChannel?': 'string',
        'salesChannelId?': 'string',
        'f_affiliateId?': 'string',
        'f_status?': 'string',
        'incompleteOrders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'f_paymentNames?': 'string',
        'f_RnB?': 'string',
        'searchField?': 'string',
        'f_isInstore?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders/:orderId',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/cancel',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
      'json',
      type({ 'reason?': type('string').describe('Reason for cancelling the order.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/changes',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', RegisterChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders/:orderId/conversation-message',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('query', type({ 'reason?': 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/interactions',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', AddLogRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/invoice',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', InvoiceNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/oms/pvt/orders/:orderId/invoice/:invoiceNumber',
    sValidator('param', type({ orderId: 'string', invoiceNumber: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', UpdatepartialinvoiceSendTrackingNumberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/oms/pvt/orders/:orderId/invoice/:invoiceNumber/tracking',
    sValidator('param', type({ orderId: 'string', invoiceNumber: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', UpdateTrackingStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders/:orderId/payment-transaction',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/payments/:paymentId/payment-notification',
    sValidator('param', type({ orderId: 'string', paymentId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/start-handling',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/user/orders',
    sValidator('query', type({ clientEmail: 'string', page: 'string', per_page: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/user/orders/:orderId',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('query', type({ clientEmail: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/expressions/jsonata',
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', TestJSONataExpressionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/feed',
    sValidator('query', type({ maxlot: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/feed',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', CommititemfeedorderstatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/feed/config',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/feed/config',
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', FeedConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/orders/feed/config',
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/hook/config',
    sValidator(
      'query',
      type({ 'clientEmail?': 'string', 'page?': 'string', 'per_page?': 'string' }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/hook/config',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', HookConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/orders/hook/config',
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
