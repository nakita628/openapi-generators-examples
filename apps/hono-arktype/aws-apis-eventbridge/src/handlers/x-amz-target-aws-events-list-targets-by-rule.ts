import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListTargetsByRuleRequestSchema } from '../components'

export const xAmzTargetAwsEventsListTargetsByRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListTargetsByRule',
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
      'x-amz-target': "'AWSEvents.ListTargetsByRule'",
    }),
  ),
  sValidator('json', ListTargetsByRuleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
