import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        'DatasetName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the dataset that this job processes.'),
        'EncryptionKeyArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          ),
        'EncryptionMode?': type("'SSE-KMS' | 'SSE-S3'").describe(
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        ),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters'))
          .describe(
            'A unique name for the job. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        'LogSubscription?': type("'ENABLE' | 'DISABLE'").describe(
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        ),
        'MaxCapacity?': type('number.integer').describe(
          'The maximum number of nodes that DataBrew can consume when the job processes data.',
        ),
        'MaxRetries?': type('number.integer >= 0').describe(
          'The maximum number of times to retry the job after a job run fails.',
        ),
        'Outputs?': type(type(OutputSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('One or more artifacts that represent the output from running the job.'),
        'DataCatalogOutputs?': type(type(DataCatalogOutputSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          ),
        'DatabaseOutputs?': type(type(DatabaseOutputSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write to. ',
          ),
        'ProjectName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Either the name of an existing project, or a combination of a recipe and a dataset to associate with the recipe.',
          ),
        'RecipeReference?': type({
          'Name?': type(RecipeNameSchema).and(type('unknown').describe('The name of the recipe.')),
          'RecipeVersion?': type(RecipeVersionSchema).and(
            type('unknown').describe('The identifier for the version for the recipe. '),
          ),
        }).describe('Represents the name and version of a DataBrew recipe.'),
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
          'The maximum number of nodes that DataBrew can consume when the job processes data.',
        ),
        'MaxRetries?': type('number.integer >= 0').describe(
          'The maximum number of times to retry the job after a job run fails.',
        ),
        'Outputs?': type(type(OutputSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('One or more artifacts that represent the output from running the job. '),
        'DataCatalogOutputs?': type(type(DataCatalogOutputSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          ),
        'DatabaseOutputs?': type(type(DatabaseOutputSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
          ),
        RoleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          ),
        'Timeout?': type('number.integer >= 0').describe(
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
