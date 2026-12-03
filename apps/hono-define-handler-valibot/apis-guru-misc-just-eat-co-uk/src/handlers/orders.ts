import { Hono } from 'hono'
import {
  postOrdersHandler,
  putOrdersDeliverystateDriverlocationHandler,
  putOrdersOrderIdAcceptHandler,
  putOrdersOrderIdCancelHandler,
  postOrdersOrderIdCompleteHandler,
  putOrdersOrderIdDeliverystateAtdeliveryaddressHandler,
  putOrdersOrderIdDeliverystateAtrestaurantHandler,
  putOrdersOrderIdDeliverystateAtrestaurantetaHandler,
  putOrdersOrderIdDeliverystateDeliveredHandler,
  putOrdersOrderIdDeliverystateDriverassignedHandler,
  putOrdersOrderIdDeliverystateDriverlocationHandler,
  putOrdersOrderIdDeliverystateDriverunassignedHandler,
  putOrdersOrderIdDeliverystateOnitswayHandler,
  putOrdersOrderIdDuedateHandler,
  putOrdersOrderIdIgnoreHandler,
  postOrdersOrderIdReadyforcollectionHandler,
  putOrdersOrderIdRejectHandler,
  postOrdersTenantOrderIdConsumerqueriesLateorderRestaurantresponseHandler,
  postOrdersTenantOrderIdConsumerqueriesLateordercompensationRestaurantresponseHandler,
  postOrdersTenantOrderIdRestaurantqueriesCompensationHandler,
} from '../routes'

export const ordersHandler = new Hono()
  .post(
    '/orders',
    postOrdersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orders/deliverystate/driverlocation',
    putOrdersDeliverystateDriverlocationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orders/:orderId/accept',
    putOrdersOrderIdAcceptHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orders/:orderId/cancel',
    putOrdersOrderIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/:orderId/complete',
    postOrdersOrderIdCompleteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orders/:orderId/deliverystate/atdeliveryaddress',
    putOrdersOrderIdDeliverystateAtdeliveryaddressHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orders/:orderId/deliverystate/atrestaurant',
    putOrdersOrderIdDeliverystateAtrestaurantHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orders/:orderId/deliverystate/atrestauranteta',
    putOrdersOrderIdDeliverystateAtrestaurantetaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orders/:orderId/deliverystate/delivered',
    putOrdersOrderIdDeliverystateDeliveredHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orders/:orderId/deliverystate/driverassigned',
    putOrdersOrderIdDeliverystateDriverassignedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orders/:orderId/deliverystate/driverlocation',
    putOrdersOrderIdDeliverystateDriverlocationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orders/:orderId/deliverystate/driverunassigned',
    putOrdersOrderIdDeliverystateDriverunassignedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orders/:orderId/deliverystate/onitsway',
    putOrdersOrderIdDeliverystateOnitswayHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orders/:orderId/duedate',
    putOrdersOrderIdDuedateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orders/:orderId/ignore',
    putOrdersOrderIdIgnoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/:orderId/readyforcollection',
    postOrdersOrderIdReadyforcollectionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orders/:orderId/reject',
    putOrdersOrderIdRejectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/:tenant/:orderId/consumerqueries/lateorder/restaurantresponse',
    postOrdersTenantOrderIdConsumerqueriesLateorderRestaurantresponseHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/orders/:tenant/:orderId/consumerqueries/lateordercompensation/restaurantresponse',
    postOrdersTenantOrderIdConsumerqueriesLateordercompensationRestaurantresponseHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/orders/:tenant/:orderId/restaurantqueries/compensation',
    postOrdersTenantOrderIdRestaurantqueriesCompensationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
