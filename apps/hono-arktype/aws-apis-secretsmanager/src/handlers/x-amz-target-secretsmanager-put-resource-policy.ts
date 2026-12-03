import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutResourcePolicyRequestSchema } from '../components'

export const xAmzTargetSecretsmanagerPutResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.PutResourcePolicy',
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
      'x-amz-target': "'secretsmanager.PutResourcePolicy'",
    }),
  ),
  sValidator('json', PutResourcePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
