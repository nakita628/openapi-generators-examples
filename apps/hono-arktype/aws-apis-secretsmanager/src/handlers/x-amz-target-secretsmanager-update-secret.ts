import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateSecretRequestSchema } from '../components'

export const xAmzTargetSecretsmanagerUpdateSecretHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.UpdateSecret',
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
      'x-amz-target': "'secretsmanager.UpdateSecret'",
    }),
  ),
  sValidator('json', UpdateSecretRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
