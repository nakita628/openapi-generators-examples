import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeEndpointRequestSchema } from '../components'

export const xAmzTargetAwsEventsDescribeEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribeEndpoint',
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
      'x-amz-target': "'AWSEvents.DescribeEndpoint'",
    }),
  ),
  sValidator('json', DescribeEndpointRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
