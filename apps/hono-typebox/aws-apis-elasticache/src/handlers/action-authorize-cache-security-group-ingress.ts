import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionAuthorizeCacheSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=AuthorizeCacheSecurityGroupIngress',
    tbValidator(
      'query',
      Type.Object({
        CacheSecurityGroupName: Type.String(),
        EC2SecurityGroupName: Type.String(),
        EC2SecurityGroupOwnerId: Type.String(),
        Action: Type.Literal('AuthorizeCacheSecurityGroupIngress'),
        Version: Type.Literal('2015-02-02'),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=AuthorizeCacheSecurityGroupIngress',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('AuthorizeCacheSecurityGroupIngress'),
        Version: Type.Literal('2015-02-02'),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
