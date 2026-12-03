import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfigurationHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDescribeAccessControlConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeAccessControlConfiguration',
    postXAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
