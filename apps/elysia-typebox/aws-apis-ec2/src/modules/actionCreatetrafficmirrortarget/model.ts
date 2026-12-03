import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatetrafficmirrortargetModel = {
  GET_CreateTrafficMirrorTargetQuery: t.Object({
    NetworkInterfaceId: t.Optional(t.String()),
    NetworkLoadBalancerArn: t.Optional(t.String()),
    Description: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    ClientToken: t.Optional(t.String()),
    GatewayLoadBalancerEndpointId: t.Optional(t.String()),
    Action: t.Literal('CreateTrafficMirrorTarget'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateTrafficMirrorTargetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateTrafficMirrorTargetQuery: t.Object({
    Action: t.Literal('CreateTrafficMirrorTarget'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateTrafficMirrorTargetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatetrafficmirrortargetModel = {
  [k in keyof typeof ActionCreatetrafficmirrortargetModel]: UnwrapSchema<
    (typeof ActionCreatetrafficmirrortargetModel)[k]
  >
}
