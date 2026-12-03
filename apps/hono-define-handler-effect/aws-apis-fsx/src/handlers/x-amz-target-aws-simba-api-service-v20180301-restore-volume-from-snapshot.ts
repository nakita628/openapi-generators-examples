import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301RestoreVolumeFromSnapshotHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301RestoreVolumeFromSnapshotHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.RestoreVolumeFromSnapshot',
    postXAmzTargetAWSSimbaAPIServiceV20180301RestoreVolumeFromSnapshotHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
