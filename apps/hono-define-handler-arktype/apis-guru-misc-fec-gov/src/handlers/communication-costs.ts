import { Hono } from 'hono'
import {
  getCommunicationCostsIndexHandler,
  getCommunicationCostsAggregatesIndexHandler,
  getCommunicationCostsByCandidateIndexHandler,
  getCommunicationCostsTotalsByCandidateIndexHandler,
} from '../routes'

export const communicationCostsHandler = new Hono()
  .get(
    '/communication_costs/',
    getCommunicationCostsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/communication_costs/aggregates/',
    getCommunicationCostsAggregatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/communication_costs/by_candidate/',
    getCommunicationCostsByCandidateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/communication_costs/totals/by_candidate/',
    getCommunicationCostsTotalsByCandidateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
