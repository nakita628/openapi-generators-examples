import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnitHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128DescribeOrganizationalUnitHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit',
  postXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnitHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
