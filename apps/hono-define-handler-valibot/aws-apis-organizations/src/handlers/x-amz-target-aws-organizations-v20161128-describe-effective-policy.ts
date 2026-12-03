import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicyHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128DescribeEffectivePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy',
  postXAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
