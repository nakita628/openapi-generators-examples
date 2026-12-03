import { Elysia } from 'elysia'
import {
  BloodTypeSchema,
  CharacterBaseSchema,
  ErrorSchema,
  GenderSchema,
  MaritalStatusSchema,
  MovieBaseSchema,
  MovieBaseResponseSchema,
  MovieFullSchema,
  MovieFullResponseSchema,
  PerformerBaseSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  StaffBaseSchema,
  StaffHeaderSchema,
} from '../../components/schemas'
import { MovieModel } from './model'

export const movie = new Elysia()
  .model({
    BloodType: BloodTypeSchema,
    CharacterBase: CharacterBaseSchema,
    Error: ErrorSchema,
    Gender: GenderSchema,
    MaritalStatus: MaritalStatusSchema,
    MovieBase: MovieBaseSchema,
    MovieBaseResponse: MovieBaseResponseSchema,
    MovieFull: MovieFullSchema,
    MovieFullResponse: MovieFullResponseSchema,
    PerformerBase: PerformerBaseSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    StaffBase: StaffBaseSchema,
    StaffHeader: StaffHeaderSchema,
  })
  .get('/movie', ({ query }) => { throw new Error('Not implemented') }, {
    query: MovieModel.getMovieQuery,
    response: { 200: 'MovieFullResponse', default: 'Error' },
    detail: { tags: ['Movie'], description: 'Retrival of a single movie', operationId: 'getMovie' },
  })
  .get('/movie/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: MovieModel.getMovieSearchQuery,
    response: { 200: 'MovieBaseResponse', default: 'Error' },
    detail: {
      tags: ['Movie'],
      description: 'Pagination over movies',
      operationId: 'getMovieSearch',
    },
  })
  .post('/movie/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MovieModel.postMovieSearchQuery,
    body: MovieModel.postMovieSearchBody,
    response: { 200: 'MovieBaseResponse' },
    detail: { tags: ['Movie'], description: 'Searching movies', operationId: 'postMovieSearch' },
  })
