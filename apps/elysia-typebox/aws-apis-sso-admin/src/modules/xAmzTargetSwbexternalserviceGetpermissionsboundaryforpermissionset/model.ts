import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSwbexternalserviceGetpermissionsboundaryforpermissionsetModel = {
  GetPermissionsBoundaryForPermissionSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SWBExternalService.GetPermissionsBoundaryForPermissionSet'),
  }),
} as const

export type XAmzTargetSwbexternalserviceGetpermissionsboundaryforpermissionsetModel = {
  [
    k in keyof typeof XAmzTargetSwbexternalserviceGetpermissionsboundaryforpermissionsetModel
  ]: UnwrapSchema<
    (typeof XAmzTargetSwbexternalserviceGetpermissionsboundaryforpermissionsetModel)[k]
  >
}
