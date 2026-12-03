import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateFileSystemHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateFileSystem',
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
