import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryTasksHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301DescribeDataRepositoryTasksHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeDataRepositoryTasks',
    postXAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryTasksHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
