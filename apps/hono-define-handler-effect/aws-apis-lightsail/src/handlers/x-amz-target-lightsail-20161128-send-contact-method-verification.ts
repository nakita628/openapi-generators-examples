import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128SendContactMethodVerificationHandler } from '../routes'

export const xAmzTargetLightsail20161128SendContactMethodVerificationHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification',
  postXAmzTargetLightsail20161128SendContactMethodVerificationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
