import { Elysia } from 'elysia'
import {
  TypesIdSchema,
  IndicesShardStoresIndicesShardStoresSchema,
  IndicesShardStoresShardStoreSchema,
  IndicesShardStoresShardStoreAllocationSchema,
  IndicesShardStoresShardStoreExceptionSchema,
  IndicesShardStoresShardStoreWrapperSchema,
} from '../../components/schemas'
import { ShardStoresModel } from './model'

export const shardStores = new Elysia()
  .model({
    TypesId: TypesIdSchema,
    IndicesShardStoresIndicesShardStores: IndicesShardStoresIndicesShardStoresSchema,
    IndicesShardStoresShardStore: IndicesShardStoresShardStoreSchema,
    IndicesShardStoresShardStoreAllocation: IndicesShardStoresShardStoreAllocationSchema,
    IndicesShardStoresShardStoreException: IndicesShardStoresShardStoreExceptionSchema,
    IndicesShardStoresShardStoreWrapper: IndicesShardStoresShardStoreWrapperSchema,
  })
  .get('/_shard_stores', ({ query }) => { throw new Error('Not implemented') }, {
    query: ShardStoresModel.indicesShardStoresQuery,
    response: { 200: ShardStoresModel.indicesShardStoresResponse200 },
    detail: {
      tags: ['indices'],
      summary: 'Get index shard stores',
      description:
        "Get store information about replica shards in one or more indices.\nFor data streams, the API retrieves store information for the stream's backing indices.\n\nThe index shard stores API returns the following information:\n\n* The node on which each replica shard exists.\n* The allocation ID for each replica shard.\n* A unique ID for each replica shard.\n* Any errors encountered while opening the shard index or from an earlier failure.\n\nBy default, the API returns store information only for primary shards that are unassigned or have one or more unassigned replica shards.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
      operationId: 'indices-shard-stores',
    },
  })
  .get('/:alias/_shard_stores', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ShardStoresModel.indicesShardStores1Params,
    query: ShardStoresModel.indicesShardStores1Query,
    response: { 200: ShardStoresModel.indicesShardStores1Response200 },
    detail: {
      tags: ['indices'],
      summary: 'Get index shard stores',
      description:
        "Get store information about replica shards in one or more indices.\nFor data streams, the API retrieves store information for the stream's backing indices.\n\nThe index shard stores API returns the following information:\n\n* The node on which each replica shard exists.\n* The allocation ID for each replica shard.\n* A unique ID for each replica shard.\n* Any errors encountered while opening the shard index or from an earlier failure.\n\nBy default, the API returns store information only for primary shards that are unassigned or have one or more unassigned replica shards.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
      operationId: 'indices-shard-stores-1',
    },
  })
