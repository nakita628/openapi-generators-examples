import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletetargetgroupModel = {
  GET_DeleteTargetGroupQuery: t.Object({
    TargetGroupArn: t.String(),
    Action: t.Literal('DeleteTargetGroup'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_DeleteTargetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteTargetGroupQuery: t.Object({
    Action: t.Literal('DeleteTargetGroup'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_DeleteTargetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletetargetgroupModel = {
  [k in keyof typeof ActionDeletetargetgroupModel]: UnwrapSchema<
    (typeof ActionDeletetargetgroupModel)[k]
  >
}
