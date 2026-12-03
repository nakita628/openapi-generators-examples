import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteSchemaVersionsInputSchema } from '../components'

export const xAmzTargetAwsGlueDeleteSchemaVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteSchemaVersions',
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
      'x-amz-target': "'AWSGlue.DeleteSchemaVersions'",
    }),
  ),
  sValidator('json', DeleteSchemaVersionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
