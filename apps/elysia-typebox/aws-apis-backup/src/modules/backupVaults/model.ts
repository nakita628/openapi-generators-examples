import { t, type UnwrapSchema } from 'elysia'
import { BackupVaultEventSchema, LongSchema, TagValueSchema } from '../../components/schemas'

export const BackupVaultsModel = {
  DescribeBackupVaultParams: t.Object({ backupVaultName: t.String() }),
  DescribeBackupVaultHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBackupVaultParams: t.Object({
    backupVaultName: t.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' }),
  }),
  CreateBackupVaultHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBackupVaultBody: t.Object({
    BackupVaultTags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        description:
          'Metadata that you can assign to help organize the resources that you create. Each tag is a key-value pair.',
      }),
    ),
    EncryptionKeyArn: t.Optional(
      t.String({
        description:
          'The server-side encryption key that is used to protect your backups; for example, <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.',
      }),
    ),
    CreatorRequestId: t.Optional(
      t.String({
        description:
          "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
      }),
    ),
  }),
  DeleteBackupVaultParams: t.Object({ backupVaultName: t.String() }),
  DeleteBackupVaultHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBackupVaultAccessPolicyParams: t.Object({
    backupVaultName: t.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' }),
  }),
  GetBackupVaultAccessPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutBackupVaultAccessPolicyParams: t.Object({
    backupVaultName: t.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' }),
  }),
  PutBackupVaultAccessPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutBackupVaultAccessPolicyBody: t.Object({
    Policy: t.Optional(
      t.String({ description: 'The backup vault access policy document in JSON format.' }),
    ),
  }),
  DeleteBackupVaultAccessPolicyParams: t.Object({
    backupVaultName: t.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' }),
  }),
  DeleteBackupVaultAccessPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutBackupVaultLockConfigurationParams: t.Object({
    backupVaultName: t.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' }),
  }),
  PutBackupVaultLockConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutBackupVaultLockConfigurationBody: t.Object({
    MinRetentionDays: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "<p>The Backup Vault Lock configuration that specifies the minimum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to retain certain data for at least seven years (2555 days).</p> <p>If this parameter is not specified, Vault Lock will not enforce a minimum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or longer than the minimum retention period. If the job's retention period is shorter than that minimum retention period, then the vault fails that backup or copy job, and you should either modify your lifecycle settings or use a different vault. The shortest minimum retention period you can specify is 1 day. Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
      }),
    ),
    MaxRetentionDays: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "<p>The Backup Vault Lock configuration that specifies the maximum retention period that the vault retains its recovery points. This setting can be useful if, for example, your organization's policies require you to destroy certain data after retaining it for four years (1460 days).</p> <p>If this parameter is not included, Vault Lock does not enforce a maximum retention period on the recovery points in the vault. If this parameter is included without a value, Vault Lock will not enforce a maximum retention period.</p> <p>If this parameter is specified, any backup or copy job to the vault must have a lifecycle policy with a retention period equal to or shorter than the maximum retention period. If the job's retention period is longer than that maximum retention period, then the vault fails the backup or copy job, and you should either modify your lifecycle settings or use a different vault. The longest maximum retention period you can specify is 36500 days (approximately 100 years). Recovery points already saved in the vault prior to Vault Lock are not affected.</p>",
      }),
    ),
    ChangeableForDays: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '<p>The Backup Vault Lock configuration that specifies the number of days before the lock date. For example, setting <code>ChangeableForDays</code> to 30 on Jan. 1, 2022 at 8pm UTC will set the lock date to Jan. 31, 2022 at 8pm UTC.</p> <p>Backup enforces a 72-hour cooling-off period before Vault Lock takes effect and becomes immutable. Therefore, you must set <code>ChangeableForDays</code> to 3 or greater.</p> <p>Before the lock date, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code>. On and after the lock date, the Vault Lock becomes immutable and cannot be changed or deleted.</p> <p>If this parameter is not specified, you can delete Vault Lock from the vault using <code>DeleteBackupVaultLockConfiguration</code> or change the Vault Lock configuration using <code>PutBackupVaultLockConfiguration</code> at any time.</p>',
      }),
    ),
  }),
  DeleteBackupVaultLockConfigurationParams: t.Object({
    backupVaultName: t.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' }),
  }),
  DeleteBackupVaultLockConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBackupVaultNotificationsParams: t.Object({
    backupVaultName: t.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' }),
  }),
  GetBackupVaultNotificationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutBackupVaultNotificationsParams: t.Object({
    backupVaultName: t.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' }),
  }),
  PutBackupVaultNotificationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutBackupVaultNotificationsBody: t.Object({
    SNSTopicArn: t.String({
      description:
        'The Amazon Resource Name (ARN) that specifies the topic for a backup vault’s events; for example, <code>arn:aws:sns:us-west-2:111122223333:MyVaultTopic</code>.',
    }),
    BackupVaultEvents: t.Array(BackupVaultEventSchema, {
      description:
        '<p>An array of events that indicate the status of jobs to back up resources to the backup vault.</p> <p>For common use cases and code samples, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/sns-notifications.html">Using Amazon SNS to track Backup events</a>.</p> <p>The following events are supported:</p> <ul> <li> <p> <code>BACKUP_JOB_STARTED</code> | <code>BACKUP_JOB_COMPLETED</code> </p> </li> <li> <p> <code>COPY_JOB_STARTED</code> | <code>COPY_JOB_SUCCESSFUL</code> | <code>COPY_JOB_FAILED</code> </p> </li> <li> <p> <code>RESTORE_JOB_STARTED</code> | <code>RESTORE_JOB_COMPLETED</code> | <code>RECOVERY_POINT_MODIFIED</code> </p> </li> <li> <p> <code>S3_BACKUP_OBJECT_FAILED</code> | <code>S3_RESTORE_OBJECT_FAILED</code> </p> </li> </ul> <note> <p>The list below shows items that are deprecated events (for reference) and are no longer in use. They are no longer supported and will not return statuses or notifications. Refer to the list above for current supported events.</p> </note>',
    }),
  }),
  DeleteBackupVaultNotificationsParams: t.Object({
    backupVaultName: t.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' }),
  }),
  DeleteBackupVaultNotificationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeRecoveryPointParams: t.Object({
    backupVaultName: t.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' }),
    recoveryPointArn: t.String(),
  }),
  DescribeRecoveryPointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRecoveryPointLifecycleParams: t.Object({
    backupVaultName: t.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' }),
    recoveryPointArn: t.String(),
  }),
  UpdateRecoveryPointLifecycleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRecoveryPointLifecycleBody: t.Object({
    Lifecycle: t.Optional(
      t.Object(
        {
          MoveToColdStorageAfterDays: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
          DeleteAfterDays: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
        },
        {
          description:
            '<p>Contains an array of <code>Transition</code> objects specifying how long in days before a recovery point transitions to cold storage or is deleted.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, on the console, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
        },
      ),
    ),
  }),
  DeleteRecoveryPointParams: t.Object({
    backupVaultName: t.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' }),
    recoveryPointArn: t.String(),
  }),
  DeleteRecoveryPointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateRecoveryPointParams: t.Object({
    backupVaultName: t.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' }),
    recoveryPointArn: t.String(),
  }),
  DisassociateRecoveryPointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateRecoveryPointFromParentParams: t.Object({
    backupVaultName: t.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' }),
    recoveryPointArn: t.String(),
  }),
  DisassociateRecoveryPointFromParentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetRecoveryPointRestoreMetadataParams: t.Object({
    backupVaultName: t.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' }),
    recoveryPointArn: t.String(),
  }),
  GetRecoveryPointRestoreMetadataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListBackupVaultsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListBackupVaultsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListRecoveryPointsByBackupVaultParams: t.Object({
    backupVaultName: t.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' }),
  }),
  ListRecoveryPointsByBackupVaultQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    resourceArn: t.Optional(t.String()),
    resourceType: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\_\\.]{1,50}$' })),
    backupPlanId: t.Optional(t.String()),
    createdBefore: t.Optional(t.Date()),
    createdAfter: t.Optional(t.Date()),
    parentRecoveryPointArn: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListRecoveryPointsByBackupVaultHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type BackupVaultsModel = {
  [k in keyof typeof BackupVaultsModel]: UnwrapSchema<(typeof BackupVaultsModel)[k]>
}
