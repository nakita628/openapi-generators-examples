import { t } from 'elysia'

export const ReportIdSchema = t.String({
  pattern: '^[0-9A-Za-z\\.\\-_]+$',
  minLength: 1,
  maxLength: 255,
})

export const DeleteReportDefinitionResultSchema = t.Object({
  reportId: t.Optional(t.Intersect([ReportIdSchema, t.Unknown()])),
})

export const InternalServerExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ReportDescriptionSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 1024,
})

export const ReportFrequencySchema = t.UnionEnum(['MONTHLY', 'DAILY', 'ALL'], {
  default: undefined,
})

export const FormatSchema = t.UnionEnum(['CSV', 'PARQUET'], { default: undefined })

export const S3BucketSchema = t.String({
  pattern:
    '(?=^.{3,63}$)(?!^(\\d+\\.)+\\d+$)(^(([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])\\.)*([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])$)',
  minLength: 3,
  maxLength: 63,
})

export const S3PrefixSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 512 })

export const S3LocationSchema = t.Object(
  {
    bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    prefix: t.Intersect([S3PrefixSchema, t.Unknown()]),
  },
  {
    description:
      'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
  },
)

export const TimestampSchema = t.Date()

export const GetReportDefinitionResultSchema = t.Object({
  reportId: t.Intersect([ReportIdSchema, t.Unknown()]),
  reportDescription: t.Intersect([ReportDescriptionSchema, t.Unknown()]),
  reportFrequency: t.Intersect([ReportFrequencySchema, t.Unknown()]),
  format: t.Intersect([FormatSchema, t.Unknown()]),
  destinationS3Location: t.Intersect([S3LocationSchema, t.Unknown()]),
  createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
  lastUpdated: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const ImportIdSchema = t.String({
  pattern: '[0-9A-Za-z\\.\\-_]*',
  minLength: 1,
  maxLength: 255,
})

export const ImportApplicationUsageResultSchema = t.Object({
  importId: t.Intersect([ImportIdSchema, t.Unknown()]),
})

export const S3KeySchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 512 })

export const S3BucketRegionSchema = t.UnionEnum(
  ['ap-east-1', 'me-south-1', 'eu-south-1', 'af-south-1'],
  { default: undefined },
)

export const ReportDefinitionSchema = t.Object(
  {
    reportId: t.Optional(t.Intersect([ReportIdSchema, t.Unknown()])),
    reportDescription: t.Optional(t.Intersect([ReportDescriptionSchema, t.Unknown()])),
    reportFrequency: t.Optional(t.Intersect([ReportFrequencySchema, t.Unknown()])),
    format: t.Optional(t.Intersect([FormatSchema, t.Unknown()])),
    destinationS3Location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The configuration of a report in AWS Application Cost Profiler.' },
)

export const ReportDefinitionListSchema = t.Array(ReportDefinitionSchema)

export const TokenSchema = t.String({
  pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
  minLength: 1,
  maxLength: 102400,
})

export const ListReportDefinitionsResultSchema = t.Object({
  reportDefinitions: t.Optional(t.Intersect([ReportDefinitionListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const PutReportDefinitionResultSchema = t.Object({
  reportId: t.Optional(t.Intersect([ReportIdSchema, t.Unknown()])),
})

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const UpdateReportDefinitionResultSchema = t.Object({
  reportId: t.Optional(t.Intersect([ReportIdSchema, t.Unknown()])),
})

export const DeleteReportDefinitionRequestSchema = t.Object(
  {},
  { title: 'DeleteReportDefinitionRequest' },
)

export const GetReportDefinitionRequestSchema = t.Object(
  {},
  { title: 'GetReportDefinitionRequest' },
)

export const SourceS3LocationSchema = t.Object(
  {
    bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    key: t.Intersect([S3KeySchema, t.Unknown()]),
    region: t.Optional(t.Intersect([S3BucketRegionSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
  },
)

export const ImportApplicationUsageRequestSchema = t.Object(
  { sourceS3Location: t.Intersect([SourceS3LocationSchema, t.Unknown()]) },
  { title: 'ImportApplicationUsageRequest' },
)

export const IntegerSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListReportDefinitionsRequestSchema = t.Object(
  {},
  { title: 'ListReportDefinitionsRequest' },
)

export const PutReportDefinitionRequestSchema = t.Object(
  {
    reportId: t.Intersect([ReportIdSchema, t.Unknown()]),
    reportDescription: t.Intersect([ReportDescriptionSchema, t.Unknown()]),
    reportFrequency: t.Intersect([ReportFrequencySchema, t.Unknown()]),
    format: t.Intersect([FormatSchema, t.Unknown()]),
    destinationS3Location: t.Intersect([S3LocationSchema, t.Unknown()]),
  },
  { title: 'PutReportDefinitionRequest' },
)

export const UpdateReportDefinitionRequestSchema = t.Object(
  {
    reportDescription: t.Intersect([ReportDescriptionSchema, t.Unknown()]),
    reportFrequency: t.Intersect([ReportFrequencySchema, t.Unknown()]),
    format: t.Intersect([FormatSchema, t.Unknown()]),
    destinationS3Location: t.Intersect([S3LocationSchema, t.Unknown()]),
  },
  { title: 'UpdateReportDefinitionRequest' },
)
