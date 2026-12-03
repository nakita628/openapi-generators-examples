import { Elysia } from 'elysia'
import {
  DistincResponseSchemaSchema,
  DistinctResultResponseSchema,
  Meta26Schema,
  Meta27Schema,
  Meta28Schema,
  QueryRestApiGetSchema,
  QueryRestApiGetListSchema,
  RelatedResponseSchemaSchema,
  RelatedResultResponseSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
} from '../../components/schemas'
import { QueryModel } from './model'

export const query = new Elysia()
  .model({
    DistincResponseSchema: DistincResponseSchemaSchema,
    DistinctResultResponse: DistinctResultResponseSchema,
    Meta26: Meta26Schema,
    Meta27: Meta27Schema,
    Meta28: Meta28Schema,
    QueryRestApiGet: QueryRestApiGetSchema,
    QueryRestApiGetList: QueryRestApiGetListSchema,
    RelatedResponseSchema: RelatedResponseSchemaSchema,
    RelatedResultResponse: RelatedResultResponseSchema,
    GetItemSchema: GetItemSchemaSchema,
    GetListSchema: GetListSchemaSchema,
    GetRelatedSchema: GetRelatedSchemaSchema,
  })
  .get('/query', ({ query }) => { throw new Error('Not implemented') }, {
    query: QueryModel.getQueryQuery,
    response: {
      200: QueryModel.getQueryResponse200,
      400: QueryModel.getQueryResponse400,
      401: QueryModel.getQueryResponse401,
      422: QueryModel.getQueryResponse422,
      500: QueryModel.getQueryResponse500,
    },
    detail: {
      tags: ['Queries'],
      description:
        'Get a list of queries, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      operationId: 'getQuery',
      security: [{ jwt: [] }],
    },
  })
  .get('/query/distinct/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: QueryModel.getQueryDistinctByColumn_nameParams,
    query: QueryModel.getQueryDistinctByColumn_nameQuery,
    response: {
      200: 'DistincResponseSchema',
      400: QueryModel.getQueryDistinctByColumn_nameResponse400,
      401: QueryModel.getQueryDistinctByColumn_nameResponse401,
      404: QueryModel.getQueryDistinctByColumn_nameResponse404,
      500: QueryModel.getQueryDistinctByColumn_nameResponse500,
    },
    detail: {
      tags: ['Queries'],
      operationId: 'getQueryDistinctByColumn_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/query/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: QueryModel.getQueryRelatedByColumn_nameParams,
    query: QueryModel.getQueryRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: QueryModel.getQueryRelatedByColumn_nameResponse400,
      401: QueryModel.getQueryRelatedByColumn_nameResponse401,
      404: QueryModel.getQueryRelatedByColumn_nameResponse404,
      500: QueryModel.getQueryRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Queries'],
      operationId: 'getQueryRelatedByColumn_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/query/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: QueryModel.getQueryByPkParams,
    query: QueryModel.getQueryByPkQuery,
    response: {
      200: QueryModel.getQueryByPkResponse200,
      400: QueryModel.getQueryByPkResponse400,
      401: QueryModel.getQueryByPkResponse401,
      404: QueryModel.getQueryByPkResponse404,
      422: QueryModel.getQueryByPkResponse422,
      500: QueryModel.getQueryByPkResponse500,
    },
    detail: {
      tags: ['Queries'],
      description: 'Get query detail information.',
      operationId: 'getQueryByPk',
      security: [{ jwt: [] }],
    },
  })
