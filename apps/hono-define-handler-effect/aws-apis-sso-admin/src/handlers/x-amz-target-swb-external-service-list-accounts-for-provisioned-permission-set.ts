import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServiceListAccountsForProvisionedPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet',
    postXAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSetHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
