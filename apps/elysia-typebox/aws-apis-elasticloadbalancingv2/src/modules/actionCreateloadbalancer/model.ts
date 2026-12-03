import { t, type UnwrapSchema } from 'elysia'
import { SubnetMappingSchema, TagSchema } from '../../components/schemas'

export const ActionCreateloadbalancerModel = {
  GET_CreateLoadBalancerQuery: t.Object({
    Name: t.String(),
    Subnets: t.Optional(t.Array(t.String())),
    SubnetMappings: t.Optional(t.Array(SubnetMappingSchema)),
    SecurityGroups: t.Optional(t.Array(t.String())),
    Scheme: t.Optional(t.UnionEnum(['internet-facing', 'internal'], { default: undefined })),
    Tags: t.Optional(t.Array(TagSchema, { minItems: 1 })),
    Type: t.Optional(t.UnionEnum(['application', 'network', 'gateway'], { default: undefined })),
    IpAddressType: t.Optional(t.UnionEnum(['ipv4', 'dualstack'], { default: undefined })),
    CustomerOwnedIpv4Pool: t.Optional(
      t.String({ pattern: '^(ipv4pool-coip-)[a-zA-Z0-9]+$', maxLength: 256 }),
    ),
    Action: t.Literal('CreateLoadBalancer'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_CreateLoadBalancerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateLoadBalancerQuery: t.Object({
    Action: t.Literal('CreateLoadBalancer'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_CreateLoadBalancerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateloadbalancerModel = {
  [k in keyof typeof ActionCreateloadbalancerModel]: UnwrapSchema<
    (typeof ActionCreateloadbalancerModel)[k]
  >
}
