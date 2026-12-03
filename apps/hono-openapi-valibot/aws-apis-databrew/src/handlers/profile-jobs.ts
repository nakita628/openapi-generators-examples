import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        DatasetName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name of the dataset that this job is to act upon.'),
        ),
        EncryptionKeyArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description(
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
            ),
          ),
        ),
        EncryptionMode: v.optional(
          v.pipe(
            v.picklist(['SSE-KMS', 'SSE-S3']),
            v.description(
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - <code>SSE-KMS</code> - Server-side encryption with KMS-managed keys.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
            ),
          ),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)),
          v.description(
            'The name of the job to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        ),
        LogSubscription: v.optional(
          v.pipe(
            v.picklist(['ENABLE', 'DISABLE']),
            v.description(
              'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
            ),
          ),
        ),
        MaxCapacity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum number of nodes that DataBrew can use when the job processes data.',
            ),
          ),
        ),
        MaxRetries: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The maximum number of times to retry the job after a job run fails.'),
          ),
        ),
        OutputLocation: v.pipe(
          v.partial(
            v.object({
              Bucket: v.intersect([
                BucketSchema,
                v.pipe(v.any(), v.description('The Amazon S3 bucket name.')),
              ]),
              Key: v.intersect([
                KeySchema,
                v.pipe(v.any(), v.description('The unique name of the object in the bucket.')),
              ]),
              BucketOwner: v.intersect([
                BucketOwnerSchema,
                v.pipe(
                  v.any(),
                  v.description('The Amazon Web Services account ID of the bucket owner.'),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
          ),
        ),
        Configuration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DatasetStatisticsConfiguration: v.intersect([
                  StatisticsConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
                    ),
                  ),
                ]),
                ProfileColumns: v.intersect([
                  ColumnSelectorListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
                    ),
                  ),
                ]),
                ColumnStatisticsConfigurations: v.intersect([
                  ColumnStatisticsConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
                    ),
                  ),
                ]),
                EntityDetectorConfiguration: v.intersect([
                  EntityDetectorConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
            ),
          ),
        ),
        ValidationConfigurations: v.optional(
          v.pipe(
            v.pipe(v.array(ValidationConfigurationSchema), v.minLength(1)),
            v.description('List of validation configurations that are applied to the profile job.'),
          ),
        ),
        RoleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Metadata tags to apply to this job.'),
          ),
        ),
        Timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
            ),
          ),
        ),
        JobSample: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Mode: v.intersect([
                  SampleModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
                    ),
                  ),
                ]),
                Size: v.intersect([
                  JobSizeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
            ),
          ),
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
      v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)) }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        Configuration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DatasetStatisticsConfiguration: v.intersect([
                  StatisticsConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
                    ),
                  ),
                ]),
                ProfileColumns: v.intersect([
                  ColumnSelectorListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
                    ),
                  ),
                ]),
                ColumnStatisticsConfigurations: v.intersect([
                  ColumnStatisticsConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
                    ),
                  ),
                ]),
                EntityDetectorConfiguration: v.intersect([
                  EntityDetectorConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
            ),
          ),
        ),
        EncryptionKeyArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description(
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
            ),
          ),
        ),
        EncryptionMode: v.optional(
          v.pipe(
            v.picklist(['SSE-KMS', 'SSE-S3']),
            v.description(
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
            ),
          ),
        ),
        LogSubscription: v.optional(
          v.pipe(
            v.picklist(['ENABLE', 'DISABLE']),
            v.description(
              'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
            ),
          ),
        ),
        MaxCapacity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum number of compute nodes that DataBrew can use when the job processes data.',
            ),
          ),
        ),
        MaxRetries: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The maximum number of times to retry the job after a job run fails.'),
          ),
        ),
        OutputLocation: v.pipe(
          v.partial(
            v.object({
              Bucket: v.intersect([
                BucketSchema,
                v.pipe(v.any(), v.description('The Amazon S3 bucket name.')),
              ]),
              Key: v.intersect([
                KeySchema,
                v.pipe(v.any(), v.description('The unique name of the object in the bucket.')),
              ]),
              BucketOwner: v.intersect([
                BucketOwnerSchema,
                v.pipe(
                  v.any(),
                  v.description('The Amazon Web Services account ID of the bucket owner.'),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
          ),
        ),
        ValidationConfigurations: v.optional(
          v.pipe(
            v.pipe(v.array(ValidationConfigurationSchema), v.minLength(1)),
            v.description('List of validation configurations that are applied to the profile job.'),
          ),
        ),
        RoleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          ),
        ),
        Timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
            ),
          ),
        ),
        JobSample: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Mode: v.intersect([
                  SampleModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
                    ),
                  ),
                ]),
                Size: v.intersect([
                  JobSizeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
