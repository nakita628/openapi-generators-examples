import { Elysia, t } from 'elysia'
import { OpensearchModel } from './model'

export const opensearch = new Elysia().get('/OpenSearch', ({ query }) => { throw new Error('Not implemented') }, {
  query: OpensearchModel.openSearchQuery,
  response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
  detail: {
    tags: ['SwaggerDocs'],
    summary: 'Search documents using the OpenSearch 1.1 Specification',
    description:
      'This endpoint uses parameters from the OpenSearch 1.1 specification, as well as parameters from the OpenSearch Geo (1.0) and SRU (1.0) extensions.',
    operationId: 'open search',
  },
})
