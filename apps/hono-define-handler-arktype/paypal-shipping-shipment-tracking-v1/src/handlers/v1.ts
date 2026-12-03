import { Hono } from 'hono'
import {
  postV1ShippingTrackersBatchHandler,
  getV1ShippingTrackersHandler,
  postV1ShippingTrackersHandler,
  getV1ShippingTrackersIdHandler,
  putV1ShippingTrackersIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/shipping/trackers-batch',
    postV1ShippingTrackersBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/shipping/trackers',
    getV1ShippingTrackersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/shipping/trackers',
    postV1ShippingTrackersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/shipping/trackers/:id',
    getV1ShippingTrackersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/shipping/trackers/:id',
    putV1ShippingTrackersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
