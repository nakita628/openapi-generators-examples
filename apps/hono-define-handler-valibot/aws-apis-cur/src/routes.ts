import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DeleteResponseMessageSchema = v.pipe(
  v.string(),
  v.description('Whether the deletion was successful or not.'),
)

export type DeleteResponseMessage = v.InferOutput<typeof DeleteResponseMessageSchema>

export const DeleteReportDefinitionResponseSchema = v.pipe(
  v.partial(v.object({ ResponseMessage: DeleteResponseMessageSchema })),
  v.description('If the action is successful, the service sends back an HTTP 200 response.'),
)

export type DeleteReportDefinitionResponse = v.InferOutput<
  typeof DeleteReportDefinitionResponseSchema
>

export const ReportNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9A-Za-z!\-_.*\'()]+/), v.maxCodePoints(256)),
  v.description(
    "The name of the report that you want to create. The name must be unique, is case sensitive, and can't include spaces. ",
  ),
)

export type ReportName = v.InferOutput<typeof ReportNameSchema>

export const DeleteReportDefinitionRequestSchema = v.pipe(
  v.partial(
    v.object({
      ReportName: v.intersect([
        ReportNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the report that you want to delete. The name must be unique, is case sensitive, and can't include spaces.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Deletes the specified report.'),
)

export type DeleteReportDefinitionRequest = v.InferOutput<
  typeof DeleteReportDefinitionRequestSchema
>

export const InternalErrorExceptionSchema = v.any()

export type InternalErrorException = v.InferOutput<typeof InternalErrorExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const TimeUnitSchema = v.pipe(
  v.picklist(['HOURLY', 'DAILY', 'MONTHLY']),
  v.description('The length of time covered by the report. '),
)

export type TimeUnit = v.InferOutput<typeof TimeUnitSchema>

export const ReportFormatSchema = v.pipe(
  v.picklist(['textORcsv', 'Parquet']),
  v.description('The format that AWS saves the report in.'),
)

export type ReportFormat = v.InferOutput<typeof ReportFormatSchema>

export const CompressionFormatSchema = v.pipe(
  v.picklist(['ZIP', 'GZIP', 'Parquet']),
  v.description('The compression format that AWS uses for the report.'),
)

export type CompressionFormat = v.InferOutput<typeof CompressionFormatSchema>

export const SchemaElementSchema = v.pipe(
  v.literal('RESOURCES'),
  v.description('Whether or not AWS includes resource IDs in the report. '),
)

export type SchemaElement = v.InferOutput<typeof SchemaElementSchema>

export const SchemaElementListSchema = v.pipe(
  v.array(SchemaElementSchema),
  v.description(
    'A list of strings that indicate the content that is included in the report, such as service or usage type.',
  ),
)

export type SchemaElementList = v.InferOutput<typeof SchemaElementListSchema>

export const S3BucketSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Za-z0-9_\.\-]+/), v.maxCodePoints(256)),
  v.description('The S3 bucket where AWS delivers the report.'),
)

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const S3PrefixSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9A-Za-z!\-_.*\'()\/]*/), v.maxCodePoints(256)),
  v.description(
    "The prefix that AWS adds to the report name when AWS delivers the report. Your prefix can't include spaces.",
  ),
)

export type S3Prefix = v.InferOutput<typeof S3PrefixSchema>

export const AWSRegionSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The region of the S3 bucket that AWS delivers the report into.'),
)

export type AWSRegion = v.InferOutput<typeof AWSRegionSchema>

export const AdditionalArtifactSchema = v.pipe(
  v.picklist(['REDSHIFT', 'QUICKSIGHT', 'ATHENA']),
  v.description('The types of manifest that you want AWS to create for this report.'),
)

export type AdditionalArtifact = v.InferOutput<typeof AdditionalArtifactSchema>

export const AdditionalArtifactListSchema = v.pipe(
  v.array(AdditionalArtifactSchema),
  v.description('A list of additional artifacts.'),
)

export type AdditionalArtifactList = v.InferOutput<typeof AdditionalArtifactListSchema>

export const RefreshClosedReportsSchema = v.boolean()

export type RefreshClosedReports = v.InferOutput<typeof RefreshClosedReportsSchema>

export const ReportVersioningSchema = v.picklist(['CREATE_NEW_REPORT', 'OVERWRITE_REPORT'])

export type ReportVersioning = v.InferOutput<typeof ReportVersioningSchema>

export const BillingViewArnSchema = v.pipe(
  v.string(),
  v.regex(/(arn:aws(-cn)?:billing::[0-9]{12}:billingview\/)?[a-zA-Z0-9_\+=\.\-@].{1,30}/),
  v.maxCodePoints(128),
)

export type BillingViewArn = v.InferOutput<typeof BillingViewArnSchema>

