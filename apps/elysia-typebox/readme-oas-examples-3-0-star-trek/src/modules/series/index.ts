import { Elysia } from 'elysia'
import {
  CompanyBaseSchema,
  CompanyHeaderSchema,
  EpisodeBaseSchema,
  ErrorSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  SeasonBaseSchema,
  SeasonHeaderSchema,
  SeriesBaseSchema,
  SeriesBaseResponseSchema,
  SeriesFullSchema,
  SeriesFullResponseSchema,
  SeriesHeaderSchema,
} from '../../components/schemas'
import { SeriesModel } from './model'

export const series = new Elysia()
  .model({
    CompanyBase: CompanyBaseSchema,
    CompanyHeader: CompanyHeaderSchema,
    EpisodeBase: EpisodeBaseSchema,
    Error: ErrorSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    SeasonBase: SeasonBaseSchema,
    SeasonHeader: SeasonHeaderSchema,
    SeriesBase: SeriesBaseSchema,
    SeriesBaseResponse: SeriesBaseResponseSchema,
    SeriesFull: SeriesFullSchema,
    SeriesFullResponse: SeriesFullResponseSchema,
    SeriesHeader: SeriesHeaderSchema,
  })
  .get('/series', ({ query }) => { throw new Error('Not implemented') }, {
    query: SeriesModel.getSeriesQuery,
    response: { 200: 'SeriesFullResponse', default: 'Error' },
    detail: {
      tags: ['Series'],
      description: 'Retrival of a single series',
      operationId: 'getSeries',
    },
  })
  .get('/series/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: SeriesModel.getSeriesSearchQuery,
    response: { 200: 'SeriesBaseResponse', default: 'Error' },
    detail: {
      tags: ['Series'],
      description: 'Pagination over series',
      operationId: 'getSeriesSearch',
    },
  })
  .post('/series/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SeriesModel.postSeriesSearchQuery,
    body: SeriesModel.postSeriesSearchBody,
    response: { 200: 'SeriesBaseResponse' },
    detail: { tags: ['Series'], description: 'Searching series', operationId: 'postSeriesSearch' },
  })
