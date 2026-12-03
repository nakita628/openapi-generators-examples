import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        TransitGatewayId: z.string(),
        Description: z.string().exactOptional(),
        Options: z
          .object({
            AddTransitGatewayCidrBlocks: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(StringSchema, z.any())),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'Adds IPv4 or IPv6 CIDR blocks for the transit gateway. Must be a size /24 CIDR block or larger for IPv4, or a size /64 CIDR block or larger for IPv6.',
                  }),
              )
              .exactOptional(),
            RemoveTransitGatewayCidrBlocks: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(StringSchema, z.any())),
                ),
                z.any().meta({ description: 'Removes CIDR blocks for the transit gateway.' }),
              )
              .exactOptional(),
            VpnEcmpSupport: z
              .intersection(
                VpnEcmpSupportValueSchema,
                z
                  .any()
                  .meta({
                    description: 'Enable or disable Equal Cost Multipath Protocol support.',
                  }),
              )
              .exactOptional(),
            DnsSupport: z
              .intersection(
                DnsSupportValueSchema,
                z.any().meta({ description: 'Enable or disable DNS support.' }),
              )
              .exactOptional(),
            AutoAcceptSharedAttachments: z
              .intersection(
                AutoAcceptSharedAttachmentsValueSchema,
                z
                  .any()
                  .meta({
                    description: 'Enable or disable automatic acceptance of attachment requests.',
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
                      'Enable or disable automatic association with the default association route table.',
                  }),
              )
              .exactOptional(),
            AssociationDefaultRouteTableId: z
              .intersection(
                TransitGatewayRouteTableIdSchema,
                z.any().meta({ description: 'The ID of the default association route table.' }),
              )
              .exactOptional(),
            DefaultRouteTablePropagation: z
              .intersection(
                DefaultRouteTablePropagationValueSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Enable or disable automatic propagation of routes to the default propagation route table.',
                  }),
              )
              .exactOptional(),
            PropagationDefaultRouteTableId: z
              .intersection(
                TransitGatewayRouteTableIdSchema,
                z.any().meta({ description: 'The ID of the default propagation route table.' }),
              )
              .exactOptional(),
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
                      '<p>A private Autonomous System Number (ASN) for the Amazon side of a BGP session. The range is 64512 to 65534 for 16-bit ASNs and 4200000000 to 4294967294 for 32-bit ASNs.</p> <p>The modify ASN operation is not allowed on a transit gateway with active BGP sessions. You must first delete all transit gateway attachments that have BGP configured prior to modifying the ASN on the transit gateway.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The transit gateway options.' })
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ModifyTransitGateway'),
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
      z.object({ Action: z.literal('ModifyTransitGateway'), Version: z.literal('2016-11-15') }),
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
