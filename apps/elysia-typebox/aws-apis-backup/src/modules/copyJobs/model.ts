import { t, type UnwrapSchema } from 'elysia'
import { LongSchema } from '../../components/schemas'

export const CopyJobsModel = {
  DescribeCopyJobParams: t.Object({ copyJobId: t.String() }),
  DescribeCopyJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListCopyJobsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    resourceArn: t.Optional(t.String()),
    state: t.Optional(
      t.UnionEnum(['CREATED', 'RUNNING', 'COMPLETED', 'FAILED', 'PARTIAL'], { default: undefined }),
    ),
    createdBefore: t.Optional(t.Date()),
    createdAfter: t.Optional(t.Date()),
    resourceType: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\_\\.]{1,50}$' })),
    destinationVaultArn: t.Optional(t.String()),
    accountId: t.Optional(t.String({ pattern: '^[0-9]{12}$' })),
    completeBefore: t.Optional(t.Date()),
    completeAfter: t.Optional(t.Date()),
    parentJobId: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListCopyJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartCopyJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartCopyJobBody: t.Object({
    RecoveryPointArn: t.String({
      description:
        'An ARN that uniquely identifies a recovery point to use for the copy job; for example, arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45. ',
    }),
    SourceBackupVaultName: t.String({
      pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$',
      description:
        'The name of a logical source container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
    }),
    DestinationBackupVaultArn: t.String({
      description:
        'An Amazon Resource Name (ARN) that uniquely identifies a destination backup vault to copy to; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
    }),
    IamRoleArn: t.String({
      description:
        'Specifies the IAM role ARN used to copy the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
    }),
    IdempotencyToken: t.Optional(
      t.String({
        description:
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartCopyJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      }),
    ),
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
} as const

export type CopyJobsModel = {
  [k in keyof typeof CopyJobsModel]: UnwrapSchema<(typeof CopyJobsModel)[k]>
}
