import { Elysia, t } from 'elysia'
import {
  CollectionSchema,
  CollectionDefinitionSchema,
  CollectionNameSchema,
  CollectionStateSchema,
  CollectionsListSchema,
  IndexNameSchema,
} from '../../components/schemas'
import { CollectionsModel } from './model'

export const collections = new Elysia()
  .model({
    Collection: CollectionSchema,
    CollectionDefinition: CollectionDefinitionSchema,
    CollectionName: CollectionNameSchema,
    CollectionState: CollectionStateSchema,
    CollectionsList: CollectionsListSchema,
    IndexName: IndexNameSchema,
  })
  .get('/collections', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CollectionsList' },
    detail: {
      tags: ['Index Operations'],
      summary: 'List collections',
      description: 'This operation returns a list of your Pinecone collections.',
      operationId: 'list_collections',
    },
  })
  .post('/collections', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionDefinition',
    response: { 201: t.Void(), 400: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Index Operations'],
      summary: 'Create collection',
      description: 'This operation creates a Pinecone collection.',
      operationId: 'create_collection',
    },
  })
  .get('/collections/:collectionName', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.describe_collectionParams,
    response: { 200: 'Collection', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Index Operations'],
      summary: 'Describe collection',
      description: 'Get a description of a collection.',
      operationId: 'describe_collection',
    },
  })
  .delete('/collections/:collectionName', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.delete_collectionParams,
    response: { 202: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Index Operations'],
      summary: 'Delete Collection',
      description: 'This operation deletes an existing collection.',
      operationId: 'delete_collection',
    },
  })
