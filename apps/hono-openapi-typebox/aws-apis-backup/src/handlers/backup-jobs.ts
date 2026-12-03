import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterValueExceptionSchema,
  MissingParameterValueExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  LimitExceededExceptionSchema,
  InvalidRequestExceptionSchema,
  DescribeBackupJobOutputSchema,
  DependencyFailureExceptionSchema,
  ListBackupJobsOutputSchema,
  StartBackupJobOutputSchema,
  LongSchema,
  BackupOptionValueSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const backupJobsHandler = new Hono()
  .get(
    '/backup-jobs/:backupJobId',
    describeRoute({
      operationId: 'DescribeBackupJob',
      description: 'Returns backup job details for the specified <code>BackupJobId</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeBackupJobOutputSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MissingParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'DependencyFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DependencyFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ backupJobId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backup-jobs/:backupJobId',
    describeRoute({
      operationId: 'StopBackupJob',
      description:
        '<p>Attempts to cancel a job to create a one-time backup of a resource.</p> <p>This action is not supported for the following services: Amazon FSx for Windows File Server, Amazon FSx for Lustre, FSx for ONTAP , Amazon FSx for OpenZFS, Amazon DocumentDB (with MongoDB compatibility), Amazon RDS, Amazon Aurora, and Amazon Neptune.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MissingParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ backupJobId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backup-jobs/',
    describeRoute({
      operationId: 'ListBackupJobs',
      description:
        'Returns a list of existing backup jobs for an authenticated account for the last 30 days. For a longer period of time, consider using these <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/monitoring.html">monitoring tools</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListBackupJobsOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/backup-jobs',
    describeRoute({
      operationId: 'StartBackupJob',
      description: 'Starts an on-demand backup job for the specified resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartBackupJobOutputSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MissingParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
