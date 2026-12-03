import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          waitingTime: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/admin/reports/completed',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/admin/reports/inprogress',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/feed/orders/status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxLot: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{maxLot}}'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderBy: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('v502556llux-01,asc')),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
          f_creationDate: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('creationDate:[2016-01-01T02:00:00.000Z TO 2021-01-01T01:59:59.999Z]'),
            ),
          ),
          f_hasInputInvoice: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          q: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                '- OrderID: v212333lux-02 \r\n- Client email: taylor@email.com \r\n- Client document: 21133355524 \r\n- Client name: Taylor',
              ),
            ),
          ),
          utc: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-2000))),
          f_shippingEstimate: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('0.days')),
          ),
          f_invoicedDate: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('invoicedDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]'),
            ),
          ),
          f_authorizedDate: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('creationDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]'),
            ),
          ),
          f_UtmSource: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('christmas_campaign')),
          ),
          f_sellerNames: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('SellerName')),
          ),
          f_callCenterOperatorName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Operator%20Name')),
          ),
          f_salesChannel: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Main')),
          ),
          salesChannelId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1'))),
          f_affiliateId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('WLM'))),
          f_status: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ready-for-handling')),
          ),
          incompleteOrders: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          f_paymentNames: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Visa')),
          ),
          f_RnB: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Free+Shipping')),
          ),
          searchField: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "\r\n- SKU ID: `25` \r\n- Gift List ID: `11223` \r\n- Transaction ID (TID): `54546300238810034995829230012` \r\n- PCI Connector's Transaction ID (TID): `7032909234899834298423209` \r\n- Payment ID (PID): `2` \r\n- Connector's NSU: `2437281`",
              ),
            ),
          ),
          f_isInstore: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders/:orderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({
            jsonSchemaExamples: ['1172452900788-01 or seq501456'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Unexpected stock shortage')),
          ).annotate({ description: 'Reason for cancelling the order.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/changes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RegisterChangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders/:orderId/conversation-message',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/interactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddLogRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/invoice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InvoiceNotificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/oms/pvt/orders/:orderId/invoice/:invoiceNumber',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
          invoiceNumber: Schema.String.annotate({ jsonSchemaExamples: ['000030711'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(UpdatepartialinvoiceSendTrackingNumberRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/oms/pvt/orders/:orderId/invoice/:invoiceNumber/tracking',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
          invoiceNumber: Schema.String.annotate({ jsonSchemaExamples: ['000030711'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateTrackingStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/pvt/orders/:orderId/payment-transaction',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/payments/:paymentId/payment-notification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
          paymentId: Schema.String.annotate({
            jsonSchemaExamples: ['F5C1A4E20D3B4E07B7E871F5B5BC9F91'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oms/pvt/orders/:orderId/start-handling',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/user/orders',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientEmail: Schema.String.annotate({ jsonSchemaExamples: ['customer@mail.com'] }),
          page: Schema.String.annotate({ jsonSchemaExamples: ['15'] }),
          per_page: Schema.String.annotate({ jsonSchemaExamples: ['15'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oms/user/orders/:orderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientEmail: Schema.String.annotate({ jsonSchemaExamples: ['customer@mail.com'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/expressions/jsonata',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TestJSONataExpressionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/feed',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxlot: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{maxLot}}'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/feed',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CommititemfeedorderstatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/feed/config',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/feed/config',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FeedConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/orders/feed/config',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/hook/config',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientEmail: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['customer@mail.com'] }),
          ),
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          per_page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['15'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/hook/config',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HookConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/orders/hook/config',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
