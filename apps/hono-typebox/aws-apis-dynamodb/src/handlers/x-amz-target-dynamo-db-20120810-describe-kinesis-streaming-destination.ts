import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DescribeKinesisStreamingDestinationInputSchema } from '../components'

export const xAmzTargetDynamoDb20120810DescribeKinesisStreamingDestinationHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination',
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
      'x-amz-target': Type.Literal('DynamoDB_20120810.DescribeKinesisStreamingDestination'),
    }),
  ),
  tbValidator('json', DescribeKinesisStreamingDestinationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
