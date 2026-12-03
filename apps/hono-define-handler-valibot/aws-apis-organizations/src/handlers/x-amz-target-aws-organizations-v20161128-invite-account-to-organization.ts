import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128InviteAccountToOrganizationHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128InviteAccountToOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization',
    postXAmzTargetAWSOrganizationsV20161128InviteAccountToOrganizationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
