import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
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
    '/audit/frameworks',
    sValidator(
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
    sValidator(
      'json',
      z.object({
        FrameworkName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256)
          .meta({
            description:
              'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
          }),
        FrameworkDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(0)
          .max(1024)
          .meta({
            description:
              'An optional description of the framework with a maximum of 1,024 characters.',
          })
          .exactOptional(),
        FrameworkControls: z
          .array(FrameworkControlSchema)
          .meta({
            description:
              'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
          }),
        IdempotencyToken: z
          .string()
          .meta({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          })
          .exactOptional(),
        FrameworkTags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'Metadata that you can assign to help organize the frameworks that you create. Each tag is a key-value pair.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/report-plans',
    sValidator(
      'query',
      z.object({
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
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
    '/audit/report-plans',
    sValidator(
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
    sValidator(
      'json',
      z.object({
        ReportPlanName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256)
          .meta({
            description:
              'The unique name of the report plan. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).',
          }),
        ReportPlanDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(0)
          .max(1024)
          .meta({
            description:
              'An optional description of the report plan with a maximum of 1,024 characters.',
          })
          .exactOptional(),
        ReportDeliveryChannel: z
          .object({
            S3BucketName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The unique name of the S3 bucket that receives your reports.',
                  }),
              )
              .exactOptional(),
            S3KeyPrefix: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
                  }),
              )
              .exactOptional(),
            Formats: z
              .intersection(
                FormatListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
          }),
        ReportSetting: z
          .object({
            ReportTemplate: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
                  }),
              )
              .exactOptional(),
            FrameworkArns: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
                  }),
              )
              .exactOptional(),
            NumberOfFrameworks: z
              .intersection(
                IntegerSchema,
                z.any().meta({ description: 'The number of frameworks a report covers.' }),
              )
              .exactOptional(),
            Accounts: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({ description: 'These are the accounts to be included in the report.' }),
              )
              .exactOptional(),
            OrganizationUnits: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description: 'These are the Organizational Units to be included in the report.',
                  }),
              )
              .exactOptional(),
            Regions: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({ description: 'These are the Regions to be included in the report.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains detailed information about a report setting.' }),
        ReportPlanTags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'Metadata that you can assign to help organize the report plans that you create. Each tag is a key-value pair.',
          })
          .exactOptional(),
        IdempotencyToken: z
          .string()
          .meta({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>CreateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/frameworks/:frameworkName',
    sValidator(
      'param',
      z.object({
        frameworkName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator(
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
    '/audit/frameworks/:frameworkName',
    sValidator(
      'param',
      z.object({
        frameworkName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        FrameworkDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(0)
          .max(1024)
          .meta({
            description:
              'An optional description of the framework with a maximum 1,024 characters.',
          })
          .exactOptional(),
        FrameworkControls: z
          .array(FrameworkControlSchema)
          .meta({
            description:
              'A list of the controls that make up the framework. Each control in the list has a name, input parameters, and scope.',
          })
          .exactOptional(),
        IdempotencyToken: z
          .string()
          .meta({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateFrameworkInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audit/frameworks/:frameworkName',
    sValidator(
      'param',
      z.object({
        frameworkName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator(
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
  .get(
    '/audit/report-plans/:reportPlanName',
    sValidator(
      'param',
      z.object({
        reportPlanName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator(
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
    '/audit/report-plans/:reportPlanName',
    sValidator(
      'param',
      z.object({
        reportPlanName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        ReportPlanDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(0)
          .max(1024)
          .meta({
            description:
              'An optional description of the report plan with a maximum 1,024 characters.',
          })
          .exactOptional(),
        ReportDeliveryChannel: z
          .object({
            S3BucketName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The unique name of the S3 bucket that receives your reports.',
                  }),
              )
              .exactOptional(),
            S3KeyPrefix: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The prefix for where Backup Audit Manager delivers your reports to Amazon S3. The prefix is this part of the following path: s3://your-bucket-name/<code>prefix</code>/Backup/us-west-2/year/month/day/report-name. If not specified, there is no prefix.',
                  }),
              )
              .exactOptional(),
            Formats: z
              .intersection(
                FormatListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of the format of your reports: <code>CSV</code>, <code>JSON</code>, or both. If not specified, the default format is <code>CSV</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains information from your report plan about where to deliver your reports, specifically your Amazon S3 bucket name, S3 key prefix, and the formats of your reports.',
          })
          .exactOptional(),
        ReportSetting: z
          .object({
            ReportTemplate: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Identifies the report template for the report. Reports are built using a report template. The report templates are:</p> <p> <code>RESOURCE_COMPLIANCE_REPORT | CONTROL_COMPLIANCE_REPORT | BACKUP_JOB_REPORT | COPY_JOB_REPORT | RESTORE_JOB_REPORT</code> </p>',
                  }),
              )
              .exactOptional(),
            FrameworkArns: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Names (ARNs) of the frameworks a report covers.',
                  }),
              )
              .exactOptional(),
            NumberOfFrameworks: z
              .intersection(
                IntegerSchema,
                z.any().meta({ description: 'The number of frameworks a report covers.' }),
              )
              .exactOptional(),
            Accounts: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({ description: 'These are the accounts to be included in the report.' }),
              )
              .exactOptional(),
            OrganizationUnits: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description: 'These are the Organizational Units to be included in the report.',
                  }),
              )
              .exactOptional(),
            Regions: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({ description: 'These are the Regions to be included in the report.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains detailed information about a report setting.' })
          .exactOptional(),
        IdempotencyToken: z
          .string()
          .meta({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>UpdateReportPlanInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audit/report-plans/:reportPlanName',
    sValidator(
      'param',
      z.object({
        reportPlanName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator(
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
  .get(
    '/audit/report-jobs/:reportJobId',
    sValidator('param', z.object({ reportJobId: z.string() })),
    sValidator(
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
  .get(
    '/audit/report-jobs',
    sValidator(
      'query',
      z.object({
        ReportPlanName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256)
          .exactOptional(),
        CreationBefore: z.iso.datetime({ offset: true }).exactOptional(),
        CreationAfter: z.iso.datetime({ offset: true }).exactOptional(),
        Status: z.string().exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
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
    '/audit/report-jobs/:reportPlanName',
    sValidator(
      'param',
      z.object({
        reportPlanName: z
          .string()
          .regex(/[a-zA-Z][_a-zA-Z0-9]*/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        IdempotencyToken: z
          .string()
          .meta({
            description:
              'A customer-chosen string that you can use to distinguish between otherwise identical calls to <code>StartReportJobInput</code>. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
