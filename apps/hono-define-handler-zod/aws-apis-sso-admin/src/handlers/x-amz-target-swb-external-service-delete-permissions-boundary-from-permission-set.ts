import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServiceDeletePermissionsBoundaryFromPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet',
    postXAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSetHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
