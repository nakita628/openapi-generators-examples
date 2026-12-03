import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsservermigrationserviceV20161024GetappreplicationconfigurationModel = {
  GetAppReplicationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal(
      'AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration',
    ),
  }),
} as const

export type XAmzTargetAwsservermigrationserviceV20161024GetappreplicationconfigurationModel = {
  [
    k in keyof typeof XAmzTargetAwsservermigrationserviceV20161024GetappreplicationconfigurationModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAwsservermigrationserviceV20161024GetappreplicationconfigurationModel)[k]
  >
}
