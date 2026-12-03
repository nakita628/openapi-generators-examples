import { t } from 'elysia'

export const DeleteResponseMessageSchema = t.String({
  description: 'Whether the deletion was successful or not.',
})

export const DeleteReportDefinitionResponseSchema = t.Object(
  { ResponseMessage: t.Optional(DeleteResponseMessageSchema) },
  { description: 'If the action is successful, the service sends back an HTTP 200 response.' },
)

export const ReportNameSchema = t.String({
  pattern: "[0-9A-Za-z!\\-_.*\\'()]+",
  maxLength: 256,
  description:
    "The name of the report that you want to create. The name must be unique, is case sensitive, and can't include spaces. ",
})

export const DeleteReportDefinitionRequestSchema = t.Object(
  { ReportName: t.Optional(t.Intersect([ReportNameSchema, t.Unknown()])) },
  { title: 'DeleteReportDefinitionRequest', description: 'Deletes the specified report.' },
)

export const InternalErrorExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const TimeUnitSchema = t.UnionEnum(['HOURLY', 'DAILY', 'MONTHLY'], {
  description: 'The length of time covered by the report. ',
  default: undefined,
})

export const ReportFormatSchema = t.UnionEnum(['textORcsv', 'Parquet'], {
  description: 'The format that AWS saves the report in.',
  default: undefined,
})

export const CompressionFormatSchema = t.UnionEnum(['ZIP', 'GZIP', 'Parquet'], {
  description: 'The compression format that AWS uses for the report.',
  default: undefined,
})

export const SchemaElementSchema = t.Literal('RESOURCES', {
  description: 'Whether or not AWS includes resource IDs in the report. ',
})

export const SchemaElementListSchema = t.Array(SchemaElementSchema, {
  description:
    'A list of strings that indicate the content that is included in the report, such as service or usage type.',
})

export const S3BucketSchema = t.String({
  pattern: '[A-Za-z0-9_\\.\\-]+',
  maxLength: 256,
  description: 'The S3 bucket where AWS delivers the report.',
})

export const S3PrefixSchema = t.String({
  pattern: "[0-9A-Za-z!\\-_.*\\'()/]*",
  maxLength: 256,
  description:
    "The prefix that AWS adds to the report name when AWS delivers the report. Your prefix can't include spaces.",
})

export const AWSRegionSchema = t.UnionEnum(
  [
    'af-south-1',
    'ap-east-1',
    'ap-south-1',
    'ap-southeast-1',
    'ap-southeast-2',
    'ap-southeast-3',
    'ap-northeast-1',
    'ap-northeast-2',
    'ap-northeast-3',
    'ca-central-1',
    'eu-central-1',
    'eu-west-1',
    'eu-west-2',
    'eu-west-3',
    'eu-north-1',
    'eu-south-1',
    'eu-south-2',
    'me-central-1',
    'me-south-1',
    'sa-east-1',
    'us-east-1',
    'us-east-2',
    'us-west-1',
    'us-west-2',
    'cn-north-1',
    'cn-northwest-1',
  ],
  {
    description: 'The region of the S3 bucket that AWS delivers the report into.',
    default: undefined,
  },
)

export const AdditionalArtifactSchema = t.UnionEnum(['REDSHIFT', 'QUICKSIGHT', 'ATHENA'], {
  description: 'The types of manifest that you want AWS to create for this report.',
  default: undefined,
})

export const AdditionalArtifactListSchema = t.Array(AdditionalArtifactSchema, {
  description: 'A list of additional artifacts.',
})

export const RefreshClosedReportsSchema = t.Boolean()

export const ReportVersioningSchema = t.UnionEnum(['CREATE_NEW_REPORT', 'OVERWRITE_REPORT'], {
  default: undefined,
})

export const BillingViewArnSchema = t.String({
  pattern: '(arn:aws(-cn)?:billing::[0-9]{12}:billingview/)?[a-zA-Z0-9_\\+=\\.\\-@].{1,30}',
  maxLength: 128,
})

