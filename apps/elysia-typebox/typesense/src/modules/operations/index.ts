import { Elysia } from 'elysia'
import { SchemaChangeStatusSchema, SuccessStatusSchema } from '../../components/schemas'
import { OperationsModel } from './model'

export const operations = new Elysia()
  .model({ SchemaChangeStatus: SchemaChangeStatusSchema, SuccessStatus: SuccessStatusSchema })
  .get('/operations/schema_changes', () => { throw new Error('Not implemented') }, {
    response: { 200: OperationsModel.getSchemaChangesResponse200 },
    detail: {
      tags: ['operations'],
      summary: 'Get the status of in-progress schema change operations',
      description:
        'Returns the status of any ongoing schema change operations. If no schema changes are in progress, returns an empty response.',
      operationId: 'getSchemaChanges',
    },
  })
  .post('/operations/snapshot', ({ query }) => { throw new Error('Not implemented') }, {
    query: OperationsModel.takeSnapshotQuery,
    response: { 201: 'SuccessStatus' },
    detail: {
      tags: ['operations'],
      summary:
        "Creates a point-in-time snapshot of a Typesense node's state and data in the specified directory.",
      description:
        "Creates a point-in-time snapshot of a Typesense node's state and data in the specified directory. You can then backup the snapshot directory that gets created and later restore it as a data directory, as needed.",
      operationId: 'takeSnapshot',
    },
  })
  .post('/operations/vote', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SuccessStatus' },
    detail: {
      tags: ['operations'],
      summary:
        'Triggers a follower node to initiate the raft voting process, which triggers leader re-election.',
      description:
        'Triggers a follower node to initiate the raft voting process, which triggers leader re-election. The follower node that you run this operation against will become the new leader, once this command succeeds.',
      operationId: 'vote',
    },
  })
  .post('/operations/cache/clear', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SuccessStatus' },
    detail: {
      tags: ['operations'],
      summary: 'Clear the cached responses of search requests in the LRU cache.',
      description:
        'Clear the cached responses of search requests that are sent with `use_cache` parameter in the LRU cache.',
      operationId: 'clearCache',
    },
  })
  .post('/operations/db/compact', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SuccessStatus' },
    detail: {
      tags: ['operations'],
      summary: 'Compacting the on-disk database',
      description:
        'Typesense uses RocksDB to store your documents on the disk. If you do frequent writes or updates, you could benefit from running a compaction of the underlying RocksDB database. This could reduce the size of the database and decrease read latency. While the database will not block during this operation, we recommend running it during off-peak hours.',
      operationId: 'compactDb',
    },
  })
