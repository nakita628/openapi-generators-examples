import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceListPermissionSetsProvisionedToAccountHandler } from '../routes'

export const xAmzTargetSwbExternalServiceListPermissionSetsProvisionedToAccountHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount',
    postXAmzTargetSWBExternalServiceListPermissionSetsProvisionedToAccountHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
