import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSetHandler } from '../routes'

export const xAmzTargetSwbExternalServiceDeleteInlinePolicyFromPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet',
    postXAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSetHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
