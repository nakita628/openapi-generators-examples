import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServicePutPermissionsBoundaryToPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet',
    postXAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSetHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
