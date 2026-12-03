import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeConnectionRequestSchema } from '../components'

export const xAmzTargetAwsEventsDescribeConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribeConnection',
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
      'x-amz-target': "'AWSEvents.DescribeConnection'",
    }),
  ),
  sValidator('json', DescribeConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
