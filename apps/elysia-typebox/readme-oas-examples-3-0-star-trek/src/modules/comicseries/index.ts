import { Elysia } from 'elysia'
import {
  ComicSeriesBaseSchema,
  ComicSeriesBaseResponseSchema,
  ComicSeriesFullSchema,
  ComicSeriesFullResponseSchema,
  ComicsBaseSchema,
  CompanyBaseSchema,
  ErrorSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
} from '../../components/schemas'
import { ComicseriesModel } from './model'

export const comicseries = new Elysia()
  .model({
    ComicSeriesBase: ComicSeriesBaseSchema,
    ComicSeriesBaseResponse: ComicSeriesBaseResponseSchema,
    ComicSeriesFull: ComicSeriesFullSchema,
    ComicSeriesFullResponse: ComicSeriesFullResponseSchema,
    ComicsBase: ComicsBaseSchema,
    CompanyBase: CompanyBaseSchema,
    Error: ErrorSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
  })
  .get('/comicSeries', ({ query }) => { throw new Error('Not implemented') }, {
    query: ComicseriesModel.getComicSeriesQuery,
    response: { 200: 'ComicSeriesFullResponse', default: 'Error' },
    detail: {
      tags: ['ComicSeries'],
      description: 'Retrival of a single comic series',
      operationId: 'getComicSeries',
    },
  })
  .get('/comicSeries/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ComicseriesModel.getComicSeriesSearchQuery,
    response: { 200: 'ComicSeriesBaseResponse', default: 'Error' },
    detail: {
      tags: ['ComicSeries'],
      description: 'Pagination over comic series',
      operationId: 'getComicSeriesSearch',
    },
  })
  .post('/comicSeries/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ComicseriesModel.postComicSeriesSearchQuery,
    body: ComicseriesModel.postComicSeriesSearchBody,
    response: { 200: 'ComicSeriesBaseResponse' },
    detail: {
      tags: ['ComicSeries'],
      description: 'Searching comic series',
      operationId: 'postComicSeriesSearch',
    },
  })
