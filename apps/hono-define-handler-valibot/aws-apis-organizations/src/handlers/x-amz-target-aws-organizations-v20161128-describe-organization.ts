import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128DescribeOrganizationHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128DescribeOrganizationHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization',
  postXAmzTargetAWSOrganizationsV20161128DescribeOrganizationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
