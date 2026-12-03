import { Elysia } from 'elysia'
import { ContributorModel } from './model'

export const contributor = new Elysia()
  .get('/contributor', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContributorModel.listContributorQuery,
    response: { 200: ContributorModel.listContributorResponse200 },
    detail: {
      tags: ['Contributor'],
      summary: 'Contributor Collection',
      description: 'Return a collection of Contributors.',
      operationId: 'listContributor',
      security: [{ apikey: [] }],
    },
  })
  .get('/contributor/:contributorId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContributorModel.getContributorParams,
    query: ContributorModel.getContributorQuery,
    response: { 200: ContributorModel.getContributorResponse200 },
    detail: {
      tags: ['Contributor'],
      summary: 'Contributor Detail',
      description: 'Return the content of the selected contributor.',
      operationId: 'getContributor',
      security: [{ apikey: [] }],
    },
  })
