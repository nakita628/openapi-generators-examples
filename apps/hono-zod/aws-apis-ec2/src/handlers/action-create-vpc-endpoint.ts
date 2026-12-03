import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  SecurityGroupIdSchema,
  SubnetIdSchema,
  TagSchema,
  RouteTableIdSchema,
  DnsRecordIpTypeSchema,
  ResourceTypeSchema,
} from '../components'

export const actionCreateVpcEndpointHandler = new Hono()
  .get(
    '/#Action=CreateVpcEndpoint',
    sValidator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        VpcEndpointType: z.enum(['Interface', 'Gateway', 'GatewayLoadBalancer']).exactOptional(),
        VpcId: z.string(),
        ServiceName: z.string(),
        PolicyDocument: z.string().exactOptional(),
        RouteTableId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(RouteTableIdSchema, z.any())),
          )
          .exactOptional(),
        SubnetId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(SubnetIdSchema, z.any())),
          )
          .exactOptional(),
        SecurityGroupId: z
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
        ClientToken: z.string().exactOptional(),
        PrivateDnsEnabled: z.stringbool().exactOptional(),
        TagSpecification: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    ResourceType: z
                      .intersection(
                        ResourceTypeSchema,
                        z.any().meta({ description: 'The type of resource to tag on creation.' }),
                      )
                      .exactOptional(),
                    Tags: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(TagSchema, z.any())),
                        ),
                        z.any().meta({ description: 'The tags to apply to the resource.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        Action: z.literal('CreateVpcEndpoint'),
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
    '/#Action=CreateVpcEndpoint',
    sValidator(
      'query',
      z.object({ Action: z.literal('CreateVpcEndpoint'), Version: z.literal('2016-11-15') }),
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
