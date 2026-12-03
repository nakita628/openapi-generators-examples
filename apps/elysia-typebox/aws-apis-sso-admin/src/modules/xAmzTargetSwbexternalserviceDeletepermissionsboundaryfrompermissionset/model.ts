import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSwbexternalserviceDeletepermissionsboundaryfrompermissionsetModel = {
  DeletePermissionsBoundaryFromPermissionSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SWBExternalService.DeletePermissionsBoundaryFromPermissionSet'),
  }),
} as const

export type XAmzTargetSwbexternalserviceDeletepermissionsboundaryfrompermissionsetModel = {
  [
    k in keyof typeof XAmzTargetSwbexternalserviceDeletepermissionsboundaryfrompermissionsetModel
  ]: UnwrapSchema<
    (typeof XAmzTargetSwbexternalserviceDeletepermissionsboundaryfrompermissionsetModel)[k]
  >
}
