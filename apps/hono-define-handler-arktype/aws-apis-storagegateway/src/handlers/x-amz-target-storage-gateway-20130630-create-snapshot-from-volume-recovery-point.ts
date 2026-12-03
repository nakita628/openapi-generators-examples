import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPointHandler } from '../routes'

export const xAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPointHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint',
    postXAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPointHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
