import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  SubnetIdSchema,
  DnsSupportValueSchema,
  Ipv6SupportValueSchema,
  ApplianceModeSupportValueSchema,
} from '../components'

export const actionModifyTransitGatewayVpcAttachmentHandler = new Hono()
  .get(
    '/#Action=ModifyTransitGatewayVpcAttachment',
    tbValidator(
      'query',
      Type.Object({
        TransitGatewayAttachmentId: Type.String(),
        AddSubnetIds: Type.Optional(Type.Array(Type.Intersect([SubnetIdSchema, Type.Any()]))),
        RemoveSubnetIds: Type.Optional(Type.Array(Type.Intersect([SubnetIdSchema, Type.Any()]))),
        Options: Type.Optional(
          Type.Object(
            {
              DnsSupport: Type.Optional(
                Type.Intersect([
                  DnsSupportValueSchema,
                  Type.Any({
                    description:
                      'Enable or disable DNS support. The default is <code>enable</code>.',
                  }),
                ]),
              ),
              Ipv6Support: Type.Optional(
                Type.Intersect([
                  Ipv6SupportValueSchema,
                  Type.Any({
                    description:
                      'Enable or disable IPv6 support. The default is <code>enable</code>.',
                  }),
                ]),
              ),
              ApplianceModeSupport: Type.Optional(
                Type.Intersect([
                  ApplianceModeSupportValueSchema,
                  Type.Any({
                    description:
                      'Enable or disable support for appliance mode. If enabled, a traffic flow between a source and destination uses the same Availability Zone for the VPC attachment for the lifetime of that flow. The default is <code>disable</code>.',
                  }),
                ]),
              ),
            },
            { description: 'Describes the options for a VPC attachment.' },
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
        Action: Type.Literal('ModifyTransitGatewayVpcAttachment'),
        Version: Type.Literal('2016-11-15'),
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
    '/#Action=ModifyTransitGatewayVpcAttachment',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ModifyTransitGatewayVpcAttachment'),
        Version: Type.Literal('2016-11-15'),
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
