import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServiceGetInlinePolicyForPermissionSetHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet',
  postXAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
