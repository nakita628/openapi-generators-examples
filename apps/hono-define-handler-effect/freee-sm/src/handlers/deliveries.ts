import { Hono } from 'hono'
import {
  getDeliveriesHandler,
  postDeliveriesHandler,
  getDeliveriesIdHandler,
  patchDeliveriesIdHandler,
  postDeliveriesIdCancellationHandler,
  putDeliveriesIdDeliveryStatusHandler,
  putDeliveriesIdAcceptanceStatusHandler,
} from '../routes'

export const deliveriesHandler = new Hono()
  .get(
    '/deliveries',
    getDeliveriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deliveries',
    postDeliveriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/deliveries/:id',
    getDeliveriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/deliveries/:id',
    patchDeliveriesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deliveries/:id/cancellation',
    postDeliveriesIdCancellationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/deliveries/:id/delivery_status',
    putDeliveriesIdDeliveryStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/deliveries/:id/acceptance_status',
    putDeliveriesIdAcceptanceStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
