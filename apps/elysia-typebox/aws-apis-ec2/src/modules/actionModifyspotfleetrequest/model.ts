import { t, type UnwrapSchema } from 'elysia'
import { LaunchTemplateConfigSchema } from '../../components/schemas'

export const ActionModifyspotfleetrequestModel = {
  GET_ModifySpotFleetRequestQuery: t.Object({
    ExcessCapacityTerminationPolicy: t.Optional(
      t.UnionEnum(['noTermination', 'default'], { default: undefined }),
    ),
    LaunchTemplateConfig: t.Optional(
      t.Array(t.Intersect([LaunchTemplateConfigSchema, t.Unknown()])),
    ),
    SpotFleetRequestId: t.String(),
    TargetCapacity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    OnDemandTargetCapacity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Context: t.Optional(t.String()),
    Action: t.Literal('ModifySpotFleetRequest'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifySpotFleetRequestHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifySpotFleetRequestQuery: t.Object({
    Action: t.Literal('ModifySpotFleetRequest'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifySpotFleetRequestHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyspotfleetrequestModel = {
  [k in keyof typeof ActionModifyspotfleetrequestModel]: UnwrapSchema<
    (typeof ActionModifyspotfleetrequestModel)[k]
  >
}
