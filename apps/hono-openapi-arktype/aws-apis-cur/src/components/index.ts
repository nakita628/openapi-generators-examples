import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DeleteResponseMessageSchema = type('string')
  .describe('Whether the deletion was successful or not.')
  .configure({ ref: 'DeleteResponseMessage' })

export type DeleteResponseMessage = typeof DeleteResponseMessageSchema.infer

export const DeleteReportDefinitionResponseSchema = type({
  'ResponseMessage?': DeleteResponseMessageSchema,
})
  .describe('If the action is successful, the service sends back an HTTP 200 response.')
  .configure({ ref: 'DeleteReportDefinitionResponse' })

export type DeleteReportDefinitionResponse = typeof DeleteReportDefinitionResponseSchema.infer

export const ReportNameSchema = type('string')
  .and(/[0-9A-Za-z!\-_.*\'()]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    "The name of the report that you want to create. The name must be unique, is case sensitive, and can't include spaces. ",
  )
  .configure({ ref: 'ReportName' })

export type ReportName = typeof ReportNameSchema.infer

export const DeleteReportDefinitionRequestSchema = type({
  'ReportName?': type(ReportNameSchema).and(
    type('unknown').describe(
      "The name of the report that you want to delete. The name must be unique, is case sensitive, and can't include spaces.",
    ),
  ),
})
  .describe('Deletes the specified report.')
  .configure({ ref: 'DeleteReportDefinitionRequest' })

export type DeleteReportDefinitionRequest = typeof DeleteReportDefinitionRequestSchema.infer

export const InternalErrorExceptionSchema = type('unknown').configure({
  ref: 'InternalErrorException',
})

export type InternalErrorException = typeof InternalErrorExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown').configure({ ref: 'ValidationException' })

export type ValidationException = typeof ValidationExceptionSchema.infer

export const TimeUnitSchema = type("'HOURLY' | 'DAILY' | 'MONTHLY'")
  .describe('The length of time covered by the report. ')
  .configure({ ref: 'TimeUnit' })

export type TimeUnit = typeof TimeUnitSchema.infer

export const ReportFormatSchema = type("'textORcsv' | 'Parquet'")
  .describe('The format that AWS saves the report in.')
  .configure({ ref: 'ReportFormat' })

export type ReportFormat = typeof ReportFormatSchema.infer

export const CompressionFormatSchema = type("'ZIP' | 'GZIP' | 'Parquet'")
  .describe('The compression format that AWS uses for the report.')
  .configure({ ref: 'CompressionFormat' })

export type CompressionFormat = typeof CompressionFormatSchema.infer

export const SchemaElementSchema = type("'RESOURCES'")
  .describe('Whether or not AWS includes resource IDs in the report. ')
  .configure({ ref: 'SchemaElement' })

export type SchemaElement = typeof SchemaElementSchema.infer

export const SchemaElementListSchema = type(SchemaElementSchema)
  .array()
  .describe(
    'A list of strings that indicate the content that is included in the report, such as service or usage type.',
  )
  .configure({ ref: 'SchemaElementList' })

export type SchemaElementList = typeof SchemaElementListSchema.infer

export const S3BucketSchema = type('string')
  .and(/[A-Za-z0-9_\.\-]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('The S3 bucket where AWS delivers the report.')
  .configure({ ref: 'S3Bucket' })

export type S3Bucket = typeof S3BucketSchema.infer

export const S3PrefixSchema = type('string')
  .and(/[0-9A-Za-z!\-_.*\'()\/]*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    "The prefix that AWS adds to the report name when AWS delivers the report. Your prefix can't include spaces.",
  )
  .configure({ ref: 'S3Prefix' })

export type S3Prefix = typeof S3PrefixSchema.infer

export const AWSRegionSchema = type
  .enumerated(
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
  )
  .describe('The region of the S3 bucket that AWS delivers the report into.')
  .configure({ ref: 'AWSRegion' })

export type AWSRegion = typeof AWSRegionSchema.infer

export const AdditionalArtifactSchema = type("'REDSHIFT' | 'QUICKSIGHT' | 'ATHENA'")
  .describe('The types of manifest that you want AWS to create for this report.')
  .configure({ ref: 'AdditionalArtifact' })

export type AdditionalArtifact = typeof AdditionalArtifactSchema.infer

export const AdditionalArtifactListSchema = type(AdditionalArtifactSchema)
  .array()
  .describe('A list of additional artifacts.')
  .configure({ ref: 'AdditionalArtifactList' })

export type AdditionalArtifactList = typeof AdditionalArtifactListSchema.infer

export const RefreshClosedReportsSchema = type('boolean').configure({ ref: 'RefreshClosedReports' })

export type RefreshClosedReports = typeof RefreshClosedReportsSchema.infer

export const ReportVersioningSchema = type("'CREATE_NEW_REPORT' | 'OVERWRITE_REPORT'").configure({
  ref: 'ReportVersioning',
})

export type ReportVersioning = typeof ReportVersioningSchema.infer

export const BillingViewArnSchema = type('string')
  .and(/(arn:aws(-cn)?:billing::[0-9]{12}:billingview\/)?[a-zA-Z0-9_\+=\.\-@].{1,30}/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'BillingViewArn' })

export type BillingViewArn = typeof BillingViewArnSchema.infer

export const ReportDefinitionSchema = type({
  ReportName: ReportNameSchema,
  TimeUnit: TimeUnitSchema,
  Format: ReportFormatSchema,
  Compression: CompressionFormatSchema,
  AdditionalSchemaElements: type(SchemaElementListSchema).and(
    type('unknown').describe(
      'A list of strings that indicate additional content that Amazon Web Services includes in the report, such as individual resource IDs. ',
    ),
  ),
  S3Bucket: S3BucketSchema,
  S3Prefix: S3PrefixSchema,
  S3Region: AWSRegionSchema,
  'AdditionalArtifacts?': type(AdditionalArtifactListSchema).and(
    type('unknown').describe(
      'A list of manifests that you want Amazon Web Services to create for this report.',
    ),
  ),
  'RefreshClosedReports?': type(RefreshClosedReportsSchema).and(
    type('unknown').describe(
      'Whether you want Amazon Web Services to update your reports after they have been finalized if Amazon Web Services detects charges related to previous months. These charges can include refunds, credits, or support fees.',
    ),
  ),
  'ReportVersioning?': type(ReportVersioningSchema).and(
    type('unknown').describe(
      'Whether you want Amazon Web Services to overwrite the previous version of each report or to deliver the report in addition to the previous versions.',
    ),
  ),
  'BillingViewArn?': type(BillingViewArnSchema).and(
    type('unknown').describe(
      ' The Amazon resource name of the billing view. You can get this value by using the billing view service public APIs. ',
    ),
  ),
})
  .describe(
    'The definition of AWS Cost and Usage Report. You can specify the report name, time unit, report format, compression format, S3 bucket, additional artifacts, and schema elements in the definition. ',
  )
  .configure({ ref: 'ReportDefinition' })

export type ReportDefinition = typeof ReportDefinitionSchema.infer

export const ReportDefinitionListSchema = type(ReportDefinitionSchema)
  .array()
  .describe('A list of report definitions.')
  .configure({ ref: 'ReportDefinitionList' })

export type ReportDefinitionList = typeof ReportDefinitionListSchema.infer

export const GenericStringSchema = type('string')
  .and(/[A-Za-z0-9_\.\-=]*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('A generic string.')
  .configure({ ref: 'GenericString' })

export type GenericString = typeof GenericStringSchema.infer

export const DescribeReportDefinitionsResponseSchema = type({
  'ReportDefinitions?': type(ReportDefinitionListSchema).and(
    type('unknown').describe('A list of AWS Cost and Usage reports owned by the account.'),
  ),
  'NextToken?': GenericStringSchema,
})
  .describe('If the action is successful, the service sends back an HTTP 200 response.')
  .configure({ ref: 'DescribeReportDefinitionsResponse' })

export type DescribeReportDefinitionsResponse = typeof DescribeReportDefinitionsResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 5 & number.integer <= 5')
  .describe('The maximum number of results that AWS returns for the operation.')
  .configure({ ref: 'MaxResults' })

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeReportDefinitionsRequestSchema = type({
  'MaxResults?': MaxResultsSchema,
  'NextToken?': GenericStringSchema,
})
  .describe('Requests a list of AWS Cost and Usage reports owned by the account.')
  .configure({ ref: 'DescribeReportDefinitionsRequest' })

export type DescribeReportDefinitionsRequest = typeof DescribeReportDefinitionsRequestSchema.infer

export const ModifyReportDefinitionResponseSchema = type({}).configure({
  ref: 'ModifyReportDefinitionResponse',
})

export type ModifyReportDefinitionResponse = typeof ModifyReportDefinitionResponseSchema.infer

export const ModifyReportDefinitionRequestSchema = type({
  ReportName: ReportNameSchema,
  ReportDefinition: ReportDefinitionSchema,
}).configure({ ref: 'ModifyReportDefinitionRequest' })

export type ModifyReportDefinitionRequest = typeof ModifyReportDefinitionRequestSchema.infer

export const PutReportDefinitionResponseSchema = type({})
  .describe(
    'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  )
  .configure({ ref: 'PutReportDefinitionResponse' })

export type PutReportDefinitionResponse = typeof PutReportDefinitionResponseSchema.infer

export const PutReportDefinitionRequestSchema = type({
  ReportDefinition: type(ReportDefinitionSchema).and(
    type('unknown').describe(
      'Represents the output of the PutReportDefinition operation. The content consists of the detailed metadata and data file information. ',
    ),
  ),
})
  .describe('Creates a Cost and Usage Report.')
  .configure({ ref: 'PutReportDefinitionRequest' })

export type PutReportDefinitionRequest = typeof PutReportDefinitionRequestSchema.infer

export const DuplicateReportNameExceptionSchema = type('unknown').configure({
  ref: 'DuplicateReportNameException',
})

export type DuplicateReportNameException = typeof DuplicateReportNameExceptionSchema.infer

export const ReportLimitReachedExceptionSchema = type('unknown').configure({
  ref: 'ReportLimitReachedException',
})

export type ReportLimitReachedException = typeof ReportLimitReachedExceptionSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
