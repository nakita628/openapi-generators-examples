import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagValueSchema, LongSchema, BackupOptionValueSchema } from '../components'

export const backupJobsHandler = new Hono()
  .get(
    '/backup-jobs/:backupJobId',
    tbValidator('param', Type.Object({ backupJobId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backup-jobs/:backupJobId',
    tbValidator('param', Type.Object({ backupJobId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backup-jobs/',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        resourceArn: Type.Optional(Type.String()),
        state: Type.Optional(
          Type.Union([
            Type.Literal('CREATED'),
            Type.Literal('PENDING'),
            Type.Literal('RUNNING'),
            Type.Literal('ABORTING'),
            Type.Literal('ABORTED'),
            Type.Literal('COMPLETED'),
            Type.Literal('FAILED'),
            Type.Literal('EXPIRED'),
            Type.Literal('PARTIAL'),
          ]),
        ),
        backupVaultName: Type.Optional(Type.String({ pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$' })),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        resourceType: Type.Optional(Type.String({ pattern: '^[a-zA-Z0-9\\-\\_\\.]{1,50}$' })),
        accountId: Type.Optional(Type.String({ pattern: '^[0-9]{12}$' })),
        completeAfter: Type.Optional(Type.String({ format: 'date-time' })),
        completeBefore: Type.Optional(Type.String({ format: 'date-time' })),
        parentJobId: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/backup-jobs',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        BackupVaultName: Type.String({
          pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$',
          description:
            'The name of a logical container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
        ResourceArn: Type.String({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a resource. The format of the ARN depends on the resource type.',
        }),
        IamRoleArn: Type.String({
          description:
            'Specifies the IAM role ARN used to create the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        }),
        IdempotencyToken: Type.Optional(
          Type.String({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartBackupJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          }),
        ),
        StartWindowMinutes: Type.Optional(
          Type.Integer({
            description:
              "A value in minutes after a backup is scheduled before a job will be canceled if it doesn't start successfully. This value is optional, and the default is 8 hours. If this value is included, it must be at least 60 minutes to avoid errors.",
          }),
        ),
        CompleteWindowMinutes: Type.Optional(
          Type.Integer({
            description:
              'A value in minutes during which a successfully started backup must complete, or else Backup will cancel the job. This value is optional. This value begins counting down from when the backup was scheduled. It does not add additional time for <code>StartWindowMinutes</code>, or if the backup started later than scheduled.',
          }),
        ),
        Lifecycle: Type.Optional(
          Type.Object(
            {
              MoveToColdStorageAfterDays: Type.Optional(
                Type.Intersect([
                  LongSchema,
                  Type.Any({
                    description:
                      'Specifies the number of days after creation that a recovery point is moved to cold storage.',
                  }),
                ]),
              ),
              DeleteAfterDays: Type.Optional(
                Type.Intersect([
                  LongSchema,
                  Type.Any({
                    description:
                      'Specifies the number of days after creation that a recovery point is deleted. Must be greater than 90 days plus <code>MoveToColdStorageAfterDays</code>.',
                  }),
                ]),
              ),
            },
            {
              description:
                '<p>Contains an array of <code>Transition</code> objects specifying how long in days before a recovery point transitions to cold storage or is deleted.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, on the console, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p>',
            },
          ),
        ),
        RecoveryPointTags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            description:
              'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair.',
          }),
        ),
        BackupOptions: Type.Optional(
          Type.Record(Type.String(), BackupOptionValueSchema, {
            description:
              '<p>Specifies the backup option for a selected resource. This option is only available for Windows Volume Shadow Copy Service (VSS) backup jobs.</p> <p>Valid values: Set to <code>"WindowsVSS":"enabled"</code> to enable the <code>WindowsVSS</code> backup option and create a Windows VSS backup. Set to <code>"WindowsVSS""disabled"</code> to create a regular backup. The <code>WindowsVSS</code> option is not enabled by default.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
