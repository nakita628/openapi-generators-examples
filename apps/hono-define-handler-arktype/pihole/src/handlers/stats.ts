import { Hono } from 'hono'
import {
  getStatsSummaryHandler,
  getStatsDatabaseSummaryHandler,
  getStatsUpstreamsHandler,
  getStatsDatabaseUpstreamsHandler,
  getStatsTopDomainsHandler,
  getStatsDatabaseTopDomainsHandler,
  getStatsTopClientsHandler,
  getStatsDatabaseTopClientsHandler,
  getStatsQueryTypesHandler,
  getStatsDatabaseQueryTypesHandler,
  getStatsRecentBlockedHandler,
} from '../routes'

export const statsHandler = new Hono()
  .get(
    '/stats/summary',
    getStatsSummaryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/database/summary',
    getStatsDatabaseSummaryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/upstreams',
    getStatsUpstreamsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/database/upstreams',
    getStatsDatabaseUpstreamsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/top_domains',
    getStatsTopDomainsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/database/top_domains',
    getStatsDatabaseTopDomainsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/top_clients',
    getStatsTopClientsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/database/top_clients',
    getStatsDatabaseTopClientsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/query_types',
    getStatsQueryTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/database/query_types',
    getStatsDatabaseQueryTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/recent_blocked',
    getStatsRecentBlockedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
