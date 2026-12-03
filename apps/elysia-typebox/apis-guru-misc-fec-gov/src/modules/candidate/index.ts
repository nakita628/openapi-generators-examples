import { Elysia } from 'elysia'
import {
  CandidateDetailSchema,
  CandidateDetailPageSchema,
  CandidateHistorySchema,
  CandidateHistoryPageSchema,
  CommitteeDetailSchema,
  CommitteeDetailPageSchema,
  CommitteeHistoryProfileSchema,
  CommitteeHistoryProfilePageSchema,
  CommitteeTotalsSchema,
  CommitteeTotalsPageSchema,
  FilingsSchema,
  FilingsPageSchema,
  OffsetInfoSchema,
} from '../../components/schemas'
import { CandidateModel } from './model'

export const candidate = new Elysia()
  .model({
    CandidateDetail: CandidateDetailSchema,
    CandidateDetailPage: CandidateDetailPageSchema,
    CandidateHistory: CandidateHistorySchema,
    CandidateHistoryPage: CandidateHistoryPageSchema,
    CommitteeDetail: CommitteeDetailSchema,
    CommitteeDetailPage: CommitteeDetailPageSchema,
    CommitteeHistoryProfile: CommitteeHistoryProfileSchema,
    CommitteeHistoryProfilePage: CommitteeHistoryProfilePageSchema,
    CommitteeTotals: CommitteeTotalsSchema,
    CommitteeTotalsPage: CommitteeTotalsPageSchema,
    Filings: FilingsSchema,
    FilingsPage: FilingsPageSchema,
    OffsetInfo: OffsetInfoSchema,
  })
  .get('/candidate/:candidate_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CandidateModel.getCandidateByCandidate_idParams,
    query: CandidateModel.getCandidateByCandidate_idQuery,
    response: { default: 'CandidateDetailPage' },
    detail: {
      tags: ['candidate'],
      description:
        '\nThis endpoint is useful for finding detailed information about a particular candidate. Use the\n`candidate_id` to find the most recent information about that candidate.\n',
      operationId: 'getCandidateByCandidate_id',
    },
  })
  .get('/candidate/:candidate_id/committees', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CandidateModel.getCandidateByCandidate_idCommitteesParams,
    query: CandidateModel.getCandidateByCandidate_idCommitteesQuery,
    response: { default: 'CommitteeDetailPage' },
    detail: {
      tags: ['committee'],
      description:
        '\nThis endpoint is useful for finding detailed information about a particular committee or\nfiler. Use the `committee_id` to find the most recent information about the committee.\n',
      operationId: 'getCandidateByCandidate_idCommittees',
    },
  })
  .get('/candidate/:candidate_id/committees/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CandidateModel.getCandidateByCandidate_idCommitteesHistoryParams,
    query: CandidateModel.getCandidateByCandidate_idCommitteesHistoryQuery,
    response: { default: 'CommitteeHistoryProfilePage' },
    detail: {
      tags: ['committee'],
      description:
        "\nExplore a filer's characteristics over time. This can be particularly useful if the\ncommittees change treasurers, designation, or `committee_type`.\n",
      operationId: 'getCandidateByCandidate_idCommitteesHistory',
    },
  })
  .get('/candidate/:candidate_id/committees/history/:cycle', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CandidateModel.getCandidateByCandidate_idCommitteesHistoryByCycleParams,
    query: CandidateModel.getCandidateByCandidate_idCommitteesHistoryByCycleQuery,
    response: { default: 'CommitteeHistoryProfilePage' },
    detail: {
      tags: ['committee'],
      description:
        "\nExplore a filer's characteristics over time. This can be particularly useful if the\ncommittees change treasurers, designation, or `committee_type`.\n",
      operationId: 'getCandidateByCandidate_idCommitteesHistoryByCycle',
    },
  })
  .get('/candidate/:candidate_id/filings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CandidateModel.getCandidateByCandidate_idFilingsParams,
    query: CandidateModel.getCandidateByCandidate_idFilingsQuery,
    response: { default: 'FilingsPage' },
    detail: {
      tags: ['filings'],
      description:
        '\nAll official records and reports filed by or delivered to the FEC.\n\nNote: because the filings data includes many records, counts for large\nresult sets are approximate; you will want to page through the records until no records are returned.\n',
      operationId: 'getCandidateByCandidate_idFilings',
    },
  })
  .get('/candidate/:candidate_id/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CandidateModel.getCandidateByCandidate_idHistoryParams,
    query: CandidateModel.getCandidateByCandidate_idHistoryQuery,
    response: { default: 'CandidateHistoryPage' },
    detail: {
      tags: ['candidate'],
      description:
        "\nFind out a candidate's characteristics over time. This is particularly useful if the\ncandidate runs for the same office in different districts or you want to know more about a candidate's\nprevious races.\n\nThis information is organized by `candidate_id`, so it won't help you find a candidate\nwho ran for different offices over time; candidates get a new ID for each office.\n",
      operationId: 'getCandidateByCandidate_idHistory',
    },
  })
  .get('/candidate/:candidate_id/history/:cycle', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CandidateModel.getCandidateByCandidate_idHistoryByCycleParams,
    query: CandidateModel.getCandidateByCandidate_idHistoryByCycleQuery,
    response: { default: 'CandidateHistoryPage' },
    detail: {
      tags: ['candidate'],
      description:
        "\nFind out a candidate's characteristics over time. This is particularly useful if the\ncandidate runs for the same office in different districts or you want to know more about a candidate's\nprevious races.\n\nThis information is organized by `candidate_id`, so it won't help you find a candidate\nwho ran for different offices over time; candidates get a new ID for each office.\n",
      operationId: 'getCandidateByCandidate_idHistoryByCycle',
    },
  })
  .get('/candidate/:candidate_id/totals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CandidateModel.getCandidateByCandidate_idTotalsParams,
    query: CandidateModel.getCandidateByCandidate_idTotalsQuery,
    response: { default: 'CommitteeTotalsPage' },
    detail: {
      tags: ['candidate'],
      description:
        "\nThis endpoint provides information about a committee's Form 3, Form 3X, or Form 3P financial reports,\nwhich are aggregated by two-year period. We refer to two-year periods as a `cycle`.\n\nThe cycle is named after the even-numbered year and includes the year before it. To obtain\ntotals from 2013 and 2014, you would use 2014. In odd-numbered years, the current cycle\nis the next year — for example, in 2015, the current cycle is 2016.\n\nFor presidential and Senate candidates, multiple two-year cycles exist between elections.\n\n",
      operationId: 'getCandidateByCandidate_idTotals',
    },
  })
