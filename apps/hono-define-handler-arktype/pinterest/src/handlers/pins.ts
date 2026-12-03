import { Hono } from 'hono'
import {
  getPinsHandler,
  postPinsHandler,
  getPinsAnalyticsHandler,
  getPinsPinIdHandler,
  deletePinsPinIdHandler,
  patchPinsPinIdHandler,
  getPinsPinIdAnalyticsHandler,
  getPinsPinIdProductTagsHandler,
  postPinsPinIdProductTagsHandler,
  postPinsPinIdProductTagsBulkDeleteHandler,
  postPinsPinIdSaveHandler,
} from '../routes'

export const pinsHandler = new Hono()
  .get(
    '/pins',
    getPinsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pins',
    postPinsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pins/analytics',
    getPinsAnalyticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pins/:pin_id',
    getPinsPinIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/pins/:pin_id',
    deletePinsPinIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/pins/:pin_id',
    patchPinsPinIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pins/:pin_id/analytics',
    getPinsPinIdAnalyticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pins/:pin_id/product_tags',
    getPinsPinIdProductTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pins/:pin_id/product_tags',
    postPinsPinIdProductTagsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pins/:pin_id/product_tags/bulk-delete',
    postPinsPinIdProductTagsBulkDeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pins/:pin_id/save',
    postPinsPinIdSaveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
