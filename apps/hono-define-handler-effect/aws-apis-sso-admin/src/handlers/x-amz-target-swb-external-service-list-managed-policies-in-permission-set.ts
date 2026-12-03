import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServiceListManagedPoliciesInPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet',
    postXAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSetHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
