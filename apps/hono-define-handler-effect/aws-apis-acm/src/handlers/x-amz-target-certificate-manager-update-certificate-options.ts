import { Hono } from 'hono'
import { postXAmzTargetCertificateManagerUpdateCertificateOptionsHandler } from '../routes'

export const xAmzTargetCertificateManagerUpdateCertificateOptionsHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.UpdateCertificateOptions',
  postXAmzTargetCertificateManagerUpdateCertificateOptionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
