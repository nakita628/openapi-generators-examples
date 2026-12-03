import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  FrameworkControlSchema,
  StringSchema,
  FormatListSchema,
  StringListSchema,
  IntegerSchema,
} from '../components'

export const auditHandler = new Hono()
  .get(
    '/audit/frameworks',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audit/frameworks',
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        FrameworkName: Type.String({
          pattern: '[a-zA-Z][_a-zA-Z0-9]*',
          minLength: 1,
          maxLength: 256,
          description:
            'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
        }),
        FrameworkDescription: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 0,
            maxLength: 1024,
            description:
              'An optional description of the framework with a maximum of 1,024 characters.',
          }),
        ),
        FrameworkControls: Type.Array(FrameworkControlSchema, {
          description:
            'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
        }),
        IdempotencyToken: Type.Optional(
          Type.String({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          }),
        ),
        FrameworkTags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description:
              'Metadata that you can assign to help organize the frameworks that you create. Each tag is a key-value pair.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/report-plans',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audit/report-plans',
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        ReportPlanName: Type.String({
          pattern: '[a-zA-Z][_a-zA-Z0-9]*',
          minLength: 1,
          maxLength: 256,
          description:
            'The unique name of the report plan. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
        }),
        ReportPlanDescription: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 0,
            maxLength: 1024,
            description:
              'An optional description of the report plan with a maximum of 1,024 characters.',
          }),
        ),
        ReportDeliveryChannel: Type.Object(
          {
            S3BucketName: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description: 'The unique name of the S3 bucket that receives your reports.',
                }),
              ]),
            ),
            S3KeyPrefix: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
                }),
              ]),
            ),
            Formats: Type.Optional(
              Type.Intersect([
                FormatListSchema,
                Type.Any({
                  description:
                    'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
                }),
              ]),
            ),
          },
          {
            description:
              'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
          },
        ),
        ReportSetting: Type.Object(
          {
            ReportTemplate: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
                }),
              ]),
            ),
            FrameworkArns: Type.Optional(
              Type.Intersect([
                StringListSchema,
                Type.Any({
                  description:
                    'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
                }),
              ]),
            ),
            NumberOfFrameworks: Type.Optional(
              Type.Intersect([
                IntegerSchema,
                Type.Any({ description: 'The number of frameworks a report covers.' }),
              ]),
            ),
            Accounts: Type.Optional(
              Type.Intersect([
                StringListSchema,
                Type.Any({ description: 'These are the accounts to be included in the report.' }),
              ]),
            ),
            OrganizationUnits: Type.Optional(
              Type.Intersect([
                StringListSchema,
                Type.Any({
                  description: 'These are the Organizational Units to be included in the report.',
                }),
              ]),
            ),
            Regions: Type.Optional(
              Type.Intersect([
                StringListSchema,
                Type.Any({ description: 'These are the Regions to be included in the report.' }),
              ]),
            ),
          },
          { description: 'Contains detailed information about a report setting.' },
        ),
        ReportPlanTags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description:
              'Metadata that you can assign to help organize the report plans that you create. Each tag is a key-value pair.',
          }),
        ),
        IdempotencyToken: Type.Optional(
          Type.String({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/frameworks/:frameworkName',
    tbValidator(
      'param',
      Type.Object({
        frameworkName: Type.String({
          pattern: '[a-zA-Z][_a-zA-Z0-9]*',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/audit/frameworks/:frameworkName',
    tbValidator(
      'param',
      Type.Object({
        frameworkName: Type.String({
          pattern: '[a-zA-Z][_a-zA-Z0-9]*',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        FrameworkDescription: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 0,
            maxLength: 1024,
            description:
              'An optional description of the framework with a maximum 1,024 characters.',
          }),
        ),
        FrameworkControls: Type.Optional(
          Type.Array(FrameworkControlSchema, {
            description:
              'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
          }),
        ),
        IdempotencyToken: Type.Optional(
          Type.String({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audit/frameworks/:frameworkName',
    tbValidator(
      'param',
      Type.Object({
        frameworkName: Type.String({
          pattern: '[a-zA-Z][_a-zA-Z0-9]*',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/report-plans/:reportPlanName',
    tbValidator(
      'param',
      Type.Object({
        reportPlanName: Type.String({
          pattern: '[a-zA-Z][_a-zA-Z0-9]*',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/audit/report-plans/:reportPlanName',
    tbValidator(
      'param',
      Type.Object({
        reportPlanName: Type.String({
          pattern: '[a-zA-Z][_a-zA-Z0-9]*',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        ReportPlanDescription: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 0,
            maxLength: 1024,
            description:
              'An optional description of the report plan with a maximum 1,024 characters.',
          }),
        ),
        ReportDeliveryChannel: Type.Optional(
          Type.Object(
            {
              S3BucketName: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: 'The unique name of the S3 bucket that receives your reports.',
                  }),
                ]),
              ),
              S3KeyPrefix: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
                  }),
                ]),
              ),
              Formats: Type.Optional(
                Type.Intersect([
                  FormatListSchema,
                  Type.Any({
                    description:
                      'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
            },
          ),
        ),
        ReportSetting: Type.Optional(
          Type.Object(
            {
              ReportTemplate: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
                  }),
                ]),
              ),
              FrameworkArns: Type.Optional(
                Type.Intersect([
                  StringListSchema,
                  Type.Any({
                    description:
                      'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
                  }),
                ]),
              ),
              NumberOfFrameworks: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'The number of frameworks a report covers.' }),
                ]),
              ),
              Accounts: Type.Optional(
                Type.Intersect([
                  StringListSchema,
                  Type.Any({ description: 'These are the accounts to be included in the report.' }),
                ]),
              ),
              OrganizationUnits: Type.Optional(
                Type.Intersect([
                  StringListSchema,
                  Type.Any({
                    description: 'These are the Organizational Units to be included in the report.',
                  }),
                ]),
              ),
              Regions: Type.Optional(
                Type.Intersect([
                  StringListSchema,
                  Type.Any({ description: 'These are the Regions to be included in the report.' }),
                ]),
              ),
            },
            { description: 'Contains detailed information about a report setting.' },
          ),
        ),
        IdempotencyToken: Type.Optional(
          Type.String({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audit/report-plans/:reportPlanName',
    tbValidator(
      'param',
      Type.Object({
        reportPlanName: Type.String({
          pattern: '[a-zA-Z][_a-zA-Z0-9]*',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/report-jobs/:reportJobId',
    tbValidator('param', Type.Object({ reportJobId: Type.String() })),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/report-jobs',
    tbValidator(
      'query',
      Type.Object({
        ReportPlanName: Type.Optional(
          Type.String({ pattern: '[a-zA-Z][_a-zA-Z0-9]*', minLength: 1, maxLength: 256 }),
        ),
        CreationBefore: Type.Optional(Type.String({ format: 'date-time' })),
        CreationAfter: Type.Optional(Type.String({ format: 'date-time' })),
        Status: Type.Optional(Type.String()),
        MaxResults: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audit/report-jobs/:reportPlanName',
    tbValidator(
      'param',
      Type.Object({
        reportPlanName: Type.String({
          pattern: '[a-zA-Z][_a-zA-Z0-9]*',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        IdempotencyToken: Type.Optional(
          Type.String({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartReportJobInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
