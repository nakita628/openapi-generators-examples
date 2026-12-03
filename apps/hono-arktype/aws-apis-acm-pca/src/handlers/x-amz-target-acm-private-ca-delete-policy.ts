import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeletePolicyRequestSchema } from '../components'

export const xAmzTargetAcmPrivateCaDeletePolicyHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.DeletePolicy',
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
      'x-amz-target': "'ACMPrivateCA.DeletePolicy'",
    }),
  ),
  sValidator('json', DeletePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
