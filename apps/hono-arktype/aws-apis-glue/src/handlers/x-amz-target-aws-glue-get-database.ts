import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetDatabaseRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDatabase',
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
      'x-amz-target': "'AWSGlue.GetDatabase'",
    }),
  ),
  sValidator('json', GetDatabaseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
