import { t, type UnwrapSchema } from 'elysia'
import { BucketSchema, FileSchema, FileFormatSchema, StringSchema } from '../../components/schemas'

export const JobsModel = {
  ListBulkImportJobsQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '[A-Za-z0-9+/=]+', minLength: 1, maxLength: 4096 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    filter: t.Optional(
      t.UnionEnum(
        [
          'ALL',
          'PENDING',
          'RUNNING',
          'CANCELLED',
          'FAILED',
          'COMPLETED_WITH_FAILURES',
          'COMPLETED',
        ],
        { default: undefined },
      ),
    ),
  }),
  ListBulkImportJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBulkImportJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBulkImportJobBody: t.Object({
    jobName: t.String({
      pattern: '[^\\u0000-\\u001F\\u007F]+',
      minLength: 1,
      maxLength: 256,
      description: 'The unique name that helps identify the job request.',
    }),
    jobRoleArn: t.String({
      pattern: '.*',
      minLength: 1,
      maxLength: 1600,
      description:
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
    }),
    files: t.Array(FileSchema, {
      description: 'The files in the specified Amazon S3 bucket that contain your data.',
    }),
    errorReportLocation: t.Object(
      {
        bucket: t.Optional(t.Intersect([BucketSchema, t.Unknown()])),
        prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      },
      {
        description:
          'The Amazon S3 destination where errors associated with the job creation request are saved.',
      },
    ),
    jobConfiguration: t.Object(
      { fileFormat: t.Optional(t.Intersect([FileFormatSchema, t.Unknown()])) },
      {
        description:
          'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
      },
    ),
  }),
  DescribeBulkImportJobParams: t.Object({
    jobId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  DescribeBulkImportJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
