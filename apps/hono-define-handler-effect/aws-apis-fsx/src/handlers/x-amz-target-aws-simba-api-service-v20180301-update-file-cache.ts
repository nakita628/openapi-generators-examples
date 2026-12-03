import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301UpdateFileCacheHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301UpdateFileCacheHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateFileCache',
  postXAmzTargetAWSSimbaAPIServiceV20180301UpdateFileCacheHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
