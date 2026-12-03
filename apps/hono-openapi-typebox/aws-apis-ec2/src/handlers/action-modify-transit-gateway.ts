import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AutoAcceptSharedAttachmentsValueSchema,
  DefaultRouteTableAssociationValueSchema,
  DefaultRouteTablePropagationValueSchema,
  VpnEcmpSupportValueSchema,
  DnsSupportValueSchema,
  TransitGatewayCidrBlockStringListSchema,
  TransitGatewayRouteTableIdSchema,
  ModifyTransitGatewayResultSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ModifyTransitGatewayResultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          TransitGatewayId: Type.String(),
          Description: Type.Optional(Type.String()),
          Options: Type.Optional(
            Type.Object(
              {
                AddTransitGatewayCidrBlocks: Type.Optional(
                  Type.Intersect([
                    TransitGatewayCidrBlockStringListSchema,
                    Type.Any({
                      description:
                        'Adds IPv4 or IPv6 CIDR blocks for the transit gateway. Must be a size /24 CIDR block or larger for IPv4, or a size /64 CIDR block or larger for IPv6.',
                    }),
                  ]),
                ),
                RemoveTransitGatewayCidrBlocks: Type.Optional(
                  Type.Intersect([
                    TransitGatewayCidrBlockStringListSchema,
                    Type.Any({ description: 'Removes CIDR blocks for the transit gateway.' }),
                  ]),
                ),
                VpnEcmpSupport: Type.Optional(
                  Type.Intersect([
                    VpnEcmpSupportValueSchema,
                    Type.Any({
                      description: 'Enable or disable Equal Cost Multipath Protocol support.',
                    }),
                  ]),
                ),
                DnsSupport: Type.Optional(
                  Type.Intersect([
                    DnsSupportValueSchema,
                    Type.Any({ description: 'Enable or disable DNS support.' }),
                  ]),
                ),
                AutoAcceptSharedAttachments: Type.Optional(
                  Type.Intersect([
                    AutoAcceptSharedAttachmentsValueSchema,
                    Type.Any({
                      description: 'Enable or disable automatic acceptance of attachment requests.',
                    }),
                  ]),
                ),
                DefaultRouteTableAssociation: Type.Optional(
                  Type.Intersect([
                    DefaultRouteTableAssociationValueSchema,
                    Type.Any({
                      description:
                        'Enable or disable automatic association with the default association route table.',
                    }),
                  ]),
                ),
                AssociationDefaultRouteTableId: Type.Optional(
                  Type.Intersect([
                    TransitGatewayRouteTableIdSchema,
                    Type.Any({ description: 'The ID of the default association route table.' }),
                  ]),
                ),
                DefaultRouteTablePropagation: Type.Optional(
                  Type.Intersect([
                    DefaultRouteTablePropagationValueSchema,
                    Type.Any({
                      description:
                        'Enable or disable automatic propagation of routes to the default propagation route table.',
                    }),
                  ]),
                ),
                PropagationDefaultRouteTableId: Type.Optional(
                  Type.Intersect([
                    TransitGatewayRouteTableIdSchema,
                    Type.Any({ description: 'The ID of the default propagation route table.' }),
                  ]),
                ),
                AmazonSideAsn: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any({
                      description:
                        '<p>A private Autonomous System Number (ASN) for the Amazon side of a BGP session. The range is 64512 to 65534 for 16-bit ASNs and 4200000000 to 4294967294 for 32-bit ASNs.</p> <p>The modify ASN operation is not allowed on a transit gateway with active BGP sessions. You must first delete all transit gateway attachments that have BGP configured prior to modifying the ASN on the transit gateway.</p>',
                    }),
                  ]),
                ),
              },
              { description: 'The transit gateway options.' },
            ),
          ),
          DryRun: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Action: Type.Literal('ModifyTransitGateway'),
          Version: Type.Literal('2016-11-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ModifyTransitGatewayResultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyTransitGateway'),
          Version: Type.Literal('2016-11-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
