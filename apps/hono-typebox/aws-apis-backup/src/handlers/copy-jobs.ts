import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { LongSchema } from '../components'

export const copyJobsHandler = new Hono()
  .get(
    '/copy-jobs/:copyJobId',
    tbValidator('param', Type.Object({ copyJobId: Type.String() })),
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
    '/copy-jobs/',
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
            Type.Literal('RUNNING'),
            Type.Literal('COMPLETED'),
            Type.Literal('FAILED'),
            Type.Literal('PARTIAL'),
          ]),
        ),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        resourceType: Type.Optional(Type.String({ pattern: '^[a-zA-Z0-9\\-\\_\\.]{1,50}$' })),
        destinationVaultArn: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String({ pattern: '^[0-9]{12}$' })),
        completeBefore: Type.Optional(Type.String({ format: 'date-time' })),
        completeAfter: Type.Optional(Type.String({ format: 'date-time' })),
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
    '/copy-jobs',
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
        RecoveryPointArn: Type.String({
          description:
            'An ARN that uniquely identifies a recovery point to use for the copy job; for example, arn:aws:backup:us-east-1:123456789012:recovery-point:1EB3B5E7-9EB0-435A-A80B-108B488B0D45. ',
        }),
        SourceBackupVaultName: Type.String({
          pattern: '^[a-zA-Z0-9\\-\\_]{2,50}$',
          description:
            'The name of a logical source container where backups are stored. Backup vaults are identified by names that are unique to the account used to create them and the Amazon Web Services Region where they are created. They consist of lowercase letters, numbers, and hyphens.',
        }),
        DestinationBackupVaultArn: Type.String({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies a destination backup vault to copy to; for example, <code>arn:aws:backup:us-east-1:123456789012:vault:aBackupVault</code>.',
        }),
        IamRoleArn: Type.String({
          description:
            'Specifies the IAM role ARN used to copy the target recovery point; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
        }),
        IdempotencyToken: Type.Optional(
          Type.String({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartCopyJob</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
