import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartTriggerRequestSchema } from '../components'

export const xAmzTargetAwsGlueStartTriggerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartTrigger',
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
      'x-amz-target': "'AWSGlue.StartTrigger'",
    }),
  ),
  sValidator('json', StartTriggerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
