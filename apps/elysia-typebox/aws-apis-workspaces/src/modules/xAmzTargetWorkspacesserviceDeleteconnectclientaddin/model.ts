import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetWorkspacesserviceDeleteconnectclientaddinModel = {
  DeleteConnectClientAddInHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('WorkspacesService.DeleteConnectClientAddIn'),
  }),
} as const

export type XAmzTargetWorkspacesserviceDeleteconnectclientaddinModel = {
  [k in keyof typeof XAmzTargetWorkspacesserviceDeleteconnectclientaddinModel]: UnwrapSchema<
    (typeof XAmzTargetWorkspacesserviceDeleteconnectclientaddinModel)[k]
  >
}
