import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccessHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128DisableAwsServiceAccessHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess',
  postXAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccessHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
