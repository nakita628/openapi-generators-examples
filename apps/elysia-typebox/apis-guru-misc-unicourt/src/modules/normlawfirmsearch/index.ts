import { Elysia } from 'elysia'
import {
  ExceptionSchema,
  MatchedObjectSchema,
  NormLawFirmSearchResponseSchema,
  NormLawFirmSearchResultSchema,
} from '../../components/schemas'
import { NormlawfirmsearchModel } from './model'

export const normlawfirmsearch = new Elysia()
  .model({
    Exception: ExceptionSchema,
    MatchedObject: MatchedObjectSchema,
    NormLawFirmSearchResponse: NormLawFirmSearchResponseSchema,
    NormLawFirmSearchResult: NormLawFirmSearchResultSchema,
  })
  .get('/normLawFirmSearch', ({ query }) => { throw new Error('Not implemented') }, {
    query: NormlawfirmsearchModel.searchNormalizedLawFirmsQuery,
    response: { 200: 'NormLawFirmSearchResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Law Firm Analytics API'],
      summary: 'Law firm search.',
      description:
        '### All query parameters supported for this API can be found in below schema section. Schema --> NormLawFirmSearchQueryObject\n',
      operationId: 'searchNormalizedLawFirms',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/normLawFirmSearch/:normLawFirmSearchId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NormlawfirmsearchModel.searchNormalizedLawFirmsByIdParams,
    query: NormlawfirmsearchModel.searchNormalizedLawFirmsByIdQuery,
    response: {
      200: 'NormLawFirmSearchResponse',
      400: 'Exception',
      404: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Law Firm Analytics API'],
      summary: 'Norm law firm search result for a given normLawFirmSearchId.',
      description:
        '### All query parameters supported for this API can be found in below schema section. Schema --> NormLawFirmSearchQueryObject\n',
      operationId: 'searchNormalizedLawFirmsById',
      security: [{ bearerAuth: [] }],
    },
  })
