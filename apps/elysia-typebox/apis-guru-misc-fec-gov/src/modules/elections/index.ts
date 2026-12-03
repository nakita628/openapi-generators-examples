import { Elysia } from 'elysia'
import {
  ElectionSchema,
  ElectionPageSchema,
  ElectionSummarySchema,
  ElectionsListSchema,
  ElectionsListPageSchema,
  OffsetInfoSchema,
} from '../../components/schemas'
import { ElectionsModel } from './model'

export const elections = new Elysia()
  .model({
    Election: ElectionSchema,
    ElectionPage: ElectionPageSchema,
    ElectionSummary: ElectionSummarySchema,
    ElectionsList: ElectionsListSchema,
    ElectionsListPage: ElectionsListPageSchema,
    OffsetInfo: OffsetInfoSchema,
  })
  .get('/elections', ({ query }) => { throw new Error('Not implemented') }, {
    query: ElectionsModel.getElectionsQuery,
    response: { default: 'ElectionPage' },
    detail: {
      tags: ['financial'],
      description:
        '\nLook at the top-level financial information for all candidates running for the same\noffice.\n\nChoose a 2-year cycle, and `house`, `senate` or `presidential`.\n\nIf you are looking for a Senate seat, you will need to select the state using a two-letter\nabbreviation.\n\nHouse races require state and a two-digit district number.\n\nSince this endpoint reflects financial information, it will only have candidates once they file\nfinancial reporting forms. Query the `/candidates` endpoint to retrieve an-up-to-date list of all the\ncandidates that filed to run for a particular seat.\n',
      operationId: 'getElections',
    },
  })
  .get('/elections/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ElectionsModel.getElectionsSearchQuery,
    response: { default: 'ElectionsListPage' },
    detail: {
      tags: ['financial'],
      description: '\nList elections by cycle, office, state, and district.\n',
      operationId: 'getElectionsSearch',
    },
  })
  .get('/elections/summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: ElectionsModel.getElectionsSummaryQuery,
    response: { default: 'ElectionSummary' },
    detail: {
      tags: ['financial'],
      description: '\nList elections by cycle, office, state, and district.\n',
      operationId: 'getElectionsSummary',
    },
  })
