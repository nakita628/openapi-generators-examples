import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SubnetIdSchema,
  DnsSupportValueSchema,
  Ipv6SupportValueSchema,
  ApplianceModeSupportValueSchema,
  ModifyTransitGatewayVpcAttachmentResultSchema,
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

export const actionModifyTransitGatewayVpcAttachmentHandler = new Hono()
  .get(
    '/#Action=ModifyTransitGatewayVpcAttachment',
    describeRoute({
      operationId: 'GET_ModifyTransitGatewayVpcAttachment',
      description: 'Modifies the specified VPC attachment.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyTransitGatewayVpcAttachmentResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    '/#Action=ModifyTransitGatewayVpcAttachment',
    describeRoute({
      operationId: 'POST_ModifyTransitGatewayVpcAttachment',
      description: 'Modifies the specified VPC attachment.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyTransitGatewayVpcAttachmentResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyTransitGatewayVpcAttachment'),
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
