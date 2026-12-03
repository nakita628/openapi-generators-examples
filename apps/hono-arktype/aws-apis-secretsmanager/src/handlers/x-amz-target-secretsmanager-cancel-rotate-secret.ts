import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CancelRotateSecretRequestSchema } from '../components'

export const xAmzTargetSecretsmanagerCancelRotateSecretHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.CancelRotateSecret',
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
      'x-amz-target': "'secretsmanager.CancelRotateSecret'",
    }),
  ),
  sValidator('json', CancelRotateSecretRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
