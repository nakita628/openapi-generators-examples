import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwscloud9workspacemanagementserviceListenvironmentsModel = {
  ListEnvironmentsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListEnvironmentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSCloud9WorkspaceManagementService.ListEnvironments'),
  }),
} as const

export type XAmzTargetAwscloud9workspacemanagementserviceListenvironmentsModel = {
  [
    k in keyof typeof XAmzTargetAwscloud9workspacemanagementserviceListenvironmentsModel
  ]: UnwrapSchema<(typeof XAmzTargetAwscloud9workspacemanagementserviceListenvironmentsModel)[k]>
}
