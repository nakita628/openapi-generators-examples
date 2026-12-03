import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteplacementgroupModel = {
  GET_DeletePlacementGroupQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    GroupName: t.String(),
    Action: t.Literal('DeletePlacementGroup'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeletePlacementGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeletePlacementGroupQuery: t.Object({
    Action: t.Literal('DeletePlacementGroup'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeletePlacementGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteplacementgroupModel = {
  [k in keyof typeof ActionDeleteplacementgroupModel]: UnwrapSchema<
    (typeof ActionDeleteplacementgroupModel)[k]
  >
}
