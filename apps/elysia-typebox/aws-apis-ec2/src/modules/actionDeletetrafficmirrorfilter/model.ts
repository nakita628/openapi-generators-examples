import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletetrafficmirrorfilterModel = {
  GET_DeleteTrafficMirrorFilterQuery: t.Object({
    TrafficMirrorFilterId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteTrafficMirrorFilter'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteTrafficMirrorFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteTrafficMirrorFilterQuery: t.Object({
    Action: t.Literal('DeleteTrafficMirrorFilter'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteTrafficMirrorFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletetrafficmirrorfilterModel = {
  [k in keyof typeof ActionDeletetrafficmirrorfilterModel]: UnwrapSchema<
    (typeof ActionDeletetrafficmirrorfilterModel)[k]
  >
}
