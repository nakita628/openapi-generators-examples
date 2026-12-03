import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RecipeVersionSchema,
  ConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  TagValueSchema,
  AccessDeniedExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  CreateRecipeJobResponseSchema,
  OutputSchema,
  DataCatalogOutputSchema,
  DatabaseOutputSchema,
  RecipeNameSchema,
  UpdateRecipeJobResponseSchema,
} from '../components'

export const recipeJobsHandler = new Hono()
  .post(
    '/recipeJobs',
    describeRoute({
      operationId: 'CreateRecipeJob',
      description:
        'Creates a new job to transform input data, using steps defined in an existing Glue DataBrew recipe',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateRecipeJobResponseSchema) } },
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
        DatasetName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The name of the dataset that this job processes.'),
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
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)),
          v.description(
            'A unique name for the job. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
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
              'The maximum number of nodes that DataBrew can consume when the job processes data.',
            ),
          ),
        ),
        MaxRetries: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The maximum number of times to retry the job after a job run fails.'),
          ),
        ),
        Outputs: v.optional(
          v.pipe(
            v.pipe(v.array(OutputSchema), v.minLength(1)),
            v.description('One or more artifacts that represent the output from running the job.'),
          ),
        ),
        DataCatalogOutputs: v.optional(
          v.pipe(
            v.pipe(v.array(DataCatalogOutputSchema), v.minLength(1)),
            v.description(
              'One or more artifacts that represent the Glue Data Catalog output from running the job.',
            ),
          ),
        ),
        DatabaseOutputs: v.optional(
          v.pipe(
            v.pipe(v.array(DatabaseOutputSchema), v.minLength(1)),
            v.description(
              'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write to. ',
            ),
          ),
        ),
        ProjectName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'Either the name of an existing project, or a combination of a recipe and a dataset to associate with the recipe.',
            ),
          ),
        ),
        RecipeReference: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Name: v.intersect([
                  RecipeNameSchema,
                  v.pipe(v.any(), v.description('The name of the recipe.')),
                ]),
                RecipeVersion: v.intersect([
                  RecipeVersionSchema,
                  v.pipe(v.any(), v.description('The identifier for the version for the recipe. ')),
                ]),
              }),
            ),
            v.description('Represents the name and version of a DataBrew recipe.'),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipeJobs/:name',
    describeRoute({
      operationId: 'UpdateRecipeJob',
      description: 'Modifies the definition of an existing DataBrew recipe job.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateRecipeJobResponseSchema) } },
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
              'The maximum number of nodes that DataBrew can consume when the job processes data.',
            ),
          ),
        ),
        MaxRetries: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The maximum number of times to retry the job after a job run fails.'),
          ),
        ),
        Outputs: v.optional(
          v.pipe(
            v.pipe(v.array(OutputSchema), v.minLength(1)),
            v.description('One or more artifacts that represent the output from running the job. '),
          ),
        ),
        DataCatalogOutputs: v.optional(
          v.pipe(
            v.pipe(v.array(DataCatalogOutputSchema), v.minLength(1)),
            v.description(
              'One or more artifacts that represent the Glue Data Catalog output from running the job.',
            ),
          ),
        ),
        DatabaseOutputs: v.optional(
          v.pipe(
            v.pipe(v.array(DatabaseOutputSchema), v.minLength(1)),
            v.description(
              'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
            ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
