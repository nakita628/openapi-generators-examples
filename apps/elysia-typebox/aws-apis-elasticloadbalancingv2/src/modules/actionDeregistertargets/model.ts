import { t, type UnwrapSchema } from 'elysia'
import { TargetDescriptionSchema } from '../../components/schemas'

export const ActionDeregistertargetsModel = {
  GET_DeregisterTargetsQuery: t.Object({
    TargetGroupArn: t.String(),
    Targets: t.Array(TargetDescriptionSchema),
    Action: t.Literal('DeregisterTargets'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_DeregisterTargetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeregisterTargetsQuery: t.Object({
    Action: t.Literal('DeregisterTargets'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_DeregisterTargetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeregistertargetsModel = {
  [k in keyof typeof ActionDeregistertargetsModel]: UnwrapSchema<
    (typeof ActionDeregistertargetsModel)[k]
  >
}
