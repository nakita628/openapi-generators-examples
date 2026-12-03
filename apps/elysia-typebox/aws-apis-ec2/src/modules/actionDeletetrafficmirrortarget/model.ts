import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletetrafficmirrortargetModel = {
  GET_DeleteTrafficMirrorTargetQuery: t.Object({
    TrafficMirrorTargetId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteTrafficMirrorTarget'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteTrafficMirrorTargetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteTrafficMirrorTargetQuery: t.Object({
    Action: t.Literal('DeleteTrafficMirrorTarget'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteTrafficMirrorTargetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletetrafficmirrortargetModel = {
  [k in keyof typeof ActionDeletetrafficmirrortargetModel]: UnwrapSchema<
    (typeof ActionDeletetrafficmirrortargetModel)[k]
  >
}
