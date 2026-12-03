import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServiceDetachManagedPolicyFromPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet',
    postXAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSetHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
