import { Elysia } from 'elysia'
import {
  ECTotalsByCandidateSchema,
  ECTotalsByCandidatePageSchema,
  ElectioneeringSchema,
  ElectioneeringByCandidateSchema,
  ElectioneeringByCandidatePageSchema,
  ElectioneeringPageSchema,
  OffsetInfoSchema,
  SeekInfoSchema,
} from '../../components/schemas'
import { ElectioneeringModel } from './model'

export const electioneering = new Elysia()
  .model({
    ECTotalsByCandidate: ECTotalsByCandidateSchema,
    ECTotalsByCandidatePage: ECTotalsByCandidatePageSchema,
    Electioneering: ElectioneeringSchema,
    ElectioneeringByCandidate: ElectioneeringByCandidateSchema,
    ElectioneeringByCandidatePage: ElectioneeringByCandidatePageSchema,
    ElectioneeringPage: ElectioneeringPageSchema,
    OffsetInfo: OffsetInfoSchema,
    SeekInfo: SeekInfoSchema,
  })
  .get('/electioneering', ({ query }) => { throw new Error('Not implemented') }, {
    query: ElectioneeringModel.getElectioneeringQuery,
    response: { default: 'ElectioneeringPage' },
    detail: {
      tags: ['electioneering'],
      description:
        '\nAn electioneering communication is any broadcast, cable or satellite communication that fulfills each of the following conditions:\n\n_The communication refers to a clearly identified federal candidate._\n\n_The communication is publicly distributed by a television station, radio station, cable television system or satellite system for a fee._\n\n_The communication is distributed within 60 days prior to a general election or 30 days prior to a primary election to federal office._\n',
      operationId: 'getElectioneering',
    },
  })
  .get('/electioneering/aggregates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ElectioneeringModel.getElectioneeringAggregatesQuery,
    response: { default: 'ElectioneeringByCandidatePage' },
    detail: {
      tags: ['electioneering'],
      description: 'Electioneering communications costs aggregates',
      operationId: 'getElectioneeringAggregates',
    },
  })
  .get('/electioneering/by_candidate', ({ query }) => { throw new Error('Not implemented') }, {
    query: ElectioneeringModel.getElectioneeringBy_candidateQuery,
    response: { default: 'ElectioneeringByCandidatePage' },
    detail: {
      tags: ['electioneering'],
      description: 'Electioneering costs aggregated by candidate',
      operationId: 'getElectioneeringBy_candidate',
    },
  })
  .get('/electioneering/totals/by_candidate', ({ query }) => { throw new Error('Not implemented') }, {
    query: ElectioneeringModel.getElectioneeringTotalsBy_candidateQuery,
    response: { default: 'ECTotalsByCandidatePage' },
    detail: {
      tags: ['electioneering'],
      description:
        '\nTotal electioneering communications spent on candidates by cycle\nor candidate election year\n',
      operationId: 'getElectioneeringTotalsBy_candidate',
    },
  })
