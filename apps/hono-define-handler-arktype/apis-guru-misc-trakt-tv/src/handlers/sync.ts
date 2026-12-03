import { Hono } from 'hono'
import {
  postSyncCollectionHandler,
  postSyncCollectionRemoveHandler,
  getSyncCollectionTypeHandler,
  postSyncHistoryHandler,
  postSyncHistoryRemoveHandler,
  getSyncHistoryTypeIdHandler,
  getSyncLastActivitiesHandler,
  deleteSyncPlaybackIdHandler,
  getSyncPlaybackTypeHandler,
  postSyncRatingsHandler,
  postSyncRatingsRemoveHandler,
  getSyncRatingsTypeRatingHandler,
  postSyncRecommendationsHandler,
  postSyncRecommendationsRemoveHandler,
  postSyncRecommendationsReorderHandler,
  getSyncRecommendationsTypeSortHandler,
  getSyncWatchedTypeHandler,
  postSyncWatchlistHandler,
  postSyncWatchlistRemoveHandler,
  postSyncWatchlistReorderHandler,
  getSyncWatchlistTypeSortHandler,
} from '../routes'

export const syncHandler = new Hono()
  .post(
    '/sync/collection',
    postSyncCollectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sync/collection/remove',
    postSyncCollectionRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sync/collection/:type',
    getSyncCollectionTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sync/history',
    postSyncHistoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sync/history/remove',
    postSyncHistoryRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sync/history/:type/:id',
    getSyncHistoryTypeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sync/last_activities',
    getSyncLastActivitiesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sync/playback/:id',
    deleteSyncPlaybackIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sync/playback/:type',
    getSyncPlaybackTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sync/ratings',
    postSyncRatingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sync/ratings/remove',
    postSyncRatingsRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sync/ratings/:type/:rating',
    getSyncRatingsTypeRatingHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sync/recommendations',
    postSyncRecommendationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sync/recommendations/remove',
    postSyncRecommendationsRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sync/recommendations/reorder',
    postSyncRecommendationsReorderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sync/recommendations/:type/:sort',
    getSyncRecommendationsTypeSortHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sync/watched/:type',
    getSyncWatchedTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sync/watchlist',
    postSyncWatchlistHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sync/watchlist/remove',
    postSyncWatchlistRemoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sync/watchlist/reorder',
    postSyncWatchlistReorderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sync/watchlist/:type/:sort',
    getSyncWatchlistTypeSortHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
