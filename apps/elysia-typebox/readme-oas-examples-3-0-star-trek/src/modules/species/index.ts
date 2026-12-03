import { Elysia } from 'elysia'
import {
  AstronomicalObjectBaseSchema,
  AstronomicalObjectHeaderSchema,
  AstronomicalObjectTypeSchema,
  BloodTypeSchema,
  CharacterBaseSchema,
  ErrorSchema,
  GenderSchema,
  MaritalStatusSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  SpeciesBaseSchema,
  SpeciesBaseResponseSchema,
  SpeciesFullSchema,
  SpeciesFullResponseSchema,
} from '../../components/schemas'
import { SpeciesModel } from './model'

export const species = new Elysia()
  .model({
    AstronomicalObjectBase: AstronomicalObjectBaseSchema,
    AstronomicalObjectHeader: AstronomicalObjectHeaderSchema,
    AstronomicalObjectType: AstronomicalObjectTypeSchema,
    BloodType: BloodTypeSchema,
    CharacterBase: CharacterBaseSchema,
    Error: ErrorSchema,
    Gender: GenderSchema,
    MaritalStatus: MaritalStatusSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    SpeciesBase: SpeciesBaseSchema,
    SpeciesBaseResponse: SpeciesBaseResponseSchema,
    SpeciesFull: SpeciesFullSchema,
    SpeciesFullResponse: SpeciesFullResponseSchema,
  })
  .get('/species', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpeciesModel.getSpeciesQuery,
    response: { 200: 'SpeciesFullResponse', default: 'Error' },
    detail: {
      tags: ['Species'],
      description: 'Retrival of a single species',
      operationId: 'getSpecies',
    },
  })
  .get('/species/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpeciesModel.getSpeciesSearchQuery,
    response: { 200: 'SpeciesBaseResponse', default: 'Error' },
    detail: {
      tags: ['Species'],
      description: 'Pagination over species',
      operationId: 'getSpeciesSearch',
    },
  })
  .post('/species/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SpeciesModel.postSpeciesSearchQuery,
    body: SpeciesModel.postSpeciesSearchBody,
    response: { 200: 'SpeciesBaseResponse' },
    detail: {
      tags: ['Species'],
      description: 'Searching species',
      operationId: 'postSpeciesSearch',
    },
  })
