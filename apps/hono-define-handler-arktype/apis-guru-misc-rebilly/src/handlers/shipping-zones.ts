import { Hono } from 'hono'
import {
  getShippingZonesHandler,
  postShippingZonesHandler,
  getShippingZonesIdHandler,
  putShippingZonesIdHandler,
  deleteShippingZonesIdHandler,
} from '../routes'

export const shippingZonesHandler = new Hono()
  .get(
    '/shipping-zones',
    getShippingZonesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shipping-zones',
    postShippingZonesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipping-zones/:id',
    getShippingZonesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/shipping-zones/:id',
    putShippingZonesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/shipping-zones/:id',
    deleteShippingZonesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
