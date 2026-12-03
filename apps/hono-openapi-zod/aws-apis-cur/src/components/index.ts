import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const DeleteResponseMessageSchema = z
  .string()
  .meta({ description: 'Whether the deletion was successful or not.' })
  .meta({ ref: 'DeleteResponseMessage' })

export type DeleteResponseMessage = z.infer<typeof DeleteResponseMessageSchema>

export const DeleteReportDefinitionResponseSchema = z
  .object({ ResponseMessage: DeleteResponseMessageSchema.exactOptional() })
  .meta({
    description: 'If the action is successful, the service sends back an HTTP 200 response.',
  })
  .meta({ ref: 'DeleteReportDefinitionResponse' })

export type DeleteReportDefinitionResponse = z.infer<typeof DeleteReportDefinitionResponseSchema>

export const ReportNameSchema = z
  .string()
  .regex(/[0-9A-Za-z!\-_.*\'()]+/)
  .max(256)
  .meta({
    description:
      "The name of the report that you want to create. The name must be unique, is case sensitive, and can't include spaces. ",
  })
  .meta({ ref: 'ReportName' })

export type ReportName = z.infer<typeof ReportNameSchema>

export const DeleteReportDefinitionRequestSchema = z
  .object({
    ReportName: z
      .intersection(
        ReportNameSchema,
        z
          .any()
          .meta({
            description:
              "The name of the report that you want to delete. The name must be unique, is case sensitive, and can't include spaces.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Deletes the specified report.' })
  .meta({ ref: 'DeleteReportDefinitionRequest' })

export type DeleteReportDefinitionRequest = z.infer<typeof DeleteReportDefinitionRequestSchema>

export const InternalErrorExceptionSchema = z.any().meta({ ref: 'InternalErrorException' })

export type InternalErrorException = z.infer<typeof InternalErrorExceptionSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const TimeUnitSchema = z
  .enum(['HOURLY', 'DAILY', 'MONTHLY'])
  .meta({ description: 'The length of time covered by the report. ' })
  .meta({ ref: 'TimeUnit' })

export type TimeUnit = z.infer<typeof TimeUnitSchema>

export const ReportFormatSchema = z
  .enum(['textORcsv', 'Parquet'])
  .meta({ description: 'The format that AWS saves the report in.' })
  .meta({ ref: 'ReportFormat' })

export type ReportFormat = z.infer<typeof ReportFormatSchema>

export const CompressionFormatSchema = z
  .enum(['ZIP', 'GZIP', 'Parquet'])
  .meta({ description: 'The compression format that AWS uses for the report.' })
  .meta({ ref: 'CompressionFormat' })

export type CompressionFormat = z.infer<typeof CompressionFormatSchema>

export const SchemaElementSchema = z
  .literal('RESOURCES')
  .meta({ description: 'Whether or not AWS includes resource IDs in the report. ' })
  .meta({ ref: 'SchemaElement' })

export type SchemaElement = z.infer<typeof SchemaElementSchema>

export const SchemaElementListSchema = z
  .array(SchemaElementSchema)
  .meta({
    description:
      'A list of strings that indicate the content that is included in the report, such as service or usage type.',
  })
  .meta({ ref: 'SchemaElementList' })

export type SchemaElementList = z.infer<typeof SchemaElementListSchema>

export const S3BucketSchema = z
  .string()
  .regex(/[A-Za-z0-9_\.\-]+/)
  .max(256)
  .meta({ description: 'The S3 bucket where AWS delivers the report.' })
  .meta({ ref: 'S3Bucket' })

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3PrefixSchema = z
  .string()
  .regex(/[0-9A-Za-z!\-_.*\'()\/]*/)
  .max(256)
  .meta({
    description:
      "The prefix that AWS adds to the report name when AWS delivers the report. Your prefix can't include spaces.",
  })
  .meta({ ref: 'S3Prefix' })

export type S3Prefix = z.infer<typeof S3PrefixSchema>

export const AWSRegionSchema = z
  .enum([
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
  ])
  .meta({ description: 'The region of the S3 bucket that AWS delivers the report into.' })
  .meta({ ref: 'AWSRegion' })

export type AWSRegion = z.infer<typeof AWSRegionSchema>

export const AdditionalArtifactSchema = z
  .enum(['REDSHIFT', 'QUICKSIGHT', 'ATHENA'])
  .meta({ description: 'The types of manifest that you want AWS to create for this report.' })
  .meta({ ref: 'AdditionalArtifact' })

export type AdditionalArtifact = z.infer<typeof AdditionalArtifactSchema>

export const AdditionalArtifactListSchema = z
  .array(AdditionalArtifactSchema)
  .meta({ description: 'A list of additional artifacts.' })
  .meta({ ref: 'AdditionalArtifactList' })

export type AdditionalArtifactList = z.infer<typeof AdditionalArtifactListSchema>

export const RefreshClosedReportsSchema = z.boolean().meta({ ref: 'RefreshClosedReports' })

export type RefreshClosedReports = z.infer<typeof RefreshClosedReportsSchema>

export const ReportVersioningSchema = z
  .enum(['CREATE_NEW_REPORT', 'OVERWRITE_REPORT'])
  .meta({ ref: 'ReportVersioning' })

export type ReportVersioning = z.infer<typeof ReportVersioningSchema>

export const BillingViewArnSchema = z
  .string()
  .regex(/(arn:aws(-cn)?:billing::[0-9]{12}:billingview\/)?[a-zA-Z0-9_\+=\.\-@].{1,30}/)
  .max(128)
  .meta({ ref: 'BillingViewArn' })

export type BillingViewArn = z.infer<typeof BillingViewArnSchema>

export const ReportDefinitionSchema = z
  .object({
    ReportName: ReportNameSchema,
    TimeUnit: TimeUnitSchema,
    Format: ReportFormatSchema,
    Compression: CompressionFormatSchema,
    AdditionalSchemaElements: z.intersection(
      SchemaElementListSchema,
      z
        .any()
        .meta({
          description:
            'A list of strings that indicate additional content that Amazon Web Services includes in the report, such as individual resource IDs. ',
        }),
    ),
    S3Bucket: S3BucketSchema,
    S3Prefix: S3PrefixSchema,
    S3Region: AWSRegionSchema,
    AdditionalArtifacts: z
      .intersection(
        AdditionalArtifactListSchema,
        z
          .any()
          .meta({
            description:
              'A list of manifests that you want Amazon Web Services to create for this report.',
          }),
      )
      .exactOptional(),
    RefreshClosedReports: z
      .intersection(
        RefreshClosedReportsSchema,
        z
          .any()
          .meta({
            description:
              'Whether you want Amazon Web Services to update your reports after they have been finalized if Amazon Web Services detects charges related to previous months. These charges can include refunds, credits, or support fees.',
          }),
      )
      .exactOptional(),
    ReportVersioning: z
      .intersection(
        ReportVersioningSchema,
        z
          .any()
          .meta({
            description:
              'Whether you want Amazon Web Services to overwrite the previous version of each report or to deliver the report in addition to the previous versions.',
          }),
      )
      .exactOptional(),
    BillingViewArn: z
      .intersection(
        BillingViewArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon resource name of the billing view. You can get this value by using the billing view service public APIs. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The definition of AWS Cost and Usage Report. You can specify the report name, time unit, report format, compression format, S3 bucket, additional artifacts, and schema elements in the definition. ',
  })
  .meta({ ref: 'ReportDefinition' })

export type ReportDefinition = z.infer<typeof ReportDefinitionSchema>

export const ReportDefinitionListSchema = z
  .array(ReportDefinitionSchema)
  .meta({ description: 'A list of report definitions.' })
  .meta({ ref: 'ReportDefinitionList' })

export type ReportDefinitionList = z.infer<typeof ReportDefinitionListSchema>

export const GenericStringSchema = z
  .string()
  .regex(/[A-Za-z0-9_\.\-=]*/)
  .max(256)
  .meta({ description: 'A generic string.' })
  .meta({ ref: 'GenericString' })

export type GenericString = z.infer<typeof GenericStringSchema>

export const DescribeReportDefinitionsResponseSchema = z
  .object({
    ReportDefinitions: z
      .intersection(
        ReportDefinitionListSchema,
        z.any().meta({ description: 'A list of AWS Cost and Usage reports owned by the account.' }),
      )
      .exactOptional(),
    NextToken: GenericStringSchema.exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DescribeReportDefinitionsResponse' })

export type DescribeReportDefinitionsResponse = z.infer<
  typeof DescribeReportDefinitionsResponseSchema
>

export const MaxResultsSchema = z
  .int()
  .min(5)
  .max(5)
  .meta({ description: 'The maximum number of results that AWS returns for the operation.' })
  .meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeReportDefinitionsRequestSchema = z
  .object({
    MaxResults: MaxResultsSchema.exactOptional(),
    NextToken: GenericStringSchema.exactOptional(),
  })
  .meta({ description: 'Requests a list of AWS Cost and Usage reports owned by the account.' })
  .meta({ ref: 'DescribeReportDefinitionsRequest' })

export type DescribeReportDefinitionsRequest = z.infer<
  typeof DescribeReportDefinitionsRequestSchema
>

export const ModifyReportDefinitionResponseSchema = z
  .object({})
  .meta({ ref: 'ModifyReportDefinitionResponse' })

export type ModifyReportDefinitionResponse = z.infer<typeof ModifyReportDefinitionResponseSchema>

export const ModifyReportDefinitionRequestSchema = z
  .object({ ReportName: ReportNameSchema, ReportDefinition: ReportDefinitionSchema })
  .meta({ ref: 'ModifyReportDefinitionRequest' })

export type ModifyReportDefinitionRequest = z.infer<typeof ModifyReportDefinitionRequestSchema>

export const PutReportDefinitionResponseSchema = z
  .object({})
  .meta({
    description:
      'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
  })
  .meta({ ref: 'PutReportDefinitionResponse' })

export type PutReportDefinitionResponse = z.infer<typeof PutReportDefinitionResponseSchema>

export const PutReportDefinitionRequestSchema = z
  .object({
    ReportDefinition: z.intersection(
      ReportDefinitionSchema,
      z
        .any()
        .meta({
          description:
            'Represents the output of the PutReportDefinition operation. The content consists of the detailed metadata and data file information. ',
        }),
    ),
  })
  .meta({ description: 'Creates a Cost and Usage Report.' })
  .meta({ ref: 'PutReportDefinitionRequest' })

export type PutReportDefinitionRequest = z.infer<typeof PutReportDefinitionRequestSchema>

export const DuplicateReportNameExceptionSchema = z
  .any()
  .meta({ ref: 'DuplicateReportNameException' })

export type DuplicateReportNameException = z.infer<typeof DuplicateReportNameExceptionSchema>

export const ReportLimitReachedExceptionSchema = z
  .any()
  .meta({ ref: 'ReportLimitReachedException' })

export type ReportLimitReachedException = z.infer<typeof ReportLimitReachedExceptionSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
