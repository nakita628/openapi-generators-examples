import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128DescribeHandshakeHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128DescribeHandshakeHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake',
  postXAmzTargetAWSOrganizationsV20161128DescribeHandshakeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
