import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServiceGetPermissionsBoundaryForPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet',
    postXAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSetHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
