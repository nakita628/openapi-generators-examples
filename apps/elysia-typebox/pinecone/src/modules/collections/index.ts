import { Elysia, t } from 'elysia'
import {
  CollectionListSchema,
  CollectionModelSchema,
  CreateCollectionRequestSchema,
  ErrorResponseSchema,
} from '../../components/schemas'
import { CollectionsModel } from './model'

export const collections = new Elysia()
  .model({
    CollectionList: CollectionListSchema,
    CollectionModel: CollectionModelSchema,
    CreateCollectionRequest: CreateCollectionRequestSchema,
    ErrorResponse: ErrorResponseSchema,
  })
  .get('/collections', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CollectionList', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'List collections',
      description:
        'List all collections in a project.\nServerless indexes do not support collections.\n',
      operationId: 'list_collections',
    },
  })
  .post('/collections', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateCollectionRequest',
    response: {
      201: 'CollectionModel',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
      422: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'Create a collection',
      description:
        'Create a Pinecone collection.\n  \nServerless indexes do not support collections.\n',
      operationId: 'create_collection',
    },
  })
  .get('/collections/:collection_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.describe_collectionParams,
    response: {
      200: 'CollectionModel',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'Describe a collection',
      description:
        'Get a description of a collection.\nServerless indexes do not support collections.\n',
      operationId: 'describe_collection',
    },
  })
  .delete('/collections/:collection_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.delete_collectionParams,
    response: { 202: t.Void(), 401: 'ErrorResponse', 404: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'Delete a collection',
      description:
        'Delete an existing collection.\nServerless indexes do not support collections.\n',
      operationId: 'delete_collection',
    },
  })
