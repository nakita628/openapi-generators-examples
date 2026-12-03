import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryTaskHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateDataRepositoryTaskHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateDataRepositoryTask',
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryTaskHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
