import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        waitingTime: z
          .int()
          .meta({
            description:
              'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/admin/reports/completed',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/admin/reports/inprogress',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/feed/orders/status',
    sValidator('query', z.object({ maxLot: z.string().default('{{maxLot}}') })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders',
    sValidator(
      'query',
      z.object({
        orderBy: z.string().default('v502556llux-01,asc').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(15)
          .exactOptional(),
        f_creationDate: z
          .string()
          .default('creationDate:[2016-01-01T02:00:00.000Z TO 2021-01-01T01:59:59.999Z]'),
        f_hasInputInvoice: z.stringbool().default(false).exactOptional(),
        q: z
          .string()
          .default(
            '- OrderID: v212333lux-02 \r\n- Client email: taylor@email.com \r\n- Client document: 21133355524 \r\n- Client name: Taylor',
          )
          .exactOptional(),
        utc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-2000)
          .exactOptional(),
        f_shippingEstimate: z.string().default('0.days').exactOptional(),
        f_invoicedDate: z
          .string()
          .default('invoicedDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]')
          .exactOptional(),
        f_authorizedDate: z
          .string()
          .default('creationDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]')
          .exactOptional(),
        f_UtmSource: z.string().default('christmas_campaign').exactOptional(),
        f_sellerNames: z.string().default('SellerName').exactOptional(),
        f_callCenterOperatorName: z.string().default('Operator%20Name').exactOptional(),
        f_salesChannel: z.string().default('Main').exactOptional(),
        salesChannelId: z.string().default('1').exactOptional(),
        f_affiliateId: z.string().default('WLM').exactOptional(),
        f_status: z.string().default('ready-for-handling').exactOptional(),
        incompleteOrders: z.stringbool().default(true).exactOptional(),
        f_paymentNames: z.string().default('Visa').exactOptional(),
        f_RnB: z.string().default('Free+Shipping').exactOptional(),
        searchField: z
          .string()
          .default(
            "\r\n- SKU ID: `25` \r\n- Gift List ID: `11223` \r\n- Transaction ID (TID): `54546300238810034995829230012` \r\n- PCI Connector's Transaction ID (TID): `7032909234899834298423209` \r\n- Payment ID (PID): `2` \r\n- Connector's NSU: `2437281`",
          )
          .exactOptional(),
        f_isInstore: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders/:orderId',
    sValidator(
      'param',
      z.object({ orderId: z.string().meta({ examples: ['1172452900788-01 or seq501456'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/cancel',
    sValidator('param', z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        reason: z
          .string()
          .default('Unexpected stock shortage')
          .meta({ description: 'Reason for cancelling the order.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/changes',
    sValidator('param', z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', RegisterChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders/:orderId/conversation-message',
    sValidator('param', z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) })),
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
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/interactions',
    sValidator('param', z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', AddLogRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/invoice',
    sValidator('param', z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', InvoiceNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/oms/pvt/orders/:orderId/invoice/:invoiceNumber',
    sValidator(
      'param',
      z.object({
        orderId: z.string().meta({ examples: ['1172452900788-01'] }),
        invoiceNumber: z.string().meta({ examples: ['000030711'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', UpdatepartialinvoiceSendTrackingNumberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/oms/pvt/orders/:orderId/invoice/:invoiceNumber/tracking',
    sValidator(
      'param',
      z.object({
        orderId: z.string().meta({ examples: ['1172452900788-01'] }),
        invoiceNumber: z.string().meta({ examples: ['000030711'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', UpdateTrackingStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders/:orderId/payment-transaction',
    sValidator('param', z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/payments/:paymentId/payment-notification',
    sValidator(
      'param',
      z.object({
        orderId: z.string().meta({ examples: ['1172452900788-01'] }),
        paymentId: z.string().meta({ examples: ['F5C1A4E20D3B4E07B7E871F5B5BC9F91'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/start-handling',
    sValidator('param', z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/user/orders',
    sValidator(
      'query',
      z.object({
        clientEmail: z.string().meta({ examples: ['customer@mail.com'] }),
        page: z.string().meta({ examples: ['15'] }),
        per_page: z.string().meta({ examples: ['15'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/user/orders/:orderId',
    sValidator('param', z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) })),
    sValidator(
      'query',
      z.object({ clientEmail: z.string().meta({ examples: ['customer@mail.com'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/expressions/jsonata',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', TestJSONataExpressionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/feed',
    sValidator('query', z.object({ maxlot: z.string().default('{{maxLot}}') })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/feed',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', CommititemfeedorderstatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/feed/config',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/feed/config',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', FeedConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/orders/feed/config',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/hook/config',
    sValidator(
      'query',
      z.object({
        clientEmail: z
          .string()
          .meta({ examples: ['customer@mail.com'] })
          .exactOptional(),
        page: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
        per_page: z
          .string()
          .meta({ examples: ['15'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/hook/config',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', HookConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/orders/hook/config',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
