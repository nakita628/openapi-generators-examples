import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagSpecificationSchema,
  StringSchema,
  SecurityGroupIdSchema,
  InstanceIpv6AddressSchema,
  Ipv4PrefixSpecificationRequestSchema,
  Ipv6PrefixSpecificationRequestSchema,
} from '../components'

export const actionCreateNetworkInterfaceHandler = new Hono()
  .get(
    '/#Action=CreateNetworkInterface',
    tbValidator(
      'query',
      Type.Object({
        Description: Type.Optional(Type.String()),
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
        SecurityGroupId: Type.Optional(
          Type.Array(Type.Intersect([SecurityGroupIdSchema, Type.Any()])),
        ),
        Ipv6AddressCount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Ipv6Addresses: Type.Optional(
          Type.Array(Type.Intersect([InstanceIpv6AddressSchema, Type.Any()])),
        ),
        PrivateIpAddress: Type.Optional(Type.String()),
        PrivateIpAddresses: Type.Optional(
          Type.Array(
            Type.Intersect([
              Type.Object(
                {
                  Primary: Type.Optional(
                    Type.Intersect([
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                      Type.Any({
                        description:
                          'Indicates whether the private IPv4 address is the primary private IPv4 address. Only one IPv4 address can be designated as primary.',
                      }),
                    ]),
                  ),
                  PrivateIpAddress: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({ description: 'The private IPv4 address.' }),
                    ]),
                  ),
                },
                {
                  description:
                    'Describes a secondary private IPv4 address for a network interface.',
                },
              ),
              Type.Any(),
            ]),
          ),
        ),
        SecondaryPrivateIpAddressCount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Ipv4Prefix: Type.Optional(
          Type.Array(Type.Intersect([Ipv4PrefixSpecificationRequestSchema, Type.Any()])),
        ),
        Ipv4PrefixCount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Ipv6Prefix: Type.Optional(
          Type.Array(Type.Intersect([Ipv6PrefixSpecificationRequestSchema, Type.Any()])),
        ),
        Ipv6PrefixCount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        InterfaceType: Type.Optional(
          Type.Union([Type.Literal('efa'), Type.Literal('branch'), Type.Literal('trunk')]),
        ),
        SubnetId: Type.String(),
        TagSpecification: Type.Optional(
          Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
        ),
        ClientToken: Type.Optional(Type.String()),
        Action: Type.Literal('CreateNetworkInterface'),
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
    '/#Action=CreateNetworkInterface',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateNetworkInterface'),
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
