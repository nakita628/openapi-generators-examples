import { Elysia, t } from 'elysia'
import {
  CollectionNameSchema,
  IndexSchema,
  IndexConfigurationSchema,
  IndexDatabaseSchema,
  IndexDefinitionSchema,
  IndexMetadataConfigSchema,
  IndexMetricSchema,
  IndexNameSchema,
  IndexStateSchema,
  IndexStatusSchema,
  IndexesListSchema,
  PodTypeSchema,
  VectorDimensionalitySchema,
} from '../../components/schemas'
import { IndexesModel } from './model'

export const indexes = new Elysia()
  .model({
    CollectionName: CollectionNameSchema,
    Index: IndexSchema,
    IndexConfiguration: IndexConfigurationSchema,
    IndexDatabase: IndexDatabaseSchema,
    IndexDefinition: IndexDefinitionSchema,
    IndexMetadataConfig: IndexMetadataConfigSchema,
    IndexMetric: IndexMetricSchema,
    IndexName: IndexNameSchema,
    IndexState: IndexStateSchema,
    IndexStatus: IndexStatusSchema,
    IndexesList: IndexesListSchema,
    PodType: PodTypeSchema,
    VectorDimensionality: VectorDimensionalitySchema,
  })
  .get('/indexes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IndexesList' },
    detail: {
      tags: ['Index Operations'],
      summary: 'List indexes',
      description: 'This operation returns a list of your Pinecone indexes.',
      operationId: 'list_indexes',
    },
  })
  .post('/indexes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IndexDefinition',
    response: { 201: t.Void(), 400: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Index Operations'],
      summary: 'Create index',
      description:
        'This operation creates a Pinecone index. You can use it to specify the measure of similarity, the dimension of vectors to be stored in the index, the numbers of replicas to use, and more.',
      operationId: 'create_index',
    },
  })
  .get('/indexes/:indexName', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.describe_indexParams,
    response: { 200: 'Index', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Index Operations'],
      summary: 'Describe index',
      description: 'Get a description of an index.',
      operationId: 'describe_index',
    },
  })
  .delete('/indexes/:indexName', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.delete_indexParams,
    response: { 202: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Index Operations'],
      summary: 'Delete Index',
      description: 'This operation deletes an existing index.',
      operationId: 'delete_index',
    },
  })
  .patch('/indexes/:indexName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.configure_indexParams,
    body: 'IndexConfiguration',
    response: { 201: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Index Operations'],
      summary: 'Configure index',
      description: 'This operation specifies the pod type and number of replicas for an index.',
      operationId: 'configure_index',
    },
  })
