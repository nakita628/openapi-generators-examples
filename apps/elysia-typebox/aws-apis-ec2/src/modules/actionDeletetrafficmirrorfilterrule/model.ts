import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletetrafficmirrorfilterruleModel = {
  GET_DeleteTrafficMirrorFilterRuleQuery: t.Object({
    TrafficMirrorFilterRuleId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteTrafficMirrorFilterRule'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteTrafficMirrorFilterRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteTrafficMirrorFilterRuleQuery: t.Object({
    Action: t.Literal('DeleteTrafficMirrorFilterRule'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteTrafficMirrorFilterRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletetrafficmirrorfilterruleModel = {
  [k in keyof typeof ActionDeletetrafficmirrorfilterruleModel]: UnwrapSchema<
    (typeof ActionDeletetrafficmirrorfilterruleModel)[k]
  >
}
