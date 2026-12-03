import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  WatchlistScreeningEntityCreateRequestSchema,
  WatchlistScreeningEntityGetRequestSchema,
  WatchlistScreeningEntityHistoryListRequestSchema,
  WatchlistScreeningEntityHitListRequestSchema,
  WatchlistScreeningEntityListRequestSchema,
  WatchlistScreeningEntityProgramGetRequestSchema,
  WatchlistScreeningEntityProgramListRequestSchema,
  WatchlistScreeningEntityReviewCreateRequestSchema,
  WatchlistScreeningEntityReviewListRequestSchema,
  WatchlistScreeningEntityUpdateRequestSchema,
  WatchlistScreeningIndividualCreateRequestSchema,
  WatchlistScreeningIndividualGetRequestSchema,
  WatchlistScreeningIndividualHistoryListRequestSchema,
  WatchlistScreeningIndividualHitListRequestSchema,
  WatchlistScreeningIndividualListRequestSchema,
  WatchlistScreeningIndividualProgramGetRequestSchema,
  WatchlistScreeningIndividualProgramListRequestSchema,
  WatchlistScreeningIndividualReviewCreateRequestSchema,
  WatchlistScreeningIndividualReviewListRequestSchema,
  WatchlistScreeningIndividualUpdateRequestSchema,
} from '../components'

export const watchlistScreeningHandler = new Hono()
  .post(
    '/watchlist_screening/entity/create',
    sValidator('json', WatchlistScreeningEntityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/get',
    sValidator('json', WatchlistScreeningEntityGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/history/list',
    sValidator('json', WatchlistScreeningEntityHistoryListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/hit/list',
    sValidator('json', WatchlistScreeningEntityHitListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/list',
    sValidator('json', WatchlistScreeningEntityListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/program/get',
    sValidator('json', WatchlistScreeningEntityProgramGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/program/list',
    sValidator('json', WatchlistScreeningEntityProgramListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/review/create',
    sValidator('json', WatchlistScreeningEntityReviewCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/review/list',
    sValidator('json', WatchlistScreeningEntityReviewListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/update',
    sValidator('json', WatchlistScreeningEntityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/create',
    sValidator('json', WatchlistScreeningIndividualCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/get',
    sValidator('json', WatchlistScreeningIndividualGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/history/list',
    sValidator('json', WatchlistScreeningIndividualHistoryListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/hit/list',
    sValidator('json', WatchlistScreeningIndividualHitListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/list',
    sValidator('json', WatchlistScreeningIndividualListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/program/get',
    sValidator('json', WatchlistScreeningIndividualProgramGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/program/list',
    sValidator('json', WatchlistScreeningIndividualProgramListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/review/create',
    sValidator('json', WatchlistScreeningIndividualReviewCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/review/list',
    sValidator('json', WatchlistScreeningIndividualReviewListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/update',
    sValidator('json', WatchlistScreeningIndividualUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
