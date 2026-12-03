import { Elysia } from 'elysia'
import {
  GlobalGetGetResultSchema,
  GlobalMgetMultiGetErrorSchema,
  GlobalMgetOperationSchema,
  GlobalMgetResponseItemSchema,
  GlobalSearchTypesSourceConfigSchema,
  GlobalSearchTypesSourceFilterSchema,
  TypesErrorCauseSchema,
  TypesFieldSchema,
  TypesFieldsSchema,
  TypesIdSchema,
  TypesIdsSchema,
  TypesIndexNameSchema,
  TypesSequenceNumberSchema,
  TypesVersionNumberSchema,
  TypesVersionTypeSchema,
} from '../../components/schemas'
import { MgetModel } from './model'

export const mget = new Elysia()
  .model({
    GlobalGetGetResult: GlobalGetGetResultSchema,
    GlobalMgetMultiGetError: GlobalMgetMultiGetErrorSchema,
    GlobalMgetOperation: GlobalMgetOperationSchema,
    GlobalMgetResponseItem: GlobalMgetResponseItemSchema,
    GlobalSearchTypesSourceConfig: GlobalSearchTypesSourceConfigSchema,
    GlobalSearchTypesSourceFilter: GlobalSearchTypesSourceFilterSchema,
    TypesErrorCause: TypesErrorCauseSchema,
    TypesField: TypesFieldSchema,
    TypesFields: TypesFieldsSchema,
    TypesId: TypesIdSchema,
    TypesIds: TypesIdsSchema,
    TypesIndexName: TypesIndexNameSchema,
    TypesSequenceNumber: TypesSequenceNumberSchema,
    TypesVersionNumber: TypesVersionNumberSchema,
    TypesVersionType: TypesVersionTypeSchema,
  })
  .get('/_mget', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MgetModel.mgetQuery,
    body: MgetModel.mgetBody,
    response: { 200: MgetModel.mgetResponse200 },
    detail: {
      tags: ['document'],
      summary: 'Get multiple documents',
      description:
        'Get multiple JSON documents by ID from one or more indices.\nIf you specify an index in the request URI, you only need to specify the document IDs in the request body.\nTo ensure fast responses, this multi get (mget) API responds with partial results if one or more shards fail.\n\n**Filter source fields**\n\nBy default, the `_source` field is returned for every document (if stored).\nUse the `_source` and `_source_include` or `source_exclude` attributes to filter what fields are returned for a particular document.\nYou can include the `_source`, `_source_includes`, and `_source_excludes` query parameters in the request URI to specify the defaults to use when there are no per-document instructions.\n\n**Get stored fields**\n\nUse the `stored_fields` attribute to specify the set of stored fields you want to retrieve.\nAny requested fields that are not stored are ignored.\nYou can include the `stored_fields` query parameter in the request URI to specify the defaults to use when there are no per-document instructions.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'mget',
    },
  })
  .post('/_mget', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MgetModel.mget1Query,
    body: MgetModel.mget1Body,
    response: { 200: MgetModel.mget1Response200 },
    detail: {
      tags: ['document'],
      summary: 'Get multiple documents',
      description:
        'Get multiple JSON documents by ID from one or more indices.\nIf you specify an index in the request URI, you only need to specify the document IDs in the request body.\nTo ensure fast responses, this multi get (mget) API responds with partial results if one or more shards fail.\n\n**Filter source fields**\n\nBy default, the `_source` field is returned for every document (if stored).\nUse the `_source` and `_source_include` or `source_exclude` attributes to filter what fields are returned for a particular document.\nYou can include the `_source`, `_source_includes`, and `_source_excludes` query parameters in the request URI to specify the defaults to use when there are no per-document instructions.\n\n**Get stored fields**\n\nUse the `stored_fields` attribute to specify the set of stored fields you want to retrieve.\nAny requested fields that are not stored are ignored.\nYou can include the `stored_fields` query parameter in the request URI to specify the defaults to use when there are no per-document instructions.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'mget-1',
    },
  })
  .get('/:alias/_mget', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MgetModel.mget2Params,
    query: MgetModel.mget2Query,
    body: MgetModel.mget2Body,
    response: { 200: MgetModel.mget2Response200 },
    detail: {
      tags: ['document'],
      summary: 'Get multiple documents',
      description:
        'Get multiple JSON documents by ID from one or more indices.\nIf you specify an index in the request URI, you only need to specify the document IDs in the request body.\nTo ensure fast responses, this multi get (mget) API responds with partial results if one or more shards fail.\n\n**Filter source fields**\n\nBy default, the `_source` field is returned for every document (if stored).\nUse the `_source` and `_source_include` or `source_exclude` attributes to filter what fields are returned for a particular document.\nYou can include the `_source`, `_source_includes`, and `_source_excludes` query parameters in the request URI to specify the defaults to use when there are no per-document instructions.\n\n**Get stored fields**\n\nUse the `stored_fields` attribute to specify the set of stored fields you want to retrieve.\nAny requested fields that are not stored are ignored.\nYou can include the `stored_fields` query parameter in the request URI to specify the defaults to use when there are no per-document instructions.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'mget-2',
    },
  })
  .post('/:alias/_mget', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MgetModel.mget3Params,
    query: MgetModel.mget3Query,
    body: MgetModel.mget3Body,
    response: { 200: MgetModel.mget3Response200 },
    detail: {
      tags: ['document'],
      summary: 'Get multiple documents',
      description:
        'Get multiple JSON documents by ID from one or more indices.\nIf you specify an index in the request URI, you only need to specify the document IDs in the request body.\nTo ensure fast responses, this multi get (mget) API responds with partial results if one or more shards fail.\n\n**Filter source fields**\n\nBy default, the `_source` field is returned for every document (if stored).\nUse the `_source` and `_source_include` or `source_exclude` attributes to filter what fields are returned for a particular document.\nYou can include the `_source`, `_source_includes`, and `_source_excludes` query parameters in the request URI to specify the defaults to use when there are no per-document instructions.\n\n**Get stored fields**\n\nUse the `stored_fields` attribute to specify the set of stored fields you want to retrieve.\nAny requested fields that are not stored are ignored.\nYou can include the `stored_fields` query parameter in the request URI to specify the defaults to use when there are no per-document instructions.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'mget-3',
    },
  })
