import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwscloud9workspacemanagementserviceDescribeenvironmentmembershipsModel = {
  DescribeEnvironmentMembershipsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeEnvironmentMembershipsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships'),
  }),
} as const

export type XAmzTargetAwscloud9workspacemanagementserviceDescribeenvironmentmembershipsModel = {
  [
    k in keyof typeof XAmzTargetAwscloud9workspacemanagementserviceDescribeenvironmentmembershipsModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAwscloud9workspacemanagementserviceDescribeenvironmentmembershipsModel)[k]
  >
}
