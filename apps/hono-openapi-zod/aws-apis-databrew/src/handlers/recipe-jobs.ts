import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          .meta({ description: 'The name of the dataset that this job processes.' })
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
        Name: z
          .string()
          .min(1)
          .max(240)
          .meta({
            description:
              'A unique name for the job. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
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
              'The maximum number of nodes that DataBrew can consume when the job processes data.',
          })
          .exactOptional(),
        MaxRetries: z
          .int()
          .min(0)
          .meta({
            description: 'The maximum number of times to retry the job after a job run fails.',
          })
          .exactOptional(),
        Outputs: z
          .array(OutputSchema)
          .min(1)
          .meta({
            description: 'One or more artifacts that represent the output from running the job.',
          })
          .exactOptional(),
        DataCatalogOutputs: z
          .array(DataCatalogOutputSchema)
          .min(1)
          .meta({
            description:
              'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          })
          .exactOptional(),
        DatabaseOutputs: z
          .array(DatabaseOutputSchema)
          .min(1)
          .meta({
            description:
              'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write to. ',
          })
          .exactOptional(),
        ProjectName: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'Either the name of an existing project, or a combination of a recipe and a dataset to associate with the recipe.',
          })
          .exactOptional(),
        RecipeReference: z
          .object({
            Name: z
              .intersection(
                RecipeNameSchema,
                z.any().meta({ description: 'The name of the recipe.' }),
              )
              .exactOptional(),
            RecipeVersion: z
              .intersection(
                RecipeVersionSchema,
                z.any().meta({ description: 'The identifier for the version for the recipe. ' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Represents the name and version of a DataBrew recipe.' })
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
              'The maximum number of nodes that DataBrew can consume when the job processes data.',
          })
          .exactOptional(),
        MaxRetries: z
          .int()
          .min(0)
          .meta({
            description: 'The maximum number of times to retry the job after a job run fails.',
          })
          .exactOptional(),
        Outputs: z
          .array(OutputSchema)
          .min(1)
          .meta({
            description: 'One or more artifacts that represent the output from running the job. ',
          })
          .exactOptional(),
        DataCatalogOutputs: z
          .array(DataCatalogOutputSchema)
          .min(1)
          .meta({
            description:
              'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          })
          .exactOptional(),
        DatabaseOutputs: z
          .array(DatabaseOutputSchema)
          .min(1)
          .meta({
            description:
              'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
