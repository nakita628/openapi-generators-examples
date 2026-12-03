import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  TagValueSchema,
  ServiceQuotaExceededExceptionSchema,
  CreateProjectResponseSchema,
  SampleSizeSchema,
  SampleTypeSchema,
  InternalServerExceptionSchema,
  DeleteProjectResponseSchema,
  DescribeProjectResponseSchema,
  ListProjectsResponseSchema,
  SendProjectSessionActionResponseSchema,
  RecipeActionSchema,
  ConditionExpressionListSchema,
  StartColumnIndexSchema,
  ColumnRangeSchema,
  HiddenColumnListSchema,
  StartRowIndexSchema,
  RowRangeSchema,
  AnalyticsModeSchema,
  StartProjectSessionResponseSchema,
  UpdateProjectResponseSchema,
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

export const projectsHandler = new Hono()
  .get(
    '/projects',
    describeRoute({
      operationId: 'ListProjects',
      description: 'Lists all of the DataBrew projects that are defined.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListProjectsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          nextToken: Type.Optional(Type.String({ minLength: 1, maxLength: 2000 })),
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
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
  .post(
    '/projects',
    describeRoute({
      operationId: 'CreateProject',
      description: 'Creates a new DataBrew project.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateProjectResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '483': {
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
            description: 'The name of an existing dataset to associate this project with.',
          }),
          Name: Type.String({
            minLength: 1,
            maxLength: 255,
            description:
              'A unique name for the new project. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          }),
          RecipeName: Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'The name of an existing recipe to associate with the project.',
          }),
          Sample: Type.Optional(
            Type.Object(
              {
                Size: Type.Optional(
                  Type.Intersect([
                    SampleSizeSchema,
                    Type.Any({ description: 'The number of rows in the sample.' }),
                  ]),
                ),
                Type: Type.Optional(
                  Type.Intersect([
                    SampleTypeSchema,
                    Type.Any({
                      description: 'The way in which DataBrew obtains rows from a dataset.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
              },
            ),
          ),
          RoleArn: Type.String({
            minLength: 20,
            maxLength: 2048,
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed for this request.',
          }),
          Tags: Type.Optional(
            Type.Record(Type.String(), TagValueSchema, {
              minProperties: 1,
              maxProperties: 200,
              description: 'Metadata tags to apply to this project.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:name',
    describeRoute({
      operationId: 'DescribeProject',
      description: 'Returns the definition of a specific DataBrew project.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeProjectResponseSchema)),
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
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String({ minLength: 1, maxLength: 255 }) })),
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
    '/projects/:name',
    describeRoute({
      operationId: 'UpdateProject',
      description: 'Modifies the definition of an existing DataBrew project.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateProjectResponseSchema)),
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
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String({ minLength: 1, maxLength: 255 }) })),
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
          Sample: Type.Optional(
            Type.Object(
              {
                Size: Type.Optional(
                  Type.Intersect([
                    SampleSizeSchema,
                    Type.Any({ description: 'The number of rows in the sample.' }),
                  ]),
                ),
                Type: Type.Optional(
                  Type.Intersect([
                    SampleTypeSchema,
                    Type.Any({
                      description: 'The way in which DataBrew obtains rows from a dataset.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
              },
            ),
          ),
          RoleArn: Type.String({
            minLength: 20,
            maxLength: 2048,
            description:
              'The Amazon Resource Name (ARN) of the IAM role to be assumed for this request.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:name',
    describeRoute({
      operationId: 'DeleteProject',
      description: 'Deletes an existing DataBrew project.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteProjectResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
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
      toStandardSchemaV1(Type.Object({ name: Type.String({ minLength: 1, maxLength: 255 }) })),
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
    '/projects/:name/sendProjectSessionAction',
    describeRoute({
      operationId: 'SendProjectSessionAction',
      description:
        "Performs a recipe step within an interactive DataBrew session that's currently open.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SendProjectSessionActionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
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
      toStandardSchemaV1(Type.Object({ name: Type.String({ minLength: 1, maxLength: 255 }) })),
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
          Preview: Type.Optional(
            Type.Boolean({
              description:
                'If true, the result of the recipe step will be returned, but not applied.',
            }),
          ),
          RecipeStep: Type.Optional(
            Type.Object(
              {
                Action: Type.Optional(
                  Type.Intersect([
                    RecipeActionSchema,
                    Type.Any({
                      description: 'The particular action to be performed in the recipe step.',
                    }),
                  ]),
                ),
                ConditionExpressions: Type.Optional(
                  Type.Intersect([
                    ConditionExpressionListSchema,
                    Type.Any({
                      description:
                        '<p>One or more conditions that must be met for the recipe step to succeed.</p> <note> <p>All of the conditions in the array must be met. In other words, all of the conditions must be combined using a logical AND operation.</p> </note>',
                    }),
                  ]),
                ),
              },
              { description: 'Represents a single step from a DataBrew recipe to be performed.' },
            ),
          ),
          StepIndex: Type.Optional(
            Type.Integer({
              minimum: 0,
              description:
                'The index from which to preview a step. This index is used to preview the result of steps that have already been applied, so that the resulting view frame is from earlier in the view frame stack.',
            }),
          ),
          ClientSessionId: Type.Optional(
            Type.String({
              pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$',
              minLength: 1,
              maxLength: 255,
              description:
                "A unique identifier for an interactive session that's currently open and ready for work. The action will be performed on this session.",
            }),
          ),
          ViewFrame: Type.Optional(
            Type.Object(
              {
                StartColumnIndex: Type.Optional(
                  Type.Intersect([
                    StartColumnIndexSchema,
                    Type.Any({
                      description:
                        'The starting index for the range of columns to return in the view frame.',
                    }),
                  ]),
                ),
                ColumnRange: Type.Optional(
                  Type.Intersect([
                    ColumnRangeSchema,
                    Type.Any({
                      description:
                        'The number of columns to include in the view frame, beginning with the <code>StartColumnIndex</code> value and ignoring any columns in the <code>HiddenColumns</code> list.',
                    }),
                  ]),
                ),
                HiddenColumns: Type.Optional(
                  Type.Intersect([
                    HiddenColumnListSchema,
                    Type.Any({ description: 'A list of columns to hide in the view frame.' }),
                  ]),
                ),
                StartRowIndex: Type.Optional(
                  Type.Intersect([
                    StartRowIndexSchema,
                    Type.Any({
                      description:
                        'The starting index for the range of rows to return in the view frame.',
                    }),
                  ]),
                ),
                RowRange: Type.Optional(
                  Type.Intersect([
                    RowRangeSchema,
                    Type.Any({
                      description:
                        'The number of rows to include in the view frame, beginning with the <code>StartRowIndex</code> value.',
                    }),
                  ]),
                ),
                Analytics: Type.Optional(
                  Type.Intersect([
                    AnalyticsModeSchema,
                    Type.Any({
                      description:
                        'Controls if analytics computation is enabled or disabled. Enabled by default.',
                    }),
                  ]),
                ),
              },
              { description: 'Represents the data being transformed during an action.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:name/startProjectSession',
    describeRoute({
      operationId: 'StartProjectSession',
      description:
        'Creates an interactive session, enabling you to manipulate data in a DataBrew project.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartProjectSessionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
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
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String({ minLength: 1, maxLength: 255 }) })),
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
          AssumeControl: Type.Optional(
            Type.Boolean({
              description:
                'A value that, if true, enables you to take control of a session, even if a different client is currently accessing the project.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
