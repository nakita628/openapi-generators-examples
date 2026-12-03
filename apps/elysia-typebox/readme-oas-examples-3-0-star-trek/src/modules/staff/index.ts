import { Elysia } from 'elysia'
import {
  EpisodeBaseSchema,
  ErrorSchema,
  GenderSchema,
  MovieBaseSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  SeasonHeaderSchema,
  SeriesHeaderSchema,
  StaffBaseSchema,
  StaffBaseResponseSchema,
  StaffFullSchema,
  StaffFullResponseSchema,
  StaffHeaderSchema,
} from '../../components/schemas'
import { StaffModel } from './model'

export const staff = new Elysia()
  .model({
    EpisodeBase: EpisodeBaseSchema,
    Error: ErrorSchema,
    Gender: GenderSchema,
    MovieBase: MovieBaseSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    SeasonHeader: SeasonHeaderSchema,
    SeriesHeader: SeriesHeaderSchema,
    StaffBase: StaffBaseSchema,
    StaffBaseResponse: StaffBaseResponseSchema,
    StaffFull: StaffFullSchema,
    StaffFullResponse: StaffFullResponseSchema,
    StaffHeader: StaffHeaderSchema,
  })
  .get('/staff', ({ query }) => { throw new Error('Not implemented') }, {
    query: StaffModel.getStaffQuery,
    response: { 200: 'StaffFullResponse', default: 'Error' },
    detail: { tags: ['Staff'], description: 'Retrival of a single staff', operationId: 'getStaff' },
  })
  .get('/staff/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: StaffModel.getStaffSearchQuery,
    response: { 200: 'StaffBaseResponse', default: 'Error' },
    detail: {
      tags: ['Staff'],
      description: 'Pagination over staff',
      operationId: 'getStaffSearch',
    },
  })
  .post('/staff/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: StaffModel.postStaffSearchQuery,
    body: StaffModel.postStaffSearchBody,
    response: { 200: 'StaffBaseResponse' },
    detail: { tags: ['Staff'], description: 'Searching staff', operationId: 'postStaffSearch' },
  })
