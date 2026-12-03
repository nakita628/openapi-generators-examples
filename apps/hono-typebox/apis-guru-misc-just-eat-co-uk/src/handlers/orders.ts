import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'header',
      Type.Object({
        'x-je-api-version': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '1',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', OrderRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/deliverystate/driverlocation',
    tbValidator('json', BulkDeliveryDetailsListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/accept',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    tbValidator('json', OrderAcceptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/cancel',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    tbValidator('json', OrderCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:orderId/complete',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/atdeliveryaddress',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    tbValidator('json', DeliveryDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/atrestaurant',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    tbValidator('json', DeliveryDriverDetailsWithEtaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/atrestauranteta',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    tbValidator('json', EtaEstimateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/delivered',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    tbValidator('json', DeliveryDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverassigned',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    tbValidator('json', DeliveryDriverAssignedDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverlocation',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    tbValidator('json', DeliveryDriverLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverunassigned',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    tbValidator('json', DeliveryDriverUnassignedDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/onitsway',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    tbValidator('json', OnItsWayDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/duedate',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    tbValidator('json', OrderDueDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/ignore',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:orderId/readyforcollection',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/reject',
    tbValidator('param', Type.Object({ orderId: Type.String() })),
    tbValidator('json', OrderRejectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/consumerqueries/lateorder/restaurantresponse',
    tbValidator('param', Type.Object({ tenant: Type.String(), orderId: Type.String() })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', LateOrderRestaurantResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/consumerqueries/lateordercompensation/restaurantresponse',
    tbValidator('param', Type.Object({ tenant: Type.String(), orderId: Type.String() })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', LateOrderCompensationRestaurantResolutionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/restaurantqueries/compensation',
    tbValidator('param', Type.Object({ tenant: Type.String(), orderId: Type.String() })),
    tbValidator('header', Type.Object({ authorization: Type.String() })),
    tbValidator('json', CreateRestaurantCompensationQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
