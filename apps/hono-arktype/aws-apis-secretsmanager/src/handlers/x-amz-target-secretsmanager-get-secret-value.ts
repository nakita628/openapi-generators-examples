import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetSecretValueRequestSchema } from '../components'

export const xAmzTargetSecretsmanagerGetSecretValueHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.GetSecretValue',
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
      'x-amz-target': "'secretsmanager.GetSecretValue'",
    }),
  ),
  sValidator('json', GetSecretValueRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
