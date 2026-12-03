import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileCachesHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301DescribeFileCachesHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeFileCaches',
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileCachesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
