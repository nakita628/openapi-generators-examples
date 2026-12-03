import { Elysia } from 'elysia'
import {
  ExceptionSchema,
  MatchedObjectSchema,
  NormAttorneySearchResponseSchema,
  NormAttorneySearchResultSchema,
} from '../../components/schemas'
import { NormattorneysearchModel } from './model'

export const normattorneysearch = new Elysia()
  .model({
    Exception: ExceptionSchema,
    MatchedObject: MatchedObjectSchema,
    NormAttorneySearchResponse: NormAttorneySearchResponseSchema,
    NormAttorneySearchResult: NormAttorneySearchResultSchema,
  })
  .get('/normAttorneySearch', ({ query }) => { throw new Error('Not implemented') }, {
    query: NormattorneysearchModel.searchNormalizedAttorneysQuery,
    response: { 200: 'NormAttorneySearchResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Attorney Analytics API'],
      summary: 'Attorney search.',
      description:
        '### All query parameters supported for this API can be found in below schema section. Schema --> NormAttorneySearchQueryObject\n',
      operationId: 'searchNormalizedAttorneys',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/normAttorneySearch/:normAttorneySearchId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NormattorneysearchModel.searchNormalizedAttorneysByIdParams,
    query: NormattorneysearchModel.searchNormalizedAttorneysByIdQuery,
    response: {
      200: 'NormAttorneySearchResponse',
      400: 'Exception',
      404: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Attorney Analytics API'],
      summary: 'Norm attorney search results for a given normAttorneySearchId.',
      description:
        '### All query parameters supported for this API can be found in below schema section. Schema --> NormAttorneySearchQueryObject\n',
      operationId: 'searchNormalizedAttorneysById',
      security: [{ bearerAuth: [] }],
    },
  })
