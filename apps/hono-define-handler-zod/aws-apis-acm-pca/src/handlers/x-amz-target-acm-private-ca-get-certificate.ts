import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCAGetCertificateHandler } from '../routes'

export const xAmzTargetAcmPrivateCaGetCertificateHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.GetCertificate',
  postXAmzTargetACMPrivateCAGetCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
