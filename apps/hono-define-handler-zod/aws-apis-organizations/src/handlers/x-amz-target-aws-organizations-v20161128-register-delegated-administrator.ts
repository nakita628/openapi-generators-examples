import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministratorHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128RegisterDelegatedAdministratorHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator',
    postXAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministratorHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
