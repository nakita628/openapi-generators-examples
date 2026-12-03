import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemAliasesHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301DescribeFileSystemAliasesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeFileSystemAliases',
    postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemAliasesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
