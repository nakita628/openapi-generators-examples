import { Elysia } from 'elysia'
import {
  ActionSchema,
  EmptySchema,
  EntitySchema,
  EntityTypeSchema,
  FieldSchema,
  InputParameterSchema,
  ListActionsResponseSchema,
  ListEntitiesResponseSchema,
  ListEntityTypesResponseSchema,
  ReferenceSchema,
  ResultMetadataSchema,
  UpdateEntitiesWithConditionsResponseSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    Action: ActionSchema,
    Empty: EmptySchema,
    Entity: EntitySchema,
    EntityType: EntityTypeSchema,
    Field: FieldSchema,
    InputParameter: InputParameterSchema,
    ListActionsResponse: ListActionsResponseSchema,
    ListEntitiesResponse: ListEntitiesResponseSchema,
    ListEntityTypesResponse: ListEntityTypesResponseSchema,
    Reference: ReferenceSchema,
    ResultMetadata: ResultMetadataSchema,
    UpdateEntitiesWithConditionsResponse: UpdateEntitiesWithConditionsResponseSchema,
  })
  .post('/v2/:entityType/entities:deleteEntitiesWithConditions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V2Model.connectorsProjectsLocationsConnectionsEntityTypesEntitiesDeleteEntitiesWithConditionsParams,
    query:
      V2Model.connectorsProjectsLocationsConnectionsEntityTypesEntitiesDeleteEntitiesWithConditionsQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes entities based on conditions specified in the request and not on entity id.',
      operationId:
        'connectors.projects.locations.connections.entityTypes.entities.deleteEntitiesWithConditions',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:entityType/entities:updateEntitiesWithConditions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V2Model.connectorsProjectsLocationsConnectionsEntityTypesEntitiesUpdateEntitiesWithConditionsParams,
    query:
      V2Model.connectorsProjectsLocationsConnectionsEntityTypesEntitiesUpdateEntitiesWithConditionsQuery,
    body: 'Entity',
    response: { 200: 'UpdateEntitiesWithConditionsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Updates entities based on conditions specified in the request and not on entity id.',
      operationId:
        'connectors.projects.locations.connections.entityTypes.entities.updateEntitiesWithConditions',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:entityType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.connectorsProjectsLocationsConnectionsEntityTypesEntitiesGetParams,
    query: V2Model.connectorsProjectsLocationsConnectionsEntityTypesEntitiesGetQuery,
    response: { 200: 'Entity' },
    detail: {
      tags: ['projects'],
      description:
        'Gets a single entity row matching the entity type and entity id specified in the request.',
      operationId: 'connectors.projects.locations.connections.entityTypes.entities.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v2/:entityType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.connectorsProjectsLocationsConnectionsEntityTypesEntitiesDeleteParams,
    query: V2Model.connectorsProjectsLocationsConnectionsEntityTypesEntitiesDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes an existing entity row matching the entity type and entity id specified in the request.',
      operationId: 'connectors.projects.locations.connections.entityTypes.entities.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v2/:entityType', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.connectorsProjectsLocationsConnectionsEntityTypesEntitiesPatchParams,
    query: V2Model.connectorsProjectsLocationsConnectionsEntityTypesEntitiesPatchQuery,
    body: 'Entity',
    response: { 200: 'Entity' },
    detail: {
      tags: ['projects'],
      description:
        'Updates an existing entity row matching the entity type and entity id specified in the request. The fields in the entity row that need to be modified are contained in the body of the request. All unspecified fields are left unchanged. The response message contains a `Entity` message object returned as a response by the external system.',
      operationId: 'connectors.projects.locations.connections.entityTypes.entities.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:entityType/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.connectorsProjectsLocationsConnectionsActionsListParams,
    query: V2Model.connectorsProjectsLocationsConnectionsActionsListQuery,
    response: { 200: 'ListActionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Gets the schema of all the actions supported by the connector.',
      operationId: 'connectors.projects.locations.connections.actions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:entityType/entities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.connectorsProjectsLocationsConnectionsEntityTypesEntitiesListParams,
    query: V2Model.connectorsProjectsLocationsConnectionsEntityTypesEntitiesListQuery,
    response: { 200: 'ListEntitiesResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists entity rows of a particular entity type contained in the request. Note: 1. Currently, only max of one 'sort_by' column is supported. 2. If no 'sort_by' column is provided, the primary key of the table is used. If zero or more than one primary key is available, we default to the unpaginated list entities logic which only returns the first page. 3. The values of the 'sort_by' columns must uniquely identify an entity row, otherwise undefined behaviors may be observed during pagination. 4. Since transactions are not supported, any updates, inserts or deletes during pagination can lead to stale data being returned or other unexpected behaviors.",
      operationId: 'connectors.projects.locations.connections.entityTypes.entities.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:entityType/entities', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.connectorsProjectsLocationsConnectionsEntityTypesEntitiesCreateParams,
    query: V2Model.connectorsProjectsLocationsConnectionsEntityTypesEntitiesCreateQuery,
    body: 'Entity',
    response: { 200: 'Entity' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new entity row of the specified entity type in the external system. The field values for creating the row are contained in the body of the request. The response message contains a `Entity` message object returned as a response by the external system.',
      operationId: 'connectors.projects.locations.connections.entityTypes.entities.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:entityType/entityTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.connectorsProjectsLocationsConnectionsEntityTypesListParams,
    query: V2Model.connectorsProjectsLocationsConnectionsEntityTypesListQuery,
    response: { 200: 'ListEntityTypesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists metadata related to all entity types present in the external system.',
      operationId: 'connectors.projects.locations.connections.entityTypes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
