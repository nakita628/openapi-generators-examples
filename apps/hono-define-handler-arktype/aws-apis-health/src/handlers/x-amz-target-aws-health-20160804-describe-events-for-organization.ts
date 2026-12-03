import { Hono } from 'hono'
import { postXAmzTargetAWSHealth20160804DescribeEventsForOrganizationHandler } from '../routes'

export const xAmzTargetAwsHealth20160804DescribeEventsForOrganizationHandler = new Hono().post(
  '/#X-Amz-Target=AWSHealth_20160804.DescribeEventsForOrganization',
  postXAmzTargetAWSHealth20160804DescribeEventsForOrganizationHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
