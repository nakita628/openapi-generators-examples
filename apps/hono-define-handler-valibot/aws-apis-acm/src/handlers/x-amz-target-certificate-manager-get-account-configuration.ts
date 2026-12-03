import { Hono } from 'hono'
import { postXAmzTargetCertificateManagerGetAccountConfigurationHandler } from '../routes'

export const xAmzTargetCertificateManagerGetAccountConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.GetAccountConfiguration',
  postXAmzTargetCertificateManagerGetAccountConfigurationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
