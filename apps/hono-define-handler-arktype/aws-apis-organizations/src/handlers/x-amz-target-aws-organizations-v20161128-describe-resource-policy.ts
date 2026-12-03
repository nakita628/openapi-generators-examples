import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128DescribeResourcePolicyHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128DescribeResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy',
  postXAmzTargetAWSOrganizationsV20161128DescribeResourcePolicyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
