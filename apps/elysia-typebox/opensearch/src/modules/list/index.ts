import { Elysia, t } from 'elysia'
import {
  CatIndicesIndicesRecordSchema,
  CatShardsShardsRecordSchema,
} from '../../components/schemas'
import { ListModel } from './model'

export const list = new Elysia()
  .model({
    CatIndicesIndicesRecord: CatIndicesIndicesRecordSchema,
    CatShardsShardsRecord: CatShardsShardsRecordSchema,
  })
  .get('/_list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListModel.listHelp0Query,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns help for the List APIs.',
      operationId: 'list.help.0',
    },
  })
  .get('/_list/indices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListModel.listIndices0Query,
    response: { 200: ListModel.listIndices0Response200 },
    detail: {
      tags: [],
      description:
        'Returns paginated information about indexes including number of primaries and replicas, document counts, disk size.',
      operationId: 'list.indices.0',
    },
  })
  .get('/_list/indices/:index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListModel.listIndices1Params,
    query: ListModel.listIndices1Query,
    response: { 200: ListModel.listIndices1Response200 },
    detail: {
      tags: [],
      description:
        'Returns paginated information about indexes including number of primaries and replicas, document counts, disk size.',
      operationId: 'list.indices.1',
    },
  })
  .get('/_list/shards', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListModel.listShards0Query,
    response: { 200: ListModel.listShards0Response200 },
    detail: {
      tags: [],
      description: 'Returns paginated details of shard allocation on nodes.',
      operationId: 'list.shards.0',
    },
  })
  .get('/_list/shards/:index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListModel.listShards1Params,
    query: ListModel.listShards1Query,
    response: { 200: ListModel.listShards1Response200 },
    detail: {
      tags: [],
      description: 'Returns paginated details of shard allocation on nodes.',
      operationId: 'list.shards.1',
    },
  })
