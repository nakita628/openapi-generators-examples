import { Elysia } from 'elysia'
import {
  ErrorSchema,
  OrganizationBaseSchema,
  OrganizationHeaderSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  SpacecraftBaseSchema,
  SpacecraftBaseResponseSchema,
  SpacecraftClassBaseSchema,
  SpacecraftClassHeaderSchema,
  SpacecraftFullSchema,
  SpacecraftFullResponseSchema,
  SpacecraftTypeSchema,
  SpeciesHeaderSchema,
} from '../../components/schemas'
import { SpacecraftModel } from './model'

export const spacecraft = new Elysia()
  .model({
    Error: ErrorSchema,
    OrganizationBase: OrganizationBaseSchema,
    OrganizationHeader: OrganizationHeaderSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    SpacecraftBase: SpacecraftBaseSchema,
    SpacecraftBaseResponse: SpacecraftBaseResponseSchema,
    SpacecraftClassBase: SpacecraftClassBaseSchema,
    SpacecraftClassHeader: SpacecraftClassHeaderSchema,
    SpacecraftFull: SpacecraftFullSchema,
    SpacecraftFullResponse: SpacecraftFullResponseSchema,
    SpacecraftType: SpacecraftTypeSchema,
    SpeciesHeader: SpeciesHeaderSchema,
  })
  .get('/spacecraft', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpacecraftModel.getSpacecraftQuery,
    response: { 200: 'SpacecraftFullResponse', default: 'Error' },
    detail: {
      tags: ['Spacecraft'],
      description: 'Retrival of a single spacecraft',
      operationId: 'getSpacecraft',
    },
  })
  .get('/spacecraft/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpacecraftModel.getSpacecraftSearchQuery,
    response: { 200: 'SpacecraftBaseResponse', default: 'Error' },
    detail: {
      tags: ['Spacecraft'],
      description: 'Pagination over spacecrafts',
      operationId: 'getSpacecraftSearch',
    },
  })
  .post('/spacecraft/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SpacecraftModel.postSpacecraftSearchQuery,
    body: SpacecraftModel.postSpacecraftSearchBody,
    response: { 200: 'SpacecraftBaseResponse' },
    detail: {
      tags: ['Spacecraft'],
      description: 'Searching spacecrafts',
      operationId: 'postSpacecraftSearch',
    },
  })
