import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet',
    postXAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSetHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
