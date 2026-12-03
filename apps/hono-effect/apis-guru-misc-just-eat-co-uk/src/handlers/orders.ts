import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreateRestaurantCompensationQuerySchema,
  LateOrderCompensationRestaurantResolutionSchema,
  LateOrderRestaurantResponseSchema,
  BulkDeliveryDetailsListSchema,
  DeliveryDetailsSchema,
  DeliveryDriverAssignedDetailsSchema,
  DeliveryDriverDetailsWithEtaSchema,
  DeliveryDriverLocationSchema,
  DeliveryDriverUnassignedDetailsSchema,
  EtaEstimateSchema,
  OnItsWayDetailsSchema,
  OrderAcceptRequestSchema,
  OrderCancelRequestSchema,
  OrderDueDateRequestSchema,
  OrderRejectRequestSchema,
  OrderRequestV2Schema,
} from '../components'

export const ordersHandler = new Hono()
  .post(
    '/orders',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-je-api-version': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrderRequestV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/deliverystate/driverlocation',
    sValidator('json', Schema.toStandardSchemaV1(BulkDeliveryDetailsListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/accept',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(OrderAcceptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(OrderCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:orderId/complete',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/atdeliveryaddress',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DeliveryDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/atrestaurant',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DeliveryDriverDetailsWithEtaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/atrestauranteta',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EtaEstimateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/delivered',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DeliveryDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverassigned',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DeliveryDriverAssignedDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverlocation',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DeliveryDriverLocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverunassigned',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DeliveryDriverUnassignedDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/onitsway',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(OnItsWayDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/duedate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(OrderDueDateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/ignore',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:orderId/readyforcollection',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/reject',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(OrderRejectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/consumerqueries/lateorder/restaurantresponse',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String, orderId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LateOrderRestaurantResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/consumerqueries/lateordercompensation/restaurantresponse',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String, orderId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LateOrderCompensationRestaurantResolutionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/restaurantqueries/compensation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String, orderId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateRestaurantCompensationQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
