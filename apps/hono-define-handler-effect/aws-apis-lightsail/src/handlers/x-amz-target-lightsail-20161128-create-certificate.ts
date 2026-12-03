import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateCertificateHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateCertificateHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateCertificate',
  postXAmzTargetLightsail20161128CreateCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
