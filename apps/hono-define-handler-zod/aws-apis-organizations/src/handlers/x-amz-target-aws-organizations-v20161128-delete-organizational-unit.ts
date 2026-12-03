import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnitHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128DeleteOrganizationalUnitHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit',
  postXAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnitHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
