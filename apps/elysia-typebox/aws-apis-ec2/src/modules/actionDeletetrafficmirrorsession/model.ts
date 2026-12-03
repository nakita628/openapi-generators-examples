import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletetrafficmirrorsessionModel = {
  GET_DeleteTrafficMirrorSessionQuery: t.Object({
    TrafficMirrorSessionId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteTrafficMirrorSession'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteTrafficMirrorSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteTrafficMirrorSessionQuery: t.Object({
    Action: t.Literal('DeleteTrafficMirrorSession'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteTrafficMirrorSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletetrafficmirrorsessionModel = {
  [k in keyof typeof ActionDeletetrafficmirrorsessionModel]: UnwrapSchema<
    (typeof ActionDeletetrafficmirrorsessionModel)[k]
  >
}
