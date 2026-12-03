import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnitHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128CreateOrganizationalUnitHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit',
  postXAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnitHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
