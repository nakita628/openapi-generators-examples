import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PutAccountConfigurationRequestSchema } from '../components'

export const xAmzTargetCertificateManagerPutAccountConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.PutAccountConfiguration',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CertificateManager.PutAccountConfiguration'),
    }),
  ),
  sValidator('json', PutAccountConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
