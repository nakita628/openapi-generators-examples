import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServiceAttachManagedPolicyToPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet',
    postXAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSetHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
