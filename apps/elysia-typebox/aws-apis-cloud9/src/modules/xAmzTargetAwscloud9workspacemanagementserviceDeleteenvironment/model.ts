import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwscloud9workspacemanagementserviceDeleteenvironmentModel = {
  DeleteEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSCloud9WorkspaceManagementService.DeleteEnvironment'),
  }),
} as const

export type XAmzTargetAwscloud9workspacemanagementserviceDeleteenvironmentModel = {
  [
    k in keyof typeof XAmzTargetAwscloud9workspacemanagementserviceDeleteenvironmentModel
  ]: UnwrapSchema<(typeof XAmzTargetAwscloud9workspacemanagementserviceDeleteenvironmentModel)[k]>
}
