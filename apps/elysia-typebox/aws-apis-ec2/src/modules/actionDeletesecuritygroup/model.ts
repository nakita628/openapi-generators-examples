import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletesecuritygroupModel = {
  GET_DeleteSecurityGroupQuery: t.Object({
    GroupId: t.Optional(t.String()),
    GroupName: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteSecurityGroup'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteSecurityGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteSecurityGroupQuery: t.Object({
    Action: t.Literal('DeleteSecurityGroup'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteSecurityGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletesecuritygroupModel = {
  [k in keyof typeof ActionDeletesecuritygroupModel]: UnwrapSchema<
    (typeof ActionDeletesecuritygroupModel)[k]
  >
}
