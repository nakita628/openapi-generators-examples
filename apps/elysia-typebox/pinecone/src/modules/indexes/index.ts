import { Elysia, t } from 'elysia'
import {
  BackupListSchema,
  BackupModelSchema,
  ByocSpecSchema,
  ConfigureIndexRequestSchema,
  CreateBackupRequestSchema,
  CreateIndexForModelRequestSchema,
  CreateIndexRequestSchema,
  DeletionProtectionSchema,
  ErrorResponseSchema,
  IndexListSchema,
  IndexModelSchema,
  IndexSpecSchema,
  IndexTagsSchema,
  ModelIndexEmbedSchema,
  PaginationResponseSchema,
  PodSpecSchema,
  ServerlessSpecSchema,
} from '../../components/schemas'
import { IndexesModel } from './model'

export const indexes = new Elysia()
  .model({
    BackupList: BackupListSchema,
    BackupModel: BackupModelSchema,
    ByocSpec: ByocSpecSchema,
    ConfigureIndexRequest: ConfigureIndexRequestSchema,
    CreateBackupRequest: CreateBackupRequestSchema,
    CreateIndexForModelRequest: CreateIndexForModelRequestSchema,
    CreateIndexRequest: CreateIndexRequestSchema,
    DeletionProtection: DeletionProtectionSchema,
    ErrorResponse: ErrorResponseSchema,
    IndexList: IndexListSchema,
    IndexModel: IndexModelSchema,
    IndexSpec: IndexSpecSchema,
    IndexTags: IndexTagsSchema,
    ModelIndexEmbed: ModelIndexEmbedSchema,
    PaginationResponse: PaginationResponseSchema,
    PodSpec: PodSpecSchema,
    ServerlessSpec: ServerlessSpecSchema,
  })
  .get('/indexes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IndexList', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'List indexes',
      description: 'List all indexes in a project.',
      operationId: 'list_indexes',
    },
  })
  .post('/indexes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateIndexRequest',
    response: {
      201: 'IndexModel',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
      422: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'Create an index',
      description:
        'Create a Pinecone index. This is where you specify the measure of similarity, the dimension of vectors to be stored in the index, which cloud provider you would like to deploy with, and more.\n  \nFor guidance and examples, see [Create an index](https://docs.pinecone.io/guides/index-data/create-an-index).\n',
      operationId: 'create_index',
    },
  })
  .get('/indexes/:index_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.describe_indexParams,
    response: {
      200: 'IndexModel',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'Describe an index',
      description: 'Get a description of an index.',
      operationId: 'describe_index',
    },
  })
  .delete('/indexes/:index_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.delete_indexParams,
    response: {
      202: t.Void(),
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      412: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'Delete an index',
      description: 'Delete an existing index.',
      operationId: 'delete_index',
    },
  })
  .patch('/indexes/:index_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.configure_indexParams,
    body: 'ConfigureIndexRequest',
    response: {
      202: 'IndexModel',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      422: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'Configure an index',
      description:
        'Configure an existing index. For serverless indexes, you can configure index deletion protection, tags, and integrated inference embedding settings for the index. For pod-based indexes, you can configure the pod size, number of replicas, tags, and index deletion protection.\n\nIt is not possible to change the pod type of a pod-based index. However, you can create a collection from a pod-based index and then [create a new pod-based index with a different pod type](http://docs.pinecone.io/guides/indexes/pods/create-a-pod-based-index#create-a-pod-index-from-a-collection) from the collection. For guidance and examples, see [Configure an index](http://docs.pinecone.io/guides/indexes/pods/manage-pod-based-indexes).',
      operationId: 'configure_index',
    },
  })
  .get('/indexes/:index_name/backups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.list_index_backupsParams,
    query: IndexesModel.list_index_backupsQuery,
    response: {
      200: 'BackupList',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'List backups for an index',
      description: 'List all backups for an index.',
      operationId: 'list_index_backups',
    },
  })
  .post('/indexes/:index_name/backups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IndexesModel.create_backupParams,
    body: 'CreateBackupRequest',
    response: {
      201: 'BackupModel',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      422: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'Create a backup of an index',
      description: 'Create a backup of an index.\n',
      operationId: 'create_backup',
    },
  })
  .post('/indexes/create-for-model', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateIndexForModelRequest',
    response: {
      201: 'IndexModel',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
      422: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'Create an index with integrated embedding',
      description:
        'Create an index with integrated embedding.\n\nWith this type of index, you provide source text, and Pinecone uses a [hosted embedding model](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) to convert the text automatically during [upsert](https://docs.pinecone.io/reference/api/2025-01/data-plane/upsert_records) and [search](https://docs.pinecone.io/reference/api/2025-01/data-plane/search_records).\n\nFor guidance and examples, see [Create an index](https://docs.pinecone.io/guides/index-data/create-an-index#integrated-embedding).',
      operationId: 'create_index_for_model',
    },
  })
