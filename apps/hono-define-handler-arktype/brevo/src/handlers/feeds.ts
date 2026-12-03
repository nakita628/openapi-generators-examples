import { Hono } from 'hono'
import {
  getFeedsHandler,
  postFeedsHandler,
  getFeedsUuidHandler,
  putFeedsUuidHandler,
  deleteFeedsUuidHandler,
} from '../routes'

export const feedsHandler = new Hono()
  .get(
    '/feeds',
    getFeedsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/feeds',
    postFeedsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/feeds/:uuid',
    getFeedsUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/feeds/:uuid',
    putFeedsUuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/feeds/:uuid',
    deleteFeedsUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
