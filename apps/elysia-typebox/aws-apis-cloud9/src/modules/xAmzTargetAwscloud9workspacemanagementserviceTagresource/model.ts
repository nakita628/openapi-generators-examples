import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwscloud9workspacemanagementserviceTagresourceModel = {
  TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSCloud9WorkspaceManagementService.TagResource'),
  }),
} as const

export type XAmzTargetAwscloud9workspacemanagementserviceTagresourceModel = {
  [k in keyof typeof XAmzTargetAwscloud9workspacemanagementserviceTagresourceModel]: UnwrapSchema<
    (typeof XAmzTargetAwscloud9workspacemanagementserviceTagresourceModel)[k]
  >
}
