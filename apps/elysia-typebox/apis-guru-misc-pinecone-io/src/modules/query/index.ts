import { Elysia } from 'elysia'
import {
  NamespaceNameSchema,
  QueryMatchSchema,
  QueryRequestSchema,
  QueryResponseSchema,
  SparseVectorDataSchema,
  VectorDataSchema,
  VectorFilterSchema,
  VectorIdSchema,
  VectorMetadataSchema,
} from '../../components/schemas'
import { QueryModel } from './model'

export const query = new Elysia()
  .model({
    NamespaceName: NamespaceNameSchema,
    QueryMatch: QueryMatchSchema,
    QueryRequest: QueryRequestSchema,
    QueryResponse: QueryResponseSchema,
    SparseVectorData: SparseVectorDataSchema,
    VectorData: VectorDataSchema,
    VectorFilter: VectorFilterSchema,
    VectorId: VectorIdSchema,
    VectorMetadata: VectorMetadataSchema,
  })
  .post('/query', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QueryRequest',
    response: { 200: 'QueryResponse' },
    detail: {
      tags: ['Vector Operations'],
      summary: 'Query',
      description:
        'The `Query` operation searches a namespace, using a query vector. It retrieves the ids of the most similar items in a namespace, along with their similarity scores.',
      operationId: 'Query',
    },
  })
