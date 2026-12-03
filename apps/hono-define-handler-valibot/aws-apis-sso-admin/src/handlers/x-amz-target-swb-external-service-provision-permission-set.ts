import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceProvisionPermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServiceProvisionPermissionSetHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.ProvisionPermissionSet',
  postXAmzTargetSWBExternalServiceProvisionPermissionSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
