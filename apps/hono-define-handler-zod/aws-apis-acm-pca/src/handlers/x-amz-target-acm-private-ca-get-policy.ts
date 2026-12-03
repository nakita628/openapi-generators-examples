import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCAGetPolicyHandler } from '../routes'

export const xAmzTargetAcmPrivateCaGetPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.GetPolicy',
  postXAmzTargetACMPrivateCAGetPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
