import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  StringSchema,
  AutoAcceptSharedAttachmentsValueSchema,
  DefaultRouteTableAssociationValueSchema,
  DefaultRouteTablePropagationValueSchema,
  VpnEcmpSupportValueSchema,
  DnsSupportValueSchema,
  TransitGatewayRouteTableIdSchema,
  ModifyTransitGatewayResultSchema,
} from '../components'

export const actionModifyTransitGatewayHandler = new Hono()
  .get(
    '/#Action=ModifyTransitGateway',
    describeRoute({
      operationId: 'GET_ModifyTransitGateway',
      description:
        'Modifies the specified transit gateway. When you modify a transit gateway, the modified options are applied to new transit gateway attachments only. Your existing transit gateway attachments are not modified.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyTransitGatewayResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        TransitGatewayId: v.string(),
        Description: v.optional(v.string()),
        Options: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AddTransitGatewayCidrBlocks: v.intersect([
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
                      'Adds IPv4 or IPv6 CIDR blocks for the transit gateway. Must be a size /24 CIDR block or larger for IPv4, or a size /64 CIDR block or larger for IPv6.',
                    ),
                  ),
                ]),
                RemoveTransitGatewayCidrBlocks: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('Removes CIDR blocks for the transit gateway.')),
                ]),
                VpnEcmpSupport: v.intersect([
                  VpnEcmpSupportValueSchema,
                  v.pipe(
                    v.any(),
                    v.description('Enable or disable Equal Cost Multipath Protocol support.'),
                  ),
                ]),
                DnsSupport: v.intersect([
                  DnsSupportValueSchema,
                  v.pipe(v.any(), v.description('Enable or disable DNS support.')),
                ]),
                AutoAcceptSharedAttachments: v.intersect([
                  AutoAcceptSharedAttachmentsValueSchema,
                  v.pipe(
                    v.any(),
                    v.description('Enable or disable automatic acceptance of attachment requests.'),
                  ),
                ]),
                DefaultRouteTableAssociation: v.intersect([
                  DefaultRouteTableAssociationValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enable or disable automatic association with the default association route table.',
                    ),
                  ),
                ]),
                AssociationDefaultRouteTableId: v.intersect([
                  TransitGatewayRouteTableIdSchema,
                  v.pipe(v.any(), v.description('The ID of the default association route table.')),
                ]),
                DefaultRouteTablePropagation: v.intersect([
                  DefaultRouteTablePropagationValueSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enable or disable automatic propagation of routes to the default propagation route table.',
                    ),
                  ),
                ]),
                PropagationDefaultRouteTableId: v.intersect([
                  TransitGatewayRouteTableIdSchema,
                  v.pipe(v.any(), v.description('The ID of the default propagation route table.')),
                ]),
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
                      '<p>A private Autonomous System Number (ASN) for the Amazon side of a BGP session. The range is 64512 to 65534 for 16-bit ASNs and 4200000000 to 4294967294 for 32-bit ASNs.</p> <p>The modify ASN operation is not allowed on a transit gateway with active BGP sessions. You must first delete all transit gateway attachments that have BGP configured prior to modifying the ASN on the transit gateway.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The transit gateway options.'),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('ModifyTransitGateway'),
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
    '/#Action=ModifyTransitGateway',
    describeRoute({
      operationId: 'POST_ModifyTransitGateway',
      description:
        'Modifies the specified transit gateway. When you modify a transit gateway, the modified options are applied to new transit gateway attachments only. Your existing transit gateway attachments are not modified.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyTransitGatewayResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ModifyTransitGateway'), Version: v.literal('2016-11-15') }),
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
