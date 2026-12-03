import { Elysia } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia().get('/api/v1/suggest', ({ query }) => { throw new Error('Not implemented') }, {
  query: ApiModel.getApiV1SuggestQuery,
  response: { 200: ApiModel.getApiV1SuggestResponse200 },
  detail: {
    tags: [],
    summary: 'Get .at domain name suggestions',
    description:
      'Provides a list of available .at domain names related to the given input term or domain',
    operationId: 'getApiV1Suggest',
  },
})
