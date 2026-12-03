import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  TagValueSchema,
  AccessDeniedExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  CreateProfileJobResponseSchema,
  BucketSchema,
  KeySchema,
  BucketOwnerSchema,
  StatisticsConfigurationSchema,
  ColumnSelectorListSchema,
  ColumnStatisticsConfigurationListSchema,
  EntityDetectorConfigurationSchema,
  ValidationConfigurationSchema,
  SampleModeSchema,
  JobSizeSchema,
  UpdateProfileJobResponseSchema,
} from '../components'

export const profileJobsHandler = new Hono()
  .post(
    '/profileJobs',
    describeRoute({
      operationId: 'CreateProfileJob',
      description: 'Creates a new job to analyze a dataset and create its data profile.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateProfileJobResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '484': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        DatasetName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name of the dataset that this job is to act upon.' }),
        EncryptionKeyArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          })
          .exactOptional(),
        EncryptionMode: z
          .enum(['SSE-KMS', 'SSE-S3'])
          .meta({
            description:
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - <code>SSE-KMS</code> - Server-side encryption with KMS-managed keys.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
          })
          .exactOptional(),
        Name: z
          .string()
          .min(1)
          .max(240)
          .meta({
            description:
              'The name of the job to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          }),
        LogSubscription: z
          .enum(['ENABLE', 'DISABLE'])
          .meta({
            description:
              'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
          })
          .exactOptional(),
        MaxCapacity: z
          .int()
          .meta({
            description:
              'The maximum number of nodes that DataBrew can use when the job processes data.',
          })
          .exactOptional(),
        MaxRetries: z
          .int()
          .min(0)
          .meta({
            description: 'The maximum number of times to retry the job after a job run fails.',
          })
          .exactOptional(),
        OutputLocation: z
          .object({
            Bucket: z
              .intersection(
                BucketSchema,
                z.any().meta({ description: 'The Amazon S3 bucket name.' }),
              )
              .exactOptional(),
            Key: z
              .intersection(
                KeySchema,
                z.any().meta({ description: 'The unique name of the object in the bucket.' }),
              )
              .exactOptional(),
            BucketOwner: z
              .intersection(
                BucketOwnerSchema,
                z
                  .any()
                  .meta({ description: 'The Amazon Web Services account ID of the bucket owner.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
          }),
        Configuration: z
          .object({
            DatasetStatisticsConfiguration: z
              .intersection(
                StatisticsConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
                  }),
              )
              .exactOptional(),
            ProfileColumns: z
              .intersection(
                ColumnSelectorListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
                  }),
              )
              .exactOptional(),
            ColumnStatisticsConfigurations: z
              .intersection(
                ColumnStatisticsConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
                  }),
              )
              .exactOptional(),
            EntityDetectorConfiguration: z
              .intersection(
                EntityDetectorConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
          })
          .exactOptional(),
        ValidationConfigurations: z
          .array(ValidationConfigurationSchema)
          .min(1)
          .meta({
            description: 'List of validation configurations that are applied to the profile job.',
          })
          .exactOptional(),
        RoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Metadata tags to apply to this job.' })
          .exactOptional(),
        Timeout: z
          .int()
          .min(0)
          .meta({
            description:
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
          })
          .exactOptional(),
        JobSample: z
          .object({
            Mode: z
              .intersection(
                SampleModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            Size: z
              .intersection(
                JobSizeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/profileJobs/:name',
    describeRoute({
      operationId: 'UpdateProfileJob',
      description: 'Modifies the definition of an existing profile job.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateProfileJobResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string().min(1).max(240) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Configuration: z
          .object({
            DatasetStatisticsConfiguration: z
              .intersection(
                StatisticsConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
                  }),
              )
              .exactOptional(),
            ProfileColumns: z
              .intersection(
                ColumnSelectorListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
                  }),
              )
              .exactOptional(),
            ColumnStatisticsConfigurations: z
              .intersection(
                ColumnStatisticsConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
                  }),
              )
              .exactOptional(),
            EntityDetectorConfiguration: z
              .intersection(
                EntityDetectorConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
          })
          .exactOptional(),
        EncryptionKeyArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          })
          .exactOptional(),
        EncryptionMode: z
          .enum(['SSE-KMS', 'SSE-S3'])
          .meta({
            description:
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
          })
          .exactOptional(),
        LogSubscription: z
          .enum(['ENABLE', 'DISABLE'])
          .meta({
            description:
              'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
          })
          .exactOptional(),
        MaxCapacity: z
          .int()
          .meta({
            description:
              'The maximum number of compute nodes that DataBrew can use when the job processes data.',
          })
          .exactOptional(),
        MaxRetries: z
          .int()
          .min(0)
          .meta({
            description: 'The maximum number of times to retry the job after a job run fails.',
          })
          .exactOptional(),
        OutputLocation: z
          .object({
            Bucket: z
              .intersection(
                BucketSchema,
                z.any().meta({ description: 'The Amazon S3 bucket name.' }),
              )
              .exactOptional(),
            Key: z
              .intersection(
                KeySchema,
                z.any().meta({ description: 'The unique name of the object in the bucket.' }),
              )
              .exactOptional(),
            BucketOwner: z
              .intersection(
                BucketOwnerSchema,
                z
                  .any()
                  .meta({ description: 'The Amazon Web Services account ID of the bucket owner.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
          }),
        ValidationConfigurations: z
          .array(ValidationConfigurationSchema)
          .min(1)
          .meta({
            description: 'List of validation configurations that are applied to the profile job.',
          })
          .exactOptional(),
        RoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          }),
        Timeout: z
          .int()
          .min(0)
          .meta({
            description:
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
          })
          .exactOptional(),
        JobSample: z
          .object({
            Mode: z
              .intersection(
                SampleModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            Size: z
              .intersection(
                JobSizeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
