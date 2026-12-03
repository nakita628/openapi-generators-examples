import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128CreateOrganizationHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128CreateOrganizationHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization',
  postXAmzTargetAWSOrganizationsV20161128CreateOrganizationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
