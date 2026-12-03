import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccessHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128EnableAwsServiceAccessHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess',
  postXAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccessHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
