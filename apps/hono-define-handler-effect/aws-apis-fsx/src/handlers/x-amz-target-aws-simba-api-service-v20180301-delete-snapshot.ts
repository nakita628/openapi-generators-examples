import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301DeleteSnapshotHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301DeleteSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteSnapshot',
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteSnapshotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
