import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemsHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301DescribeFileSystemsHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeFileSystems',
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
