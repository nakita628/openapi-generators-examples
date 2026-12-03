import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetSchemaInputSchema } from '../components'

export const xAmzTargetAwsGlueGetSchemaHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetSchema',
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
      'x-amz-target': "'AWSGlue.GetSchema'",
    }),
  ),
  sValidator('json', GetSchemaInputSchema),
  (c) => { throw new Error('Not implemented') },
)
