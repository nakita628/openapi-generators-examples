import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyipamscopeModel = {
  GET_ModifyIpamScopeQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamScopeId: t.String(),
    Description: t.Optional(t.String()),
    Action: t.Literal('ModifyIpamScope'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyIpamScopeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyIpamScopeQuery: t.Object({
    Action: t.Literal('ModifyIpamScope'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyIpamScopeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyipamscopeModel = {
  [k in keyof typeof ActionModifyipamscopeModel]: UnwrapSchema<
    (typeof ActionModifyipamscopeModel)[k]
  >
}
