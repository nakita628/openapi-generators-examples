import { Elysia } from 'elysia'
import {
  CandidateSchema,
  CandidateHistoryTotalSchema,
  CandidateHistoryTotalPageSchema,
  CandidatePageSchema,
  CandidateTotalAggregateSchema,
  CandidateTotalAggregatePageSchema,
  OffsetInfoSchema,
  TotalByOfficeSchema,
  TotalByOfficeByPartySchema,
  TotalByOfficeByPartyPageSchema,
  TotalByOfficePageSchema,
} from '../../components/schemas'
import { CandidatesModel } from './model'

export const candidates = new Elysia()
  .model({
    Candidate: CandidateSchema,
    CandidateHistoryTotal: CandidateHistoryTotalSchema,
    CandidateHistoryTotalPage: CandidateHistoryTotalPageSchema,
    CandidatePage: CandidatePageSchema,
    CandidateTotalAggregate: CandidateTotalAggregateSchema,
    CandidateTotalAggregatePage: CandidateTotalAggregatePageSchema,
    OffsetInfo: OffsetInfoSchema,
    TotalByOffice: TotalByOfficeSchema,
    TotalByOfficeByParty: TotalByOfficeByPartySchema,
    TotalByOfficeByPartyPage: TotalByOfficeByPartyPageSchema,
    TotalByOfficePage: TotalByOfficePageSchema,
  })
  .get('/candidates', ({ query }) => { throw new Error('Not implemented') }, {
    query: CandidatesModel.getCandidatesQuery,
    response: { default: 'CandidatePage' },
    detail: {
      tags: ['candidate'],
      description:
        "\nFetch basic information about candidates, and use parameters to filter results to the\ncandidates you're looking for.\n\nEach result reflects a unique FEC candidate ID. That ID is particular to the candidate for a\nparticular office sought. If a candidate runs for the same office multiple times, the ID\nstays the same. If the same person runs for another office — for example, a House\ncandidate runs for a Senate office — that candidate will get a unique ID for each office.\n",
      operationId: 'getCandidates',
    },
  })
  .get('/candidates/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: CandidatesModel.getCandidatesSearchQuery,
    response: { default: 'CandidatePage' },
    detail: {
      tags: ['candidate'],
      description:
        '\nFetch basic information about candidates and their principal committees.\n\nEach result reflects a unique FEC candidate ID. That ID is assigned to the candidate for a\nparticular office sought. If a candidate runs for the same office over time, that ID\nstays the same. If the same person runs for multiple offices — for example, a House\ncandidate runs for a Senate office — that candidate will get a unique ID for each office.\n\nThe candidate endpoints primarily use data from FEC registration\n[Form 1](https://www.fec.gov/pdf/forms/fecfrm1.pdf) for committee information and\n[Form 2](https://www.fec.gov/pdf/forms/fecfrm2.pdf) for candidate information.\n',
      operationId: 'getCandidatesSearch',
    },
  })
  .get('/candidates/totals', ({ query }) => { throw new Error('Not implemented') }, {
    query: CandidatesModel.getCandidatesTotalsQuery,
    response: { default: 'CandidateHistoryTotalPage' },
    detail: {
      tags: ['candidate'],
      description: '\nAggregated candidate receipts and disbursements grouped by cycle.\n',
      operationId: 'getCandidatesTotals',
    },
  })
  .get('/candidates/totals/aggregates', ({ query }) => { throw new Error('Not implemented') }, {
    query: CandidatesModel.getCandidatesTotalsAggregatesQuery,
    response: { default: 'CandidateTotalAggregatePage' },
    detail: {
      tags: ['candidate'],
      description: ' Candidate total receipts and disbursements aggregated by `aggregate_by`.\n',
      operationId: 'getCandidatesTotalsAggregates',
    },
  })
  .get('/candidates/totals/by_office', ({ query }) => { throw new Error('Not implemented') }, {
    query: CandidatesModel.getCandidatesTotalsBy_officeQuery,
    response: { default: 'TotalByOfficePage' },
    detail: {
      tags: ['candidate'],
      description: ' Aggregated candidate receipts and disbursements grouped by office by cycle.\n',
      operationId: 'getCandidatesTotalsBy_office',
    },
  })
  .get('/candidates/totals/by_office/by_party', ({ query }) => { throw new Error('Not implemented') }, {
    query: CandidatesModel.getCandidatesTotalsBy_officeBy_partyQuery,
    response: { default: 'TotalByOfficeByPartyPage' },
    detail: {
      tags: ['candidate'],
      description:
        ' Aggregated candidate receipts and disbursements grouped by office by party by cycle.\n',
      operationId: 'getCandidatesTotalsBy_officeBy_party',
    },
  })
