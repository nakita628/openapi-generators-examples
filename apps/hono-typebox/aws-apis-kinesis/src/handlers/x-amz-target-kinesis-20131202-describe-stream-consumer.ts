import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DescribeStreamConsumerInputSchema } from '../components'

export const xAmzTargetKinesis20131202DescribeStreamConsumerHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer',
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
      'x-amz-target': Type.Literal('Kinesis_20131202.DescribeStreamConsumer'),
    }),
  ),
  tbValidator('json', DescribeStreamConsumerInputSchema),
  (c) => { throw new Error('Not implemented') },
)
