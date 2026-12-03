import { t, type UnwrapSchema } from 'elysia'
import {
  FormatListSchema,
  FrameworkControlSchema,
  IntegerSchema,
  StringSchema,
  StringListSchema,
} from '../../components/schemas'

export const AuditModel = {
  ListFrameworksQuery: t.Object({
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
  }),
  ListFrameworksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFrameworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFrameworkBody: t.Object({
    FrameworkName: t.String({
      pattern: '[a-zA-Z][_a-zA-Z0-9]*',
      minLength: 1,
      maxLength: 256,
      description:
        'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
    }),
    FrameworkDescription: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 0,
        maxLength: 1024,
        description: 'An optional description of the framework with a maximum of 1,024 characters.',
      }),
    ),
    FrameworkControls: t.Array(FrameworkControlSchema, {
      description:
        'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
    }),
    IdempotencyToken: t.Optional(
      t.String({
        description:
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      }),
    ),
    FrameworkTags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'Metadata that you can assign to help organize the frameworks that you create. Each tag is a key-value pair.',
      }),
    ),
  }),
  ListReportPlansQuery: t.Object({
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
  }),
  ListReportPlansHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateReportPlanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateReportPlanBody: t.Object({
    ReportPlanName: t.String({
      pattern: '[a-zA-Z][_a-zA-Z0-9]*',
      minLength: 1,
      maxLength: 256,
      description:
        'The unique name of the report plan. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
    }),
    ReportPlanDescription: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 0,
        maxLength: 1024,
        description:
          'An optional description of the report plan with a maximum of 1,024 characters.',
      }),
    ),
    ReportDeliveryChannel: t.Object(
      {
        S3BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        S3KeyPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        Formats: t.Optional(t.Intersect([FormatListSchema, t.Unknown()])),
      },
      {
        description:
          'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
      },
    ),
    ReportSetting: t.Object(
      {
        ReportTemplate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        FrameworkArns: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
        NumberOfFrameworks: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        Accounts: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
        OrganizationUnits: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
        Regions: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
      },
      { description: 'Contains detailed information about a report setting.' },
    ),
    ReportPlanTags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'Metadata that you can assign to help organize the report plans that you create. Each tag is a key-value pair.',
      }),
    ),
    IdempotencyToken: t.Optional(
      t.String({
        description:
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      }),
    ),
  }),
  DescribeFrameworkParams: t.Object({
    frameworkName: t.String({ pattern: '[a-zA-Z][_a-zA-Z0-9]*', minLength: 1, maxLength: 256 }),
  }),
  DescribeFrameworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFrameworkParams: t.Object({
    frameworkName: t.String({ pattern: '[a-zA-Z][_a-zA-Z0-9]*', minLength: 1, maxLength: 256 }),
  }),
  UpdateFrameworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFrameworkBody: t.Object({
    FrameworkDescription: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 0,
        maxLength: 1024,
        description: 'An optional description of the framework with a maximum 1,024 characters.',
      }),
    ),
    FrameworkControls: t.Optional(
      t.Array(FrameworkControlSchema, {
        description:
          'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
      }),
    ),
    IdempotencyToken: t.Optional(
      t.String({
        description:
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      }),
    ),
  }),
  DeleteFrameworkParams: t.Object({
    frameworkName: t.String({ pattern: '[a-zA-Z][_a-zA-Z0-9]*', minLength: 1, maxLength: 256 }),
  }),
  DeleteFrameworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeReportPlanParams: t.Object({
    reportPlanName: t.String({ pattern: '[a-zA-Z][_a-zA-Z0-9]*', minLength: 1, maxLength: 256 }),
  }),
  DescribeReportPlanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateReportPlanParams: t.Object({
    reportPlanName: t.String({ pattern: '[a-zA-Z][_a-zA-Z0-9]*', minLength: 1, maxLength: 256 }),
  }),
  UpdateReportPlanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateReportPlanBody: t.Object({
    ReportPlanDescription: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 0,
        maxLength: 1024,
        description: 'An optional description of the report plan with a maximum 1,024 characters.',
      }),
    ),
    ReportDeliveryChannel: t.Optional(
      t.Object(
        {
          S3BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          S3KeyPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Formats: t.Optional(t.Intersect([FormatListSchema, t.Unknown()])),
        },
        {
          description:
            'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
        },
      ),
    ),
    ReportSetting: t.Optional(
      t.Object(
        {
          ReportTemplate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          FrameworkArns: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          NumberOfFrameworks: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          Accounts: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          OrganizationUnits: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          Regions: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
        },
        { description: 'Contains detailed information about a report setting.' },
      ),
    ),
    IdempotencyToken: t.Optional(
      t.String({
        description:
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      }),
    ),
  }),
  DeleteReportPlanParams: t.Object({
    reportPlanName: t.String({ pattern: '[a-zA-Z][_a-zA-Z0-9]*', minLength: 1, maxLength: 256 }),
  }),
  DeleteReportPlanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeReportJobParams: t.Object({ reportPlanName: t.String() }),
  DescribeReportJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListReportJobsQuery: t.Object({
    ReportPlanName: t.Optional(
      t.String({ pattern: '[a-zA-Z][_a-zA-Z0-9]*', minLength: 1, maxLength: 256 }),
    ),
    CreationBefore: t.Optional(t.Date()),
    CreationAfter: t.Optional(t.Date()),
    Status: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
  }),
  ListReportJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartReportJobParams: t.Object({
    reportPlanName: t.String({ pattern: '[a-zA-Z][_a-zA-Z0-9]*', minLength: 1, maxLength: 256 }),
  }),
  StartReportJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartReportJobBody: t.Object({
    IdempotencyToken: t.Optional(
      t.String({
        description:
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartReportJobInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      }),
    ),
  }),
} as const

export type AuditModel = { [k in keyof typeof AuditModel]: UnwrapSchema<(typeof AuditModel)[k]> }
