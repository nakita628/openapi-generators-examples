import { Hono } from 'hono'
import {
  getElectioneeringIndexHandler,
  getElectioneeringAggregatesIndexHandler,
  getElectioneeringByCandidateIndexHandler,
  getElectioneeringTotalsByCandidateIndexHandler,
} from '../routes'

export const electioneeringHandler = new Hono()
  .get(
    '/electioneering/',
    getElectioneeringIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/electioneering/aggregates/',
    getElectioneeringAggregatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/electioneering/by_candidate/',
    getElectioneeringByCandidateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/electioneering/totals/by_candidate/',
    getElectioneeringTotalsByCandidateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
