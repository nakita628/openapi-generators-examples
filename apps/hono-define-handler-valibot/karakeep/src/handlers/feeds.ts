import { Hono } from 'hono'
import {
  getFeedsHandler,
  postFeedsHandler,
  getFeedsFeedIdHandler,
  deleteFeedsFeedIdHandler,
  patchFeedsFeedIdHandler,
  postFeedsFeedIdFetchHandler,
} from '../routes'

export const feedsHandler = new Hono()
  .get(
    '/feeds',
    getFeedsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/feeds',
    postFeedsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/feeds/:feedId',
    getFeedsFeedIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/feeds/:feedId',
    deleteFeedsFeedIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/feeds/:feedId',
    patchFeedsFeedIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/feeds/:feedId/fetch',
    postFeedsFeedIdFetchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
