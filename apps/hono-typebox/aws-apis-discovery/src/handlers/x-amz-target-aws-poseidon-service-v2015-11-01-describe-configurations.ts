import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DescribeConfigurationsRequestSchema } from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101DescribeConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations',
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
      'x-amz-target': Type.Literal('AWSPoseidonService_V2015_11_01.DescribeConfigurations'),
    }),
  ),
  tbValidator('json', DescribeConfigurationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
