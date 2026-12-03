import { Elysia } from 'elysia'
import {
  ExceptionSchema,
  MatchedObjectSchema,
  NormJudgeSearchResponseSchema,
  NormJudgeSearchResultSchema,
} from '../../components/schemas'
import { NormjudgesearchModel } from './model'

export const normjudgesearch = new Elysia()
  .model({
    Exception: ExceptionSchema,
    MatchedObject: MatchedObjectSchema,
    NormJudgeSearchResponse: NormJudgeSearchResponseSchema,
    NormJudgeSearchResult: NormJudgeSearchResultSchema,
  })
  .get('/normJudgeSearch', ({ query }) => { throw new Error('Not implemented') }, {
    query: NormjudgesearchModel.searchNormalizedJudgesQuery,
    response: { 200: 'NormJudgeSearchResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Judge Analytics API'],
      summary: 'Judge search.',
      description:
        '### All query parameters supported for this API can be found in below schema section. Schema --> NormJudgeSearchQueryObject\n',
      operationId: 'searchNormalizedJudges',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/normJudgeSearch/:normJudgeSearchId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NormjudgesearchModel.searchNormalizedJudgesByIdParams,
    query: NormjudgesearchModel.searchNormalizedJudgesByIdQuery,
    response: {
      200: 'NormJudgeSearchResponse',
      400: 'Exception',
      404: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Judge Analytics API'],
      summary: 'Norm judge search results for a given normJudgeSearchId.',
      description:
        '### All query parameters supported for this API can be found in below schema section. Schema --> NormJudgeSearchQueryObject\n',
      operationId: 'searchNormalizedJudgesById',
      security: [{ bearerAuth: [] }],
    },
  })
