import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128DeleteOrganizationHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128DeleteOrganizationHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization',
  postXAmzTargetAWSOrganizationsV20161128DeleteOrganizationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
