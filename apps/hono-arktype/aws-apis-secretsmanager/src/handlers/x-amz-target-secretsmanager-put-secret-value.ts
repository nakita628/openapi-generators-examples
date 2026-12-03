import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutSecretValueRequestSchema } from '../components'

export const xAmzTargetSecretsmanagerPutSecretValueHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.PutSecretValue',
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
      'x-amz-target': "'secretsmanager.PutSecretValue'",
    }),
  ),
  sValidator('json', PutSecretValueRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
