import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribePartnerEventSourceRequestSchema } from '../components'

export const xAmzTargetAwsEventsDescribePartnerEventSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribePartnerEventSource',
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
      'x-amz-target': "'AWSEvents.DescribePartnerEventSource'",
    }),
  ),
  sValidator('json', DescribePartnerEventSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
