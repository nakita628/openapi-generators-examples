import { Elysia } from 'elysia'
import {
  AnimalBaseSchema,
  AnimalBaseResponseSchema,
  AnimalFullSchema,
  AnimalFullResponseSchema,
  ErrorSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
} from '../../components/schemas'
import { AnimalModel } from './model'

export const animal = new Elysia()
  .model({
    AnimalBase: AnimalBaseSchema,
    AnimalBaseResponse: AnimalBaseResponseSchema,
    AnimalFull: AnimalFullSchema,
    AnimalFullResponse: AnimalFullResponseSchema,
    Error: ErrorSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
  })
  .get('/animal', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnimalModel.getAnimalQuery,
    response: { 200: 'AnimalFullResponse', default: 'Error' },
    detail: {
      tags: ['Animal'],
      description: 'Retrival of a single animal',
      operationId: 'getAnimal',
    },
  })
  .get('/animal/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnimalModel.getAnimalSearchQuery,
    response: { 200: 'AnimalBaseResponse', default: 'Error' },
    detail: {
      tags: ['Animal'],
      description: 'Pagination over animals',
      operationId: 'getAnimalSearch',
    },
  })
  .post('/animal/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AnimalModel.postAnimalSearchQuery,
    body: AnimalModel.postAnimalSearchBody,
    response: { 200: 'AnimalBaseResponse' },
    detail: { tags: ['Animal'], description: 'Searching animals', operationId: 'postAnimalSearch' },
  })
