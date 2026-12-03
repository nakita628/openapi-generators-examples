import { Elysia, t } from 'elysia'
import { RelatedSearchesResponseSchema } from '../../components/schemas'
import { RelatedSearchesModel } from './model'

export const relatedSearches = new Elysia()
  .model({ RelatedSearchesResponse: RelatedSearchesResponseSchema })
  .get('/related_searches', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RelatedSearchesModel.getRelatedSearchesQuery,
    headers: RelatedSearchesModel.getRelatedSearchesHeaders,
    response: {
      200: 'RelatedSearchesResponse',
      400: t.Void(),
      401: t.Void(),
      429: t.Void(),
      '5XX': t.Void(),
    },
    detail: {
      tags: ['Search API'],
      summary: 'Fetch related search terms',
      description:
        'Suggest related search terms. The results are more comprehensive than from `GET /typeahead`. This endpoint is available only in the PRO/ENTERPRISE plan.',
      operationId: 'getRelatedSearches',
    },
  })
