import { Hono } from 'hono'
import {
  getCandidateCandidateIdIndexHandler,
  getCandidateCandidateIdCommitteesIndexHandler,
  getCandidateCandidateIdCommitteesHistoryIndexHandler,
  getCandidateCandidateIdCommitteesHistoryCycleIndexHandler,
  getCandidateCandidateIdFilingsIndexHandler,
  getCandidateCandidateIdHistoryIndexHandler,
  getCandidateCandidateIdHistoryCycleIndexHandler,
  getCandidateCandidateIdTotalsIndexHandler,
} from '../routes'

export const candidateHandler = new Hono()
  .get(
    '/candidate/:candidate_id/',
    getCandidateCandidateIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/candidate/:candidate_id/committees/',
    getCandidateCandidateIdCommitteesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/candidate/:candidate_id/committees/history/',
    getCandidateCandidateIdCommitteesHistoryIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/candidate/:candidate_id/committees/history/:cycle/',
    getCandidateCandidateIdCommitteesHistoryCycleIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/candidate/:candidate_id/filings/',
    getCandidateCandidateIdFilingsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/candidate/:candidate_id/history/',
    getCandidateCandidateIdHistoryIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/candidate/:candidate_id/history/:cycle/',
    getCandidateCandidateIdHistoryCycleIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/candidate/:candidate_id/totals/',
    getCandidateCandidateIdTotalsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
