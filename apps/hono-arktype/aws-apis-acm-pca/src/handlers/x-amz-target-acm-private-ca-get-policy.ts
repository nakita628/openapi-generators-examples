import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetPolicyRequestSchema } from '../components'

export const xAmzTargetAcmPrivateCaGetPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.GetPolicy',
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
      'x-amz-target': "'ACMPrivateCA.GetPolicy'",
    }),
  ),
  sValidator('json', GetPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
