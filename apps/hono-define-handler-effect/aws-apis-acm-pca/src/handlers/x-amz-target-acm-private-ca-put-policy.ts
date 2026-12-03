import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCAPutPolicyHandler } from '../routes'

export const xAmzTargetAcmPrivateCaPutPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.PutPolicy',
  postXAmzTargetACMPrivateCAPutPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
