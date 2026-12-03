import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator('json', Schema.toStandardSchemaV1(WatchlistScreeningEntityCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/get',
    sValidator('json', Schema.toStandardSchemaV1(WatchlistScreeningEntityGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/history/list',
    sValidator('json', Schema.toStandardSchemaV1(WatchlistScreeningEntityHistoryListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/hit/list',
    sValidator('json', Schema.toStandardSchemaV1(WatchlistScreeningEntityHitListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/list',
    sValidator('json', Schema.toStandardSchemaV1(WatchlistScreeningEntityListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/program/get',
    sValidator('json', Schema.toStandardSchemaV1(WatchlistScreeningEntityProgramGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/program/list',
    sValidator('json', Schema.toStandardSchemaV1(WatchlistScreeningEntityProgramListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/review/create',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(WatchlistScreeningEntityReviewCreateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/review/list',
    sValidator('json', Schema.toStandardSchemaV1(WatchlistScreeningEntityReviewListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/entity/update',
    sValidator('json', Schema.toStandardSchemaV1(WatchlistScreeningEntityUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/create',
    sValidator('json', Schema.toStandardSchemaV1(WatchlistScreeningIndividualCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/get',
    sValidator('json', Schema.toStandardSchemaV1(WatchlistScreeningIndividualGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/history/list',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(WatchlistScreeningIndividualHistoryListRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/hit/list',
    sValidator('json', Schema.toStandardSchemaV1(WatchlistScreeningIndividualHitListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/list',
    sValidator('json', Schema.toStandardSchemaV1(WatchlistScreeningIndividualListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/program/get',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(WatchlistScreeningIndividualProgramGetRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/program/list',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(WatchlistScreeningIndividualProgramListRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/review/create',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(WatchlistScreeningIndividualReviewCreateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/review/list',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(WatchlistScreeningIndividualReviewListRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/watchlist_screening/individual/update',
    sValidator('json', Schema.toStandardSchemaV1(WatchlistScreeningIndividualUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
