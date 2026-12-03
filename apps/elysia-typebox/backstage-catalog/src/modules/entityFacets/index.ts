import { Elysia } from 'elysia'
import {
  EntityFacetSchema,
  EntityFacetsResponseSchema,
  ErrorSchema,
  JsonObjectSchema,
} from '../../components/schemas'
import { EntityFacetsModel } from './model'

export const entityFacets = new Elysia()
  .model({
    EntityFacet: EntityFacetSchema,
    EntityFacetsResponse: EntityFacetsResponseSchema,
    Error: ErrorSchema,
    JsonObject: JsonObjectSchema,
  })
  .get('/entity-facets', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntityFacetsModel.GetEntityFacetsQuery,
    response: { 200: 'EntityFacetsResponse', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Entity'],
      description: 'Get all entity facets that match the given filters.',
      operationId: 'GetEntityFacets',
      security: [{}, { JWT: [] }],
    },
  })
  .post('/entity-facets', ({ body }) => { throw new Error('Not implemented') }, {
    body: EntityFacetsModel.QueryEntityFacetsByPredicateBody,
    response: { 200: 'EntityFacetsResponse', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Entity'],
      description: 'Get entity facets using predicate-based filters.',
      operationId: 'QueryEntityFacetsByPredicate',
      security: [{}, { JWT: [] }],
    },
  })
