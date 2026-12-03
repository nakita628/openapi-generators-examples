import { Elysia } from 'elysia'
import {
  BlockStorageSnapshotRefSchema,
  BlockStorageVolumeSchema,
  InstanceRefSchema,
  LabelsSchema,
  OperationSchema,
} from '../../components/schemas'
import { BlockStorageModel } from './model'

export const blockStorage = new Elysia()
  .model({
    BlockStorageSnapshotRef: BlockStorageSnapshotRefSchema,
    BlockStorageVolume: BlockStorageVolumeSchema,
    InstanceRef: InstanceRefSchema,
    Labels: LabelsSchema,
    Operation: OperationSchema,
  })
  .get('/block-storage/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlockStorageModel.getBlockStorageVolumeParams,
    response: { 200: 'BlockStorageVolume' },
    detail: {
      tags: ['block-storage'],
      summary: 'Retrieve block storage volume details',
      operationId: 'get-block-storage-volume',
    },
  })
  .put('/block-storage/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BlockStorageModel.updateBlockStorageVolumeParams,
    body: BlockStorageModel.updateBlockStorageVolumeBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['block-storage'],
      summary: 'Update block storage volume',
      operationId: 'update-block-storage-volume',
    },
  })
  .delete('/block-storage/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlockStorageModel.deleteBlockStorageVolumeParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['block-storage'],
      summary: 'Delete a block storage volume, data will be unrecoverable',
      operationId: 'delete-block-storage-volume',
    },
  })
  .get('/block-storage', ({ query }) => { throw new Error('Not implemented') }, {
    query: BlockStorageModel.listBlockStorageVolumesQuery,
    response: { 200: BlockStorageModel.listBlockStorageVolumesResponse200 },
    detail: {
      tags: ['block-storage'],
      summary: 'List block storage volumes',
      operationId: 'list-block-storage-volumes',
    },
  })
  .post('/block-storage', ({ body }) => { throw new Error('Not implemented') }, {
    body: BlockStorageModel.createBlockStorageVolumeBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['block-storage'],
      summary: 'Create a block storage volume',
      operationId: 'create-block-storage-volume',
    },
  })
