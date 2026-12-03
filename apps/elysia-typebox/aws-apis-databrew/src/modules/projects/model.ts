import { t, type UnwrapSchema } from 'elysia'
import {
  AnalyticsModeSchema,
  ColumnRangeSchema,
  ConditionExpressionListSchema,
  HiddenColumnListSchema,
  RecipeActionSchema,
  RowRangeSchema,
  SampleSizeSchema,
  SampleTypeSchema,
  StartColumnIndexSchema,
  StartRowIndexSchema,
  TagValueSchema,
} from '../../components/schemas'

export const ProjectsModel = {
  ListProjectsQuery: t.Object({
    nextToken: t.Optional(t.String({ minLength: 1, maxLength: 2000 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListProjectsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateProjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateProjectBody: t.Object({
    DatasetName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The name of an existing dataset to associate this project with.',
    }),
    Name: t.String({
      minLength: 1,
      maxLength: 255,
      description:
        'A unique name for the new project. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
    }),
    RecipeName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The name of an existing recipe to associate with the project.',
    }),
    Sample: t.Optional(
      t.Object(
        {
          Size: t.Optional(t.Intersect([SampleSizeSchema, t.Unknown()])),
          Type: t.Optional(t.Intersect([SampleTypeSchema, t.Unknown()])),
        },
        {
          description:
            'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
        },
      ),
    ),
    RoleArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description:
        'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed for this request.',
    }),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 200,
        description: 'Metadata tags to apply to this project.',
      }),
    ),
  }),
  DescribeProjectParams: t.Object({ name: t.String({ minLength: 1, maxLength: 255 }) }),
  DescribeProjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateProjectParams: t.Object({ name: t.String({ minLength: 1, maxLength: 255 }) }),
  UpdateProjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateProjectBody: t.Object({
    Sample: t.Optional(
      t.Object(
        {
          Size: t.Optional(t.Intersect([SampleSizeSchema, t.Unknown()])),
          Type: t.Optional(t.Intersect([SampleTypeSchema, t.Unknown()])),
        },
        {
          description:
            'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
        },
      ),
    ),
    RoleArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description: 'The Amazon Resource Name (ARN) of the IAM role to be assumed for this request.',
    }),
  }),
  DeleteProjectParams: t.Object({ name: t.String({ minLength: 1, maxLength: 255 }) }),
  DeleteProjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SendProjectSessionActionParams: t.Object({ name: t.String({ minLength: 1, maxLength: 255 }) }),
  SendProjectSessionActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SendProjectSessionActionBody: t.Object({
    Preview: t.Optional(
      t.Boolean({
        description: 'If true, the result of the recipe step will be returned, but not applied.',
      }),
    ),
    RecipeStep: t.Optional(
      t.Object(
        {
          Action: t.Optional(t.Intersect([RecipeActionSchema, t.Unknown()])),
          ConditionExpressions: t.Optional(
            t.Intersect([ConditionExpressionListSchema, t.Unknown()]),
          ),
        },
        { description: 'Represents a single step from a DataBrew recipe to be performed.' },
      ),
    ),
    StepIndex: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'The index from which to preview a step. This index is used to preview the result of steps that have already been applied, so that the resulting view frame is from earlier in the view frame stack.',
      }),
    ),
    ClientSessionId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$',
        minLength: 1,
        maxLength: 255,
        description:
          "A unique identifier for an interactive session that's currently open and ready for work. The action will be performed on this session.",
      }),
    ),
    ViewFrame: t.Optional(
      t.Object(
        {
          StartColumnIndex: t.Optional(t.Intersect([StartColumnIndexSchema, t.Unknown()])),
          ColumnRange: t.Optional(t.Intersect([ColumnRangeSchema, t.Unknown()])),
          HiddenColumns: t.Optional(t.Intersect([HiddenColumnListSchema, t.Unknown()])),
          StartRowIndex: t.Optional(t.Intersect([StartRowIndexSchema, t.Unknown()])),
          RowRange: t.Optional(t.Intersect([RowRangeSchema, t.Unknown()])),
          Analytics: t.Optional(t.Intersect([AnalyticsModeSchema, t.Unknown()])),
        },
        { description: 'Represents the data being transformed during an action.' },
      ),
    ),
  }),
  StartProjectSessionParams: t.Object({ name: t.String({ minLength: 1, maxLength: 255 }) }),
  StartProjectSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartProjectSessionBody: t.Object({
    AssumeControl: t.Optional(
      t.Boolean({
        description:
          'A value that, if true, enables you to take control of a session, even if a different client is currently accessing the project.',
      }),
    ),
  }),
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
