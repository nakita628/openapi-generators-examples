import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        'x-je-api-version': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    sValidator('json', OrderRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/deliverystate/driverlocation',
    sValidator('json', BulkDeliveryDetailsListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/accept',
    sValidator('param', v.object({ orderId: v.string() })),
    sValidator('json', OrderAcceptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/cancel',
    sValidator('param', v.object({ orderId: v.string() })),
    sValidator('json', OrderCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:orderId/complete',
    sValidator('param', v.object({ orderId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/atdeliveryaddress',
    sValidator('param', v.object({ orderId: v.string() })),
    sValidator('json', DeliveryDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/atrestaurant',
    sValidator('param', v.object({ orderId: v.string() })),
    sValidator('json', DeliveryDriverDetailsWithEtaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/atrestauranteta',
    sValidator('param', v.object({ orderId: v.string() })),
    sValidator('json', EtaEstimateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/delivered',
    sValidator('param', v.object({ orderId: v.string() })),
    sValidator('json', DeliveryDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverassigned',
    sValidator('param', v.object({ orderId: v.string() })),
    sValidator('json', DeliveryDriverAssignedDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverlocation',
    sValidator('param', v.object({ orderId: v.string() })),
    sValidator('json', DeliveryDriverLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverunassigned',
    sValidator('param', v.object({ orderId: v.string() })),
    sValidator('json', DeliveryDriverUnassignedDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/onitsway',
    sValidator('param', v.object({ orderId: v.string() })),
    sValidator('json', OnItsWayDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/duedate',
    sValidator('param', v.object({ orderId: v.string() })),
    sValidator('json', OrderDueDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/orders/:orderId/ignore', sValidator('param', v.object({ orderId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/orders/:orderId/readyforcollection',
    sValidator('param', v.object({ orderId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/reject',
    sValidator('param', v.object({ orderId: v.string() })),
    sValidator('json', OrderRejectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/consumerqueries/lateorder/restaurantresponse',
    sValidator('param', v.object({ tenant: v.string(), orderId: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', LateOrderRestaurantResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/consumerqueries/lateordercompensation/restaurantresponse',
    sValidator('param', v.object({ tenant: v.string(), orderId: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', LateOrderCompensationRestaurantResolutionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/restaurantqueries/compensation',
    sValidator('param', v.object({ tenant: v.string(), orderId: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    sValidator('json', CreateRestaurantCompensationQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
