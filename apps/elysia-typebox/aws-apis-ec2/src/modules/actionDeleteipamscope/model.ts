import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteipamscopeModel = {
  GET_DeleteIpamScopeQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    IpamScopeId: t.String(),
    Action: t.Literal('DeleteIpamScope'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteIpamScopeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteIpamScopeQuery: t.Object({
    Action: t.Literal('DeleteIpamScope'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteIpamScopeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteipamscopeModel = {
  [k in keyof typeof ActionDeleteipamscopeModel]: UnwrapSchema<
    (typeof ActionDeleteipamscopeModel)[k]
  >
}
