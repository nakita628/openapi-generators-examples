import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TestEventPatternRequestSchema } from '../components'

export const xAmzTargetAwsEventsTestEventPatternHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.TestEventPattern',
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
      'x-amz-target': "'AWSEvents.TestEventPattern'",
    }),
  ),
  sValidator('json', TestEventPatternRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
