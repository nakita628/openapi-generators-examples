import { Elysia } from 'elysia'
import {
  CompanyHeaderSchema,
  ContentLanguageSchema,
  ContentRatingSchema,
  ContentRatingSystemSchema,
  ErrorSchema,
  ReferenceSchema,
  ReferenceTypeSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  SeasonBaseSchema,
  SeasonHeaderSchema,
  SeriesBaseSchema,
  SeriesHeaderSchema,
  VideoReleaseBaseSchema,
  VideoReleaseBaseResponseSchema,
  VideoReleaseFormatSchema,
  VideoReleaseFullSchema,
  VideoReleaseFullResponseSchema,
} from '../../components/schemas'
import { VideoreleaseModel } from './model'

export const videorelease = new Elysia()
  .model({
    CompanyHeader: CompanyHeaderSchema,
    ContentLanguage: ContentLanguageSchema,
    ContentRating: ContentRatingSchema,
    ContentRatingSystem: ContentRatingSystemSchema,
    Error: ErrorSchema,
    Reference: ReferenceSchema,
    ReferenceType: ReferenceTypeSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    SeasonBase: SeasonBaseSchema,
    SeasonHeader: SeasonHeaderSchema,
    SeriesBase: SeriesBaseSchema,
    SeriesHeader: SeriesHeaderSchema,
    VideoReleaseBase: VideoReleaseBaseSchema,
    VideoReleaseBaseResponse: VideoReleaseBaseResponseSchema,
    VideoReleaseFormat: VideoReleaseFormatSchema,
    VideoReleaseFull: VideoReleaseFullSchema,
    VideoReleaseFullResponse: VideoReleaseFullResponseSchema,
  })
  .get('/videoRelease', ({ query }) => { throw new Error('Not implemented') }, {
    query: VideoreleaseModel.getVideoReleaseQuery,
    response: { 200: 'VideoReleaseFullResponse', default: 'Error' },
    detail: {
      tags: ['VideoRelease'],
      description: 'Retrival of a single video release',
      operationId: 'getVideoRelease',
    },
  })
  .get('/videoRelease/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: VideoreleaseModel.getVideoReleaseSearchQuery,
    response: { 200: 'VideoReleaseBaseResponse', default: 'Error' },
    detail: {
      tags: ['VideoRelease'],
      description: 'Pagination over video releases',
      operationId: 'getVideoReleaseSearch',
    },
  })
  .post('/videoRelease/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: VideoreleaseModel.postVideoReleaseSearchQuery,
    body: VideoreleaseModel.postVideoReleaseSearchBody,
    response: { 200: 'VideoReleaseBaseResponse' },
    detail: {
      tags: ['VideoRelease'],
      description: 'Searching video releases',
      operationId: 'postVideoReleaseSearch',
    },
  })
