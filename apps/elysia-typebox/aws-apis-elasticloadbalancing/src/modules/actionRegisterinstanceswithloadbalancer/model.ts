import { t, type UnwrapSchema } from 'elysia'
import { InstanceSchema } from '../../components/schemas'

export const ActionRegisterinstanceswithloadbalancerModel = {
  GET_RegisterInstancesWithLoadBalancerQuery: t.Object({
    LoadBalancerName: t.String(),
    Instances: t.Array(InstanceSchema),
    Action: t.Literal('RegisterInstancesWithLoadBalancer'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_RegisterInstancesWithLoadBalancerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RegisterInstancesWithLoadBalancerQuery: t.Object({
    Action: t.Literal('RegisterInstancesWithLoadBalancer'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_RegisterInstancesWithLoadBalancerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRegisterinstanceswithloadbalancerModel = {
  [k in keyof typeof ActionRegisterinstanceswithloadbalancerModel]: UnwrapSchema<
    (typeof ActionRegisterinstanceswithloadbalancerModel)[k]
  >
}
