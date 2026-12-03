import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const DeleteResponseMessageSchema = Type.String({
  ref: 'DeleteResponseMessage',
  description: 'Whether the deletion was successful or not.',
})

export type DeleteResponseMessage = Static<typeof DeleteResponseMessageSchema>

export const DeleteReportDefinitionResponseSchema = Type.Object(
  { ResponseMessage: Type.Optional(DeleteResponseMessageSchema) },
  {
    ref: 'DeleteReportDefinitionResponse',
    description: 'If the action is successful, the service sends back an HTTP 200 response.',
  },
)

export type DeleteReportDefinitionResponse = Static<typeof DeleteReportDefinitionResponseSchema>

export const ReportNameSchema = Type.String({
  ref: 'ReportName',
  pattern: "[0-9A-Za-z!\\-_.*\\'()]+",
  maxLength: 256,
  description:
    "The name of the report that you want to create. The name must be unique, is case sensitive, and can't include spaces. ",
})

export type ReportName = Static<typeof ReportNameSchema>

export const DeleteReportDefinitionRequestSchema = Type.Object(
  {
    ReportName: Type.Optional(
      Type.Intersect([
        ReportNameSchema,
        Type.Any({
          description:
            "The name of the report that you want to delete. The name must be unique, is case sensitive, and can't include spaces.",
        }),
      ]),
    ),
  },
  { ref: 'DeleteReportDefinitionRequest', description: 'Deletes the specified report.' },
)

export type DeleteReportDefinitionRequest = Static<typeof DeleteReportDefinitionRequestSchema>

export const InternalErrorExceptionSchema = Type.Any({ ref: 'InternalErrorException' })

export type InternalErrorException = Static<typeof InternalErrorExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const TimeUnitSchema = Type.Union(
  [Type.Literal('HOURLY'), Type.Literal('DAILY'), Type.Literal('MONTHLY')],
  { ref: 'TimeUnit', description: 'The length of time covered by the report. ' },
)

export type TimeUnit = Static<typeof TimeUnitSchema>

export const ReportFormatSchema = Type.Union([Type.Literal('textORcsv'), Type.Literal('Parquet')], {
  ref: 'ReportFormat',
  description: 'The format that AWS saves the report in.',
})

export type ReportFormat = Static<typeof ReportFormatSchema>

export const CompressionFormatSchema = Type.Union(
  [Type.Literal('ZIP'), Type.Literal('GZIP'), Type.Literal('Parquet')],
  { ref: 'CompressionFormat', description: 'The compression format that AWS uses for the report.' },
)

export type CompressionFormat = Static<typeof CompressionFormatSchema>

export const SchemaElementSchema = Type.Literal('RESOURCES', {
  ref: 'SchemaElement',
  description: 'Whether or not AWS includes resource IDs in the report. ',
})

export type SchemaElement = Static<typeof SchemaElementSchema>

export const SchemaElementListSchema = Type.Array(SchemaElementSchema, {
  ref: 'SchemaElementList',
  description:
    'A list of strings that indicate the content that is included in the report, such as service or usage type.',
})

export type SchemaElementList = Static<typeof SchemaElementListSchema>

export const S3BucketSchema = Type.String({
  ref: 'S3Bucket',
  pattern: '[A-Za-z0-9_\\.\\-]+',
  maxLength: 256,
  description: 'The S3 bucket where AWS delivers the report.',
})

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3PrefixSchema = Type.String({
  ref: 'S3Prefix',
  pattern: "[0-9A-Za-z!\\-_.*\\'()/]*",
  maxLength: 256,
  description:
    "The prefix that AWS adds to the report name when AWS delivers the report. Your prefix can't include spaces.",
})

export type S3Prefix = Static<typeof S3PrefixSchema>

