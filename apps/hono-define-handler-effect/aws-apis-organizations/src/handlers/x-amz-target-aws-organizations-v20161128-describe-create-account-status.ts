import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatusHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128DescribeCreateAccountStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus',
    postXAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
