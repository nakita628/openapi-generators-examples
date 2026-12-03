import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisableRuleRequestSchema } from '../components'

export const xAmzTargetAwsEventsDisableRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DisableRule',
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
      'x-amz-target': "'AWSEvents.DisableRule'",
    }),
  ),
  sValidator('json', DisableRuleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
