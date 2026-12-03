import { t, type UnwrapSchema } from 'elysia'
import { LoadBalancerAttributeSchema } from '../../components/schemas'

export const ActionModifyloadbalancerattributesModel = {
  GET_ModifyLoadBalancerAttributesQuery: t.Object({
    LoadBalancerArn: t.String(),
    Attributes: t.Array(LoadBalancerAttributeSchema, { maxItems: 20 }),
    Action: t.Literal('ModifyLoadBalancerAttributes'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_ModifyLoadBalancerAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyLoadBalancerAttributesQuery: t.Object({
    Action: t.Literal('ModifyLoadBalancerAttributes'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_ModifyLoadBalancerAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyloadbalancerattributesModel = {
  [k in keyof typeof ActionModifyloadbalancerattributesModel]: UnwrapSchema<
    (typeof ActionModifyloadbalancerattributesModel)[k]
  >
}
