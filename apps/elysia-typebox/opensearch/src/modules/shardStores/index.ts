import { Elysia } from 'elysia'
import {
  CommonIdSchema,
  CommonNodeAttributesSchema,
  CommonNodeIdSchema,
  CommonNodeNameSchema,
  CommonNodeRoleSchema,
  CommonNodeRolesSchema,
  CommonTransportAddressSchema,
  IndicesShardStoresIndicesShardStoresSchema,
  IndicesShardStoresShardStoreSchema,
  IndicesShardStoresShardStoreAllocationSchema,
  IndicesShardStoresShardStoreExceptionSchema,
  IndicesShardStoresShardStoreWrapperSchema,
} from '../../components/schemas'
import { ShardStoresModel } from './model'

export const shardStores = new Elysia()
  .model({
    CommonId: CommonIdSchema,
    CommonNodeAttributes: CommonNodeAttributesSchema,
    CommonNodeId: CommonNodeIdSchema,
    CommonNodeName: CommonNodeNameSchema,
    CommonNodeRole: CommonNodeRoleSchema,
    CommonNodeRoles: CommonNodeRolesSchema,
    CommonTransportAddress: CommonTransportAddressSchema,
    IndicesShardStoresIndicesShardStores: IndicesShardStoresIndicesShardStoresSchema,
    IndicesShardStoresShardStore: IndicesShardStoresShardStoreSchema,
    IndicesShardStoresShardStoreAllocation: IndicesShardStoresShardStoreAllocationSchema,
    IndicesShardStoresShardStoreException: IndicesShardStoresShardStoreExceptionSchema,
    IndicesShardStoresShardStoreWrapper: IndicesShardStoresShardStoreWrapperSchema,
  })
  .get('/_shard_stores', ({ query }) => { throw new Error('Not implemented') }, {
    query: ShardStoresModel.indicesShardStores0Query,
    response: { 200: ShardStoresModel.indicesShardStores0Response200 },
    detail: {
      tags: [],
      description: 'Provides store information for shard copies of indexes.',
      operationId: 'indices.shard_stores.0',
    },
  })
  .get('/:alias/_shard_stores', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ShardStoresModel.indicesShardStores1Params,
    query: ShardStoresModel.indicesShardStores1Query,
    response: { 200: ShardStoresModel.indicesShardStores1Response200 },
    detail: {
      tags: [],
      description: 'Provides store information for shard copies of indexes.',
      operationId: 'indices.shard_stores.1',
    },
  })
