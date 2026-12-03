import { Elysia } from 'elysia'
import {
  TypesErrorCauseSchema,
  TypesIndexNameSchema,
  TypesShardFailureSchema,
  IndicesCloseCloseIndexResultSchema,
  IndicesCloseCloseShardResultSchema,
} from '../../components/schemas'
import { CloseModel } from './model'

export const close = new Elysia()
  .model({
    TypesErrorCause: TypesErrorCauseSchema,
    TypesIndexName: TypesIndexNameSchema,
    TypesShardFailure: TypesShardFailureSchema,
    IndicesCloseCloseIndexResult: IndicesCloseCloseIndexResultSchema,
    IndicesCloseCloseShardResult: IndicesCloseCloseShardResultSchema,
  })
  .post('/:alias/_close', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CloseModel.indicesCloseParams,
    query: CloseModel.indicesCloseQuery,
    response: { 200: CloseModel.indicesCloseResponse200 },
    detail: {
      tags: ['indices'],
      summary: 'Close an index',
      description:
        'A closed index is blocked for read or write operations and does not allow all operations that opened indices allow.\nIt is not possible to index documents or to search for documents in a closed index.\nClosed indices do not have to maintain internal data structures for indexing or searching documents, which results in a smaller overhead on the cluster.\n\nWhen opening or closing an index, the master node is responsible for restarting the index shards to reflect the new state of the index.\nThe shards will then go through the normal recovery process.\nThe data of opened and closed indices is automatically replicated by the cluster to ensure that enough shard copies are safely kept around at all times.\n\nYou can open and close multiple indices.\nAn error is thrown if the request explicitly refers to a missing index.\nThis behaviour can be turned off using the `ignore_unavailable=true` parameter.\n\nBy default, you must explicitly name the indices you are opening or closing.\nTo open or close indices with `_all`, `*`, or other wildcard expressions, change the` action.destructive_requires_name` setting to `false`. This setting can also be changed with the cluster update settings API.\n\nClosed indices consume a significant amount of disk-space which can cause problems in managed environments.\nClosing indices can be turned off with the cluster settings API by setting `cluster.indices.close.enable` to `false`.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
      operationId: 'indices-close',
    },
  })
