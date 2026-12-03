import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301CreateSnapshotHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateSnapshot',
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateSnapshotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
