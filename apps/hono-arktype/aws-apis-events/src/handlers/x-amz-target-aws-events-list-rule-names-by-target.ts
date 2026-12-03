import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListRuleNamesByTargetRequestSchema } from '../components'

export const xAmzTargetAwsEventsListRuleNamesByTargetHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListRuleNamesByTarget',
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
      'x-amz-target': "'AWSEvents.ListRuleNamesByTarget'",
    }),
  ),
  sValidator('json', ListRuleNamesByTargetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
