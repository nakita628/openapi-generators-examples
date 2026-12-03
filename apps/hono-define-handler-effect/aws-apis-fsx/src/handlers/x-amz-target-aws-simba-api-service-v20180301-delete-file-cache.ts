import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301DeleteFileCacheHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301DeleteFileCacheHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteFileCache',
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteFileCacheHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
