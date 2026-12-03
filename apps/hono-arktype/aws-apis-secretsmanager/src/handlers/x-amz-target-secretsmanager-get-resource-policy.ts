import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetResourcePolicyRequestSchema } from '../components'

export const xAmzTargetSecretsmanagerGetResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.GetResourcePolicy',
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
      'x-amz-target': "'secretsmanager.GetResourcePolicy'",
    }),
  ),
  sValidator('json', GetResourcePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
