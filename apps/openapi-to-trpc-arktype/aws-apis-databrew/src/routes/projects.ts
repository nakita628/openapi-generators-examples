import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnalyticsModeSchema,
  ColumnRangeSchema,
  ConditionExpressionListSchema,
  CreateProjectResponseSchema,
  DeleteProjectResponseSchema,
  DescribeProjectResponseSchema,
  HiddenColumnListSchema,
  ListProjectsResponseSchema,
  RecipeActionSchema,
  RowRangeSchema,
  SampleSizeSchema,
  SampleTypeSchema,
  SendProjectSessionActionResponseSchema,
  StartColumnIndexSchema,
  StartProjectSessionResponseSchema,
  StartRowIndexSchema,
  TagValueSchema,
  UpdateProjectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure
    .input(
      type({
        'nextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListProjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(
      type({
        DatasetName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of an existing dataset to associate this project with.'),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'A unique name for the new project. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        RecipeName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of an existing recipe to associate with the project.'),
        'Sample?': type({
          'Size?': type(SampleSizeSchema).and(
            type('unknown').describe('The number of rows in the sample.'),
          ),
          'Type?': type(SampleTypeSchema).and(
            type('unknown').describe('The way in which DataBrew obtains rows from a dataset.'),
          ),
        }).describe(
          'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
        ),
        RoleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed for this request.',
          ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata tags to apply to this project.',
        ),
      }),
    )
    .output(CreateProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsName: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DescribeProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsName: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Sample?': type({
          'Size?': type(SampleSizeSchema).and(
            type('unknown').describe('The number of rows in the sample.'),
          ),
          'Type?': type(SampleTypeSchema).and(
            type('unknown').describe('The way in which DataBrew obtains rows from a dataset.'),
          ),
        }).describe(
          'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
        ),
        RoleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the IAM role to be assumed for this request.',
          ),
      }),
    )
    .output(UpdateProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsName: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsNameSendProjectSessionAction: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Preview?': type('boolean').describe(
          'If true, the result of the recipe step will be returned, but not applied.',
        ),
        'RecipeStep?': type({
          'Action?': type(RecipeActionSchema).and(
            type('unknown').describe('The particular action to be performed in the recipe step.'),
          ),
          'ConditionExpressions?': type(ConditionExpressionListSchema).and(
            type('unknown').describe(
              '<p>One or more conditions that must be met for the recipe step to succeed.</p> <note> <p>All of the conditions in the array must be met. In other words, all of the conditions must be combined using a logical AND operation.</p> </note>',
            ),
          ),
        }).describe('Represents a single step from a DataBrew recipe to be performed.'),
        'StepIndex?': type('number.integer >= 0').describe(
          'The index from which to preview a step. This index is used to preview the result of steps that have already been applied, so that the resulting view frame is from earlier in the view frame stack.',
        ),
        'ClientSessionId?': type('string')
          .and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "A unique identifier for an interactive session that's currently open and ready for work. The action will be performed on this session.",
          ),
        'ViewFrame?': type({
          'StartColumnIndex?': type(StartColumnIndexSchema).and(
            type('unknown').describe(
              'The starting index for the range of columns to return in the view frame.',
            ),
          ),
          'ColumnRange?': type(ColumnRangeSchema).and(
            type('unknown').describe(
              'The number of columns to include in the view frame, beginning with the <code>StartColumnIndex</code> value and ignoring any columns in the <code>HiddenColumns</code> list.',
            ),
          ),
          'HiddenColumns?': type(HiddenColumnListSchema).and(
            type('unknown').describe('A list of columns to hide in the view frame.'),
          ),
          'StartRowIndex?': type(StartRowIndexSchema).and(
            type('unknown').describe(
              'The starting index for the range of rows to return in the view frame.',
            ),
          ),
          'RowRange?': type(RowRangeSchema).and(
            type('unknown').describe(
              'The number of rows to include in the view frame, beginning with the <code>StartRowIndex</code> value.',
            ),
          ),
          'Analytics?': type(AnalyticsModeSchema).and(
            type('unknown').describe(
              'Controls if analytics computation is enabled or disabled. Enabled by default.',
            ),
          ),
        }).describe('Represents the data being transformed during an action.'),
      }),
    )
    .output(SendProjectSessionActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsNameStartProjectSession: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'AssumeControl?': type('boolean').describe(
          'A value that, if true, enables you to take control of a session, even if a different client is currently accessing the project.',
        ),
      }),
    )
    .output(StartProjectSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
