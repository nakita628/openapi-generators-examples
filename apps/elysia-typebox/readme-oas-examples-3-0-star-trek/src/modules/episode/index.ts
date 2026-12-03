import { Elysia } from 'elysia'
import {
  BloodTypeSchema,
  CharacterBaseSchema,
  CompanyHeaderSchema,
  EpisodeBaseSchema,
  EpisodeBaseResponseSchema,
  EpisodeFullSchema,
  EpisodeFullResponseSchema,
  ErrorSchema,
  GenderSchema,
  MaritalStatusSchema,
  PerformerBaseSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  SeasonBaseSchema,
  SeasonHeaderSchema,
  SeriesBaseSchema,
  SeriesHeaderSchema,
  StaffBaseSchema,
} from '../../components/schemas'
import { EpisodeModel } from './model'

export const episode = new Elysia()
  .model({
    BloodType: BloodTypeSchema,
    CharacterBase: CharacterBaseSchema,
    CompanyHeader: CompanyHeaderSchema,
    EpisodeBase: EpisodeBaseSchema,
    EpisodeBaseResponse: EpisodeBaseResponseSchema,
    EpisodeFull: EpisodeFullSchema,
    EpisodeFullResponse: EpisodeFullResponseSchema,
    Error: ErrorSchema,
    Gender: GenderSchema,
    MaritalStatus: MaritalStatusSchema,
    PerformerBase: PerformerBaseSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    SeasonBase: SeasonBaseSchema,
    SeasonHeader: SeasonHeaderSchema,
    SeriesBase: SeriesBaseSchema,
    SeriesHeader: SeriesHeaderSchema,
    StaffBase: StaffBaseSchema,
  })
  .get('/episode', ({ query }) => { throw new Error('Not implemented') }, {
    query: EpisodeModel.getEpisodeQuery,
    response: { 200: 'EpisodeFullResponse', default: 'Error' },
    detail: {
      tags: ['Episode'],
      description: 'Retrival of a single episode',
      operationId: 'getEpisode',
    },
  })
  .get('/episode/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: EpisodeModel.getEpisodeSearchQuery,
    response: { 200: 'EpisodeBaseResponse', default: 'Error' },
    detail: {
      tags: ['Episode'],
      description: 'Pagination over episodes',
      operationId: 'getEpisodeSearch',
    },
  })
  .post('/episode/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: EpisodeModel.postEpisodeSearchQuery,
    body: EpisodeModel.postEpisodeSearchBody,
    response: { 200: 'EpisodeBaseResponse' },
    detail: {
      tags: ['Episode'],
      description: 'Searching episodes',
      operationId: 'postEpisodeSearch',
    },
  })
