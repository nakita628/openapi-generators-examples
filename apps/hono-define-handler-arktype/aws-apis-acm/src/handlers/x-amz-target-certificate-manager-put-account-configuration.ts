import { Hono } from 'hono'
import { postXAmzTargetCertificateManagerPutAccountConfigurationHandler } from '../routes'

export const xAmzTargetCertificateManagerPutAccountConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.PutAccountConfiguration',
  postXAmzTargetCertificateManagerPutAccountConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
