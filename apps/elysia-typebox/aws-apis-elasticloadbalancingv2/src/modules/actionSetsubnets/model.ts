import { t, type UnwrapSchema } from 'elysia'
import { SubnetMappingSchema } from '../../components/schemas'

export const ActionSetsubnetsModel = {
  GET_SetSubnetsQuery: t.Object({
    LoadBalancerArn: t.String(),
    Subnets: t.Optional(t.Array(t.String())),
    SubnetMappings: t.Optional(t.Array(SubnetMappingSchema)),
    IpAddressType: t.Optional(t.UnionEnum(['ipv4', 'dualstack'], { default: undefined })),
    Action: t.Literal('SetSubnets'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_SetSubnetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetSubnetsQuery: t.Object({
    Action: t.Literal('SetSubnets'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_SetSubnetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetsubnetsModel = {
  [k in keyof typeof ActionSetsubnetsModel]: UnwrapSchema<(typeof ActionSetsubnetsModel)[k]>
}
