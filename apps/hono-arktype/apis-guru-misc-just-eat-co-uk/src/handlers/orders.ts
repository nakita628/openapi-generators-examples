import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'x-je-api-version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
    sValidator('param', type({ orderId: 'string' })),
    sValidator('json', OrderAcceptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/cancel',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('json', OrderCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/orders/:orderId/complete', sValidator('param', type({ orderId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/orders/:orderId/deliverystate/atdeliveryaddress',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('json', DeliveryDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/atrestaurant',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('json', DeliveryDriverDetailsWithEtaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/atrestauranteta',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('json', EtaEstimateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/delivered',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('json', DeliveryDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverassigned',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('json', DeliveryDriverAssignedDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverlocation',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('json', DeliveryDriverLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/driverunassigned',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('json', DeliveryDriverUnassignedDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/deliverystate/onitsway',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('json', OnItsWayDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/duedate',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('json', OrderDueDateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/orders/:orderId/ignore', sValidator('param', type({ orderId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/orders/:orderId/readyforcollection',
    sValidator('param', type({ orderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:orderId/reject',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('json', OrderRejectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/consumerqueries/lateorder/restaurantresponse',
    sValidator('param', type({ tenant: 'string', orderId: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', LateOrderRestaurantResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/consumerqueries/lateordercompensation/restaurantresponse',
    sValidator('param', type({ tenant: 'string', orderId: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', LateOrderCompensationRestaurantResolutionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:tenant/:orderId/restaurantqueries/compensation',
    sValidator('param', type({ tenant: 'string', orderId: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    sValidator('json', CreateRestaurantCompensationQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
