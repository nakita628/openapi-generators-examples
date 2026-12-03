import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwscloud9workspacemanagementserviceDeleteenvironmentmembershipModel = {
  DeleteEnvironmentMembershipHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership'),
  }),
} as const

export type XAmzTargetAwscloud9workspacemanagementserviceDeleteenvironmentmembershipModel = {
  [
    k in keyof typeof XAmzTargetAwscloud9workspacemanagementserviceDeleteenvironmentmembershipModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAwscloud9workspacemanagementserviceDeleteenvironmentmembershipModel)[k]
  >
}
