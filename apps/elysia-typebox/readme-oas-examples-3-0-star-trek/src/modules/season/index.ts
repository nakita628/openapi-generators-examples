import { Elysia } from 'elysia'
import {
  CompanyHeaderSchema,
  EpisodeBaseSchema,
  ErrorSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  SeasonBaseSchema,
  SeasonBaseResponseSchema,
  SeasonFullSchema,
  SeasonFullResponseSchema,
  SeasonHeaderSchema,
  SeriesBaseSchema,
  SeriesHeaderSchema,
} from '../../components/schemas'
import { SeasonModel } from './model'

export const season = new Elysia()
  .model({
    CompanyHeader: CompanyHeaderSchema,
    EpisodeBase: EpisodeBaseSchema,
    Error: ErrorSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    SeasonBase: SeasonBaseSchema,
    SeasonBaseResponse: SeasonBaseResponseSchema,
    SeasonFull: SeasonFullSchema,
    SeasonFullResponse: SeasonFullResponseSchema,
    SeasonHeader: SeasonHeaderSchema,
    SeriesBase: SeriesBaseSchema,
    SeriesHeader: SeriesHeaderSchema,
  })
  .get('/season', ({ query }) => { throw new Error('Not implemented') }, {
    query: SeasonModel.getSeasonQuery,
    response: { 200: 'SeasonFullResponse', default: 'Error' },
    detail: {
      tags: ['Season'],
      description: 'Retrival of a single season',
      operationId: 'getSeason',
    },
  })
  .get('/season/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: SeasonModel.getSeasonSearchQuery,
    response: { 200: 'SeasonBaseResponse', default: 'Error' },
    detail: {
      tags: ['Season'],
      description: 'Pagination over seasons',
      operationId: 'getSeasonSearch',
    },
  })
  .post('/season/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SeasonModel.postSeasonSearchQuery,
    body: SeasonModel.postSeasonSearchBody,
    response: { 200: 'SeasonBaseResponse' },
    detail: { tags: ['Season'], description: 'Searching seasons', operationId: 'postSeasonSearch' },
  })
