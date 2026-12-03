import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServicePutInlinePolicyToPermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServicePutInlinePolicyToPermissionSetHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet',
  postXAmzTargetSWBExternalServicePutInlinePolicyToPermissionSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
