import { t, type UnwrapSchema } from 'elysia'
import { ListenerSchema } from '../../components/schemas'

export const ActionCreateloadbalancerlistenersModel = {
  GET_CreateLoadBalancerListenersQuery: t.Object({
    LoadBalancerName: t.String(),
    Listeners: t.Array(ListenerSchema),
    Action: t.Literal('CreateLoadBalancerListeners'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_CreateLoadBalancerListenersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateLoadBalancerListenersQuery: t.Object({
    Action: t.Literal('CreateLoadBalancerListeners'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_CreateLoadBalancerListenersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateloadbalancerlistenersModel = {
  [k in keyof typeof ActionCreateloadbalancerlistenersModel]: UnwrapSchema<
    (typeof ActionCreateloadbalancerlistenersModel)[k]
  >
}
