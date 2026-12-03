import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ReportIdSchema = z
  .string()
  .regex(/^[0-9A-Za-z\.\-_]+$/)
  .min(1)
  .max(255)
  .meta({ ref: 'ReportId' })

export type ReportId = z.infer<typeof ReportIdSchema>

export const DeleteReportDefinitionResultSchema = z
  .object({
    reportId: z
      .intersection(
        ReportIdSchema,
        z.any().meta({ description: 'ID of the report that was deleted.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteReportDefinitionResult' })

export type DeleteReportDefinitionResult = z.infer<typeof DeleteReportDefinitionResultSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ReportDescriptionSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(1024)
  .meta({ ref: 'ReportDescription' })

export type ReportDescription = z.infer<typeof ReportDescriptionSchema>

export const ReportFrequencySchema = z
  .enum(['MONTHLY', 'DAILY', 'ALL'])
  .meta({ ref: 'ReportFrequency' })

export type ReportFrequency = z.infer<typeof ReportFrequencySchema>

export const FormatSchema = z.enum(['CSV', 'PARQUET']).meta({ ref: 'Format' })

export type Format = z.infer<typeof FormatSchema>

export const S3BucketSchema = z
  .string()
  .regex(
    /(?=^.{3,63}$)(?!^(\d+\.)+\d+$)(^(([a-z0-9]|[a-z0-9][a-z0-9\-]*[a-z0-9])\.)*([a-z0-9]|[a-z0-9][a-z0-9\-]*[a-z0-9])$)/,
  )
  .min(3)
  .max(63)
  .meta({ ref: 'S3Bucket' })

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3PrefixSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(512)
  .meta({ ref: 'S3Prefix' })

export type S3Prefix = z.infer<typeof S3PrefixSchema>

export const S3LocationSchema = z
  .object({
    bucket: z.intersection(S3BucketSchema, z.any().meta({ description: 'Name of the S3 bucket.' })),
    prefix: z.intersection(
      S3PrefixSchema,
      z.any().meta({ description: 'Prefix for the location to write to.' }),
    ),
  })
  .meta({
    description:
      'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
  })
  .meta({ ref: 'S3Location' })

export type S3Location = z.infer<typeof S3LocationSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const GetReportDefinitionResultSchema = z
  .object({
    reportId: z.intersection(
      ReportIdSchema,
      z.any().meta({ description: 'ID of the report retrieved.' }),
    ),
    reportDescription: z.intersection(
      ReportDescriptionSchema,
      z.any().meta({ description: 'Description of the report.' }),
    ),
    reportFrequency: z.intersection(
      ReportFrequencySchema,
      z.any().meta({ description: 'Cadence used to generate the report.' }),
    ),
    format: z.intersection(
      FormatSchema,
      z.any().meta({ description: 'Format of the generated report.' }),
    ),
    destinationS3Location: z.intersection(
      S3LocationSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Simple Storage Service (Amazon S3) location where the report is uploaded.',
        }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'Timestamp (milliseconds) when this report definition was created.' }),
    ),
    lastUpdated: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'Timestamp (milliseconds) when this report definition was last updated.',
        }),
    ),
  })
  .meta({ ref: 'GetReportDefinitionResult' })

export type GetReportDefinitionResult = z.infer<typeof GetReportDefinitionResultSchema>

export const ImportIdSchema = z
  .string()
  .regex(/[0-9A-Za-z\.\-_]*/)
  .min(1)
  .max(255)
  .meta({ ref: 'ImportId' })

export type ImportId = z.infer<typeof ImportIdSchema>

export const ImportApplicationUsageResultSchema = z
  .object({
    importId: z.intersection(
      ImportIdSchema,
      z.any().meta({ description: 'ID of the import request.' }),
    ),
  })
  .meta({ ref: 'ImportApplicationUsageResult' })

export type ImportApplicationUsageResult = z.infer<typeof ImportApplicationUsageResultSchema>

export const S3KeySchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(512)
  .meta({ ref: 'S3Key' })

export type S3Key = z.infer<typeof S3KeySchema>

export const S3BucketRegionSchema = z
  .enum(['ap-east-1', 'me-south-1', 'eu-south-1', 'af-south-1'])
  .meta({ ref: 'S3BucketRegion' })

export type S3BucketRegion = z.infer<typeof S3BucketRegionSchema>

