import { t, type UnwrapSchema } from 'elysia'
import { IsEnabledSchema } from '../../components/schemas'

export const AccountSettingsModel = {
  DescribeRegionSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRegionSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRegionSettingsBody: t.Object({
    ResourceTypeOptInPreference: t.Optional(
      t.Record(t.String(), IsEnabledSchema, {
        description:
          'Updates the list of services along with the opt-in preferences for the Region.',
      }),
    ),
    ResourceTypeManagementPreference: t.Optional(
      t.Record(t.String(), IsEnabledSchema, {
        description:
          'Enables or disables full Backup management of backups for a resource type. To enable full Backup management for DynamoDB along with <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html"> Backup\'s advanced DynamoDB backup features</a>, follow the procedure to <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/advanced-ddb-backup.html#advanced-ddb-backup-enable-cli"> enable advanced DynamoDB backup programmatically</a>.',
      }),
    ),
  }),
} as const

export type AccountSettingsModel = {
  [k in keyof typeof AccountSettingsModel]: UnwrapSchema<(typeof AccountSettingsModel)[k]>
}
