import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ reportJobId: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
