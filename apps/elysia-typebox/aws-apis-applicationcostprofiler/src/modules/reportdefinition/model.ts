import { t, type UnwrapSchema } from 'elysia'
import { S3BucketSchema, S3PrefixSchema } from '../../components/schemas'

export const ReportdefinitionModel = {
  GetReportDefinitionParams: t.Object({
    reportId: t.String({ pattern: '^[0-9A-Za-z\\.\\-_]+$', minLength: 1, maxLength: 255 }),
  }),
  GetReportDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateReportDefinitionParams: t.Object({
    reportId: t.String({ pattern: '^[0-9A-Za-z\\.\\-_]+$', minLength: 1, maxLength: 255 }),
  }),
  UpdateReportDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateReportDefinitionBody: t.Object({
    reportDescription: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 1024,
      description: 'Required. Description of the report.',
    }),
    reportFrequency: t.UnionEnum(['MONTHLY', 'DAILY', 'ALL'], {
      description: 'Required. The cadence to generate the report.',
      default: undefined,
    }),
    format: t.UnionEnum(['CSV', 'PARQUET'], {
      description: 'Required. The format to use for the generated report.',
      default: undefined,
    }),
    destinationS3Location: t.Object(
      {
        bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
        prefix: t.Optional(t.Intersect([S3PrefixSchema, t.Unknown()])),
      },
      {
        description:
          'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
      },
    ),
  }),
  DeleteReportDefinitionParams: t.Object({
    reportId: t.String({ pattern: '^[0-9A-Za-z\\.\\-_]+$', minLength: 1, maxLength: 255 }),
  }),
  DeleteReportDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListReportDefinitionsQuery: t.Object({
    nextToken: t.Optional(
      t.String({
        pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
        minLength: 1,
        maxLength: 102400,
      }),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListReportDefinitionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutReportDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutReportDefinitionBody: t.Object({
    reportId: t.String({
      pattern: '^[0-9A-Za-z\\.\\-_]+$',
      minLength: 1,
      maxLength: 255,
      description:
        'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
    }),
    reportDescription: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 1024,
      description: 'Required. Description of the report.',
    }),
    reportFrequency: t.UnionEnum(['MONTHLY', 'DAILY', 'ALL'], {
      description: 'Required. The cadence to generate the report.',
      default: undefined,
    }),
    format: t.UnionEnum(['CSV', 'PARQUET'], {
      description: 'Required. The format to use for the generated report.',
      default: undefined,
    }),
    destinationS3Location: t.Object(
      {
        bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
        prefix: t.Optional(t.Intersect([S3PrefixSchema, t.Unknown()])),
      },
      {
        description:
          'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
      },
    ),
  }),
} as const

export type ReportdefinitionModel = {
  [k in keyof typeof ReportdefinitionModel]: UnwrapSchema<(typeof ReportdefinitionModel)[k]>
}