export const ReportDefinitionSchema = v.pipe(
  v.object({
    ReportName: ReportNameSchema,
    TimeUnit: TimeUnitSchema,
    Format: ReportFormatSchema,
    Compression: CompressionFormatSchema,
    AdditionalSchemaElements: v.intersect([
      SchemaElementListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of strings that indicate additional content that Amazon Web Services includes in the report, such as individual resource IDs. ',
        ),
      ),
    ]),
    S3Bucket: S3BucketSchema,
    S3Prefix: S3PrefixSchema,
    S3Region: AWSRegionSchema,
    AdditionalArtifacts: v.optional(
      v.intersect([
        AdditionalArtifactListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of manifests that you want Amazon Web Services to create for this report.',
          ),
        ),
      ]),
    ),
    RefreshClosedReports: v.optional(
      v.intersect([
        RefreshClosedReportsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether you want Amazon Web Services to update your reports after they have been finalized if Amazon Web Services detects charges related to previous months. These charges can include refunds, credits, or support fees.',
          ),
        ),
      ]),
    ),
    ReportVersioning: v.optional(
      v.intersect([
        ReportVersioningSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether you want Amazon Web Services to overwrite the previous version of each report or to deliver the report in addition to the previous versions.',
          ),
        ),
      ]),
    ),
    BillingViewArn: v.optional(
      v.intersect([
        BillingViewArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon resource name of the billing view. You can get this value by using the billing view service public APIs. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The definition of AWS Cost and Usage Report. You can specify the report name, time unit, report format, compression format, S3 bucket, additional artifacts, and schema elements in the definition. ',
  ),
)

export type ReportDefinition = v.InferOutput<typeof ReportDefinitionSchema>

export const ReportDefinitionListSchema = v.pipe(
  v.array(ReportDefinitionSchema),
  v.description('A list of report definitions.'),
)

export type ReportDefinitionList = v.InferOutput<typeof ReportDefinitionListSchema>

export const GenericStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Za-z0-9_\.\-=]*/), v.maxCodePoints(256)),
  v.description('A generic string.'),
)

export type GenericString = v.InferOutput<typeof GenericStringSchema>

export const DescribeReportDefinitionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReportDefinitions: v.intersect([
        ReportDefinitionListSchema,
        v.pipe(
          v.any(),
          v.description('A list of AWS Cost and Usage reports owned by the account.'),
        ),
      ]),
      NextToken: GenericStringSchema,
    }),
  ),
  v.description('If the action is successful, the service sends back an HTTP 200 response.'),
  v.metadata({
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
  }),
)

export type DescribeReportDefinitionsResponse = v.InferOutput<
  typeof DescribeReportDefinitionsResponseSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(5)),
  v.description('The maximum number of results that AWS returns for the operation.'),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeReportDefinitionsRequestSchema = v.pipe(
  v.partial(v.object({ MaxResults: MaxResultsSchema, NextToken: GenericStringSchema })),
  v.description('Requests a list of AWS Cost and Usage reports owned by the account.'),
)

export type DescribeReportDefinitionsRequest = v.InferOutput<
  typeof DescribeReportDefinitionsRequestSchema
>

export const ModifyReportDefinitionResponseSchema = v.partial(v.object({}))

export type ModifyReportDefinitionResponse = v.InferOutput<
  typeof ModifyReportDefinitionResponseSchema
>

export const ModifyReportDefinitionRequestSchema = v.object({
  ReportName: ReportNameSchema,
  ReportDefinition: ReportDefinitionSchema,
})

export type ModifyReportDefinitionRequest = v.InferOutput<
  typeof ModifyReportDefinitionRequestSchema
>

export const PutReportDefinitionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  ),
)

export type PutReportDefinitionResponse = v.InferOutput<typeof PutReportDefinitionResponseSchema>

export const PutReportDefinitionRequestSchema = v.pipe(
  v.object({
    ReportDefinition: v.intersect([
      ReportDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the output of the PutReportDefinition operation. The content consists of the detailed metadata and data file information. ',
        ),
      ),
    ]),
  }),
  v.description('Creates a Cost and Usage Report.'),
)

export type PutReportDefinitionRequest = v.InferOutput<typeof PutReportDefinitionRequestSchema>

export const DuplicateReportNameExceptionSchema = v.any()

export type DuplicateReportNameException = v.InferOutput<typeof DuplicateReportNameExceptionSchema>

export const ReportLimitReachedExceptionSchema = v.any()

export type ReportLimitReachedException = v.InferOutput<typeof ReportLimitReachedExceptionSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinitionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSOrigamiServiceGatewayService.DeleteReportDefinition'),
    }),
    json: DeleteReportDefinitionRequestSchema,
    response: DeleteReportDefinitionResponseSchema,
  })

export const postXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitionsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSOrigamiServiceGatewayService.DescribeReportDefinitions'),
    }),
    json: DescribeReportDefinitionsRequestSchema,
    response: DescribeReportDefinitionsResponseSchema,
  })

export const postXAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinitionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSOrigamiServiceGatewayService.ModifyReportDefinition'),
    }),
    json: ModifyReportDefinitionRequestSchema,
    response: ModifyReportDefinitionResponseSchema,
  })

export const postXAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinitionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSOrigamiServiceGatewayService.PutReportDefinition'),
    }),
    json: PutReportDefinitionRequestSchema,
    response: PutReportDefinitionResponseSchema,
  })
