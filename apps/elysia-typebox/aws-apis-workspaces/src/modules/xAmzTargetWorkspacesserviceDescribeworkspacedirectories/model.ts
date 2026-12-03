import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetWorkspacesserviceDescribeworkspacedirectoriesModel = {
  DescribeWorkspaceDirectoriesQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  DescribeWorkspaceDirectoriesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('WorkspacesService.DescribeWorkspaceDirectories'),
  }),
} as const

export type XAmzTargetWorkspacesserviceDescribeworkspacedirectoriesModel = {
  [k in keyof typeof XAmzTargetWorkspacesserviceDescribeworkspacedirectoriesModel]: UnwrapSchema<
    (typeof XAmzTargetWorkspacesserviceDescribeworkspacedirectoriesModel)[k]
  >
}
