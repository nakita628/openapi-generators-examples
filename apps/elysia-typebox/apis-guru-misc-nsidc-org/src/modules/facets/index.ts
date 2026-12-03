import { Elysia, t } from 'elysia'
import { FacetsModel } from './model'

export const facets = new Elysia().get('/Facets', ({ query }) => { throw new Error('Not implemented') }, {
  query: FacetsModel.facetsQuery,
  response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
  detail: {
    tags: ['SwaggerDocs'],
    summary: 'View the facet information corresponding to a search',
    description:
      'In the NSIDC Search and Arctic Data Explorer interfaces, this endpoint is used in conjunction with /OpenSearch whenever a user submits a new search. Consequently, it has the same parameters as /OpenSearch.',
    operationId: 'facets',
  },
})