export const AWSRegionSchema = Type.Union(
  [
    Type.Literal('af-south-1'),
    Type.Literal('ap-east-1'),
    Type.Literal('ap-south-1'),
    Type.Literal('ap-southeast-1'),
    Type.Literal('ap-southeast-2'),
    Type.Literal('ap-southeast-3'),
    Type.Literal('ap-northeast-1'),
    Type.Literal('ap-northeast-2'),
    Type.Literal('ap-northeast-3'),
    Type.Literal('ca-central-1'),
    Type.Literal('eu-central-1'),
    Type.Literal('eu-west-1'),
    Type.Literal('eu-west-2'),
    Type.Literal('eu-west-3'),
    Type.Literal('eu-north-1'),
    Type.Literal('eu-south-1'),
    Type.Literal('eu-south-2'),
    Type.Literal('me-central-1'),
    Type.Literal('me-south-1'),
    Type.Literal('sa-east-1'),
    Type.Literal('us-east-1'),
    Type.Literal('us-east-2'),
    Type.Literal('us-west-1'),
    Type.Literal('us-west-2'),
    Type.Literal('cn-north-1'),
    Type.Literal('cn-northwest-1'),
  ],
  {
    ref: 'AWSRegion',
    description: 'The region of the S3 bucket that AWS delivers the report into.',
  },
)

export type AWSRegion = Static<typeof AWSRegionSchema>

export const AdditionalArtifactSchema = Type.Union(
  [Type.Literal('REDSHIFT'), Type.Literal('QUICKSIGHT'), Type.Literal('ATHENA')],
  {
    ref: 'AdditionalArtifact',
    description: 'The types of manifest that you want AWS to create for this report.',
  },
)

export type AdditionalArtifact = Static<typeof AdditionalArtifactSchema>

export const AdditionalArtifactListSchema = Type.Array(AdditionalArtifactSchema, {
  ref: 'AdditionalArtifactList',
  description: 'A list of additional artifacts.',
})

export type AdditionalArtifactList = Static<typeof AdditionalArtifactListSchema>

export const RefreshClosedReportsSchema = Type.Boolean({ ref: 'RefreshClosedReports' })

export type RefreshClosedReports = Static<typeof RefreshClosedReportsSchema>

export const ReportVersioningSchema = Type.Union(
  [Type.Literal('CREATE_NEW_REPORT'), Type.Literal('OVERWRITE_REPORT')],
  { ref: 'ReportVersioning' },
)

export type ReportVersioning = Static<typeof ReportVersioningSchema>

export const BillingViewArnSchema = Type.String({
  ref: 'BillingViewArn',
  pattern: '(arn:aws(-cn)?:billing::[0-9]{12}:billingview/)?[a-zA-Z0-9_\\+=\\.\\-@].{1,30}',
  maxLength: 128,
})

export type BillingViewArn = Static<typeof BillingViewArnSchema>

