import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetCertificatesHandler } from '../routes'

export const xAmzTargetLightsail20161128GetCertificatesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetCertificates',
  postXAmzTargetLightsail20161128GetCertificatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
