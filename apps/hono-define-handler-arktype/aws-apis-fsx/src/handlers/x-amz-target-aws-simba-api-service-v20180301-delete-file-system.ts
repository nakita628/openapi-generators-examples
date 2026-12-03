import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301DeleteFileSystemHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301DeleteFileSystemHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteFileSystem',
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteFileSystemHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
