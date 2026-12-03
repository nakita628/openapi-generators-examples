import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301UpdateFileSystemHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301UpdateFileSystemHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateFileSystem',
  postXAmzTargetAWSSimbaAPIServiceV20180301UpdateFileSystemHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
