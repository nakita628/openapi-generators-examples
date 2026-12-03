import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { IssueRefundRequestSchema, ShippingFulfillmentDetailsSchema } from '../components'

export const orderHandler = new Hono()
  .get(
    '/order',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldGroups: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          orderIds: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fieldGroups: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId/shipping_fulfillment',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order/:orderId/shipping_fulfillment',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        ShippingFulfillmentDetailsSchema.annotate({ description: 'fulfillment payload' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order/:orderId/shipping_fulfillment/:fulfillmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fulfillmentId: Schema.String, orderId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order/:order_id/issue_refund',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(IssueRefundRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
