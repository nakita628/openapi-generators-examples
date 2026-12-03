import { Elysia } from 'elysia'
import {
  CommonDataStreamNameSchema,
  CommonFieldSchema,
  CommonIndexNameSchema,
  CommonIndicesSchema,
  CommonNameSchema,
  IndicesResolveIndexResolveIndexAliasItemSchema,
  IndicesResolveIndexResolveIndexDataStreamsItemSchema,
  IndicesResolveIndexResolveIndexItemSchema,
} from '../../components/schemas'
import { ResolveModel } from './model'

export const resolve = new Elysia()
  .model({
    CommonDataStreamName: CommonDataStreamNameSchema,
    CommonField: CommonFieldSchema,
    CommonIndexName: CommonIndexNameSchema,
    CommonIndices: CommonIndicesSchema,
    CommonName: CommonNameSchema,
    IndicesResolveIndexResolveIndexAliasItem: IndicesResolveIndexResolveIndexAliasItemSchema,
    IndicesResolveIndexResolveIndexDataStreamsItem:
      IndicesResolveIndexResolveIndexDataStreamsItemSchema,
    IndicesResolveIndexResolveIndexItem: IndicesResolveIndexResolveIndexItemSchema,
  })
  .get('/_resolve/index/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ResolveModel.indicesResolveIndex0Params,
    query: ResolveModel.indicesResolveIndex0Query,
    response: { 200: ResolveModel.indicesResolveIndex0Response200 },
    detail: {
      tags: [],
      description: 'Returns information about any matching indexes, aliases, and data streams.',
      operationId: 'indices.resolve_index.0',
    },
  })
