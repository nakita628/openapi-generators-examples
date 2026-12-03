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
  CommitteeReportsSchema,
  CommitteeReportsPageSchema,
  CommitteeTotalsSchema,
  CommitteeTotalsPageSchema,
  FilingsSchema,
  FilingsPageSchema,
  OffsetInfoSchema,
} from '../../components/schemas'
import { CommitteeModel } from './model'

export const committee = new Elysia()
  .model({
    CandidateDetail: CandidateDetailSchema,
    CandidateDetailPage: CandidateDetailPageSchema,
    CandidateHistory: CandidateHistorySchema,
    CandidateHistoryPage: CandidateHistoryPageSchema,
    CommitteeDetail: CommitteeDetailSchema,
    CommitteeDetailPage: CommitteeDetailPageSchema,
    CommitteeHistoryProfile: CommitteeHistoryProfileSchema,
    CommitteeHistoryProfilePage: CommitteeHistoryProfilePageSchema,
    CommitteeReports: CommitteeReportsSchema,
    CommitteeReportsPage: CommitteeReportsPageSchema,
    CommitteeTotals: CommitteeTotalsSchema,
    CommitteeTotalsPage: CommitteeTotalsPageSchema,
    Filings: FilingsSchema,
    FilingsPage: FilingsPageSchema,
    OffsetInfo: OffsetInfoSchema,
  })
  .get('/committee/:committee_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteeByCommittee_idParams,
    query: CommitteeModel.getCommitteeByCommittee_idQuery,
    response: { default: 'CommitteeDetailPage' },
    detail: {
      tags: ['committee'],
      description:
        '\nThis endpoint is useful for finding detailed information about a particular committee or\nfiler. Use the `committee_id` to find the most recent information about the committee.\n',
      operationId: 'getCommitteeByCommittee_id',
    },
  })
  .get('/committee/:committee_id/candidates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteeByCommittee_idCandidatesParams,
    query: CommitteeModel.getCommitteeByCommittee_idCandidatesQuery,
    response: { default: 'CandidateDetailPage' },
    detail: {
      tags: ['candidate'],
      description:
        '\nThis endpoint is useful for finding detailed information about a particular candidate. Use the\n`candidate_id` to find the most recent information about that candidate.\n',
      operationId: 'getCommitteeByCommittee_idCandidates',
    },
  })
  .get('/committee/:committee_id/candidates/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteeByCommittee_idCandidatesHistoryParams,
    query: CommitteeModel.getCommitteeByCommittee_idCandidatesHistoryQuery,
    response: { default: 'CandidateHistoryPage' },
    detail: {
      tags: ['candidate'],
      description:
        "\nFind out a candidate's characteristics over time. This is particularly useful if the\ncandidate runs for the same office in different districts or you want to know more about a candidate's\nprevious races.\n\nThis information is organized by `candidate_id`, so it won't help you find a candidate\nwho ran for different offices over time; candidates get a new ID for each office.\n",
      operationId: 'getCommitteeByCommittee_idCandidatesHistory',
    },
  })
  .get('/committee/:committee_id/candidates/history/:cycle', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteeByCommittee_idCandidatesHistoryByCycleParams,
    query: CommitteeModel.getCommitteeByCommittee_idCandidatesHistoryByCycleQuery,
    response: { default: 'CandidateHistoryPage' },
    detail: {
      tags: ['candidate'],
      description:
        "\nFind out a candidate's characteristics over time. This is particularly useful if the\ncandidate runs for the same office in different districts or you want to know more about a candidate's\nprevious races.\n\nThis information is organized by `candidate_id`, so it won't help you find a candidate\nwho ran for different offices over time; candidates get a new ID for each office.\n",
      operationId: 'getCommitteeByCommittee_idCandidatesHistoryByCycle',
    },
  })
  .get('/committee/:committee_id/filings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteeByCommittee_idFilingsParams,
    query: CommitteeModel.getCommitteeByCommittee_idFilingsQuery,
    response: { default: 'FilingsPage' },
    detail: {
      tags: ['filings'],
      description:
        '\nAll official records and reports filed by or delivered to the FEC.\n\nNote: because the filings data includes many records, counts for large\nresult sets are approximate; you will want to page through the records until no records are returned.\n',
      operationId: 'getCommitteeByCommittee_idFilings',
    },
  })
  .get('/committee/:committee_id/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteeByCommittee_idHistoryParams,
    query: CommitteeModel.getCommitteeByCommittee_idHistoryQuery,
    response: { default: 'CommitteeHistoryProfilePage' },
    detail: {
      tags: ['committee'],
      description:
        "\nExplore a filer's characteristics over time. This can be particularly useful if the\ncommittees change treasurers, designation, or `committee_type`.\n",
      operationId: 'getCommitteeByCommittee_idHistory',
    },
  })
  .get('/committee/:committee_id/history/:cycle', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteeByCommittee_idHistoryByCycleParams,
    query: CommitteeModel.getCommitteeByCommittee_idHistoryByCycleQuery,
    response: { default: 'CommitteeHistoryProfilePage' },
    detail: {
      tags: ['committee'],
      description:
        "\nExplore a filer's characteristics over time. This can be particularly useful if the\ncommittees change treasurers, designation, or `committee_type`.\n",
      operationId: 'getCommitteeByCommittee_idHistoryByCycle',
    },
  })
  .get('/committee/:committee_id/reports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteeByCommittee_idReportsParams,
    query: CommitteeModel.getCommitteeByCommittee_idReportsQuery,
    response: { default: 'CommitteeReportsPage' },
    detail: {
      tags: ['financial'],
      description:
        "\nEach report represents the summary information from Form 3, Form 3X and Form 3P.\nThese reports have key statistics that illuminate the financial status of a given committee.\nThings like cash on hand, debts owed by committee, total receipts, and total disbursements\nare especially helpful for understanding a committee's financial dealings.\n\nBy default, this endpoint includes both amended and final versions of each report. To restrict\nto only the final versions of each report, use `is_amended=false`; to retrieve only reports that\nhave been amended, use `is_amended=true`.\n\nSeveral different reporting structures exist, depending on the type of organization that\nsubmits financial information. To see an example of these reporting requirements,\nlook at the summary and detailed summary pages of Form 3, Form 3X, and Form 3P.\n\nDISCLAIMER: The field labels contained within this resource are subject to change.  We are attempting to succinctly\nlabel these fields while conveying clear meaning to ensure accessibility for all users.\n",
      operationId: 'getCommitteeByCommittee_idReports',
    },
  })
  .get('/committee/:committee_id/totals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeModel.getCommitteeByCommittee_idTotalsParams,
    query: CommitteeModel.getCommitteeByCommittee_idTotalsQuery,
    response: { default: 'CommitteeTotalsPage' },
    detail: {
      tags: ['financial'],
      description:
        "\nThis endpoint provides information about a committee's Form 3, Form 3X, or Form 3P financial reports,\nwhich are aggregated by two-year period. We refer to two-year periods as a `cycle`.\n\nThe cycle is named after the even-numbered year and includes the year before it. To obtain\ntotals from 2013 and 2014, you would use 2014. In odd-numbered years, the current cycle\nis the next year — for example, in 2015, the current cycle is 2016.\n\nFor presidential and Senate candidates, multiple two-year cycles exist between elections.\n\n",
      operationId: 'getCommitteeByCommittee_idTotals',
    },
  })
