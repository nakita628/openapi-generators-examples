import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
    tbValidator('json', WatchlistScreeningEntityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/get',
    tbValidator('json', WatchlistScreeningEntityGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/history/list',
    tbValidator('json', WatchlistScreeningEntityHistoryListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/hit/list',
    tbValidator('json', WatchlistScreeningEntityHitListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/list',
    tbValidator('json', WatchlistScreeningEntityListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/program/get',
    tbValidator('json', WatchlistScreeningEntityProgramGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/program/list',
    tbValidator('json', WatchlistScreeningEntityProgramListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/review/create',
    tbValidator('json', WatchlistScreeningEntityReviewCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/review/list',
    tbValidator('json', WatchlistScreeningEntityReviewListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/update',
    tbValidator('json', WatchlistScreeningEntityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/create',
    tbValidator('json', WatchlistScreeningIndividualCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/get',
    tbValidator('json', WatchlistScreeningIndividualGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/history/list',
    tbValidator('json', WatchlistScreeningIndividualHistoryListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/hit/list',
    tbValidator('json', WatchlistScreeningIndividualHitListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/list',
    tbValidator('json', WatchlistScreeningIndividualListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/program/get',
    tbValidator('json', WatchlistScreeningIndividualProgramGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/program/list',
    tbValidator('json', WatchlistScreeningIndividualProgramListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/review/create',
    tbValidator('json', WatchlistScreeningIndividualReviewCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/review/list',
    tbValidator('json', WatchlistScreeningIndividualReviewListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/update',
    tbValidator('json', WatchlistScreeningIndividualUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
