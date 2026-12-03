import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyavailabilityzonegroupModel = {
  GET_ModifyAvailabilityZoneGroupQuery: t.Object({
    GroupName: t.String(),
    OptInStatus: t.UnionEnum(['opted-in', 'not-opted-in'], { default: undefined }),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyAvailabilityZoneGroup'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyAvailabilityZoneGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyAvailabilityZoneGroupQuery: t.Object({
    Action: t.Literal('ModifyAvailabilityZoneGroup'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyAvailabilityZoneGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyavailabilityzonegroupModel = {
  [k in keyof typeof ActionModifyavailabilityzonegroupModel]: UnwrapSchema<
    (typeof ActionModifyavailabilityzonegroupModel)[k]
  >
}
