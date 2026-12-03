import { Hono } from 'hono'
import { postXAmzTargetCertificateManagerDescribeCertificateHandler } from '../routes'

export const xAmzTargetCertificateManagerDescribeCertificateHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.DescribeCertificate',
  postXAmzTargetCertificateManagerDescribeCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
