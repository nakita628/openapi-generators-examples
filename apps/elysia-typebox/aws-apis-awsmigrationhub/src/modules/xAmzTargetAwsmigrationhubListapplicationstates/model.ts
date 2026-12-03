import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsmigrationhubListapplicationstatesModel = {
  ListApplicationStatesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListApplicationStatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSMigrationHub.ListApplicationStates'),
  }),
} as const

export type XAmzTargetAwsmigrationhubListapplicationstatesModel = {
  [k in keyof typeof XAmzTargetAwsmigrationhubListapplicationstatesModel]: UnwrapSchema<
    (typeof XAmzTargetAwsmigrationhubListapplicationstatesModel)[k]
  >
}
