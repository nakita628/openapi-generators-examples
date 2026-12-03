import { Hono } from 'hono'
import { postXAmzTargetCertificateManagerListCertificatesHandler } from '../routes'

export const xAmzTargetCertificateManagerListCertificatesHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.ListCertificates',
  postXAmzTargetCertificateManagerListCertificatesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
