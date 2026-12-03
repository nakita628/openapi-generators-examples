import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCARevokeCertificateHandler } from '../routes'

export const xAmzTargetAcmPrivateCaRevokeCertificateHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.RevokeCertificate',
  postXAmzTargetACMPrivateCARevokeCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
