import { Elysia } from 'elysia'
import {
  CCTotalsByCandidateSchema,
  CCTotalsByCandidatePageSchema,
  CommunicationCostSchema,
  CommunicationCostByCandidateSchema,
  CommunicationCostByCandidatePageSchema,
  CommunicationCostPageSchema,
  OffsetInfoSchema,
} from '../../components/schemas'
import { CommunicationCostsModel } from './model'

export const communicationCosts = new Elysia()
  .model({
    CCTotalsByCandidate: CCTotalsByCandidateSchema,
    CCTotalsByCandidatePage: CCTotalsByCandidatePageSchema,
    CommunicationCost: CommunicationCostSchema,
    CommunicationCostByCandidate: CommunicationCostByCandidateSchema,
    CommunicationCostByCandidatePage: CommunicationCostByCandidatePageSchema,
    CommunicationCostPage: CommunicationCostPageSchema,
    OffsetInfo: OffsetInfoSchema,
  })
  .get('/communication_costs', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommunicationCostsModel.getCommunication_costsQuery,
    response: { default: 'CommunicationCostPage' },
    detail: {
      tags: ['communication cost'],
      description:
        '\n52 U.S.C. 30118 allows "communications by a corporation to its stockholders and executive or administrative personnel and their families or by a labor organization to its members and their families on any subject," including the express advocacy of the election or defeat of any Federal candidate.  The costs of such communications must be reported to the Federal Election Commission under certain circumstances.\n',
      operationId: 'getCommunication_costs',
    },
  })
  .get('/communication_costs/aggregates', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommunicationCostsModel.getCommunication_costsAggregatesQuery,
    response: { default: 'CommunicationCostByCandidatePage' },
    detail: {
      tags: ['communication cost'],
      description: 'Communication cost aggregated by candidate ID and committee ID.',
      operationId: 'getCommunication_costsAggregates',
    },
  })
  .get('/communication_costs/by_candidate', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommunicationCostsModel.getCommunication_costsBy_candidateQuery,
    response: { default: 'CommunicationCostByCandidatePage' },
    detail: {
      tags: ['communication cost'],
      description: 'Communication cost aggregated by candidate ID and committee ID.',
      operationId: 'getCommunication_costsBy_candidate',
    },
  })
  .get('/communication_costs/totals/by_candidate', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommunicationCostsModel.getCommunication_costsTotalsBy_candidateQuery,
    response: { default: 'CCTotalsByCandidatePage' },
    detail: {
      tags: ['communication cost'],
      description:
        '\nTotal communications costs aggregated across committees on supported or opposed candidates by cycle or candidate election year.\n',
      operationId: 'getCommunication_costsTotalsBy_candidate',
    },
  })
