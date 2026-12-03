import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterValueExceptionSchema,
  MissingParameterValueExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ResourceNotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  AlreadyExistsExceptionSchema,
  CreateFrameworkOutputSchema,
  FrameworkControlSchema,
  StringSchema,
  CreateReportPlanOutputSchema,
  FormatListSchema,
  StringListSchema,
  IntegerSchema,
  ConflictExceptionSchema,
  DescribeFrameworkOutputSchema,
  DescribeReportJobOutputSchema,
  DescribeReportPlanOutputSchema,
  ListFrameworksOutputSchema,
  ListReportJobsOutputSchema,
  ListReportPlansOutputSchema,
  StartReportJobOutputSchema,
  UpdateFrameworkOutputSchema,
  UpdateReportPlanOutputSchema,
} from '../components'

export const auditHandler = new Hono()
  .get(
    '/audit/frameworks',
    describeRoute({
      operationId: 'ListFrameworks',
      description:
        'Returns a list of all frameworks for an Amazon Web Services account and Amazon Web Services Region.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListFrameworksOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          MaxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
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
    '/audit/frameworks',
    describeRoute({
      operationId: 'CreateFramework',
      description:
        'Creates a framework with one or more controls. A framework is a collection of controls that you can use to evaluate your backup practices. By using pre-built customizable controls to define your policies, you can evaluate whether your backup practices comply with your policies and which resources are not yet in compliance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateFrameworkOutputSchema) } },
        },
        '480': {
          description: 'AlreadyExistsException',
          content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
        },
        '481': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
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
        FrameworkName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z][_a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description(
            'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
          ),
        ),
        FrameworkDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description(
              'An optional description of the framework with a maximum of 1,024 characters.',
            ),
          ),
        ),
        FrameworkControls: v.pipe(
          v.array(FrameworkControlSchema),
          v.description(
            'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
          ),
        ),
        IdempotencyToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
            ),
          ),
        ),
        FrameworkTags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'Metadata that you can assign to help organize the frameworks that you create. Each tag is a key-value pair.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/report-plans',
    describeRoute({
      operationId: 'ListReportPlans',
      description:
        'Returns a list of your report plans. For detailed information about a single report plan, use <code>DescribeReportPlan</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListReportPlansOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          MaxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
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
    '/audit/report-plans',
    describeRoute({
      operationId: 'CreateReportPlan',
      description:
        '<p>Creates a report plan. A report plan is a document that contains information about the contents of the report and where Backup will deliver it.</p> <p>If you call <code>CreateReportPlan</code> with a plan that already exists, you receive an <code>AlreadyExistsException</code> exception.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateReportPlanOutputSchema) } },
        },
        '480': {
          description: 'AlreadyExistsException',
          content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
        },
        '481': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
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
        ReportPlanName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z][_a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description(
            'The unique name of the report plan. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
          ),
        ),
        ReportPlanDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description(
              'An optional description of the report plan with a maximum of 1,024 characters.',
            ),
          ),
        ),
        ReportDeliveryChannel: v.pipe(
          v.partial(
            v.object({
              S3BucketName: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description('The unique name of the S3 bucket that receives your reports.'),
                ),
              ]),
              S3KeyPrefix: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
                  ),
                ),
              ]),
              Formats: v.intersect([
                FormatListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
          ),
        ),
        ReportSetting: v.pipe(
          v.partial(
            v.object({
              ReportTemplate: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
                  ),
                ),
              ]),
              FrameworkArns: v.intersect([
                StringListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
                  ),
                ),
              ]),
              NumberOfFrameworks: v.intersect([
                IntegerSchema,
                v.pipe(v.any(), v.description('The number of frameworks a report covers.')),
              ]),
              Accounts: v.intersect([
                StringListSchema,
                v.pipe(
                  v.any(),
                  v.description('These are the accounts to be included in the report.'),
                ),
              ]),
              OrganizationUnits: v.intersect([
                StringListSchema,
                v.pipe(
                  v.any(),
                  v.description('These are the Organizational Units to be included in the report.'),
                ),
              ]),
              Regions: v.intersect([
                StringListSchema,
                v.pipe(
                  v.any(),
                  v.description('These are the Regions to be included in the report.'),
                ),
              ]),
            }),
          ),
          v.description('Contains detailed information about a report setting.'),
        ),
        ReportPlanTags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'Metadata that you can assign to help organize the report plans that you create. Each tag is a key-value pair.',
            ),
          ),
        ),
        IdempotencyToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/frameworks/:frameworkName',
    describeRoute({
      operationId: 'DescribeFramework',
      description: 'Returns the framework details for the specified <code>FrameworkName</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeFrameworkOutputSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        frameworkName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][_a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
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
    '/audit/frameworks/:frameworkName',
    describeRoute({
      operationId: 'UpdateFramework',
      description:
        'Updates an existing framework identified by its <code>FrameworkName</code> with the input document in JSON format.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateFrameworkOutputSchema) } },
        },
        '480': {
          description: 'AlreadyExistsException',
          content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '484': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        frameworkName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][_a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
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
          FrameworkDescription: v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description(
              'An optional description of the framework with a maximum 1,024 characters.',
            ),
          ),
          FrameworkControls: v.pipe(
            v.array(FrameworkControlSchema),
            v.description(
              'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
            ),
          ),
          IdempotencyToken: v.pipe(
            v.string(),
            v.description(
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audit/frameworks/:frameworkName',
    describeRoute({
      operationId: 'DeleteFramework',
      description: 'Deletes the framework specified by a framework name.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        frameworkName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][_a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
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
  .get(
    '/audit/report-plans/:reportPlanName',
    describeRoute({
      operationId: 'DescribeReportPlan',
      description:
        'Returns a list of all report plans for an Amazon Web Services account and Amazon Web Services Region.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeReportPlanOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        reportPlanName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][_a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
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
    '/audit/report-plans/:reportPlanName',
    describeRoute({
      operationId: 'UpdateReportPlan',
      description:
        'Updates an existing report plan identified by its <code>ReportPlanName</code> with the input document in JSON format.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateReportPlanOutputSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        reportPlanName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][_a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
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
          ReportPlanDescription: v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description(
              'An optional description of the report plan with a maximum 1,024 characters.',
            ),
          ),
          ReportDeliveryChannel: v.pipe(
            v.partial(
              v.object({
                S3BucketName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The unique name of the S3 bucket that receives your reports.'),
                  ),
                ]),
                S3KeyPrefix: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
                    ),
                  ),
                ]),
                Formats: v.intersect([
                  FormatListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
            ),
          ),
          ReportSetting: v.pipe(
            v.partial(
              v.object({
                ReportTemplate: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
                    ),
                  ),
                ]),
                FrameworkArns: v.intersect([
                  StringListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
                    ),
                  ),
                ]),
                NumberOfFrameworks: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The number of frameworks a report covers.')),
                ]),
                Accounts: v.intersect([
                  StringListSchema,
                  v.pipe(
                    v.any(),
                    v.description('These are the accounts to be included in the report.'),
                  ),
                ]),
                OrganizationUnits: v.intersect([
                  StringListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'These are the Organizational Units to be included in the report.',
                    ),
                  ),
                ]),
                Regions: v.intersect([
                  StringListSchema,
                  v.pipe(
                    v.any(),
                    v.description('These are the Regions to be included in the report.'),
                  ),
                ]),
              }),
            ),
            v.description('Contains detailed information about a report setting.'),
          ),
          IdempotencyToken: v.pipe(
            v.string(),
            v.description(
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audit/report-plans/:reportPlanName',
    describeRoute({
      operationId: 'DeleteReportPlan',
      description: 'Deletes the report plan specified by a report plan name.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        reportPlanName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][_a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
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
  .get(
    '/audit/report-jobs/:reportJobId',
    describeRoute({
      operationId: 'DescribeReportJob',
      description:
        'Returns the details associated with creating a report as specified by its <code>ReportJobId</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeReportJobOutputSchema) } },
        },
        '480': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '481': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ reportJobId: v.string() })),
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
  .get(
    '/audit/report-jobs',
    describeRoute({
      operationId: 'ListReportJobs',
      description: 'Returns details about your report jobs.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListReportJobsOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ReportPlanName: v.pipe(
            v.string(),
            v.regex(/[a-zA-Z][_a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          CreationBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          CreationAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Status: v.string(),
          MaxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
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
    '/audit/report-jobs/:reportPlanName',
    describeRoute({
      operationId: 'StartReportJob',
      description: 'Starts an on-demand report job for the specified report plan.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(StartReportJobOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '482': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        reportPlanName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][_a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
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
          IdempotencyToken: v.pipe(
            v.string(),
            v.description(
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartReportJobInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
