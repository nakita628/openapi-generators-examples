import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DescribeAttackRequestSchema } from '../components'

export const xAmzTargetAwsShield20160616DescribeAttackHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DescribeAttack',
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
      'x-amz-target': Type.Literal('AWSShield_20160616.DescribeAttack'),
    }),
  ),
  tbValidator('json', DescribeAttackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
