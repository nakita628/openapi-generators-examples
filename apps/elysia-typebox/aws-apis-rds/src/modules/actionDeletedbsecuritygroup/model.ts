import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletedbsecuritygroupModel = {
  GET_DeleteDBSecurityGroupQuery: t.Object({
    DBSecurityGroupName: t.String(),
    Action: t.Literal('DeleteDBSecurityGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteDBSecurityGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteDBSecurityGroupQuery: t.Object({
    Action: t.Literal('DeleteDBSecurityGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteDBSecurityGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletedbsecuritygroupModel = {
  [k in keyof typeof ActionDeletedbsecuritygroupModel]: UnwrapSchema<
    (typeof ActionDeletedbsecuritygroupModel)[k]
  >
}
