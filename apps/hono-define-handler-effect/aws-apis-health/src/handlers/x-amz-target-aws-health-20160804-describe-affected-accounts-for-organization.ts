import { Hono } from 'hono'
import { postXAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganizationHandler } from '../routes'

export const xAmzTargetAwsHealth20160804DescribeAffectedAccountsForOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedAccountsForOrganization',
    postXAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganizationHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
