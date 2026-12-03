import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301UpdateSnapshotHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301UpdateSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateSnapshot',
  postXAmzTargetAWSSimbaAPIServiceV20180301UpdateSnapshotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