export const ReportDefinitionSchema = Type.Object(
  {
    ReportName: ReportNameSchema,
    TimeUnit: TimeUnitSchema,
    Format: ReportFormatSchema,
    Compression: CompressionFormatSchema,
    AdditionalSchemaElements: Type.Intersect([
      SchemaElementListSchema,
      Type.Any({
        description:
          'A list of strings that indicate additional content that Amazon Web Services includes in the report, such as individual resource IDs. ',
      }),
    ]),
    S3Bucket: S3BucketSchema,
    S3Prefix: S3PrefixSchema,
    S3Region: AWSRegionSchema,
    AdditionalArtifacts: Type.Optional(
      Type.Intersect([
        AdditionalArtifactListSchema,
        Type.Any({
          description:
            'A list of manifests that you want Amazon Web Services to create for this report.',
        }),
      ]),
    ),
    RefreshClosedReports: Type.Optional(
      Type.Intersect([
        RefreshClosedReportsSchema,
        Type.Any({
          description:
            'Whether you want Amazon Web Services to update your reports after they have been finalized if Amazon Web Services detects charges related to previous months. These charges can include refunds, credits, or support fees.',
        }),
      ]),
    ),
    ReportVersioning: Type.Optional(
      Type.Intersect([
        ReportVersioningSchema,
        Type.Any({
          description:
            'Whether you want Amazon Web Services to overwrite the previous version of each report or to deliver the report in addition to the previous versions.',
        }),
      ]),
    ),
    BillingViewArn: Type.Optional(
      Type.Intersect([
        BillingViewArnSchema,
        Type.Any({
          description:
            ' The Amazon resource name of the billing view. You can get this value by using the billing view service public APIs. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ReportDefinition',
    description:
      'The definition of AWS Cost and Usage Report. You can specify the report name, time unit, report format, compression format, S3 bucket, additional artifacts, and schema elements in the definition. ',
  },
)

export type ReportDefinition = Static<typeof ReportDefinitionSchema>

export const ReportDefinitionListSchema = Type.Array(ReportDefinitionSchema, {
  ref: 'ReportDefinitionList',
  description: 'A list of report definitions.',
})

export type ReportDefinitionList = Static<typeof ReportDefinitionListSchema>

export const GenericStringSchema = Type.String({
  ref: 'GenericString',
  pattern: '[A-Za-z0-9_\\.\\-=]*',
  maxLength: 256,
  description: 'A generic string.',
})

export type GenericString = Static<typeof GenericStringSchema>

export const DescribeReportDefinitionsResponseSchema = Type.Object(
  {
    ReportDefinitions: Type.Optional(
      Type.Intersect([
        ReportDefinitionListSchema,
        Type.Any({ description: 'A list of AWS Cost and Usage reports owned by the account.' }),
      ]),
    ),
    NextToken: Type.Optional(GenericStringSchema),
  },
  {
    ref: 'DescribeReportDefinitionsResponse',
    description: 'If the action is successful, the service sends back an HTTP 200 response.',
    examples: [
      {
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
    ],
  },
)

export type DescribeReportDefinitionsResponse = Static<
  typeof DescribeReportDefinitionsResponseSchema
>

export const MaxResultsSchema = Type.Integer({
  ref: 'MaxResults',
  minimum: 5,
  maximum: 5,
  description: 'The maximum number of results that AWS returns for the operation.',
})

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeReportDefinitionsRequestSchema = Type.Object(
  { MaxResults: Type.Optional(MaxResultsSchema), NextToken: Type.Optional(GenericStringSchema) },
  {
    ref: 'DescribeReportDefinitionsRequest',
    description: 'Requests a list of AWS Cost and Usage reports owned by the account.',
  },
)

export type DescribeReportDefinitionsRequest = Static<typeof DescribeReportDefinitionsRequestSchema>

export const ModifyReportDefinitionResponseSchema = Type.Object(
  {},
  { ref: 'ModifyReportDefinitionResponse' },
)

export type ModifyReportDefinitionResponse = Static<typeof ModifyReportDefinitionResponseSchema>

export const ModifyReportDefinitionRequestSchema = Type.Object(
  { ReportName: ReportNameSchema, ReportDefinition: ReportDefinitionSchema },
  { ref: 'ModifyReportDefinitionRequest' },
)

export type ModifyReportDefinitionRequest = Static<typeof ModifyReportDefinitionRequestSchema>

export const PutReportDefinitionResponseSchema = Type.Object(
  {},
  {
    ref: 'PutReportDefinitionResponse',
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  },
)

export type PutReportDefinitionResponse = Static<typeof PutReportDefinitionResponseSchema>

export const PutReportDefinitionRequestSchema = Type.Object(
  {
    ReportDefinition: Type.Intersect([
      ReportDefinitionSchema,
      Type.Any({
        description:
          'Represents the output of the PutReportDefinition operation. The content consists of the detailed metadata and data file information. ',
      }),
    ]),
  },
  { ref: 'PutReportDefinitionRequest', description: 'Creates a Cost and Usage Report.' },
)

export type PutReportDefinitionRequest = Static<typeof PutReportDefinitionRequestSchema>

export const DuplicateReportNameExceptionSchema = Type.Any({ ref: 'DuplicateReportNameException' })

export type DuplicateReportNameException = Static<typeof DuplicateReportNameExceptionSchema>

export const ReportLimitReachedExceptionSchema = Type.Any({ ref: 'ReportLimitReachedException' })

export type ReportLimitReachedException = Static<typeof ReportLimitReachedExceptionSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
