import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DescribeUserPoolRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceDescribeUserPoolHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool',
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
      'x-amz-target': Type.Literal('AWSCognitoIdentityProviderService.DescribeUserPool'),
    }),
  ),
  tbValidator('json', DescribeUserPoolRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
