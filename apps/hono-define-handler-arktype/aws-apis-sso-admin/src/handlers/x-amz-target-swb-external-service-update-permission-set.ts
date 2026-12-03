import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceUpdatePermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServiceUpdatePermissionSetHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.UpdatePermissionSet',
  postXAmzTargetSWBExternalServiceUpdatePermissionSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
