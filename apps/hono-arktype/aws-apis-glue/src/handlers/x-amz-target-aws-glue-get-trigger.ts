import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetTriggerRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetTriggerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetTrigger',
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
      'x-amz-target': "'AWSGlue.GetTrigger'",
    }),
  ),
  sValidator('json', GetTriggerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
