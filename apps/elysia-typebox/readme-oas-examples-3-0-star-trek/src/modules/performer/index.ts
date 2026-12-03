import { Elysia } from 'elysia'
import {
  BloodTypeSchema,
  CharacterBaseSchema,
  EpisodeBaseSchema,
  ErrorSchema,
  GenderSchema,
  MaritalStatusSchema,
  MovieBaseSchema,
  PerformerBaseSchema,
  PerformerBaseResponseSchema,
  PerformerFullSchema,
  PerformerFullResponseSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  SeasonHeaderSchema,
  SeriesHeaderSchema,
  StaffHeaderSchema,
} from '../../components/schemas'
import { PerformerModel } from './model'

export const performer = new Elysia()
  .model({
    BloodType: BloodTypeSchema,
    CharacterBase: CharacterBaseSchema,
    EpisodeBase: EpisodeBaseSchema,
    Error: ErrorSchema,
    Gender: GenderSchema,
    MaritalStatus: MaritalStatusSchema,
    MovieBase: MovieBaseSchema,
    PerformerBase: PerformerBaseSchema,
    PerformerBaseResponse: PerformerBaseResponseSchema,
    PerformerFull: PerformerFullSchema,
    PerformerFullResponse: PerformerFullResponseSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    SeasonHeader: SeasonHeaderSchema,
    SeriesHeader: SeriesHeaderSchema,
    StaffHeader: StaffHeaderSchema,
  })
  .get('/performer', ({ query }) => { throw new Error('Not implemented') }, {
    query: PerformerModel.getPerformerQuery,
    response: { 200: 'PerformerFullResponse', default: 'Error' },
    detail: {
      tags: ['Performer'],
      description: 'Retrival of a single performer',
      operationId: 'getPerformer',
    },
  })
  .get('/performer/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: PerformerModel.getPerformerSearchQuery,
    response: { 200: 'PerformerBaseResponse', default: 'Error' },
    detail: {
      tags: ['Performer'],
      description: 'Pagination over performers',
      operationId: 'getPerformerSearch',
    },
  })
  .post('/performer/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: PerformerModel.postPerformerSearchQuery,
    body: PerformerModel.postPerformerSearchBody,
    response: { 200: 'PerformerBaseResponse' },
    detail: {
      tags: ['Performer'],
      description: 'Searching performers',
      operationId: 'postPerformerSearch',
    },
  })
