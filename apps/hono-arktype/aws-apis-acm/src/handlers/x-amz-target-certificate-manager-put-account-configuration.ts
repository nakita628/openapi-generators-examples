import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutAccountConfigurationRequestSchema } from '../components'

export const xAmzTargetCertificateManagerPutAccountConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.PutAccountConfiguration',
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
      'x-amz-target': "'CertificateManager.PutAccountConfiguration'",
    }),
  ),
  sValidator('json', PutAccountConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
