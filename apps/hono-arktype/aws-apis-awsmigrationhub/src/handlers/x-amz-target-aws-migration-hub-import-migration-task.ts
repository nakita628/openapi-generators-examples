import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImportMigrationTaskRequestSchema } from '../components'

export const xAmzTargetAwsMigrationHubImportMigrationTaskHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.ImportMigrationTask',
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
      'x-amz-target': "'AWSMigrationHub.ImportMigrationTask'",
    }),
  ),
  sValidator('json', ImportMigrationTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
