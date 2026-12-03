import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutPolicyRequestSchema } from '../components'

export const xAmzTargetAcmPrivateCaPutPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.PutPolicy',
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
      'x-amz-target': "'ACMPrivateCA.PutPolicy'",
    }),
  ),
  sValidator('json', PutPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
