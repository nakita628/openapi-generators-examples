import { Hono } from 'hono'
import { postXAmzTargetAWSHealth20160804DescribeEventDetailsForOrganizationHandler } from '../routes'

export const xAmzTargetAwsHealth20160804DescribeEventDetailsForOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization',
    postXAmzTargetAWSHealth20160804DescribeEventDetailsForOrganizationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
