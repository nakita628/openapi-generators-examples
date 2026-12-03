import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DescribeStreamInputSchema } from '../components'

export const xAmzTargetDynamoDbStreams20120810DescribeStreamHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
      'x-amz-target': Type.Literal('DynamoDBStreams_20120810.DescribeStream'),
    }),
  ),
  tbValidator('json', DescribeStreamInputSchema),
  (c) => { throw new Error('Not implemented') },
)
