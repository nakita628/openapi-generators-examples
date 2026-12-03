import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        DatasetName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the dataset that this job is to act upon.'),
        'EncryptionKeyArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          ),
        'EncryptionMode?': type("'SSE-KMS' | 'SSE-S3'").describe(
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - <code>SSE-KMS</code> - Server-side encryption with KMS-managed keys.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        ),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters'))
          .describe(
            'The name of the job to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        'LogSubscription?': type("'ENABLE' | 'DISABLE'").describe(
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        ),
        'MaxCapacity?': type('number.integer').describe(
          'The maximum number of nodes that DataBrew can use when the job processes data.',
        ),
        'MaxRetries?': type('number.integer >= 0').describe(
          'The maximum number of times to retry the job after a job run fails.',
        ),
        OutputLocation: type({
          'Bucket?': type(BucketSchema).and(type('unknown').describe('The Amazon S3 bucket name.')),
          'Key?': type(KeySchema).and(
            type('unknown').describe('The unique name of the object in the bucket.'),
          ),
          'BucketOwner?': type(BucketOwnerSchema).and(
            type('unknown').describe('The Amazon Web Services account ID of the bucket owner.'),
          ),
        }).describe(
          'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
        ),
        'Configuration?': type({
          'DatasetStatisticsConfiguration?': type(StatisticsConfigurationSchema).and(
            type('unknown').describe(
              'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
            ),
          ),
          'ProfileColumns?': type(ColumnSelectorListSchema).and(
            type('unknown').describe(
              'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
            ),
          ),
          'ColumnStatisticsConfigurations?': type(ColumnStatisticsConfigurationListSchema).and(
            type('unknown').describe(
              'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
            ),
          ),
          'EntityDetectorConfiguration?': type(EntityDetectorConfigurationSchema).and(
            type('unknown').describe(
              'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
            ),
          ),
        }).describe(
          'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
        ),
        'ValidationConfigurations?': type(type(ValidationConfigurationSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('List of validation configurations that are applied to the profile job.'),
        RoleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata tags to apply to this job.',
        ),
        'Timeout?': type('number.integer >= 0').describe(
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        ),
        'JobSample?': type({
          'Mode?': type(SampleModeSchema).and(
            type('unknown').describe(
              '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
            ),
          ),
          'Size?': type(JobSizeSchema).and(
            type('unknown').describe(
              '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
            ),
          ),
        }).describe(
          "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
        ),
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
    validator(
      'param',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        'Configuration?': type({
          'DatasetStatisticsConfiguration?': type(StatisticsConfigurationSchema).and(
            type('unknown').describe(
              'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
            ),
          ),
          'ProfileColumns?': type(ColumnSelectorListSchema).and(
            type('unknown').describe(
              'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
            ),
          ),
          'ColumnStatisticsConfigurations?': type(ColumnStatisticsConfigurationListSchema).and(
            type('unknown').describe(
              'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
            ),
          ),
          'EntityDetectorConfiguration?': type(EntityDetectorConfigurationSchema).and(
            type('unknown').describe(
              'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
            ),
          ),
        }).describe(
          'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
        ),
        'EncryptionKeyArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          ),
        'EncryptionMode?': type("'SSE-KMS' | 'SSE-S3'").describe(
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        ),
        'LogSubscription?': type("'ENABLE' | 'DISABLE'").describe(
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        ),
        'MaxCapacity?': type('number.integer').describe(
          'The maximum number of compute nodes that DataBrew can use when the job processes data.',
        ),
        'MaxRetries?': type('number.integer >= 0').describe(
          'The maximum number of times to retry the job after a job run fails.',
        ),
        OutputLocation: type({
          'Bucket?': type(BucketSchema).and(type('unknown').describe('The Amazon S3 bucket name.')),
          'Key?': type(KeySchema).and(
            type('unknown').describe('The unique name of the object in the bucket.'),
          ),
          'BucketOwner?': type(BucketOwnerSchema).and(
            type('unknown').describe('The Amazon Web Services account ID of the bucket owner.'),
          ),
        }).describe(
          'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
        ),
        'ValidationConfigurations?': type(type(ValidationConfigurationSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('List of validation configurations that are applied to the profile job.'),
        RoleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          ),
        'Timeout?': type('number.integer >= 0').describe(
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        ),
        'JobSample?': type({
          'Mode?': type(SampleModeSchema).and(
            type('unknown').describe(
              '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
            ),
          ),
          'Size?': type(JobSizeSchema).and(
            type('unknown').describe(
              '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
            ),
          ),
        }).describe(
          "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
