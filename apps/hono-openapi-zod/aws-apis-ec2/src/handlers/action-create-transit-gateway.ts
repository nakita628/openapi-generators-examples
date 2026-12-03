import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  TagSchema,
  CreateTransitGatewayResultSchema,
  AutoAcceptSharedAttachmentsValueSchema,
  DefaultRouteTableAssociationValueSchema,
  DefaultRouteTablePropagationValueSchema,
  VpnEcmpSupportValueSchema,
  DnsSupportValueSchema,
  MulticastSupportValueSchema,
  ResourceTypeSchema,
} from '../components'

export const actionCreateTransitGatewayHandler = new Hono()
  .get(
    '/#Action=CreateTransitGateway',
    describeRoute({
      operationId: 'GET_CreateTransitGateway',
      description:
        '<p>Creates a transit gateway.</p> <p>You can use a transit gateway to interconnect your virtual private clouds (VPC) and on-premises networks. After the transit gateway enters the <code>available</code> state, you can attach your VPCs and VPN connections to the transit gateway.</p> <p>To attach your VPCs, use <a>CreateTransitGatewayVpcAttachment</a>.</p> <p>To attach a VPN connection, use <a>CreateCustomerGateway</a> to create a customer gateway and specify the ID of the customer gateway and the ID of the transit gateway in a call to <a>CreateVpnConnection</a>.</p> <p>When you create a transit gateway, we create a default transit gateway route table and use it as the default association route table and the default propagation route table. You can use <a>CreateTransitGatewayRouteTable</a> to create additional transit gateway route tables. If you disable automatic route propagation, we do not create a default transit gateway route table. You can use <a>EnableTransitGatewayRouteTablePropagation</a> to propagate routes from a resource attachment to a transit gateway route table. If you disable automatic associations, you can use <a>AssociateTransitGatewayRouteTable</a> to associate a resource attachment with a transit gateway route table.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateTransitGatewayResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Description: z.string().exactOptional(),
        Options: z
          .object({
            AmazonSideAsn: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'A private Autonomous System Number (ASN) for the Amazon side of a BGP session. The range is 64512 to 65534 for 16-bit ASNs and 4200000000 to 4294967294 for 32-bit ASNs. The default is <code>64512</code>.',
                  }),
              )
              .exactOptional(),
            AutoAcceptSharedAttachments: z
              .intersection(
                AutoAcceptSharedAttachmentsValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Enable or disable automatic acceptance of attachment requests. Disabled by default.',
                  }),
              )
              .exactOptional(),
            DefaultRouteTableAssociation: z
              .intersection(
                DefaultRouteTableAssociationValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Enable or disable automatic association with the default association route table. Enabled by default.',
                  }),
              )
              .exactOptional(),
            DefaultRouteTablePropagation: z
              .intersection(
                DefaultRouteTablePropagationValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Enable or disable automatic propagation of routes to the default propagation route table. Enabled by default.',
                  }),
              )
              .exactOptional(),
            VpnEcmpSupport: z
              .intersection(
                VpnEcmpSupportValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Enable or disable Equal Cost Multipath Protocol support. Enabled by default.',
                  }),
              )
              .exactOptional(),
            DnsSupport: z
              .intersection(
                DnsSupportValueSchema,
                z.any().meta({ description: 'Enable or disable DNS support. Enabled by default.' }),
              )
              .exactOptional(),
            MulticastSupport: z
              .intersection(
                MulticastSupportValueSchema,
                z
                  .any()
                  .meta({
                    description: 'Indicates whether multicast is enabled on the transit gateway',
                  }),
              )
              .exactOptional(),
            TransitGatewayCidrBlocks: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(StringSchema, z.any())),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'One or more IPv4 or IPv6 CIDR blocks for the transit gateway. Must be a size /24 CIDR block or larger for IPv4, or a size /64 CIDR block or larger for IPv6.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the options for a transit gateway.' })
          .exactOptional(),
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
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('CreateTransitGateway'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
    '/#Action=CreateTransitGateway',
    describeRoute({
      operationId: 'POST_CreateTransitGateway',
      description:
        '<p>Creates a transit gateway.</p> <p>You can use a transit gateway to interconnect your virtual private clouds (VPC) and on-premises networks. After the transit gateway enters the <code>available</code> state, you can attach your VPCs and VPN connections to the transit gateway.</p> <p>To attach your VPCs, use <a>CreateTransitGatewayVpcAttachment</a>.</p> <p>To attach a VPN connection, use <a>CreateCustomerGateway</a> to create a customer gateway and specify the ID of the customer gateway and the ID of the transit gateway in a call to <a>CreateVpnConnection</a>.</p> <p>When you create a transit gateway, we create a default transit gateway route table and use it as the default association route table and the default propagation route table. You can use <a>CreateTransitGatewayRouteTable</a> to create additional transit gateway route tables. If you disable automatic route propagation, we do not create a default transit gateway route table. You can use <a>EnableTransitGatewayRouteTablePropagation</a> to propagate routes from a resource attachment to a transit gateway route table. If you disable automatic associations, you can use <a>AssociateTransitGatewayRouteTable</a> to associate a resource attachment with a transit gateway route table.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateTransitGatewayResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateTransitGateway'), Version: z.literal('2016-11-15') }),
    ),
    validator(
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
