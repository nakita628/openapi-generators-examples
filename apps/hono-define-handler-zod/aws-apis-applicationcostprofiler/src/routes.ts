import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ReportIdSchema = z
  .string()
  .regex(/^[0-9A-Za-z\.\-_]+$/)
  .min(1)
  .max(255)

export type ReportId = z.infer<typeof ReportIdSchema>

export const DeleteReportDefinitionResultSchema = z.object({
  reportId: z
    .intersection(
      ReportIdSchema,
      z.any().meta({ description: 'ID of the report that was deleted.' }),
    )
    .exactOptional(),
})

export type DeleteReportDefinitionResult = z.infer<typeof DeleteReportDefinitionResultSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ReportDescriptionSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(1024)

export type ReportDescription = z.infer<typeof ReportDescriptionSchema>

export const ReportFrequencySchema = z.enum(['MONTHLY', 'DAILY', 'ALL'])

export type ReportFrequency = z.infer<typeof ReportFrequencySchema>

export const FormatSchema = z.enum(['CSV', 'PARQUET'])

export type Format = z.infer<typeof FormatSchema>

export const S3BucketSchema = z
  .string()
  .regex(
    /(?=^.{3,63}$)(?!^(\d+\.)+\d+$)(^(([a-z0-9]|[a-z0-9][a-z0-9\-]*[a-z0-9])\.)*([a-z0-9]|[a-z0-9][a-z0-9\-]*[a-z0-9])$)/,
  )
  .min(3)
  .max(63)

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3PrefixSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(512)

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

