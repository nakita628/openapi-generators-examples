import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteverifiedaccessgroupModel = {
  GET_DeleteVerifiedAccessGroupQuery: t.Object({
    VerifiedAccessGroupId: t.String(),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteVerifiedAccessGroup'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteVerifiedAccessGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteVerifiedAccessGroupQuery: t.Object({
    Action: t.Literal('DeleteVerifiedAccessGroup'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteVerifiedAccessGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteverifiedaccessgroupModel = {
  [k in keyof typeof ActionDeleteverifiedaccessgroupModel]: UnwrapSchema<
    (typeof ActionDeleteverifiedaccessgroupModel)[k]
  >
}
