import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TagSchema,
  SubnetIdSchema,
  SubnetMappingSchema,
  SecurityGroupIdSchema,
} from '../components'

export const actionCreateLoadBalancerHandler = new Hono()
  .get(
    '/#Action=CreateLoadBalancer',
    tbValidator(
      'query',
      Type.Object({
        Name: Type.String(),
        Subnets: Type.Optional(Type.Array(SubnetIdSchema)),
        SubnetMappings: Type.Optional(Type.Array(SubnetMappingSchema)),
        SecurityGroups: Type.Optional(Type.Array(SecurityGroupIdSchema)),
        Scheme: Type.Optional(
          Type.Union([Type.Literal('internet-facing'), Type.Literal('internal')]),
        ),
        Tags: Type.Optional(Type.Array(TagSchema, { minItems: 1 })),
        Type: Type.Optional(
          Type.Union([
            Type.Literal('application'),
            Type.Literal('network'),
            Type.Literal('gateway'),
          ]),
        ),
        IpAddressType: Type.Optional(Type.Union([Type.Literal('ipv4'), Type.Literal('dualstack')])),
        CustomerOwnedIpv4Pool: Type.Optional(
          Type.String({ pattern: '^(ipv4pool-coip-)[a-zA-Z0-9]+$', maxLength: 256 }),
        ),
        Action: Type.Literal('CreateLoadBalancer'),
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
    '/#Action=CreateLoadBalancer',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateLoadBalancer'),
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
