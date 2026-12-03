import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ResendValidationEmailRequestSchema } from '../components'

export const xAmzTargetCertificateManagerResendValidationEmailHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.ResendValidationEmail',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CertificateManager.ResendValidationEmail'",
    }),
  ),
  sValidator('json', ResendValidationEmailRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
