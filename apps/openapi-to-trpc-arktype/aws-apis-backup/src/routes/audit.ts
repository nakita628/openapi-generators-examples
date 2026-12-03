import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateFrameworkOutputSchema,
  CreateReportPlanOutputSchema,
  DescribeFrameworkOutputSchema,
  DescribeReportJobOutputSchema,
  DescribeReportPlanOutputSchema,
  FormatListSchema,
  FrameworkControlSchema,
  IntegerSchema,
  ListFrameworksOutputSchema,
  ListReportJobsOutputSchema,
  ListReportPlansOutputSchema,
  StartReportJobOutputSchema,
  StringListSchema,
  StringSchema,
  UpdateFrameworkOutputSchema,
  UpdateReportPlanOutputSchema,
} from '../components'

const t = initTRPC.create()

export const auditRouter = t.router({
  getAuditFrameworks: t.procedure
    .input(
      type({
        'MaxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'NextToken?': 'string',
      }),
    )
    .output(ListFrameworksOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuditFrameworks: t.procedure
    .input(
      type({
        FrameworkName: type('string')
          .and(/[a-zA-Z][_a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
          ),
        'FrameworkDescription?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('An optional description of the framework with a maximum of 1,024 characters.'),
        FrameworkControls: type(FrameworkControlSchema)
          .array()
          .describe(
            'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
          ),
        'IdempotencyToken?': type('string').describe(
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        ),
        'FrameworkTags?': type({ '[string]': StringSchema }).describe(
          'Metadata that you can assign to help organize the frameworks that you create. Each tag is a key-value pair.',
        ),
      }),
    )
    .output(CreateFrameworkOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditReportPlans: t.procedure
    .input(
      type({
        'MaxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'NextToken?': 'string',
      }),
    )
    .output(ListReportPlansOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuditReportPlans: t.procedure
    .input(
      type({
        ReportPlanName: type('string')
          .and(/[a-zA-Z][_a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The unique name of the report plan. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
          ),
        'ReportPlanDescription?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'An optional description of the report plan with a maximum of 1,024 characters.',
          ),
        ReportDeliveryChannel: type({
          'S3BucketName?': type(StringSchema).and(
            type('unknown').describe(
              'The unique name of the S3 bucket that receives your reports.',
            ),
          ),
          'S3KeyPrefix?': type(StringSchema).and(
            type('unknown').describe(
              'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
            ),
          ),
          'Formats?': type(FormatListSchema).and(
            type('unknown').describe(
              'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
            ),
          ),
        }).describe(
          'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
        ),
        ReportSetting: type({
          'ReportTemplate?': type(StringSchema).and(
            type('unknown').describe(
              '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
            ),
          ),
          'FrameworkArns?': type(StringListSchema).and(
            type('unknown').describe(
              'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
            ),
          ),
          'NumberOfFrameworks?': type(IntegerSchema).and(
            type('unknown').describe('The number of frameworks a report covers.'),
          ),
          'Accounts?': type(StringListSchema).and(
            type('unknown').describe('These are the accounts to be included in the report.'),
          ),
          'OrganizationUnits?': type(StringListSchema).and(
            type('unknown').describe(
              'These are the Organizational Units to be included in the report.',
            ),
          ),
          'Regions?': type(StringListSchema).and(
            type('unknown').describe('These are the Regions to be included in the report.'),
          ),
        }).describe('Contains detailed information about a report setting.'),
        'ReportPlanTags?': type({ '[string]': StringSchema }).describe(
          'Metadata that you can assign to help organize the report plans that you create. Each tag is a key-value pair.',
        ),
        'IdempotencyToken?': type('string').describe(
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        ),
      }),
    )
    .output(CreateReportPlanOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditFrameworksFrameworkName: t.procedure
    .input(
      type({
        frameworkName: type('string')
          .and(/[a-zA-Z][_a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(DescribeFrameworkOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuditFrameworksFrameworkName: t.procedure
    .input(
      type({
        frameworkName: type('string')
          .and(/[a-zA-Z][_a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'FrameworkDescription?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('An optional description of the framework with a maximum 1,024 characters.'),
        'FrameworkControls?': type(FrameworkControlSchema)
          .array()
          .describe(
            'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
          ),
        'IdempotencyToken?': type('string').describe(
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        ),
      }),
    )
    .output(UpdateFrameworkOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuditFrameworksFrameworkName: t.procedure
    .input(
      type({
        frameworkName: type('string')
          .and(/[a-zA-Z][_a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditReportPlansReportPlanName: t.procedure
    .input(
      type({
        reportPlanName: type('string')
          .and(/[a-zA-Z][_a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(DescribeReportPlanOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuditReportPlansReportPlanName: t.procedure
    .input(
      type({
        reportPlanName: type('string')
          .and(/[a-zA-Z][_a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'ReportPlanDescription?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('An optional description of the report plan with a maximum 1,024 characters.'),
        'ReportDeliveryChannel?': type({
          'S3BucketName?': type(StringSchema).and(
            type('unknown').describe(
              'The unique name of the S3 bucket that receives your reports.',
            ),
          ),
          'S3KeyPrefix?': type(StringSchema).and(
            type('unknown').describe(
              'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
            ),
          ),
          'Formats?': type(FormatListSchema).and(
            type('unknown').describe(
              'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
            ),
          ),
        }).describe(
          'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
        ),
        'ReportSetting?': type({
          'ReportTemplate?': type(StringSchema).and(
            type('unknown').describe(
              '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
            ),
          ),
          'FrameworkArns?': type(StringListSchema).and(
            type('unknown').describe(
              'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
            ),
          ),
          'NumberOfFrameworks?': type(IntegerSchema).and(
            type('unknown').describe('The number of frameworks a report covers.'),
          ),
          'Accounts?': type(StringListSchema).and(
            type('unknown').describe('These are the accounts to be included in the report.'),
          ),
          'OrganizationUnits?': type(StringListSchema).and(
            type('unknown').describe(
              'These are the Organizational Units to be included in the report.',
            ),
          ),
          'Regions?': type(StringListSchema).and(
            type('unknown').describe('These are the Regions to be included in the report.'),
          ),
        }).describe('Contains detailed information about a report setting.'),
        'IdempotencyToken?': type('string').describe(
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        ),
      }),
    )
    .output(UpdateReportPlanOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuditReportPlansReportPlanName: t.procedure
    .input(
      type({
        reportPlanName: type('string')
          .and(/[a-zA-Z][_a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditReportJobsReportJobId: t.procedure
    .input(type({ reportJobId: 'string' }))
    .output(DescribeReportJobOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditReportJobs: t.procedure
    .input(
      type({
        'ReportPlanName?': type('string')
          .and(/[a-zA-Z][_a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'CreationBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'CreationAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Status?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'NextToken?': 'string',
      }),
    )
    .output(ListReportJobsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuditReportJobsReportPlanName: t.procedure
    .input(
      type({
        reportPlanName: type('string')
          .and(/[a-zA-Z][_a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'IdempotencyToken?': type('string').describe(
          'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartReportJobInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
        ),
      }),
    )
    .output(StartReportJobOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
