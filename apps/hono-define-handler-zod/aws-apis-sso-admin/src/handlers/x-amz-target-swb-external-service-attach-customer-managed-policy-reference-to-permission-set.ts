import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet',
    postXAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSetHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
