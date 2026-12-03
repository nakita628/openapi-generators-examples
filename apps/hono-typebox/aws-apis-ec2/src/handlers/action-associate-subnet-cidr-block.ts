import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionAssociateSubnetCidrBlockHandler = new Hono()
  .get(
    '/#Action=AssociateSubnetCidrBlock',
    tbValidator(
      'query',
      Type.Object({
        Ipv6CidrBlock: Type.String(),
        SubnetId: Type.String(),
        Action: Type.Literal('AssociateSubnetCidrBlock'),
        Version: Type.Literal('2016-11-15'),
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
    '/#Action=AssociateSubnetCidrBlock',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('AssociateSubnetCidrBlock'),
        Version: Type.Literal('2016-11-15'),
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
