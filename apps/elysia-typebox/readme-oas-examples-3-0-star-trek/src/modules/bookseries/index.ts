import { Elysia } from 'elysia'
import {
  BookBaseSchema,
  BookSeriesBaseSchema,
  BookSeriesBaseResponseSchema,
  BookSeriesFullSchema,
  BookSeriesFullResponseSchema,
  CompanyBaseSchema,
  ErrorSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
} from '../../components/schemas'
import { BookseriesModel } from './model'

export const bookseries = new Elysia()
  .model({
    BookBase: BookBaseSchema,
    BookSeriesBase: BookSeriesBaseSchema,
    BookSeriesBaseResponse: BookSeriesBaseResponseSchema,
    BookSeriesFull: BookSeriesFullSchema,
    BookSeriesFullResponse: BookSeriesFullResponseSchema,
    CompanyBase: CompanyBaseSchema,
    Error: ErrorSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
  })
  .get('/bookSeries', ({ query }) => { throw new Error('Not implemented') }, {
    query: BookseriesModel.getBookSeriesQuery,
    response: { 200: 'BookSeriesFullResponse', default: 'Error' },
    detail: {
      tags: ['BookSeries'],
      description: 'Retrival of a single book series',
      operationId: 'getBookSeries',
    },
  })
  .get('/bookSeries/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: BookseriesModel.getBookSeriesSearchQuery,
    response: { 200: 'BookSeriesBaseResponse', default: 'Error' },
    detail: {
      tags: ['BookSeries'],
      description: 'Pagination over book series',
      operationId: 'getBookSeriesSearch',
    },
  })
  .post('/bookSeries/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: BookseriesModel.postBookSeriesSearchQuery,
    body: BookseriesModel.postBookSeriesSearchBody,
    response: { 200: 'BookSeriesBaseResponse' },
    detail: {
      tags: ['BookSeries'],
      description: 'Searching book series',
      operationId: 'postBookSeriesSearch',
    },
  })
