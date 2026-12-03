import { Elysia, t } from 'elysia'
import {
  EntitiesBatchResponseSchema,
  EntitiesQueryResponseSchema,
  EntitySchema,
  EntityAncestryResponseSchema,
  EntityLinkSchema,
  EntityMetaSchema,
  EntityRelationSchema,
  ErrorSchema,
  JsonObjectSchema,
  MapStringStringSchema,
  NullableEntitySchema,
} from '../../components/schemas'
import { EntitiesModel } from './model'

export const entities = new Elysia()
  .model({
    EntitiesBatchResponse: EntitiesBatchResponseSchema,
    EntitiesQueryResponse: EntitiesQueryResponseSchema,
    Entity: EntitySchema,
    EntityAncestryResponse: EntityAncestryResponseSchema,
    EntityLink: EntityLinkSchema,
    EntityMeta: EntityMetaSchema,
    EntityRelation: EntityRelationSchema,
    Error: ErrorSchema,
    JsonObject: JsonObjectSchema,
    MapStringString: MapStringStringSchema,
    NullableEntity: NullableEntitySchema,
  })
  .get('/entities', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.GetEntitiesQuery,
    response: { 200: EntitiesModel.GetEntitiesResponse200, 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Entity'],
      description: 'Get all entities matching a given filter.',
      operationId: 'GetEntities',
      security: [{}, { JWT: [] }],
    },
  })
  .get('/entities/by-uid/:uid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.GetEntityByUidParams,
    response: { 200: 'Entity', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Entity'],
      description: 'Get a single entity by the UID.',
      operationId: 'GetEntityByUid',
      security: [{}, { JWT: [] }],
    },
  })
  .delete('/entities/by-uid/:uid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.DeleteEntityByUidParams,
    response: { 204: t.Void(), 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Entity'],
      description: 'Delete a single entity by UID.',
      operationId: 'DeleteEntityByUid',
      security: [{}, { JWT: [] }],
    },
  })
  .get('/entities/by-name/:kind/:namespace/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.GetEntityByNameParams,
    response: { 200: 'Entity', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Entity'],
      description: 'Get an entity by an entity ref.',
      operationId: 'GetEntityByName',
      security: [{}, { JWT: [] }],
    },
  })
  .get('/entities/by-name/:kind/:namespace/:name/ancestry', ({ params }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.GetEntityAncestryByNameParams,
    response: { 200: 'EntityAncestryResponse', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Entity'],
      description: "Get an entity's ancestry by entity ref.",
      operationId: 'GetEntityAncestryByName',
      security: [{}, { JWT: [] }],
    },
  })
  .post('/entities/by-refs', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.GetEntitiesByRefsQuery,
    body: EntitiesModel.GetEntitiesByRefsBody,
    response: { 200: 'EntitiesBatchResponse', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Entity'],
      description: 'Get a batch set of entities given an array of entityRefs.',
      operationId: 'GetEntitiesByRefs',
      security: [{}, { JWT: [] }],
    },
  })
  .get('/entities/by-query', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.GetEntitiesByQueryQuery,
    response: { 200: 'EntitiesQueryResponse', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Entity'],
      description: 'Search for entities by a given query.',
      operationId: 'GetEntitiesByQuery',
      security: [{}, { JWT: [] }],
    },
  })
  .post('/entities/by-query', ({ body }) => { throw new Error('Not implemented') }, {
    body: EntitiesModel.QueryEntitiesByPredicateBody,
    response: { 200: 'EntitiesQueryResponse', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Entity'],
      description: 'Query entities using predicate-based filters.',
      operationId: 'QueryEntitiesByPredicate',
      security: [{}, { JWT: [] }],
    },
  })
