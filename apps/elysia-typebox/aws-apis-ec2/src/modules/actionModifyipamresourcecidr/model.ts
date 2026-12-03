import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyipamresourcecidrModel = {
  GET_ModifyIpamResourceCidrQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ResourceId: t.String(),
    ResourceCidr: t.String(),
    ResourceRegion: t.String(),
    CurrentIpamScopeId: t.String(),
    DestinationIpamScopeId: t.Optional(t.String()),
    Monitored: t.Boolean(),
    Action: t.Literal('ModifyIpamResourceCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyIpamResourceCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyIpamResourceCidrQuery: t.Object({
    Action: t.Literal('ModifyIpamResourceCidr'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyIpamResourceCidrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyipamresourcecidrModel = {
  [k in keyof typeof ActionModifyipamresourcecidrModel]: UnwrapSchema<
    (typeof ActionModifyipamresourcecidrModel)[k]
  >
}
