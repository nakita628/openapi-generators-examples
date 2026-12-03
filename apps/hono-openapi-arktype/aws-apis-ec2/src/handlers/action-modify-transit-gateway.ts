import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        TransitGatewayId: 'string',
        'Description?': 'string',
        'Options?': type({
          'AddTransitGatewayCidrBlocks?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(StringSchema).and('unknown')).array(),
            ),
          ).and(
            type('unknown').describe(
              'Adds IPv4 or IPv6 CIDR blocks for the transit gateway. Must be a size /24 CIDR block or larger for IPv4, or a size /64 CIDR block or larger for IPv6.',
            ),
          ),
          'RemoveTransitGatewayCidrBlocks?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(StringSchema).and('unknown')).array(),
            ),
          ).and(type('unknown').describe('Removes CIDR blocks for the transit gateway.')),
          'VpnEcmpSupport?': type(VpnEcmpSupportValueSchema).and(
            type('unknown').describe('Enable or disable Equal Cost Multipath Protocol support.'),
          ),
          'DnsSupport?': type(DnsSupportValueSchema).and(
            type('unknown').describe('Enable or disable DNS support.'),
          ),
          'AutoAcceptSharedAttachments?': type(AutoAcceptSharedAttachmentsValueSchema).and(
            type('unknown').describe(
              'Enable or disable automatic acceptance of attachment requests.',
            ),
          ),
          'DefaultRouteTableAssociation?': type(DefaultRouteTableAssociationValueSchema).and(
            type('unknown').describe(
              'Enable or disable automatic association with the default association route table.',
            ),
          ),
          'AssociationDefaultRouteTableId?': type(TransitGatewayRouteTableIdSchema).and(
            type('unknown').describe('The ID of the default association route table.'),
          ),
          'DefaultRouteTablePropagation?': type(DefaultRouteTablePropagationValueSchema).and(
            type('unknown').describe(
              'Enable or disable automatic propagation of routes to the default propagation route table.',
            ),
          ),
          'PropagationDefaultRouteTableId?': type(TransitGatewayRouteTableIdSchema).and(
            type('unknown').describe('The ID of the default propagation route table.'),
          ),
          'AmazonSideAsn?': type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).and(
            type('unknown').describe(
              '<p>A private Autonomous System Number (ASN) for the Amazon side of a BGP session. The range is 64512 to 65534 for 16-bit ASNs and 4200000000 to 4294967294 for 32-bit ASNs.</p> <p>The modify ASN operation is not allowed on a transit gateway with active BGP sessions. You must first delete all transit gateway attachments that have BGP configured prior to modifying the ASN on the transit gateway.</p>',
            ),
          ),
        }).describe('The transit gateway options.'),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ModifyTransitGateway'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
    validator('query', type({ Action: "'ModifyTransitGateway'", Version: "'2016-11-15'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
