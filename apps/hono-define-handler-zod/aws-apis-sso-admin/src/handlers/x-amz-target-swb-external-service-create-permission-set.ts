import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceCreatePermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServiceCreatePermissionSetHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.CreatePermissionSet',
  postXAmzTargetSWBExternalServiceCreatePermissionSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
