import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceListPermissionSetProvisioningStatusHandler } from '../routes'

export const xAmzTargetSwbExternalServiceListPermissionSetProvisioningStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus',
    postXAmzTargetSWBExternalServiceListPermissionSetProvisioningStatusHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
