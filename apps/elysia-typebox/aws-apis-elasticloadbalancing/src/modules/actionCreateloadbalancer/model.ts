import { t, type UnwrapSchema } from 'elysia'
import { ListenerSchema, TagSchema } from '../../components/schemas'

export const ActionCreateloadbalancerModel = {
  GET_CreateLoadBalancerQuery: t.Object({
    LoadBalancerName: t.String(),
    Listeners: t.Array(ListenerSchema),
    AvailabilityZones: t.Optional(t.Array(t.String())),
    Subnets: t.Optional(t.Array(t.String())),
    SecurityGroups: t.Optional(t.Array(t.String())),
    Scheme: t.Optional(t.String()),
    Tags: t.Optional(t.Array(TagSchema, { minItems: 1 })),
    Action: t.Literal('CreateLoadBalancer'),
    Version: t.Literal('2012-06-01'),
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
    Version: t.Literal('2012-06-01'),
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
