import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateProgressUpdateStreamRequestSchema } from '../components'

export const xAmzTargetAwsMigrationHubCreateProgressUpdateStreamHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream',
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
      'x-amz-target': "'AWSMigrationHub.CreateProgressUpdateStream'",
    }),
  ),
  sValidator('json', CreateProgressUpdateStreamRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
