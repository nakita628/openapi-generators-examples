import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeServicesRequestSchema } from '../components'

export const xAmzTargetAwsSupport20130415DescribeServicesHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.DescribeServices',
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
      'x-amz-target': "'AWSSupport_20130415.DescribeServices'",
    }),
  ),
  sValidator('json', DescribeServicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
