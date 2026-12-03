import { Hono } from 'hono'
import { postXAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganizationHandler } from '../routes'

export const xAmzTargetAwsHealth20160804DescribeHealthServiceStatusForOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSHealth_20160804.DescribeHealthServiceStatusForOrganization',
    postXAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganizationHandler(
      async (c, { header }) => { throw new Error('Not implemented') },
    ),
  )
