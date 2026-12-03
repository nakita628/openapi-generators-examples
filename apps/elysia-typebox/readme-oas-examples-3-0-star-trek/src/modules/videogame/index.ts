import { Elysia } from 'elysia'
import {
  CompanyBaseSchema,
  ContentRatingSchema,
  ContentRatingSystemSchema,
  ErrorSchema,
  GenreSchema,
  PlatformSchema,
  ReferenceSchema,
  ReferenceTypeSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  VideoGameBaseSchema,
  VideoGameBaseResponseSchema,
  VideoGameFullSchema,
  VideoGameFullResponseSchema,
} from '../../components/schemas'
import { VideogameModel } from './model'

export const videogame = new Elysia()
  .model({
    CompanyBase: CompanyBaseSchema,
    ContentRating: ContentRatingSchema,
    ContentRatingSystem: ContentRatingSystemSchema,
    Error: ErrorSchema,
    Genre: GenreSchema,
    Platform: PlatformSchema,
    Reference: ReferenceSchema,
    ReferenceType: ReferenceTypeSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    VideoGameBase: VideoGameBaseSchema,
    VideoGameBaseResponse: VideoGameBaseResponseSchema,
    VideoGameFull: VideoGameFullSchema,
    VideoGameFullResponse: VideoGameFullResponseSchema,
  })
  .get('/videoGame', ({ query }) => { throw new Error('Not implemented') }, {
    query: VideogameModel.getVideoGameQuery,
    response: { 200: 'VideoGameFullResponse', default: 'Error' },
    detail: {
      tags: ['VideoGame'],
      description: 'Retrival of a single video game',
      operationId: 'getVideoGame',
    },
  })
  .get('/videoGame/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: VideogameModel.getVideoGameSearchQuery,
    response: { 200: 'VideoGameBaseResponse', default: 'Error' },
    detail: {
      tags: ['VideoGame'],
      description: 'Pagination over video games',
      operationId: 'getVideoGameSearch',
    },
  })
  .post('/videoGame/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: VideogameModel.postVideoGameSearchQuery,
    body: VideogameModel.postVideoGameSearchBody,
    response: { 200: 'VideoGameBaseResponse' },
    detail: {
      tags: ['VideoGame'],
      description: 'Searching video games',
      operationId: 'postVideoGameSearch',
    },
  })
