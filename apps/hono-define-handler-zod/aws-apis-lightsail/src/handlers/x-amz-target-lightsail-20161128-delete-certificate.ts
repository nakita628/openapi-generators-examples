import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteCertificateHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteCertificateHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteCertificate',
  postXAmzTargetLightsail20161128DeleteCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
