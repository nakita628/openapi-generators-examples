import { t, type UnwrapSchema } from 'elysia'
import {
  InstanceIpv6AddressSchema,
  Ipv4PrefixSpecificationRequestSchema,
  Ipv6PrefixSpecificationRequestSchema,
  PrivateIpAddressSpecificationSchema,
  TagSpecificationSchema,
} from '../../components/schemas'

export const ActionCreatenetworkinterfaceModel = {
  GET_CreateNetworkInterfaceQuery: t.Object({
    Description: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    SecurityGroupId: t.Optional(t.Array(t.String())),
    Ipv6AddressCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Ipv6Addresses: t.Optional(t.Array(t.Intersect([InstanceIpv6AddressSchema, t.Unknown()]))),
    PrivateIpAddress: t.Optional(t.String()),
    PrivateIpAddresses: t.Optional(
      t.Array(t.Intersect([PrivateIpAddressSpecificationSchema, t.Unknown()])),
    ),
    SecondaryPrivateIpAddressCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Ipv4Prefix: t.Optional(
      t.Array(t.Intersect([Ipv4PrefixSpecificationRequestSchema, t.Unknown()])),
    ),
    Ipv4PrefixCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Ipv6Prefix: t.Optional(
      t.Array(t.Intersect([Ipv6PrefixSpecificationRequestSchema, t.Unknown()])),
    ),
    Ipv6PrefixCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    InterfaceType: t.Optional(t.UnionEnum(['efa', 'branch', 'trunk'], { default: undefined })),
    SubnetId: t.String(),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    ClientToken: t.Optional(t.String()),
    Action: t.Literal('CreateNetworkInterface'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateNetworkInterfaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateNetworkInterfaceQuery: t.Object({
    Action: t.Literal('CreateNetworkInterface'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateNetworkInterfaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatenetworkinterfaceModel = {
  [k in keyof typeof ActionCreatenetworkinterfaceModel]: UnwrapSchema<
    (typeof ActionCreatenetworkinterfaceModel)[k]
  >
}
