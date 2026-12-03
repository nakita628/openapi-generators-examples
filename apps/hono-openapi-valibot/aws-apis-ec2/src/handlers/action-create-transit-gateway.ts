import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        Description: v.optional(v.string()),
        Options: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AmazonSideAsn: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'A private Autonomous System Number (ASN) for the Amazon side of a BGP session. The range is 64512 to 65534 for 16-bit ASNs and 4200000000 to 4294967294 for 32-bit ASNs. The default is <code>64512</code>.',
                    ),
                  ),
                ]),
                AutoAcceptSharedAttachments: v.intersect([
                  AutoAcceptSharedAttachmentsValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enable or disable automatic acceptance of attachment requests. Disabled by default.',
                    ),
                  ),
                ]),
                DefaultRouteTableAssociation: v.intersect([
                  DefaultRouteTableAssociationValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enable or disable automatic association with the default association route table. Enabled by default.',
                    ),
                  ),
                ]),
                DefaultRouteTablePropagation: v.intersect([
                  DefaultRouteTablePropagationValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enable or disable automatic propagation of routes to the default propagation route table. Enabled by default.',
                    ),
                  ),
                ]),
                VpnEcmpSupport: v.intersect([
                  VpnEcmpSupportValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enable or disable Equal Cost Multipath Protocol support. Enabled by default.',
                    ),
                  ),
                ]),
                DnsSupport: v.intersect([
                  DnsSupportValueSchema,
                  v.pipe(
                    v.any(),
                    v.description('Enable or disable DNS support. Enabled by default.'),
                  ),
                ]),
                MulticastSupport: v.intersect([
                  MulticastSupportValueSchema,
                  v.pipe(
                    v.any(),
                    v.description('Indicates whether multicast is enabled on the transit gateway'),
                  ),
                ]),
                TransitGatewayCidrBlocks: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'One or more IPv4 or IPv6 CIDR blocks for the transit gateway. Must be a size /24 CIDR block or larger for IPv4, or a size /64 CIDR block or larger for IPv6.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes the options for a transit gateway.'),
          ),
        ),
        TagSpecification: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      ResourceType: v.intersect([
                        ResourceTypeSchema,
                        v.pipe(v.any(), v.description('The type of resource to tag on creation.')),
                      ]),
                      Tags: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.intersect([TagSchema, v.any()])),
                        ),
                        v.pipe(v.any(), v.description('The tags to apply to the resource.')),
                      ]),
                    }),
                  ),
                  v.description(
                    "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  ),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('CreateTransitGateway'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({ Action: v.literal('CreateTransitGateway'), Version: v.literal('2016-11-15') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
