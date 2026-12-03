import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministratorHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128DeregisterDelegatedAdministratorHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator',
    postXAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministratorHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