export const ReportDefinitionSchema = z
  .object({
    reportId: z
      .intersection(ReportIdSchema, z.any().meta({ description: 'The ID of the report.' }))
      .exactOptional(),
    reportDescription: z
      .intersection(
        ReportDescriptionSchema,
        z.any().meta({ description: 'Description of the report' }),
      )
      .exactOptional(),
    reportFrequency: z
      .intersection(
        ReportFrequencySchema,
        z.any().meta({ description: 'The cadence at which the report is generated.' }),
      )
      .exactOptional(),
    format: z
      .intersection(
        FormatSchema,
        z.any().meta({ description: 'The format used for the generated reports.' }),
      )
      .exactOptional(),
    destinationS3Location: z
      .intersection(
        S3LocationSchema,
        z
          .any()
          .meta({
            description:
              'The location in Amazon Simple Storage Service (Amazon S3) the reports should be saved to.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'Timestamp (milliseconds) when this report definition was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'Timestamp (milliseconds) when this report definition was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a report in AWS Application Cost Profiler.' })
  .meta({ ref: 'ReportDefinition' })

export type ReportDefinition = z.infer<typeof ReportDefinitionSchema>

export const ReportDefinitionListSchema = z
  .array(ReportDefinitionSchema)
  .meta({ ref: 'ReportDefinitionList' })

export type ReportDefinitionList = z.infer<typeof ReportDefinitionListSchema>

export const TokenSchema = z
  .string()
  .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
  .min(1)
  .max(102400)
  .meta({ ref: 'Token' })

export type Token = z.infer<typeof TokenSchema>

export const ListReportDefinitionsResultSchema = z
  .object({
    reportDefinitions: z
      .intersection(
        ReportDefinitionListSchema,
        z.any().meta({ description: 'The retrieved reports.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'The value of the next token, if it exists. Null if there are no more results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListReportDefinitionsResult' })

export type ListReportDefinitionsResult = z.infer<typeof ListReportDefinitionsResultSchema>

export const PutReportDefinitionResultSchema = z
  .object({
    reportId: z
      .intersection(ReportIdSchema, z.any().meta({ description: 'ID of the report.' }))
      .exactOptional(),
  })
  .meta({ ref: 'PutReportDefinitionResult' })

export type PutReportDefinitionResult = z.infer<typeof PutReportDefinitionResultSchema>

export const ServiceQuotaExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceQuotaExceededException' })

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const UpdateReportDefinitionResultSchema = z
  .object({
    reportId: z
      .intersection(ReportIdSchema, z.any().meta({ description: 'ID of the report.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateReportDefinitionResult' })

export type UpdateReportDefinitionResult = z.infer<typeof UpdateReportDefinitionResultSchema>

export const DeleteReportDefinitionRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteReportDefinitionRequest' })

export type DeleteReportDefinitionRequest = z.infer<typeof DeleteReportDefinitionRequestSchema>

export const GetReportDefinitionRequestSchema = z
  .object({})
  .meta({ ref: 'GetReportDefinitionRequest' })

export type GetReportDefinitionRequest = z.infer<typeof GetReportDefinitionRequestSchema>

export const SourceS3LocationSchema = z
  .object({
    bucket: z.intersection(S3BucketSchema, z.any().meta({ description: 'Name of the bucket.' })),
    key: z.intersection(S3KeySchema, z.any().meta({ description: 'Key of the object.' })),
    region: z
      .intersection(
        S3BucketRegionSchema,
        z
          .any()
          .meta({
            description:
              'Region of the bucket. Only required for Regions that are disabled by default. For more infomration about Regions that are disabled by default, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable"> Enabling a Region</a> in the <i>AWS General Reference guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
  })
  .meta({ ref: 'SourceS3Location' })

export type SourceS3Location = z.infer<typeof SourceS3LocationSchema>

export const ImportApplicationUsageRequestSchema = z
  .object({
    sourceS3Location: z.intersection(
      SourceS3LocationSchema,
      z.any().meta({ description: 'Amazon S3 location to import application usage data from.' }),
    ),
  })
  .meta({ ref: 'ImportApplicationUsageRequest' })

export type ImportApplicationUsageRequest = z.infer<typeof ImportApplicationUsageRequestSchema>

export const IntegerSchema = z.int().min(1).max(100).meta({ ref: 'Integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const ListReportDefinitionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListReportDefinitionsRequest' })

export type ListReportDefinitionsRequest = z.infer<typeof ListReportDefinitionsRequestSchema>

export const PutReportDefinitionRequestSchema = z
  .object({
    reportId: z.intersection(
      ReportIdSchema,
      z
        .any()
        .meta({
          description:
            'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
        }),
    ),
    reportDescription: z.intersection(
      ReportDescriptionSchema,
      z.any().meta({ description: 'Required. Description of the report.' }),
    ),
    reportFrequency: z.intersection(
      ReportFrequencySchema,
      z.any().meta({ description: 'Required. The cadence to generate the report.' }),
    ),
    format: z.intersection(
      FormatSchema,
      z.any().meta({ description: 'Required. The format to use for the generated report.' }),
    ),
    destinationS3Location: z.intersection(
      S3LocationSchema,
      z
        .any()
        .meta({
          description:
            'Required. Amazon Simple Storage Service (Amazon S3) location where Application Cost Profiler uploads the report.',
        }),
    ),
  })
  .meta({ ref: 'PutReportDefinitionRequest' })

export type PutReportDefinitionRequest = z.infer<typeof PutReportDefinitionRequestSchema>

export const UpdateReportDefinitionRequestSchema = z
  .object({
    reportDescription: z.intersection(
      ReportDescriptionSchema,
      z.any().meta({ description: 'Required. Description of the report.' }),
    ),
    reportFrequency: z.intersection(
      ReportFrequencySchema,
      z.any().meta({ description: 'Required. The cadence to generate the report.' }),
    ),
    format: z.intersection(
      FormatSchema,
      z.any().meta({ description: 'Required. The format to use for the generated report.' }),
    ),
    destinationS3Location: z.intersection(
      S3LocationSchema,
      z
        .any()
        .meta({
          description:
            'Required. Amazon Simple Storage Service (Amazon S3) location where Application Cost Profiler uploads the report.',
        }),
    ),
  })
  .meta({ ref: 'UpdateReportDefinitionRequest' })

export type UpdateReportDefinitionRequest = z.infer<typeof UpdateReportDefinitionRequestSchema>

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
