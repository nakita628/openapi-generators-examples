import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileCacheHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateFileCacheHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateFileCache',
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileCacheHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
