import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListIdentityPoolsInputSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityServiceListIdentityPoolsHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools',
  tbValidator(
    'query',
    Type.Object({
      MaxResults: Type.Optional(Type.String()),
      NextToken: Type.Optional(Type.String()),
    }),
  ),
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
      'x-amz-target': Type.Literal('AWSCognitoIdentityService.ListIdentityPools'),
    }),
  ),
  tbValidator('json', ListIdentityPoolsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
