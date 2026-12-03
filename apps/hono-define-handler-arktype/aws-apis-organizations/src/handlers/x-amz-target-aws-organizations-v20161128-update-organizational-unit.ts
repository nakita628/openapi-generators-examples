import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnitHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128UpdateOrganizationalUnitHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit',
  postXAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnitHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
