import { Hono } from 'hono'
import {
  getDeliveryEstimateHandler,
  getDeliveryPoolsHandler,
  postDeliveryPoolsHandler,
  getDeliveryPoolsDeliveryPoolIdHandler,
  putDeliveryPoolsDeliveryPoolIdHandler,
  deleteDeliveryPoolsDeliveryPoolIdHandler,
  patchDeliveryPoolsDeliveryPoolIdHandler,
  getDeliveryPoolsDeliveryPoolIdAvailabilityRelativeHandler,
  putDeliveryPoolsDeliveryPoolIdAvailabilityRelativeHandler,
  putDeliveryPoolsDeliveryPoolIdHoursHandler,
  putDeliveryPoolsDeliveryPoolIdRestaurantsHandler,
  deleteDeliveryPoolsDeliveryPoolIdRestaurantsHandler,
} from '../routes'

export const deliveryHandler = new Hono()
  .get(
    '/delivery/estimate',
    getDeliveryEstimateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/delivery/pools',
    getDeliveryPoolsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/delivery/pools',
    postDeliveryPoolsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/delivery/pools/:deliveryPoolId',
    getDeliveryPoolsDeliveryPoolIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/delivery/pools/:deliveryPoolId',
    putDeliveryPoolsDeliveryPoolIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/delivery/pools/:deliveryPoolId',
    deleteDeliveryPoolsDeliveryPoolIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/delivery/pools/:deliveryPoolId',
    patchDeliveryPoolsDeliveryPoolIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/delivery/pools/:deliveryPoolId/availability/relative',
    getDeliveryPoolsDeliveryPoolIdAvailabilityRelativeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/delivery/pools/:deliveryPoolId/availability/relative',
    putDeliveryPoolsDeliveryPoolIdAvailabilityRelativeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/delivery/pools/:deliveryPoolId/hours',
    putDeliveryPoolsDeliveryPoolIdHoursHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/delivery/pools/:deliveryPoolId/restaurants',
    putDeliveryPoolsDeliveryPoolIdRestaurantsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/delivery/pools/:deliveryPoolId/restaurants',
    deleteDeliveryPoolsDeliveryPoolIdRestaurantsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
