import { Elysia } from 'elysia'
import {
  CreateASupplementalDocumentForAnEntityParametersSchema,
  CreateAnEntityParametersSchema,
  EntitySchema,
  EntityListSchema,
  ErrorSchema,
} from '../../components/schemas'
import { EntitiesModel } from './model'

export const entities = new Elysia()
  .model({
    CreateASupplementalDocumentForAnEntityParameters:
      CreateASupplementalDocumentForAnEntityParametersSchema,
    CreateAnEntityParameters: CreateAnEntityParametersSchema,
    Entity: EntitySchema,
    EntityList: EntityListSchema,
    Error: ErrorSchema,
  })
  .get('/entities', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.list_entitiesQuery,
    response: { 200: 'EntityList', default: 'Error' },
    detail: { tags: [], summary: 'List Entities', operationId: 'list_entities' },
  })
  .post('/entities', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAnEntityParameters',
    response: { 200: 'Entity', default: 'Error' },
    detail: { tags: [], summary: 'Create an Entity', operationId: 'create_an_entity' },
  })
  .get('/entities/:entity_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.retrieve_an_entityParams,
    response: { 200: 'Entity', default: 'Error' },
    detail: { tags: [], summary: 'Retrieve an Entity', operationId: 'retrieve_an_entity' },
  })
  .post('/entities/:entity_id/supplemental_documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.create_a_supplemental_document_for_an_entityParams,
    body: 'CreateASupplementalDocumentForAnEntityParameters',
    response: { 200: 'Entity', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Create a supplemental document for an Entity',
      operationId: 'create_a_supplemental_document_for_an_entity',
    },
  })
