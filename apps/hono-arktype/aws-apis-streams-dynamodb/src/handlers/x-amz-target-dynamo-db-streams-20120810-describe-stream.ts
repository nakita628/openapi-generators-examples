import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeStreamInputSchema } from '../components'

export const xAmzTargetDynamoDbStreams20120810DescribeStreamHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream',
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
      'x-amz-target': "'DynamoDBStreams_20120810.DescribeStream'",
    }),
  ),
  sValidator('json', DescribeStreamInputSchema),
  (c) => { throw new Error('Not implemented') },
)
