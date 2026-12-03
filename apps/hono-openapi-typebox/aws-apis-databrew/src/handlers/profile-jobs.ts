import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const profileJobsHandler = new Hono()
  .post(
    '/profileJobs',
    describeRoute({
      operationId: 'CreateProfileJob',
      description: 'Creates a new job to analyze a dataset and create its data profile.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateProfileJobResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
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
          DatasetName: Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'The name of the dataset that this job is to act upon.',
          }),
          EncryptionKeyArn: Type.Optional(
            Type.String({
              minLength: 20,
              maxLength: 2048,
              description:
                'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
            }),
          ),
          EncryptionMode: Type.Optional(
            Type.Union([Type.Literal('SSE-KMS'), Type.Literal('SSE-S3')], {
              description:
                '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - <code>SSE-KMS</code> - Server-side encryption with KMS-managed keys.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
            }),
          ),
          Name: Type.String({
            minLength: 1,
            maxLength: 240,
            description:
              'The name of the job to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          }),
          LogSubscription: Type.Optional(
            Type.Union([Type.Literal('ENABLE'), Type.Literal('DISABLE')], {
              description:
                'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
            }),
          ),
          MaxCapacity: Type.Optional(
            Type.Integer({
              description:
                'The maximum number of nodes that DataBrew can use when the job processes data.',
            }),
          ),
          MaxRetries: Type.Optional(
            Type.Integer({
              minimum: 0,
              description: 'The maximum number of times to retry the job after a job run fails.',
            }),
          ),
          OutputLocation: Type.Object(
            {
              Bucket: Type.Optional(
                Type.Intersect([
                  BucketSchema,
                  Type.Any({ description: 'The Amazon S3 bucket name.' }),
                ]),
              ),
              Key: Type.Optional(
                Type.Intersect([
                  KeySchema,
                  Type.Any({ description: 'The unique name of the object in the bucket.' }),
                ]),
              ),
              BucketOwner: Type.Optional(
                Type.Intersect([
                  BucketOwnerSchema,
                  Type.Any({
                    description: 'The Amazon Web Services account ID of the bucket owner.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
            },
          ),
          Configuration: Type.Optional(
            Type.Object(
              {
                DatasetStatisticsConfiguration: Type.Optional(
                  Type.Intersect([
                    StatisticsConfigurationSchema,
                    Type.Any({
                      description:
                        'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
                    }),
                  ]),
                ),
                ProfileColumns: Type.Optional(
                  Type.Intersect([
                    ColumnSelectorListSchema,
                    Type.Any({
                      description:
                        'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
                    }),
                  ]),
                ),
                ColumnStatisticsConfigurations: Type.Optional(
                  Type.Intersect([
                    ColumnStatisticsConfigurationListSchema,
                    Type.Any({
                      description:
                        'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
                    }),
                  ]),
                ),
                EntityDetectorConfiguration: Type.Optional(
                  Type.Intersect([
                    EntityDetectorConfigurationSchema,
                    Type.Any({
                      description:
                        'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
              },
            ),
          ),
          ValidationConfigurations: Type.Optional(
            Type.Array(ValidationConfigurationSchema, {
              minItems: 1,
              description: 'List of validation configurations that are applied to the profile job.',
            }),
          ),
          RoleArn: Type.String({
            minLength: 20,
            maxLength: 2048,
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          }),
          Tags: Type.Optional(
            Type.Record(Type.String(), TagValueSchema, {
              minProperties: 1,
              maxProperties: 200,
              description: 'Metadata tags to apply to this job.',
            }),
          ),
          Timeout: Type.Optional(
            Type.Integer({
              minimum: 0,
              description:
                "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
            }),
          ),
          JobSample: Type.Optional(
            Type.Object(
              {
                Mode: Type.Optional(
                  Type.Intersect([
                    SampleModeSchema,
                    Type.Any({
                      description:
                        '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
                    }),
                  ]),
                ),
                Size: Type.Optional(
                  Type.Intersect([
                    JobSizeSchema,
                    Type.Any({
                      description:
                        '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
                    }),
                  ]),
                ),
              },
              {
                description:
                  "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
              },
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateProfileJobResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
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
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String({ minLength: 1, maxLength: 240 }) })),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Configuration: Type.Optional(
            Type.Object(
              {
                DatasetStatisticsConfiguration: Type.Optional(
                  Type.Intersect([
                    StatisticsConfigurationSchema,
                    Type.Any({
                      description:
                        'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
                    }),
                  ]),
                ),
                ProfileColumns: Type.Optional(
                  Type.Intersect([
                    ColumnSelectorListSchema,
                    Type.Any({
                      description:
                        'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
                    }),
                  ]),
                ),
                ColumnStatisticsConfigurations: Type.Optional(
                  Type.Intersect([
                    ColumnStatisticsConfigurationListSchema,
                    Type.Any({
                      description:
                        'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
                    }),
                  ]),
                ),
                EntityDetectorConfiguration: Type.Optional(
                  Type.Intersect([
                    EntityDetectorConfigurationSchema,
                    Type.Any({
                      description:
                        'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
              },
            ),
          ),
          EncryptionKeyArn: Type.Optional(
            Type.String({
              minLength: 20,
              maxLength: 2048,
              description:
                'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
            }),
          ),
          EncryptionMode: Type.Optional(
            Type.Union([Type.Literal('SSE-KMS'), Type.Literal('SSE-S3')], {
              description:
                '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
            }),
          ),
          LogSubscription: Type.Optional(
            Type.Union([Type.Literal('ENABLE'), Type.Literal('DISABLE')], {
              description:
                'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
            }),
          ),
          MaxCapacity: Type.Optional(
            Type.Integer({
              description:
                'The maximum number of compute nodes that DataBrew can use when the job processes data.',
            }),
          ),
          MaxRetries: Type.Optional(
            Type.Integer({
              minimum: 0,
              description: 'The maximum number of times to retry the job after a job run fails.',
            }),
          ),
          OutputLocation: Type.Object(
            {
              Bucket: Type.Optional(
                Type.Intersect([
                  BucketSchema,
                  Type.Any({ description: 'The Amazon S3 bucket name.' }),
                ]),
              ),
              Key: Type.Optional(
                Type.Intersect([
                  KeySchema,
                  Type.Any({ description: 'The unique name of the object in the bucket.' }),
                ]),
              ),
              BucketOwner: Type.Optional(
                Type.Intersect([
                  BucketOwnerSchema,
                  Type.Any({
                    description: 'The Amazon Web Services account ID of the bucket owner.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
            },
          ),
          ValidationConfigurations: Type.Optional(
            Type.Array(ValidationConfigurationSchema, {
              minItems: 1,
              description: 'List of validation configurations that are applied to the profile job.',
            }),
          ),
          RoleArn: Type.String({
            minLength: 20,
            maxLength: 2048,
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          }),
          Timeout: Type.Optional(
            Type.Integer({
              minimum: 0,
              description:
                "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
            }),
          ),
          JobSample: Type.Optional(
            Type.Object(
              {
                Mode: Type.Optional(
                  Type.Intersect([
                    SampleModeSchema,
                    Type.Any({
                      description:
                        '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
                    }),
                  ]),
                ),
                Size: Type.Optional(
                  Type.Intersect([
                    JobSizeSchema,
                    Type.Any({
                      description:
                        '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
                    }),
                  ]),
                ),
              },
              {
                description:
                  "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
