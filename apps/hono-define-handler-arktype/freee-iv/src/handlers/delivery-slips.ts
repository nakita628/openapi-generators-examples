import { Hono } from 'hono'
import {
  getDeliverySlipsHandler,
  postDeliverySlipsHandler,
  getDeliverySlipsTemplatesHandler,
  getDeliverySlipsIdHandler,
  putDeliverySlipsIdHandler,
  putDeliverySlipsIdCancelHandler,
  putDeliverySlipsIdUncancelHandler,
} from '../routes'

export const deliverySlipsHandler = new Hono()
  .get(
    '/delivery_slips',
    getDeliverySlipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/delivery_slips',
    postDeliverySlipsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/delivery_slips/templates',
    getDeliverySlipsTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/delivery_slips/:id',
    getDeliverySlipsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/delivery_slips/:id',
    putDeliverySlipsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/delivery_slips/:id/cancel',
    putDeliverySlipsIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/delivery_slips/:id/uncancel',
    putDeliverySlipsIdUncancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
