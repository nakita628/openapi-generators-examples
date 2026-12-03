import { Hono } from 'hono'
import {
  getEtfGlobalV1AnalyticsHandler,
  getEtfGlobalV1ConstituentsHandler,
  getEtfGlobalV1FundFlowsHandler,
  getEtfGlobalV1ProfilesHandler,
  getEtfGlobalV1TaxonomiesHandler,
} from '../routes'

export const etfGlobalHandler = new Hono()
  .get(
    '/etf-global/v1/analytics',
    getEtfGlobalV1AnalyticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/etf-global/v1/constituents',
    getEtfGlobalV1ConstituentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/etf-global/v1/fund-flows',
    getEtfGlobalV1FundFlowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/etf-global/v1/profiles',
    getEtfGlobalV1ProfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/etf-global/v1/taxonomies',
    getEtfGlobalV1TaxonomiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
