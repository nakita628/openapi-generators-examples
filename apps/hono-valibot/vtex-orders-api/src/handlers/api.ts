import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        waitingTime: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/admin/reports/completed',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/admin/reports/inprogress',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/feed/orders/status',
    sValidator('query', v.object({ maxLot: v.optional(v.string(), '{{maxLot}}') })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders',
    sValidator(
      'query',
      v.object({
        orderBy: v.optional(v.string(), 'v502556llux-01,asc'),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
        f_creationDate: v.optional(
          v.string(),
          'creationDate:[2016-01-01T02:00:00.000Z TO 2021-01-01T01:59:59.999Z]',
        ),
        f_hasInputInvoice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        q: v.optional(
          v.string(),
          '- OrderID: v212333lux-02 \r\n- Client email: taylor@email.com \r\n- Client document: 21133355524 \r\n- Client name: Taylor',
        ),
        utc: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '-2000',
          ),
          v.metadata({ default: -2000 }),
        ),
        f_shippingEstimate: v.optional(v.string(), '0.days'),
        f_invoicedDate: v.optional(
          v.string(),
          'invoicedDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]',
        ),
        f_authorizedDate: v.optional(
          v.string(),
          'creationDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]',
        ),
        f_UtmSource: v.optional(v.string(), 'christmas_campaign'),
        f_sellerNames: v.optional(v.string(), 'SellerName'),
        f_callCenterOperatorName: v.optional(v.string(), 'Operator%20Name'),
        f_salesChannel: v.optional(v.string(), 'Main'),
        salesChannelId: v.optional(v.string(), '1'),
        f_affiliateId: v.optional(v.string(), 'WLM'),
        f_status: v.optional(v.string(), 'ready-for-handling'),
        incompleteOrders: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        f_paymentNames: v.optional(v.string(), 'Visa'),
        f_RnB: v.optional(v.string(), 'Free+Shipping'),
        searchField: v.optional(
          v.string(),
          "\r\n- SKU ID: `25` \r\n- Gift List ID: `11223` \r\n- Transaction ID (TID): `54546300238810034995829230012` \r\n- PCI Connector's Transaction ID (TID): `7032909234899834298423209` \r\n- Payment ID (PID): `2` \r\n- Connector's NSU: `2437281`",
        ),
        f_isInstore: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders/:orderId',
    sValidator(
      'param',
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01 or seq501456'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/cancel',
    sValidator(
      'param',
      v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        reason: v.pipe(
          v.optional(v.string(), 'Unexpected stock shortage'),
          v.description('Reason for cancelling the order.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/changes',
    sValidator(
      'param',
      v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', RegisterChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders/:orderId/conversation-message',
    sValidator(
      'param',
      v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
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
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/interactions',
    sValidator(
      'param',
      v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', AddLogRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/invoice',
    sValidator(
      'param',
      v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', InvoiceNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/oms/pvt/orders/:orderId/invoice/:invoiceNumber',
    sValidator(
      'param',
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })),
        invoiceNumber: v.pipe(v.string(), v.metadata({ examples: ['000030711'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', UpdatepartialinvoiceSendTrackingNumberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/oms/pvt/orders/:orderId/invoice/:invoiceNumber/tracking',
    sValidator(
      'param',
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })),
        invoiceNumber: v.pipe(v.string(), v.metadata({ examples: ['000030711'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', UpdateTrackingStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders/:orderId/payment-transaction',
    sValidator(
      'param',
      v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/payments/:paymentId/payment-notification',
    sValidator(
      'param',
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })),
        paymentId: v.pipe(
          v.string(),
          v.metadata({ examples: ['F5C1A4E20D3B4E07B7E871F5B5BC9F91'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/start-handling',
    sValidator(
      'param',
      v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/user/orders',
    sValidator(
      'query',
      v.object({
        clientEmail: v.pipe(v.string(), v.metadata({ examples: ['customer@mail.com'] })),
        page: v.pipe(v.string(), v.metadata({ examples: ['15'] })),
        per_page: v.pipe(v.string(), v.metadata({ examples: ['15'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/user/orders/:orderId',
    sValidator(
      'param',
      v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
    ),
    sValidator(
      'query',
      v.object({
        clientEmail: v.pipe(v.string(), v.metadata({ examples: ['customer@mail.com'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/expressions/jsonata',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', TestJSONataExpressionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/feed',
    sValidator('query', v.object({ maxlot: v.optional(v.string(), '{{maxLot}}') })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/feed',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', CommititemfeedorderstatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/feed/config',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/feed/config',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', FeedConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/orders/feed/config',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/hook/config',
    sValidator(
      'query',
      v.partial(
        v.object({
          clientEmail: v.pipe(v.string(), v.metadata({ examples: ['customer@mail.com'] })),
          page: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          per_page: v.pipe(v.string(), v.metadata({ examples: ['15'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/hook/config',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', HookConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/orders/hook/config',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
