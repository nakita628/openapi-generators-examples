import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeRuleRequestSchema } from '../components'

export const xAmzTargetAwsEventsDescribeRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribeRule',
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
      'x-amz-target': "'AWSEvents.DescribeRule'",
    }),
  ),
  sValidator('json', DescribeRuleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
