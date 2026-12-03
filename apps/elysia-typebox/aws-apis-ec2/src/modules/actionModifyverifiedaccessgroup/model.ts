import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyverifiedaccessgroupModel = {
  GET_ModifyVerifiedAccessGroupQuery: t.Object({
    VerifiedAccessGroupId: t.String(),
    VerifiedAccessInstanceId: t.Optional(t.String()),
    Description: t.Optional(t.String()),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyVerifiedAccessGroup'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVerifiedAccessGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVerifiedAccessGroupQuery: t.Object({
    Action: t.Literal('ModifyVerifiedAccessGroup'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVerifiedAccessGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyverifiedaccessgroupModel = {
  [k in keyof typeof ActionModifyverifiedaccessgroupModel]: UnwrapSchema<
    (typeof ActionModifyverifiedaccessgroupModel)[k]
  >
}
