import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  SecurityGroupIdSchema,
  SubnetIdSchema,
  RouteTableIdSchema,
  DnsRecordIpTypeSchema,
} from '../components'

export const actionModifyVpcEndpointHandler = new Hono()
  .get(
    '/#Action=ModifyVpcEndpoint',
    sValidator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        VpcEndpointId: z.string(),
        ResetPolicy: z.stringbool().exactOptional(),
        PolicyDocument: z.string().exactOptional(),
        AddRouteTableId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(RouteTableIdSchema, z.any())),
          )
          .exactOptional(),
        RemoveRouteTableId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(RouteTableIdSchema, z.any())),
          )
          .exactOptional(),
        AddSubnetId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(SubnetIdSchema, z.any())),
          )
          .exactOptional(),
        RemoveSubnetId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(SubnetIdSchema, z.any())),
          )
          .exactOptional(),
        AddSecurityGroupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(SecurityGroupIdSchema, z.any())),
          )
          .exactOptional(),
        RemoveSecurityGroupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(SecurityGroupIdSchema, z.any())),
          )
          .exactOptional(),
        IpAddressType: z.enum(['ipv4', 'dualstack', 'ipv6']).exactOptional(),
        DnsOptions: z
          .object({
            DnsRecordIpType: z
              .intersection(
                DnsRecordIpTypeSchema,
                z.any().meta({ description: 'The DNS records created for the endpoint.' }),
              )
              .exactOptional(),
            PrivateDnsOnlyForInboundResolverEndpoint: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether to enable private DNS only for inbound endpoints. This option is available only for services that support both gateway and interface endpoints. It routes traffic that originates from the VPC to the gateway endpoint and traffic that originates from on-premises to the interface endpoint.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the DNS options for an endpoint.' })
          .exactOptional(),
        PrivateDnsEnabled: z.stringbool().exactOptional(),
        Action: z.literal('ModifyVpcEndpoint'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyVpcEndpoint',
    sValidator(
      'query',
      z.object({ Action: z.literal('ModifyVpcEndpoint'), Version: z.literal('2016-11-15') }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
