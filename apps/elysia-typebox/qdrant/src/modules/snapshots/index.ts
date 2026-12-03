import { Elysia, t } from 'elysia'
import {
  ErrorResponseSchema,
  HardwareUsageSchema,
  InferenceUsageSchema,
  ModelUsageSchema,
  SnapshotDescriptionSchema,
  UsageSchema,
} from '../../components/schemas'
import { SnapshotsModel } from './model'

export const snapshots = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    HardwareUsage: HardwareUsageSchema,
    InferenceUsage: InferenceUsageSchema,
    ModelUsage: ModelUsageSchema,
    SnapshotDescription: SnapshotDescriptionSchema,
    Usage: UsageSchema,
  })
  .get('/snapshots', () => { throw new Error('Not implemented') }, {
    response: {
      200: SnapshotsModel.list_full_snapshotsResponse200,
      default: 'ErrorResponse',
      '4XX': 'ErrorResponse',
    },
    detail: {
      tags: ['Snapshots'],
      summary: 'List of storage snapshots',
      description: 'Get list of snapshots of the whole storage',
      operationId: 'list_full_snapshots',
    },
  })
  .post('/snapshots', ({ query }) => { throw new Error('Not implemented') }, {
    query: SnapshotsModel.create_full_snapshotQuery,
    response: {
      200: SnapshotsModel.create_full_snapshotResponse200,
      202: SnapshotsModel.create_full_snapshotResponse202,
      default: 'ErrorResponse',
      '4XX': 'ErrorResponse',
    },
    detail: {
      tags: ['Snapshots'],
      summary: 'Create storage snapshot',
      description: 'Create new snapshot of the whole storage',
      operationId: 'create_full_snapshot',
    },
  })
  .get('/snapshots/:snapshot_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: SnapshotsModel.get_full_snapshotParams,
    response: { 200: t.Void(), default: 'ErrorResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Snapshots'],
      summary: 'Download storage snapshot',
      description: 'Download specified snapshot of the whole storage as a file',
      operationId: 'get_full_snapshot',
    },
  })
  .delete('/snapshots/:snapshot_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SnapshotsModel.delete_full_snapshotParams,
    query: SnapshotsModel.delete_full_snapshotQuery,
    response: {
      200: SnapshotsModel.delete_full_snapshotResponse200,
      202: SnapshotsModel.delete_full_snapshotResponse202,
      default: 'ErrorResponse',
      '4XX': 'ErrorResponse',
    },
    detail: {
      tags: ['Snapshots'],
      summary: 'Delete storage snapshot',
      description: 'Delete snapshot of the whole storage',
      operationId: 'delete_full_snapshot',
    },
  })
