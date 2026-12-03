import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionRevokeClusterSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=RevokeClusterSecurityGroupIngress',
    tbValidator(
      'query',
      Type.Object({
        ClusterSecurityGroupName: Type.String({ maxLength: 2147483647 }),
        CIDRIP: Type.Optional(Type.String({ maxLength: 2147483647 })),
        EC2SecurityGroupName: Type.Optional(Type.String({ maxLength: 2147483647 })),
        EC2SecurityGroupOwnerId: Type.Optional(Type.String({ maxLength: 2147483647 })),
        Action: Type.Literal('RevokeClusterSecurityGroupIngress'),
        Version: Type.Literal('2012-12-01'),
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
    '/#Action=RevokeClusterSecurityGroupIngress',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('RevokeClusterSecurityGroupIngress'),
        Version: Type.Literal('2012-12-01'),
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
