import { Hono } from 'hono'
import {
  getPoolsHandler,
  getPoolsExtendedHandler,
  getPoolsRetiredHandler,
  getPoolsRetiringHandler,
  getPoolsPoolIdHandler,
  getPoolsPoolIdHistoryHandler,
  getPoolsPoolIdMetadataHandler,
  getPoolsPoolIdRelaysHandler,
  getPoolsPoolIdDelegatorsHandler,
  getPoolsPoolIdBlocksHandler,
  getPoolsPoolIdUpdatesHandler,
  getPoolsPoolIdVotesHandler,
} from '../routes'

export const poolsHandler = new Hono()
  .get(
    '/pools',
    getPoolsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pools/extended',
    getPoolsExtendedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pools/retired',
    getPoolsRetiredHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pools/retiring',
    getPoolsRetiringHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pools/:pool_id',
    getPoolsPoolIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pools/:pool_id/history',
    getPoolsPoolIdHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pools/:pool_id/metadata',
    getPoolsPoolIdMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pools/:pool_id/relays',
    getPoolsPoolIdRelaysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pools/:pool_id/delegators',
    getPoolsPoolIdDelegatorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pools/:pool_id/blocks',
    getPoolsPoolIdBlocksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pools/:pool_id/updates',
    getPoolsPoolIdUpdatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pools/:pool_id/votes',
    getPoolsPoolIdVotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
