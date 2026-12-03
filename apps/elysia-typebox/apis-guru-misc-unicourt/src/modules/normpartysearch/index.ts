import { Elysia } from 'elysia'
import {
  ExceptionSchema,
  MatchedObjectSchema,
  NormPartySearchResponseSchema,
  NormPartySearchResultSchema,
} from '../../components/schemas'
import { NormpartysearchModel } from './model'

export const normpartysearch = new Elysia()
  .model({
    Exception: ExceptionSchema,
    MatchedObject: MatchedObjectSchema,
    NormPartySearchResponse: NormPartySearchResponseSchema,
    NormPartySearchResult: NormPartySearchResultSchema,
  })
  .get('/normPartySearch', ({ query }) => { throw new Error('Not implemented') }, {
    query: NormpartysearchModel.searchNormalizedPartiesQuery,
    response: { 200: 'NormPartySearchResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Party Analytics API'],
      summary: 'Party search.',
      description:
        '### All query parameters supported for this API can be found in below schema section. Schema --> NormPartySearchQueryObject\n',
      operationId: 'searchNormalizedParties',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/normPartySearch/:normPartySearchId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NormpartysearchModel.searchNormalizedPartiesByIdParams,
    query: NormpartysearchModel.searchNormalizedPartiesByIdQuery,
    response: {
      200: 'NormPartySearchResponse',
      400: 'Exception',
      404: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Party Analytics API'],
      summary: 'Norm party search results for a given normPartySearchId.',
      description:
        '### All query parameters supported for this API can be found in below schema section. Schema --> NormPartySearchQueryObject\n',
      operationId: 'searchNormalizedPartiesById',
      security: [{ bearerAuth: [] }],
    },
  })
