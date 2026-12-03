import { Elysia } from 'elysia'
import {
  OffsetInfoSchema,
  PresidentialByCandidateSchema,
  PresidentialByCandidatePageSchema,
  PresidentialBySizeSchema,
  PresidentialBySizePageSchema,
  PresidentialByStateSchema,
  PresidentialByStatePageSchema,
  PresidentialCoverageSchema,
  PresidentialCoveragePageSchema,
  PresidentialSummarySchema,
  PresidentialSummaryPageSchema,
} from '../../components/schemas'
import { PresidentialModel } from './model'

export const presidential = new Elysia()
  .model({
    OffsetInfo: OffsetInfoSchema,
    PresidentialByCandidate: PresidentialByCandidateSchema,
    PresidentialByCandidatePage: PresidentialByCandidatePageSchema,
    PresidentialBySize: PresidentialBySizeSchema,
    PresidentialBySizePage: PresidentialBySizePageSchema,
    PresidentialByState: PresidentialByStateSchema,
    PresidentialByStatePage: PresidentialByStatePageSchema,
    PresidentialCoverage: PresidentialCoverageSchema,
    PresidentialCoveragePage: PresidentialCoveragePageSchema,
    PresidentialSummary: PresidentialSummarySchema,
    PresidentialSummaryPage: PresidentialSummaryPageSchema,
  })
  .get('/presidential/contributions/by_candidate', ({ query }) => { throw new Error('Not implemented') }, {
    query: PresidentialModel.getPresidentialContributionsBy_candidateQuery,
    response: { default: 'PresidentialByCandidatePage' },
    detail: {
      tags: ['presidential'],
      description:
        "\nNet receipts per candidate.\n\nFilter with `contributor_state='US'` for national totals\n",
      operationId: 'getPresidentialContributionsBy_candidate',
    },
  })
  .get('/presidential/contributions/by_size', ({ query }) => { throw new Error('Not implemented') }, {
    query: PresidentialModel.getPresidentialContributionsBy_sizeQuery,
    response: { default: 'PresidentialBySizePage' },
    detail: {
      tags: ['presidential'],
      description:
        '\nContribution receipts by size per candidate.\n\nFilter by candidate_id, election_year and/or size\n',
      operationId: 'getPresidentialContributionsBy_size',
    },
  })
  .get('/presidential/contributions/by_state', ({ query }) => { throw new Error('Not implemented') }, {
    query: PresidentialModel.getPresidentialContributionsBy_stateQuery,
    response: { default: 'PresidentialByStatePage' },
    detail: {
      tags: ['presidential'],
      description:
        '\nContribution receipts by state per candidate.\n\nFilter by candidate_id and/or election_year\n',
      operationId: 'getPresidentialContributionsBy_state',
    },
  })
  .get('/presidential/coverage_end_date', ({ query }) => { throw new Error('Not implemented') }, {
    query: PresidentialModel.getPresidentialCoverage_end_dateQuery,
    response: { default: 'PresidentialCoveragePage' },
    detail: {
      tags: ['presidential'],
      description:
        '\nCoverage end date per candidate.\n\nFilter by candidate_id and/or election_year\n',
      operationId: 'getPresidentialCoverage_end_date',
    },
  })
  .get('/presidential/financial_summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: PresidentialModel.getPresidentialFinancial_summaryQuery,
    response: { default: 'PresidentialSummaryPage' },
    detail: {
      tags: ['presidential'],
      description:
        '\nFinancial summary per candidate.\n\nFilter by candidate_id and/or election_year\n',
      operationId: 'getPresidentialFinancial_summary',
    },
  })