export type S3Location = z.infer<typeof S3LocationSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const GetReportDefinitionResultSchema = z.object({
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

export type GetReportDefinitionResult = z.infer<typeof GetReportDefinitionResultSchema>

export const ImportIdSchema = z
  .string()
  .regex(/[0-9A-Za-z\.\-_]*/)
  .min(1)
  .max(255)

export type ImportId = z.infer<typeof ImportIdSchema>

export const ImportApplicationUsageResultSchema = z.object({
  importId: z.intersection(
    ImportIdSchema,
    z.any().meta({ description: 'ID of the import request.' }),
  ),
})

export type ImportApplicationUsageResult = z.infer<typeof ImportApplicationUsageResultSchema>

export const S3KeySchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(512)

export type S3Key = z.infer<typeof S3KeySchema>

export const S3BucketRegionSchema = z.enum(['ap-east-1', 'me-south-1', 'eu-south-1', 'af-south-1'])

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

export type ReportDefinition = z.infer<typeof ReportDefinitionSchema>

export const ReportDefinitionListSchema = z.array(ReportDefinitionSchema)

export type ReportDefinitionList = z.infer<typeof ReportDefinitionListSchema>

export const TokenSchema = z
  .string()
  .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
  .min(1)
  .max(102400)

export type Token = z.infer<typeof TokenSchema>

export const ListReportDefinitionsResultSchema = z.object({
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

export type ListReportDefinitionsResult = z.infer<typeof ListReportDefinitionsResultSchema>

export const PutReportDefinitionResultSchema = z.object({
  reportId: z
    .intersection(ReportIdSchema, z.any().meta({ description: 'ID of the report.' }))
    .exactOptional(),
})

export type PutReportDefinitionResult = z.infer<typeof PutReportDefinitionResultSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const UpdateReportDefinitionResultSchema = z.object({
  reportId: z
    .intersection(ReportIdSchema, z.any().meta({ description: 'ID of the report.' }))
    .exactOptional(),
})

export type UpdateReportDefinitionResult = z.infer<typeof UpdateReportDefinitionResultSchema>

export const DeleteReportDefinitionRequestSchema = z.object({})

export type DeleteReportDefinitionRequest = z.infer<typeof DeleteReportDefinitionRequestSchema>

export const GetReportDefinitionRequestSchema = z.object({})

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

export type SourceS3Location = z.infer<typeof SourceS3LocationSchema>

export const ImportApplicationUsageRequestSchema = z.object({
  sourceS3Location: z.intersection(
    SourceS3LocationSchema,
    z.any().meta({ description: 'Amazon S3 location to import application usage data from.' }),
  ),
})

export type ImportApplicationUsageRequest = z.infer<typeof ImportApplicationUsageRequestSchema>

export const IntegerSchema = z.int().min(1).max(100)

export type Integer = z.infer<typeof IntegerSchema>

export const ListReportDefinitionsRequestSchema = z.object({})

export type ListReportDefinitionsRequest = z.infer<typeof ListReportDefinitionsRequestSchema>

export const PutReportDefinitionRequestSchema = z.object({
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

export type PutReportDefinitionRequest = z.infer<typeof PutReportDefinitionRequestSchema>

export const UpdateReportDefinitionRequestSchema = z.object({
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

export type UpdateReportDefinitionRequest = z.infer<typeof UpdateReportDefinitionRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getReportDefinitionReportIdHandler = defineHandler({
  param: z.object({
    reportId: z
      .string()
      .regex(/^[0-9A-Za-z\.\-_]+$/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetReportDefinitionResultSchema,
})

export const putReportDefinitionReportIdHandler = defineHandler({
  param: z.object({
    reportId: z
      .string()
      .regex(/^[0-9A-Za-z\.\-_]+$/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    reportDescription: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(1024)
      .meta({ description: 'Required. Description of the report.' }),
    reportFrequency: z
      .enum(['MONTHLY', 'DAILY', 'ALL'])
      .meta({ description: 'Required. The cadence to generate the report.' }),
    format: z
      .enum(['CSV', 'PARQUET'])
      .meta({ description: 'Required. The format to use for the generated report.' }),
    destinationS3Location: z
      .object({
        bucket: z
          .intersection(S3BucketSchema, z.any().meta({ description: 'Name of the S3 bucket.' }))
          .exactOptional(),
        prefix: z
          .intersection(
            S3PrefixSchema,
            z.any().meta({ description: 'Prefix for the location to write to.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
      }),
  }),
  response: UpdateReportDefinitionResultSchema,
})

export const deleteReportDefinitionReportIdHandler = defineHandler({
  param: z.object({
    reportId: z
      .string()
      .regex(/^[0-9A-Za-z\.\-_]+$/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteReportDefinitionResultSchema,
})

export const getReportDefinitionHandler = defineHandler({
  query: z.object({
    nextToken: z
      .string()
      .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
      .min(1)
      .max(102400)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListReportDefinitionsResultSchema,
})

export const postReportDefinitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    reportId: z
      .string()
      .regex(/^[0-9A-Za-z\.\-_]+$/)
      .min(1)
      .max(255)
      .meta({
        description:
          'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
      }),
    reportDescription: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(1024)
      .meta({ description: 'Required. Description of the report.' }),
    reportFrequency: z
      .enum(['MONTHLY', 'DAILY', 'ALL'])
      .meta({ description: 'Required. The cadence to generate the report.' }),
    format: z
      .enum(['CSV', 'PARQUET'])
      .meta({ description: 'Required. The format to use for the generated report.' }),
    destinationS3Location: z
      .object({
        bucket: z
          .intersection(S3BucketSchema, z.any().meta({ description: 'Name of the S3 bucket.' }))
          .exactOptional(),
        prefix: z
          .intersection(
            S3PrefixSchema,
            z.any().meta({ description: 'Prefix for the location to write to.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
      }),
  }),
  response: PutReportDefinitionResultSchema,
})

export const postImportApplicationUsageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    sourceS3Location: z
      .object({
        bucket: z
          .intersection(S3BucketSchema, z.any().meta({ description: 'Name of the bucket.' }))
          .exactOptional(),
        key: z
          .intersection(S3KeySchema, z.any().meta({ description: 'Key of the object.' }))
          .exactOptional(),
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
      }),
  }),
  response: ImportApplicationUsageResultSchema,
})
