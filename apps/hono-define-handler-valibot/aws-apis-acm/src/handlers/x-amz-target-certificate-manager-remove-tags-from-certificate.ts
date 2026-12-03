import { Hono } from 'hono'
import { postXAmzTargetCertificateManagerRemoveTagsFromCertificateHandler } from '../routes'

export const xAmzTargetCertificateManagerRemoveTagsFromCertificateHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate',
  postXAmzTargetCertificateManagerRemoveTagsFromCertificateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
