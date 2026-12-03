import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128DescribePolicyHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128DescribePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy',
  postXAmzTargetAWSOrganizationsV20161128DescribePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
