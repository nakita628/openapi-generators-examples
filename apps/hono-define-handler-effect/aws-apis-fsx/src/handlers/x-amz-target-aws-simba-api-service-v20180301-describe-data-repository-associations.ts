import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryAssociationsHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301DescribeDataRepositoryAssociationsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeDataRepositoryAssociations',
    postXAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryAssociationsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
