import { Elysia } from 'elysia'
import {
  BloodTypeSchema,
  CharacterBaseSchema,
  CharacterBaseResponseSchema,
  CharacterFullSchema,
  CharacterFullResponseSchema,
  CharacterHeaderSchema,
  CharacterRelationSchema,
  CharacterSpeciesSchema,
  EpisodeBaseSchema,
  ErrorSchema,
  GenderSchema,
  MaritalStatusSchema,
  MovieBaseSchema,
  OccupationBaseSchema,
  OrganizationBaseSchema,
  PerformerBaseSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  SeasonHeaderSchema,
  SeriesHeaderSchema,
  StaffHeaderSchema,
  TitleBaseSchema,
} from '../../components/schemas'
import { CharacterModel } from './model'

export const character = new Elysia()
  .model({
    BloodType: BloodTypeSchema,
    CharacterBase: CharacterBaseSchema,
    CharacterBaseResponse: CharacterBaseResponseSchema,
    CharacterFull: CharacterFullSchema,
    CharacterFullResponse: CharacterFullResponseSchema,
    CharacterHeader: CharacterHeaderSchema,
    CharacterRelation: CharacterRelationSchema,
    CharacterSpecies: CharacterSpeciesSchema,
    EpisodeBase: EpisodeBaseSchema,
    Error: ErrorSchema,
    Gender: GenderSchema,
    MaritalStatus: MaritalStatusSchema,
    MovieBase: MovieBaseSchema,
    OccupationBase: OccupationBaseSchema,
    OrganizationBase: OrganizationBaseSchema,
    PerformerBase: PerformerBaseSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    SeasonHeader: SeasonHeaderSchema,
    SeriesHeader: SeriesHeaderSchema,
    StaffHeader: StaffHeaderSchema,
    TitleBase: TitleBaseSchema,
  })
  .get('/character', ({ query }) => { throw new Error('Not implemented') }, {
    query: CharacterModel.getCharacterQuery,
    response: { 200: 'CharacterFullResponse', default: 'Error' },
    detail: {
      tags: ['Character'],
      description: 'Retrival of a single character',
      operationId: 'getCharacter',
    },
  })
  .get('/character/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: CharacterModel.getCharacterSearchQuery,
    response: { 200: 'CharacterBaseResponse', default: 'Error' },
    detail: {
      tags: ['Character'],
      description: 'Pagination over characters',
      operationId: 'getCharacterSearch',
    },
  })
  .post('/character/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CharacterModel.postCharacterSearchQuery,
    body: CharacterModel.postCharacterSearchBody,
    response: { 200: 'CharacterBaseResponse' },
    detail: {
      tags: ['Character'],
      description: 'Searching characters',
      operationId: 'postCharacterSearch',
    },
  })
