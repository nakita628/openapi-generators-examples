import { t, type UnwrapSchema } from 'elysia'
import {
  BucketSchema,
  BucketOwnerSchema,
  ColumnSelectorListSchema,
  ColumnStatisticsConfigurationListSchema,
  EntityDetectorConfigurationSchema,
  JobSizeSchema,
  KeySchema,
  SampleModeSchema,
  StatisticsConfigurationSchema,
  TagValueSchema,
  ValidationConfigurationSchema,
} from '../../components/schemas'

export const ProfilejobsModel = {
  CreateProfileJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateProfileJobBody: t.Object({
    DatasetName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The name of the dataset that this job is to act upon.',
    }),
    EncryptionKeyArn: t.Optional(
      t.String({
        minLength: 20,
        maxLength: 2048,
        description:
          'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
      }),
    ),
    EncryptionMode: t.Optional(
      t.UnionEnum(['SSE-KMS', 'SSE-S3'], {
        description:
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - <code>SSE-KMS</code> - Server-side encryption with KMS-managed keys.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        default: undefined,
      }),
    ),
    Name: t.String({
      minLength: 1,
      maxLength: 240,
      description:
        'The name of the job to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
    }),
    LogSubscription: t.Optional(
      t.UnionEnum(['ENABLE', 'DISABLE'], {
        description:
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        default: undefined,
      }),
    ),
    MaxCapacity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum number of nodes that DataBrew can use when the job processes data.',
      }),
    ),
    MaxRetries: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The maximum number of times to retry the job after a job run fails.',
      }),
    ),
    OutputLocation: t.Object(
      {
        Bucket: t.Optional(t.Intersect([BucketSchema, t.Unknown()])),
        Key: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
        BucketOwner: t.Optional(t.Intersect([BucketOwnerSchema, t.Unknown()])),
      },
      {
        description:
          'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
      },
    ),
    Configuration: t.Optional(
      t.Object(
        {
          DatasetStatisticsConfiguration: t.Optional(
            t.Intersect([StatisticsConfigurationSchema, t.Unknown()]),
          ),
          ProfileColumns: t.Optional(t.Intersect([ColumnSelectorListSchema, t.Unknown()])),
          ColumnStatisticsConfigurations: t.Optional(
            t.Intersect([ColumnStatisticsConfigurationListSchema, t.Unknown()]),
          ),
          EntityDetectorConfiguration: t.Optional(
            t.Intersect([EntityDetectorConfigurationSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
        },
      ),
    ),
    ValidationConfigurations: t.Optional(
      t.Array(ValidationConfigurationSchema, {
        minItems: 1,
        description: 'List of validation configurations that are applied to the profile job.',
      }),
    ),
    RoleArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description:
        'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
    }),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 200,
        description: 'Metadata tags to apply to this job.',
      }),
    ),
    Timeout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
      }),
    ),
    JobSample: t.Optional(
      t.Object(
        {
          Mode: t.Optional(t.Intersect([SampleModeSchema, t.Unknown()])),
          Size: t.Optional(t.Intersect([JobSizeSchema, t.Unknown()])),
        },
        {
          description:
            "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
        },
      ),
    ),
  }),
  UpdateProfileJobParams: t.Object({ name: t.String({ minLength: 1, maxLength: 240 }) }),
  UpdateProfileJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateProfileJobBody: t.Object({
    Configuration: t.Optional(
      t.Object(
        {
          DatasetStatisticsConfiguration: t.Optional(
            t.Intersect([StatisticsConfigurationSchema, t.Unknown()]),
          ),
          ProfileColumns: t.Optional(t.Intersect([ColumnSelectorListSchema, t.Unknown()])),
          ColumnStatisticsConfigurations: t.Optional(
            t.Intersect([ColumnStatisticsConfigurationListSchema, t.Unknown()]),
          ),
          EntityDetectorConfiguration: t.Optional(
            t.Intersect([EntityDetectorConfigurationSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
        },
      ),
    ),
    EncryptionKeyArn: t.Optional(
      t.String({
        minLength: 20,
        maxLength: 2048,
        description:
          'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
      }),
    ),
    EncryptionMode: t.Optional(
      t.UnionEnum(['SSE-KMS', 'SSE-S3'], {
        description:
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        default: undefined,
      }),
    ),
    LogSubscription: t.Optional(
      t.UnionEnum(['ENABLE', 'DISABLE'], {
        description:
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        default: undefined,
      }),
    ),
    MaxCapacity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum number of compute nodes that DataBrew can use when the job processes data.',
      }),
    ),
    MaxRetries: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The maximum number of times to retry the job after a job run fails.',
      }),
    ),
    OutputLocation: t.Object(
      {
        Bucket: t.Optional(t.Intersect([BucketSchema, t.Unknown()])),
        Key: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
        BucketOwner: t.Optional(t.Intersect([BucketOwnerSchema, t.Unknown()])),
      },
      {
        description:
          'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
      },
    ),
    ValidationConfigurations: t.Optional(
      t.Array(ValidationConfigurationSchema, {
        minItems: 1,
        description: 'List of validation configurations that are applied to the profile job.',
      }),
    ),
    RoleArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description:
        'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
    }),
    Timeout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
      }),
    ),
    JobSample: t.Optional(
      t.Object(
        {
          Mode: t.Optional(t.Intersect([SampleModeSchema, t.Unknown()])),
          Size: t.Optional(t.Intersect([JobSizeSchema, t.Unknown()])),
        },
        {
          description:
            "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
        },
      ),
    ),
  }),
} as const

export type ProfilejobsModel = {
  [k in keyof typeof ProfilejobsModel]: UnwrapSchema<(typeof ProfilejobsModel)[k]>
}
