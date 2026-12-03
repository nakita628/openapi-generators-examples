import { Hono } from 'hono'
import {
  getCommitteeCommitteeIdIndexHandler,
  getCommitteeCommitteeIdCandidatesIndexHandler,
  getCommitteeCommitteeIdCandidatesHistoryIndexHandler,
  getCommitteeCommitteeIdCandidatesHistoryCycleIndexHandler,
  getCommitteeCommitteeIdFilingsIndexHandler,
  getCommitteeCommitteeIdHistoryIndexHandler,
  getCommitteeCommitteeIdHistoryCycleIndexHandler,
  getCommitteeCommitteeIdReportsIndexHandler,
  getCommitteeCommitteeIdTotalsIndexHandler,
} from '../routes'

export const committeeHandler = new Hono()
  .get(
    '/committee/:committee_id/',
    getCommitteeCommitteeIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:committee_id/candidates/',
    getCommitteeCommitteeIdCandidatesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:committee_id/candidates/history/',
    getCommitteeCommitteeIdCandidatesHistoryIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:committee_id/candidates/history/:cycle/',
    getCommitteeCommitteeIdCandidatesHistoryCycleIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:committee_id/filings/',
    getCommitteeCommitteeIdFilingsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:committee_id/history/',
    getCommitteeCommitteeIdHistoryIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:committee_id/history/:cycle/',
    getCommitteeCommitteeIdHistoryCycleIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:committee_id/reports/',
    getCommitteeCommitteeIdReportsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee/:committee_id/totals/',
    getCommitteeCommitteeIdTotalsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
