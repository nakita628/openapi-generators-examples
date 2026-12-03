import { Elysia } from 'elysia'
import {
  BlockStorageSnapshotSchema,
  BlockStorageVolumeRefSchema,
  LabelsSchema,
  OperationSchema,
} from '../../components/schemas'
import { BlockStorageSnapshotModel } from './model'

export const blockStorageSnapshot = new Elysia()
  .model({
    BlockStorageSnapshot: BlockStorageSnapshotSchema,
    BlockStorageVolumeRef: BlockStorageVolumeRefSchema,
    Labels: LabelsSchema,
    Operation: OperationSchema,
  })
  .get('/block-storage-snapshot/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlockStorageSnapshotModel.getBlockStorageSnapshotParams,
    response: { 200: 'BlockStorageSnapshot' },
    detail: {
      tags: ['block-storage'],
      summary: 'Retrieve block storage snapshot details',
      operationId: 'get-block-storage-snapshot',
    },
  })
  .put('/block-storage-snapshot/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BlockStorageSnapshotModel.updateBlockStorageSnapshotParams,
    body: BlockStorageSnapshotModel.updateBlockStorageSnapshotBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['block-storage'],
      summary: 'Update block storage volume snapshot',
      operationId: 'update-block-storage-snapshot',
    },
  })
  .delete('/block-storage-snapshot/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlockStorageSnapshotModel.deleteBlockStorageSnapshotParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['block-storage'],
      summary: 'Delete a block storage snapshot, data will be unrecoverable',
      operationId: 'delete-block-storage-snapshot',
    },
  })
  .get('/block-storage-snapshot', () => { throw new Error('Not implemented') }, {
    response: { 200: BlockStorageSnapshotModel.listBlockStorageSnapshotsResponse200 },
    detail: {
      tags: ['block-storage'],
      summary: 'List block storage snapshots',
      operationId: 'list-block-storage-snapshots',
    },
  })
