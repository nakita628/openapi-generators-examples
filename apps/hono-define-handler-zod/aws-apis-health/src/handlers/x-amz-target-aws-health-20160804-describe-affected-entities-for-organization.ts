import { Hono } from 'hono'
import { postXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganizationHandler } from '../routes'

export const xAmzTargetAwsHealth20160804DescribeAffectedEntitiesForOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization',
    postXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganizationHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
