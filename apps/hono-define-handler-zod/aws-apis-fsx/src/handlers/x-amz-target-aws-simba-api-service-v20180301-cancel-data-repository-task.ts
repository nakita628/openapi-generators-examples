import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301CancelDataRepositoryTaskHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301CancelDataRepositoryTaskHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CancelDataRepositoryTask',
  postXAmzTargetAWSSimbaAPIServiceV20180301CancelDataRepositoryTaskHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
