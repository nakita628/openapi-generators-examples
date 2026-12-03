import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301DescribeBackupsHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301DescribeBackupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeBackups',
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeBackupsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
