import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        'x-je-api-version': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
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
    sValidator('param', z.object({ orderId: z.string() })),
    sValidator('json', OrderAcceptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/cancel',
    sValidator('param', z.object({ orderId: z.string() })),
    sValidator('json', OrderCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:orderId/complete',
    sValidator('param', z.object({ orderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/atdeliveryaddress',
    sValidator('param', z.object({ orderId: z.string() })),
    sValidator('json', DeliveryDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/atrestaurant',
    sValidator('param', z.object({ orderId: z.string() })),
    sValidator('json', DeliveryDriverDetailsWithEtaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/atrestauranteta',
    sValidator('param', z.object({ orderId: z.string() })),
    sValidator('json', EtaEstimateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/delivered',
    sValidator('param', z.object({ orderId: z.string() })),
    sValidator('json', DeliveryDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverassigned',
    sValidator('param', z.object({ orderId: z.string() })),
    sValidator('json', DeliveryDriverAssignedDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverlocation',
    sValidator('param', z.object({ orderId: z.string() })),
    sValidator('json', DeliveryDriverLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverunassigned',
    sValidator('param', z.object({ orderId: z.string() })),
    sValidator('json', DeliveryDriverUnassignedDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/onitsway',
    sValidator('param', z.object({ orderId: z.string() })),
    sValidator('json', OnItsWayDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/duedate',
    sValidator('param', z.object({ orderId: z.string() })),
    sValidator('json', OrderDueDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/orders/:orderId/ignore', sValidator('param', z.object({ orderId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/orders/:orderId/readyforcollection',
    sValidator('param', z.object({ orderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/reject',
    sValidator('param', z.object({ orderId: z.string() })),
    sValidator('json', OrderRejectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/consumerqueries/lateorder/restaurantresponse',
    sValidator('param', z.object({ tenant: z.string(), orderId: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', LateOrderRestaurantResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/consumerqueries/lateordercompensation/restaurantresponse',
    sValidator('param', z.object({ tenant: z.string(), orderId: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', LateOrderCompensationRestaurantResolutionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/restaurantqueries/compensation',
    sValidator('param', z.object({ tenant: z.string(), orderId: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    sValidator('json', CreateRestaurantCompensationQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
