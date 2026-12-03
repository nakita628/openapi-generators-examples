import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128DescribeAccountHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128DescribeAccountHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount',
  postXAmzTargetAWSOrganizationsV20161128DescribeAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
