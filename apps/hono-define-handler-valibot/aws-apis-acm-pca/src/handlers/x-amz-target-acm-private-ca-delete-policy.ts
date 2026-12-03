import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCADeletePolicyHandler } from '../routes'

export const xAmzTargetAcmPrivateCaDeletePolicyHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.DeletePolicy',
  postXAmzTargetACMPrivateCADeletePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
