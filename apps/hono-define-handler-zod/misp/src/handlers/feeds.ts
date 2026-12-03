import { Hono } from 'hono'
import {
  getFeedsHandler,
  getFeedsViewFeedIdHandler,
  postFeedsAddHandler,
  putFeedsEditFeedIdHandler,
  postFeedsEnableFeedIdHandler,
  postFeedsDisableFeedIdHandler,
  postFeedsCacheFeedsCacheFeedsScopeHandler,
  postFeedsFetchFromFeedFeedIdHandler,
  postFeedsFetchFromAllFeedsHandler,
} from '../routes'

export const feedsHandler = new Hono()
  .get(
    '/feeds',
    getFeedsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/feeds/view/:feedId',
    getFeedsViewFeedIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/feeds/add',
    postFeedsAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/feeds/edit/:feedId',
    putFeedsEditFeedIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/feeds/enable/:feedId',
    postFeedsEnableFeedIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/feeds/disable/:feedId',
    postFeedsDisableFeedIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/feeds/cacheFeeds/:cacheFeedsScope',
    postFeedsCacheFeedsCacheFeedsScopeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/feeds/fetchFromFeed/:feedId',
    postFeedsFetchFromFeedFeedIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/feeds/fetchFromAllFeeds',
    postFeedsFetchFromAllFeedsHandler(async (c) => { throw new Error('Not implemented') }),
  )
