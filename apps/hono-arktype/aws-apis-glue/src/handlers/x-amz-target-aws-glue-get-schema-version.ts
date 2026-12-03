import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetSchemaVersionInputSchema } from '../components'

export const xAmzTargetAwsGlueGetSchemaVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetSchemaVersion',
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
      'x-amz-target': "'AWSGlue.GetSchemaVersion'",
    }),
  ),
  sValidator('json', GetSchemaVersionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
