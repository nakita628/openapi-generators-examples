import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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

export const projectsHandler = new Hono()
  .get(
    '/projects',
    describeRoute({
      operationId: 'ListProjects',
      description: 'Lists all of the DataBrew projects that are defined.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListProjectsResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        nextToken: z.string().min(1).max(2000).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(CreateProjectResponseSchema) } },
        },
        '480': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '483': {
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
          .meta({ description: 'The name of an existing dataset to associate this project with.' }),
        Name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'A unique name for the new project. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          }),
        RecipeName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name of an existing recipe to associate with the project.' }),
        Sample: z
          .object({
            Size: z
              .intersection(
                SampleSizeSchema,
                z.any().meta({ description: 'The number of rows in the sample.' }),
              )
              .exactOptional(),
            Type: z
              .intersection(
                SampleTypeSchema,
                z
                  .any()
                  .meta({ description: 'The way in which DataBrew obtains rows from a dataset.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
          })
          .exactOptional(),
        RoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed for this request.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Metadata tags to apply to this project.' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DescribeProjectResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string().min(1).max(255) })),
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
          content: { 'application/json': { schema: resolver(UpdateProjectResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string().min(1).max(255) })),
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
        Sample: z
          .object({
            Size: z
              .intersection(
                SampleSizeSchema,
                z.any().meta({ description: 'The number of rows in the sample.' }),
              )
              .exactOptional(),
            Type: z
              .intersection(
                SampleTypeSchema,
                z
                  .any()
                  .meta({ description: 'The way in which DataBrew obtains rows from a dataset.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
          })
          .exactOptional(),
        RoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role to be assumed for this request.',
          }),
      }),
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
          content: { 'application/json': { schema: resolver(DeleteProjectResponseSchema) } },
        },
        '480': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
    validator('param', z.object({ name: z.string().min(1).max(255) })),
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
            'application/json': { schema: resolver(SendProjectSessionActionResponseSchema) },
          },
        },
        '480': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
    validator('param', z.object({ name: z.string().min(1).max(255) })),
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
        Preview: z
          .boolean()
          .meta({
            description:
              'If true, the result of the recipe step will be returned, but not applied.',
          })
          .exactOptional(),
        RecipeStep: z
          .object({
            Action: z
              .intersection(
                RecipeActionSchema,
                z
                  .any()
                  .meta({
                    description: 'The particular action to be performed in the recipe step.',
                  }),
              )
              .exactOptional(),
            ConditionExpressions: z
              .intersection(
                ConditionExpressionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>One or more conditions that must be met for the recipe step to succeed.</p> <note> <p>All of the conditions in the array must be met. In other words, all of the conditions must be combined using a logical AND operation.</p> </note>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Represents a single step from a DataBrew recipe to be performed.' })
          .exactOptional(),
        StepIndex: z
          .int()
          .min(0)
          .meta({
            description:
              'The index from which to preview a step. This index is used to preview the result of steps that have already been applied, so that the resulting view frame is from earlier in the view frame stack.',
          })
          .exactOptional(),
        ClientSessionId: z
          .string()
          .regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)
          .min(1)
          .max(255)
          .meta({
            description:
              "A unique identifier for an interactive session that's currently open and ready for work. The action will be performed on this session.",
          })
          .exactOptional(),
        ViewFrame: z
          .object({
            StartColumnIndex: z
              .intersection(
                StartColumnIndexSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The starting index for the range of columns to return in the view frame.',
                  }),
              )
              .exactOptional(),
            ColumnRange: z
              .intersection(
                ColumnRangeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of columns to include in the view frame, beginning with the <code>StartColumnIndex</code> value and ignoring any columns in the <code>HiddenColumns</code> list.',
                  }),
              )
              .exactOptional(),
            HiddenColumns: z
              .intersection(
                HiddenColumnListSchema,
                z.any().meta({ description: 'A list of columns to hide in the view frame.' }),
              )
              .exactOptional(),
            StartRowIndex: z
              .intersection(
                StartRowIndexSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The starting index for the range of rows to return in the view frame.',
                  }),
              )
              .exactOptional(),
            RowRange: z
              .intersection(
                RowRangeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of rows to include in the view frame, beginning with the <code>StartRowIndex</code> value.',
                  }),
              )
              .exactOptional(),
            Analytics: z
              .intersection(
                AnalyticsModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Controls if analytics computation is enabled or disabled. Enabled by default.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Represents the data being transformed during an action.' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StartProjectSessionResponseSchema) } },
        },
        '480': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '483': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string().min(1).max(255) })),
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
        AssumeControl: z
          .boolean()
          .meta({
            description:
              'A value that, if true, enables you to take control of a session, even if a different client is currently accessing the project.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
