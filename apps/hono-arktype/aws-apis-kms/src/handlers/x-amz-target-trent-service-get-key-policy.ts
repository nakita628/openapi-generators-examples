import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetKeyPolicyRequestSchema } from '../components'

export const xAmzTargetTrentServiceGetKeyPolicyHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.GetKeyPolicy',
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
      'x-amz-target': "'TrentService.GetKeyPolicy'",
    }),
  ),
  sValidator('json', GetKeyPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
