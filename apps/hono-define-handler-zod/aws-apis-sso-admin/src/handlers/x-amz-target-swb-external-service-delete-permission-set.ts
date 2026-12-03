import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceDeletePermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServiceDeletePermissionSetHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.DeletePermissionSet',
  postXAmzTargetSWBExternalServiceDeletePermissionSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
