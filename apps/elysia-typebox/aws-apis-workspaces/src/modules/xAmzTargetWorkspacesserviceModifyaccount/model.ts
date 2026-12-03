import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetWorkspacesserviceModifyaccountModel = {
  ModifyAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('WorkspacesService.ModifyAccount'),
  }),
} as const

export type XAmzTargetWorkspacesserviceModifyaccountModel = {
  [k in keyof typeof XAmzTargetWorkspacesserviceModifyaccountModel]: UnwrapSchema<
    (typeof XAmzTargetWorkspacesserviceModifyaccountModel)[k]
  >
}
