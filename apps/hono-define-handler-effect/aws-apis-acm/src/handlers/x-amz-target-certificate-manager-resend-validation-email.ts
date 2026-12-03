import { Hono } from 'hono'
import { postXAmzTargetCertificateManagerResendValidationEmailHandler } from '../routes'

export const xAmzTargetCertificateManagerResendValidationEmailHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.ResendValidationEmail',
  postXAmzTargetCertificateManagerResendValidationEmailHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
