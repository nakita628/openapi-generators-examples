import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DeleteResponseMessageSchema = type('string').describe(
  'Whether the deletion was successful or not.',
)

export type DeleteResponseMessage = typeof DeleteResponseMessageSchema.infer

export const DeleteReportDefinitionResponseSchema = type({
  'ResponseMessage?': DeleteResponseMessageSchema,
}).describe('If the action is successful, the service sends back an HTTP 200 response.')

export type DeleteReportDefinitionResponse = typeof DeleteReportDefinitionResponseSchema.infer

export const ReportNameSchema = type('string')
  .and(/[0-9A-Za-z!\-_.*\'()]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    "The name of the report that you want to create. The name must be unique, is case sensitive, and can't include spaces. ",
  )

export type ReportName = typeof ReportNameSchema.infer

export const DeleteReportDefinitionRequestSchema = type({
  'ReportName?': type(ReportNameSchema).and(
    type('unknown').describe(
      "The name of the report that you want to delete. The name must be unique, is case sensitive, and can't include spaces.",
    ),
  ),
}).describe('Deletes the specified report.')

export type DeleteReportDefinitionRequest = typeof DeleteReportDefinitionRequestSchema.infer

export const InternalErrorExceptionSchema = type('unknown')

export type InternalErrorException = typeof InternalErrorExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const TimeUnitSchema = type("'HOURLY' | 'DAILY' | 'MONTHLY'").describe(
  'The length of time covered by the report. ',
)

export type TimeUnit = typeof TimeUnitSchema.infer

export const ReportFormatSchema = type("'textORcsv' | 'Parquet'").describe(
  'The format that AWS saves the report in.',
)

export type ReportFormat = typeof ReportFormatSchema.infer

export const CompressionFormatSchema = type("'ZIP' | 'GZIP' | 'Parquet'").describe(
  'The compression format that AWS uses for the report.',
)

export type CompressionFormat = typeof CompressionFormatSchema.infer

export const SchemaElementSchema = type("'RESOURCES'").describe(
  'Whether or not AWS includes resource IDs in the report. ',
)

export type SchemaElement = typeof SchemaElementSchema.infer

export const SchemaElementListSchema = type(SchemaElementSchema)
  .array()
  .describe(
    'A list of strings that indicate the content that is included in the report, such as service or usage type.',
  )

export type SchemaElementList = typeof SchemaElementListSchema.infer

export const S3BucketSchema = type('string')
  .and(/[A-Za-z0-9_\.\-]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('The S3 bucket where AWS delivers the report.')

export type S3Bucket = typeof S3BucketSchema.infer

export const S3PrefixSchema = type('string')
  .and(/[0-9A-Za-z!\-_.*\'()\/]*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    "The prefix that AWS adds to the report name when AWS delivers the report. Your prefix can't include spaces.",
  )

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

export type AWSRegion = typeof AWSRegionSchema.infer

export const AdditionalArtifactSchema = type("'REDSHIFT' | 'QUICKSIGHT' | 'ATHENA'").describe(
  'The types of manifest that you want AWS to create for this report.',
)

export type AdditionalArtifact = typeof AdditionalArtifactSchema.infer

export const AdditionalArtifactListSchema = type(AdditionalArtifactSchema)
  .array()
  .describe('A list of additional artifacts.')

export type AdditionalArtifactList = typeof AdditionalArtifactListSchema.infer

export const RefreshClosedReportsSchema = type('boolean')

export type RefreshClosedReports = typeof RefreshClosedReportsSchema.infer

export const ReportVersioningSchema = type("'CREATE_NEW_REPORT' | 'OVERWRITE_REPORT'")

export type ReportVersioning = typeof ReportVersioningSchema.infer

export const BillingViewArnSchema = type('string')
  .and(/(arn:aws(-cn)?:billing::[0-9]{12}:billingview\/)?[a-zA-Z0-9_\+=\.\-@].{1,30}/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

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
}).describe(
  'The definition of AWS Cost and Usage Report. You can specify the report name, time unit, report format, compression format, S3 bucket, additional artifacts, and schema elements in the definition. ',
)

export type ReportDefinition = typeof ReportDefinitionSchema.infer

export const ReportDefinitionListSchema = type(ReportDefinitionSchema)
  .array()
  .describe('A list of report definitions.')

export type ReportDefinitionList = typeof ReportDefinitionListSchema.infer

export const GenericStringSchema = type('string')
  .and(/[A-Za-z0-9_\.\-=]*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('A generic string.')

export type GenericString = typeof GenericStringSchema.infer

export const DescribeReportDefinitionsResponseSchema = type({
  'ReportDefinitions?': type(ReportDefinitionListSchema).and(
    type('unknown').describe('A list of AWS Cost and Usage reports owned by the account.'),
  ),
  'NextToken?': GenericStringSchema,
}).describe('If the action is successful, the service sends back an HTTP 200 response.')

export type DescribeReportDefinitionsResponse = typeof DescribeReportDefinitionsResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 5 & number.integer <= 5').describe(
  'The maximum number of results that AWS returns for the operation.',
)

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeReportDefinitionsRequestSchema = type({
  'MaxResults?': MaxResultsSchema,
  'NextToken?': GenericStringSchema,
}).describe('Requests a list of AWS Cost and Usage reports owned by the account.')

export type DescribeReportDefinitionsRequest = typeof DescribeReportDefinitionsRequestSchema.infer

export const ModifyReportDefinitionResponseSchema = type({})

export type ModifyReportDefinitionResponse = typeof ModifyReportDefinitionResponseSchema.infer

export const ModifyReportDefinitionRequestSchema = type({
  ReportName: ReportNameSchema,
  ReportDefinition: ReportDefinitionSchema,
})

export type ModifyReportDefinitionRequest = typeof ModifyReportDefinitionRequestSchema.infer

export const PutReportDefinitionResponseSchema = type({}).describe(
  'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
)

export type PutReportDefinitionResponse = typeof PutReportDefinitionResponseSchema.infer

export const PutReportDefinitionRequestSchema = type({
  ReportDefinition: type(ReportDefinitionSchema).and(
    type('unknown').describe(
      'Represents the output of the PutReportDefinition operation. The content consists of the detailed metadata and data file information. ',
    ),
  ),
}).describe('Creates a Cost and Usage Report.')

export type PutReportDefinitionRequest = typeof PutReportDefinitionRequestSchema.infer

export const DuplicateReportNameExceptionSchema = type('unknown')

export type DuplicateReportNameException = typeof DuplicateReportNameExceptionSchema.infer

export const ReportLimitReachedExceptionSchema = type('unknown')

export type ReportLimitReachedException = typeof ReportLimitReachedExceptionSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinitionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrigamiServiceGatewayService.DeleteReportDefinition'",
      })['~standard'],
    },
    json: { '~standard': DeleteReportDefinitionRequestSchema['~standard'] },
    response: { '~standard': DeleteReportDefinitionResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitionsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrigamiServiceGatewayService.DescribeReportDefinitions'",
      })['~standard'],
    },
    json: { '~standard': DescribeReportDefinitionsRequestSchema['~standard'] },
    response: { '~standard': DescribeReportDefinitionsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinitionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrigamiServiceGatewayService.ModifyReportDefinition'",
      })['~standard'],
    },
    json: { '~standard': ModifyReportDefinitionRequestSchema['~standard'] },
    response: { '~standard': ModifyReportDefinitionResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinitionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrigamiServiceGatewayService.PutReportDefinition'",
      })['~standard'],
    },
    json: { '~standard': PutReportDefinitionRequestSchema['~standard'] },
    response: { '~standard': PutReportDefinitionResponseSchema['~standard'] },
  })
