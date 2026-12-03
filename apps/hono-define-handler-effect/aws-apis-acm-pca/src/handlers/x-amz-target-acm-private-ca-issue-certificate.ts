import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCAIssueCertificateHandler } from '../routes'

export const xAmzTargetAcmPrivateCaIssueCertificateHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.IssueCertificate',
  postXAmzTargetACMPrivateCAIssueCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
