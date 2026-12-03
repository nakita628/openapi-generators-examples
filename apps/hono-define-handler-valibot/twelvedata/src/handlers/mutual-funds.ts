import { Hono } from 'hono'
import {
  getMutualFundsFamilyHandler,
  getMutualFundsListHandler,
  getMutualFundsTypeHandler,
  getMutualFundsWorldHandler,
  getMutualFundsWorldCompositionHandler,
  getMutualFundsWorldPerformanceHandler,
  getMutualFundsWorldPurchaseInfoHandler,
  getMutualFundsWorldRatingsHandler,
  getMutualFundsWorldRiskHandler,
  getMutualFundsWorldSummaryHandler,
  getMutualFundsWorldSustainabilityHandler,
} from '../routes'

export const mutualFundsHandler = new Hono()
  .get(
    '/mutual_funds/family',
    getMutualFundsFamilyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mutual_funds/list',
    getMutualFundsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mutual_funds/type',
    getMutualFundsTypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mutual_funds/world',
    getMutualFundsWorldHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mutual_funds/world/composition',
    getMutualFundsWorldCompositionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mutual_funds/world/performance',
    getMutualFundsWorldPerformanceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mutual_funds/world/purchase_info',
    getMutualFundsWorldPurchaseInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mutual_funds/world/ratings',
    getMutualFundsWorldRatingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mutual_funds/world/risk',
    getMutualFundsWorldRiskHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mutual_funds/world/summary',
    getMutualFundsWorldSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mutual_funds/world/sustainability',
    getMutualFundsWorldSustainabilityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
