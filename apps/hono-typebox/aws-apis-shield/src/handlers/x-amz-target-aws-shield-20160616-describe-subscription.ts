import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DescribeSubscriptionRequestSchema } from '../components'

export const xAmzTargetAwsShield20160616DescribeSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DescribeSubscription',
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
      'x-amz-target': Type.Literal('AWSShield_20160616.DescribeSubscription'),
    }),
  ),
  tbValidator('json', DescribeSubscriptionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
