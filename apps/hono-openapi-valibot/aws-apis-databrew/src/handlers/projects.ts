import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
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
          v.description('The name of an existing dataset to associate this project with.'),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'A unique name for the new project. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        ),
        RecipeName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name of an existing recipe to associate with the project.'),
        ),
        Sample: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Size: v.intersect([
                  SampleSizeSchema,
                  v.pipe(v.any(), v.description('The number of rows in the sample.')),
                ]),
                Type: v.intersect([
                  SampleTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description('The way in which DataBrew obtains rows from a dataset.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
            ),
          ),
        ),
        RoleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed for this request.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Metadata tags to apply to this project.'),
          ),
        ),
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
    validator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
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
    validator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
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
        Sample: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Size: v.intersect([
                  SampleSizeSchema,
                  v.pipe(v.any(), v.description('The number of rows in the sample.')),
                ]),
                Type: v.intersect([
                  SampleTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description('The way in which DataBrew obtains rows from a dataset.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
            ),
          ),
        ),
        RoleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role to be assumed for this request.',
          ),
        ),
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
    validator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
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
    validator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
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
      v.partial(
        v.object({
          Preview: v.pipe(
            v.boolean(),
            v.description(
              'If true, the result of the recipe step will be returned, but not applied.',
            ),
          ),
          RecipeStep: v.pipe(
            v.partial(
              v.object({
                Action: v.intersect([
                  RecipeActionSchema,
                  v.pipe(
                    v.any(),
                    v.description('The particular action to be performed in the recipe step.'),
                  ),
                ]),
                ConditionExpressions: v.intersect([
                  ConditionExpressionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>One or more conditions that must be met for the recipe step to succeed.</p> <note> <p>All of the conditions in the array must be met. In other words, all of the conditions must be combined using a logical AND operation.</p> </note>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Represents a single step from a DataBrew recipe to be performed.'),
          ),
          StepIndex: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'The index from which to preview a step. This index is used to preview the result of steps that have already been applied, so that the resulting view frame is from earlier in the view frame stack.',
            ),
          ),
          ClientSessionId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description(
              "A unique identifier for an interactive session that's currently open and ready for work. The action will be performed on this session.",
            ),
          ),
          ViewFrame: v.pipe(
            v.partial(
              v.object({
                StartColumnIndex: v.intersect([
                  StartColumnIndexSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The starting index for the range of columns to return in the view frame.',
                    ),
                  ),
                ]),
                ColumnRange: v.intersect([
                  ColumnRangeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The number of columns to include in the view frame, beginning with the <code>StartColumnIndex</code> value and ignoring any columns in the <code>HiddenColumns</code> list.',
                    ),
                  ),
                ]),
                HiddenColumns: v.intersect([
                  HiddenColumnListSchema,
                  v.pipe(v.any(), v.description('A list of columns to hide in the view frame.')),
                ]),
                StartRowIndex: v.intersect([
                  StartRowIndexSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The starting index for the range of rows to return in the view frame.',
                    ),
                  ),
                ]),
                RowRange: v.intersect([
                  RowRangeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The number of rows to include in the view frame, beginning with the <code>StartRowIndex</code> value.',
                    ),
                  ),
                ]),
                Analytics: v.intersect([
                  AnalyticsModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Controls if analytics computation is enabled or disabled. Enabled by default.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Represents the data being transformed during an action.'),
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
    validator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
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
      v.partial(
        v.object({
          AssumeControl: v.pipe(
            v.boolean(),
            v.description(
              'A value that, if true, enables you to take control of a session, even if a different client is currently accessing the project.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
