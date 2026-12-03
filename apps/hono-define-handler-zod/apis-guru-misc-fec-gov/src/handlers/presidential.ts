import { Hono } from 'hono'
import {
  getPresidentialContributionsByCandidateIndexHandler,
  getPresidentialContributionsBySizeIndexHandler,
  getPresidentialContributionsByStateIndexHandler,
  getPresidentialCoverageEndDateIndexHandler,
  getPresidentialFinancialSummaryIndexHandler,
} from '../routes'

export const presidentialHandler = new Hono()
  .get(
    '/presidential/contributions/by_candidate/',
    getPresidentialContributionsByCandidateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/presidential/contributions/by_size/',
    getPresidentialContributionsBySizeIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/presidential/contributions/by_state/',
    getPresidentialContributionsByStateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/presidential/coverage_end_date/',
    getPresidentialCoverageEndDateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/presidential/financial_summary/',
    getPresidentialFinancialSummaryIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
