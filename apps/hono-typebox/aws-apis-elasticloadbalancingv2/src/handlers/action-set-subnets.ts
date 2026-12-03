import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SubnetIdSchema, SubnetMappingSchema } from '../components'

export const actionSetSubnetsHandler = new Hono()
  .get(
    '/#Action=SetSubnets',
    tbValidator(
      'query',
      Type.Object({
        LoadBalancerArn: Type.String(),
        Subnets: Type.Optional(Type.Array(SubnetIdSchema)),
        SubnetMappings: Type.Optional(Type.Array(SubnetMappingSchema)),
        IpAddressType: Type.Optional(Type.Union([Type.Literal('ipv4'), Type.Literal('dualstack')])),
        Action: Type.Literal('SetSubnets'),
        Version: Type.Literal('2015-12-01'),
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
    '/#Action=SetSubnets',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('SetSubnets'), Version: Type.Literal('2015-12-01') }),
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
