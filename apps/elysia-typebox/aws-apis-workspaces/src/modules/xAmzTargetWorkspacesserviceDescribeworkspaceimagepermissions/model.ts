import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetWorkspacesserviceDescribeworkspaceimagepermissionsModel = {
  DescribeWorkspaceImagePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('WorkspacesService.DescribeWorkspaceImagePermissions'),
  }),
} as const

export type XAmzTargetWorkspacesserviceDescribeworkspaceimagepermissionsModel = {
  [
    k in keyof typeof XAmzTargetWorkspacesserviceDescribeworkspaceimagepermissionsModel
  ]: UnwrapSchema<(typeof XAmzTargetWorkspacesserviceDescribeworkspaceimagepermissionsModel)[k]>
}
