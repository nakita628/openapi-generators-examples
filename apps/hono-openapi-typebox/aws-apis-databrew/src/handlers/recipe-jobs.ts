import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateRecipeJobResponseSchema)),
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
          DatasetName: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 255,
              description: 'The name of the dataset that this job processes.',
            }),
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
          Name: Type.String({
            minLength: 1,
            maxLength: 240,
            description:
              'A unique name for the job. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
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
                'The maximum number of nodes that DataBrew can consume when the job processes data.',
            }),
          ),
          MaxRetries: Type.Optional(
            Type.Integer({
              minimum: 0,
              description: 'The maximum number of times to retry the job after a job run fails.',
            }),
          ),
          Outputs: Type.Optional(
            Type.Array(OutputSchema, {
              minItems: 1,
              description: 'One or more artifacts that represent the output from running the job.',
            }),
          ),
          DataCatalogOutputs: Type.Optional(
            Type.Array(DataCatalogOutputSchema, {
              minItems: 1,
              description:
                'One or more artifacts that represent the Glue Data Catalog output from running the job.',
            }),
          ),
          DatabaseOutputs: Type.Optional(
            Type.Array(DatabaseOutputSchema, {
              minItems: 1,
              description:
                'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write to. ',
            }),
          ),
          ProjectName: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 255,
              description:
                'Either the name of an existing project, or a combination of a recipe and a dataset to associate with the recipe.',
            }),
          ),
          RecipeReference: Type.Optional(
            Type.Object(
              {
                Name: Type.Optional(
                  Type.Intersect([
                    RecipeNameSchema,
                    Type.Any({ description: 'The name of the recipe.' }),
                  ]),
                ),
                RecipeVersion: Type.Optional(
                  Type.Intersect([
                    RecipeVersionSchema,
                    Type.Any({ description: 'The identifier for the version for the recipe. ' }),
                  ]),
                ),
              },
              { description: 'Represents the name and version of a DataBrew recipe.' },
            ),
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
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateRecipeJobResponseSchema)),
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
                'The maximum number of nodes that DataBrew can consume when the job processes data.',
            }),
          ),
          MaxRetries: Type.Optional(
            Type.Integer({
              minimum: 0,
              description: 'The maximum number of times to retry the job after a job run fails.',
            }),
          ),
          Outputs: Type.Optional(
            Type.Array(OutputSchema, {
              minItems: 1,
              description: 'One or more artifacts that represent the output from running the job. ',
            }),
          ),
          DataCatalogOutputs: Type.Optional(
            Type.Array(DataCatalogOutputSchema, {
              minItems: 1,
              description:
                'One or more artifacts that represent the Glue Data Catalog output from running the job.',
            }),
          ),
          DatabaseOutputs: Type.Optional(
            Type.Array(DatabaseOutputSchema, {
              minItems: 1,
              description:
                'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
