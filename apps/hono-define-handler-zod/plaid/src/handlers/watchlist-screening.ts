import { Hono } from 'hono'
import {
  postWatchlistScreeningEntityCreateHandler,
  postWatchlistScreeningEntityGetHandler,
  postWatchlistScreeningEntityHistoryListHandler,
  postWatchlistScreeningEntityHitListHandler,
  postWatchlistScreeningEntityListHandler,
  postWatchlistScreeningEntityProgramGetHandler,
  postWatchlistScreeningEntityProgramListHandler,
  postWatchlistScreeningEntityReviewCreateHandler,
  postWatchlistScreeningEntityReviewListHandler,
  postWatchlistScreeningEntityUpdateHandler,
  postWatchlistScreeningIndividualCreateHandler,
  postWatchlistScreeningIndividualGetHandler,
  postWatchlistScreeningIndividualHistoryListHandler,
  postWatchlistScreeningIndividualHitListHandler,
  postWatchlistScreeningIndividualListHandler,
  postWatchlistScreeningIndividualProgramGetHandler,
  postWatchlistScreeningIndividualProgramListHandler,
  postWatchlistScreeningIndividualReviewCreateHandler,
  postWatchlistScreeningIndividualReviewListHandler,
  postWatchlistScreeningIndividualUpdateHandler,
} from '../routes'

export const watchlistScreeningHandler = new Hono()
  .post(
    '/watchlist_screening/entity/create',
    postWatchlistScreeningEntityCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/entity/get',
    postWatchlistScreeningEntityGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/entity/history/list',
    postWatchlistScreeningEntityHistoryListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/entity/hit/list',
    postWatchlistScreeningEntityHitListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/entity/list',
    postWatchlistScreeningEntityListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/entity/program/get',
    postWatchlistScreeningEntityProgramGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/entity/program/list',
    postWatchlistScreeningEntityProgramListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/entity/review/create',
    postWatchlistScreeningEntityReviewCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/entity/review/list',
    postWatchlistScreeningEntityReviewListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/entity/update',
    postWatchlistScreeningEntityUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/individual/create',
    postWatchlistScreeningIndividualCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/individual/get',
    postWatchlistScreeningIndividualGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/individual/history/list',
    postWatchlistScreeningIndividualHistoryListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/individual/hit/list',
    postWatchlistScreeningIndividualHitListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/individual/list',
    postWatchlistScreeningIndividualListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/individual/program/get',
    postWatchlistScreeningIndividualProgramGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/individual/program/list',
    postWatchlistScreeningIndividualProgramListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/individual/review/create',
    postWatchlistScreeningIndividualReviewCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/individual/review/list',
    postWatchlistScreeningIndividualReviewListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/watchlist_screening/individual/update',
    postWatchlistScreeningIndividualUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
