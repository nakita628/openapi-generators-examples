import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServiceListCustomerManagedPolicyReferencesInPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet',
    postXAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSetHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
