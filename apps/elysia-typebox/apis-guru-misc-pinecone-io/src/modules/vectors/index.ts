import { Elysia } from 'elysia'
import {
  DeleteRequestSchema,
  DeleteResponseSchema,
  FetchRequestSchema,
  FetchResponseSchema,
  NamespaceNameSchema,
  SparseVectorDataSchema,
  UpdateRequestSchema,
  UpdateResponseSchema,
  UpsertRequestSchema,
  UpsertResponseSchema,
  UpsertVectorSchema,
  VectorDataSchema,
  VectorFilterSchema,
  VectorIdSchema,
  VectorMetadataSchema,
} from '../../components/schemas'
import { VectorsModel } from './model'

export const vectors = new Elysia()
  .model({
    DeleteRequest: DeleteRequestSchema,
    DeleteResponse: DeleteResponseSchema,
    FetchRequest: FetchRequestSchema,
    FetchResponse: FetchResponseSchema,
    NamespaceName: NamespaceNameSchema,
    SparseVectorData: SparseVectorDataSchema,
    UpdateRequest: UpdateRequestSchema,
    UpdateResponse: UpdateResponseSchema,
    UpsertRequest: UpsertRequestSchema,
    UpsertResponse: UpsertResponseSchema,
    UpsertVector: UpsertVectorSchema,
    VectorData: VectorDataSchema,
    VectorFilter: VectorFilterSchema,
    VectorId: VectorIdSchema,
    VectorMetadata: VectorMetadataSchema,
  })
  .post('/vectors/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteRequest',
    response: { 200: 'DeleteResponse' },
    detail: {
      tags: ['Vector Operations'],
      summary: 'Delete',
      description:
        'The `Delete` operation deletes vectors, by id, from a single namespace. You can delete items by their id, from a single namespace.',
      operationId: 'Delete',
    },
  })
  .post('/vectors/fetch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FetchRequest',
    response: { 200: 'FetchResponse' },
    detail: {
      tags: ['Vector Operations'],
      summary: 'Fetch',
      description:
        'The `Fetch` operation looks up and returns vectors, by ID, from a single namespace. The returned vectors include the vector data and/or metadata.',
      operationId: 'Fetch',
    },
  })
  .post('/vectors/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateRequest',
    response: { 200: 'UpdateResponse' },
    detail: {
      tags: ['Vector Operations'],
      summary: 'Fetch',
      description:
        'The `Update` operation updates vector in a namespace. If a value is included, it will overwrite the previous value. If a set_metadata is included, the values of the fields specified in it will be added or overwrite the previous value.',
      operationId: 'Update',
    },
  })
  .post('/vectors/upsert', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpsertRequest',
    response: { 200: 'UpsertResponse' },
    detail: {
      tags: ['Vector Operations'],
      summary: 'Upsert',
      description:
        'The Upsert operation writes vectors into a namespace. If a new value is upserted for an existing vector id, it will overwrite the previous value.',
      operationId: 'Upsert',
    },
  })
