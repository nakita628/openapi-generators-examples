import { Elysia, t } from 'elysia'
import {
  CreateDistributionLinksSchema,
  DistributionsResponseSchema,
  RetrieveDistributionLinksResponseSchema,
} from '../../components/schemas'
import { DistributionsModel } from './model'

export const distributions = new Elysia()
  .model({
    CreateDistributionLinks: CreateDistributionLinksSchema,
    DistributionsResponse: DistributionsResponseSchema,
    RetrieveDistributionLinksResponse: RetrieveDistributionLinksResponseSchema,
  })
  .get('/distributions', ({ query }) => { throw new Error('Not implemented') }, {
    query: DistributionsModel.GetDistributionsQuery,
    response: { 200: 'DistributionsResponse' },
    detail: {
      tags: [],
      summary: 'Get distributions for survey',
      description: 'Gets all distributions for a given survey',
      operationId: 'GetDistributions',
    },
  })
  .post('/distributions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDistributionLinks',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Generate distribution links',
      description: 'Geneates links for individual distribution',
      operationId: 'GenerateDistributionLinks',
    },
  })
  .get('/distributions/:DistributionId/links', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DistributionsModel.RetrievedistributionlinksParams,
    query: DistributionsModel.RetrievedistributionlinksQuery,
    response: { 200: 'RetrieveDistributionLinksResponse' },
    detail: {
      tags: [],
      summary: 'Retrieve distribution links',
      description: 'Retrieves all the individual links for a given distribution',
      operationId: 'Retrievedistributionlinks',
    },
  })