export const ReportDefinitionSchema = t.Object(
  {
    ReportName: ReportNameSchema,
    TimeUnit: TimeUnitSchema,
    Format: ReportFormatSchema,
    Compression: CompressionFormatSchema,
    AdditionalSchemaElements: t.Intersect([SchemaElementListSchema, t.Unknown()]),
    S3Bucket: S3BucketSchema,
    S3Prefix: S3PrefixSchema,
    S3Region: AWSRegionSchema,
    AdditionalArtifacts: t.Optional(t.Intersect([AdditionalArtifactListSchema, t.Unknown()])),
    RefreshClosedReports: t.Optional(t.Intersect([RefreshClosedReportsSchema, t.Unknown()])),
    ReportVersioning: t.Optional(t.Intersect([ReportVersioningSchema, t.Unknown()])),
    BillingViewArn: t.Optional(t.Intersect([BillingViewArnSchema, t.Unknown()])),
  },
  {
    description:
      'The definition of AWS Cost and Usage Report. You can specify the report name, time unit, report format, compression format, S3 bucket, additional artifacts, and schema elements in the definition. ',
  },
)

export const ReportDefinitionListSchema = t.Array(ReportDefinitionSchema, {
  description: 'A list of report definitions.',
})

export const GenericStringSchema = t.String({
  pattern: '[A-Za-z0-9_\\.\\-=]*',
  maxLength: 256,
  description: 'A generic string.',
})

export const DescribeReportDefinitionsResponseSchema = t.Object(
  {
    ReportDefinitions: t.Optional(t.Intersect([ReportDefinitionListSchema, t.Unknown()])),
    NextToken: t.Optional(GenericStringSchema),
  },
  {
    example: {
      ReportDefinitions: [
        {
          AdditionalArtifacts: ['QUICKSIGHT'],
          AdditionalSchemaElements: ['RESOURCES'],
          Compression: 'GZIP',
          Format: 'textORcsv',
          ReportName: 'ExampleReport',
          S3Bucket: 'example-s3-bucket',
          S3Prefix: 'exampleprefix',
          S3Region: 'us-east-1',
          TimeUnit: 'HOURLY',
        },
        {
          AdditionalArtifacts: ['QUICKSIGHT'],
          AdditionalSchemaElements: ['RESOURCES'],
          Compression: 'GZIP',
          Format: 'textORcsv',
          ReportName: 'ExampleReport2',
          S3Bucket: 'example-s3-bucket',
          S3Prefix: 'exampleprefix',
          S3Region: 'us-east-1',
          TimeUnit: 'HOURLY',
        },
      ],
    },
    description: 'If the action is successful, the service sends back an HTTP 200 response.',
  },
)

export const MaxResultsSchema = t.Integer({
  minimum: 5,
  maximum: 5,
  description: 'The maximum number of results that AWS returns for the operation.',
})

export const DescribeReportDefinitionsRequestSchema = t.Object(
  { MaxResults: t.Optional(MaxResultsSchema), NextToken: t.Optional(GenericStringSchema) },
  {
    title: 'DescribeReportDefinitionsRequest',
    description: 'Requests a list of AWS Cost and Usage reports owned by the account.',
  },
)

export const ModifyReportDefinitionResponseSchema = t.Object({})

export const ModifyReportDefinitionRequestSchema = t.Object(
  { ReportName: ReportNameSchema, ReportDefinition: ReportDefinitionSchema },
  { title: 'ModifyReportDefinitionRequest' },
)

export const PutReportDefinitionResponseSchema = t.Object(
  {},
  {
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  },
)

export const PutReportDefinitionRequestSchema = t.Object(
  { ReportDefinition: t.Intersect([ReportDefinitionSchema, t.Unknown()]) },
  { title: 'PutReportDefinitionRequest', description: 'Creates a Cost and Usage Report.' },
)

export const DuplicateReportNameExceptionSchema = t.Unknown()

export const ReportLimitReachedExceptionSchema = t.Unknown()
