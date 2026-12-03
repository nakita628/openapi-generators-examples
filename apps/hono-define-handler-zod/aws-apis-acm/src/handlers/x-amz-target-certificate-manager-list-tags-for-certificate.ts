import { Hono } from 'hono'
import { postXAmzTargetCertificateManagerListTagsForCertificateHandler } from '../routes'

export const xAmzTargetCertificateManagerListTagsForCertificateHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.ListTagsForCertificate',
  postXAmzTargetCertificateManagerListTagsForCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
