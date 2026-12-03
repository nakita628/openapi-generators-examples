import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ReportIdSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9A-Za-z\.\-_]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type ReportId = v.InferOutput<typeof ReportIdSchema>

export const DeleteReportDefinitionResultSchema = v.partial(
  v.object({
    reportId: v.intersect([
      ReportIdSchema,
      v.pipe(v.any(), v.description('ID of the report that was deleted.')),
    ]),
  }),
)

export type DeleteReportDefinitionResult = v.InferOutput<typeof DeleteReportDefinitionResultSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ReportDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ReportDescription = v.InferOutput<typeof ReportDescriptionSchema>

export const ReportFrequencySchema = v.picklist(['MONTHLY', 'DAILY', 'ALL'])

export type ReportFrequency = v.InferOutput<typeof ReportFrequencySchema>

export const FormatSchema = v.picklist(['CSV', 'PARQUET'])

export type Format = v.InferOutput<typeof FormatSchema>

export const S3BucketSchema = v.pipe(
  v.string(),
  v.regex(
    /(?=^.{3,63}$)(?!^(\d+\.)+\d+$)(^(([a-z0-9]|[a-z0-9][a-z0-9\-]*[a-z0-9])\.)*([a-z0-9]|[a-z0-9][a-z0-9\-]*[a-z0-9])$)/,
  ),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const S3PrefixSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type S3Prefix = v.InferOutput<typeof S3PrefixSchema>

export const S3LocationSchema = v.pipe(
  v.object({
    bucket: v.intersect([S3BucketSchema, v.pipe(v.any(), v.description('Name of the S3 bucket.'))]),
    prefix: v.intersect([
      S3PrefixSchema,
      v.pipe(v.any(), v.description('Prefix for the location to write to.')),
    ]),
  }),
  v.description(
    'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
  ),
)

export type S3Location = v.InferOutput<typeof S3LocationSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const GetReportDefinitionResultSchema = v.object({
  reportId: v.intersect([
    ReportIdSchema,
    v.pipe(v.any(), v.description('ID of the report retrieved.')),
  ]),
  reportDescription: v.intersect([
    ReportDescriptionSchema,
    v.pipe(v.any(), v.description('Description of the report.')),
  ]),
  reportFrequency: v.intersect([
    ReportFrequencySchema,
    v.pipe(v.any(), v.description('Cadence used to generate the report.')),
  ]),
  format: v.intersect([
    FormatSchema,
    v.pipe(v.any(), v.description('Format of the generated report.')),
  ]),
  destinationS3Location: v.intersect([
    S3LocationSchema,
    v.pipe(
      v.any(),
      v.description(
        'Amazon Simple Storage Service (Amazon S3) location where the report is uploaded.',
      ),
    ),
  ]),
  createdAt: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description('Timestamp (milliseconds) when this report definition was created.'),
    ),
  ]),
  lastUpdated: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description('Timestamp (milliseconds) when this report definition was last updated.'),
    ),
  ]),
})

export type GetReportDefinitionResult = v.InferOutput<typeof GetReportDefinitionResultSchema>

export const ImportIdSchema = v.pipe(
  v.string(),
  v.regex(/[0-9A-Za-z\.\-_]*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type ImportId = v.InferOutput<typeof ImportIdSchema>

export const ImportApplicationUsageResultSchema = v.object({
  importId: v.intersect([
    ImportIdSchema,
    v.pipe(v.any(), v.description('ID of the import request.')),
  ]),
})

export type ImportApplicationUsageResult = v.InferOutput<typeof ImportApplicationUsageResultSchema>

export const S3KeySchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type S3Key = v.InferOutput<typeof S3KeySchema>

export const S3BucketRegionSchema = v.picklist([
  'ap-east-1',
  'me-south-1',
  'eu-south-1',
  'af-south-1',
])

export type S3BucketRegion = v.InferOutput<typeof S3BucketRegionSchema>

export const ReportDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      reportId: v.intersect([
        ReportIdSchema,
        v.pipe(v.any(), v.description('The ID of the report.')),
      ]),
      reportDescription: v.intersect([
        ReportDescriptionSchema,
        v.pipe(v.any(), v.description('Description of the report')),
      ]),
      reportFrequency: v.intersect([
        ReportFrequencySchema,
        v.pipe(v.any(), v.description('The cadence at which the report is generated.')),
      ]),
      format: v.intersect([
        FormatSchema,
        v.pipe(v.any(), v.description('The format used for the generated reports.')),
      ]),
      destinationS3Location: v.intersect([
        S3LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location in Amazon Simple Storage Service (Amazon S3) the reports should be saved to.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('Timestamp (milliseconds) when this report definition was created.'),
        ),
      ]),
      lastUpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('Timestamp (milliseconds) when this report definition was last updated.'),
        ),
      ]),
    }),
  ),
  v.description('The configuration of a report in AWS Application Cost Profiler.'),
)

export type ReportDefinition = v.InferOutput<typeof ReportDefinitionSchema>

export const ReportDefinitionListSchema = v.array(ReportDefinitionSchema)

export type ReportDefinitionList = v.InferOutput<typeof ReportDefinitionListSchema>

export const TokenSchema = v.pipe(
  v.string(),
  v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
  v.minCodePoints(1),
  v.maxCodePoints(102400),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const ListReportDefinitionsResultSchema = v.partial(
  v.object({
    reportDefinitions: v.intersect([
      ReportDefinitionListSchema,
      v.pipe(v.any(), v.description('The retrieved reports.')),
    ]),
    nextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value of the next token, if it exists. Null if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListReportDefinitionsResult = v.InferOutput<typeof ListReportDefinitionsResultSchema>

export const PutReportDefinitionResultSchema = v.partial(
  v.object({
    reportId: v.intersect([ReportIdSchema, v.pipe(v.any(), v.description('ID of the report.'))]),
  }),
)

export type PutReportDefinitionResult = v.InferOutput<typeof PutReportDefinitionResultSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const UpdateReportDefinitionResultSchema = v.partial(
  v.object({
    reportId: v.intersect([ReportIdSchema, v.pipe(v.any(), v.description('ID of the report.'))]),
  }),
)

export type UpdateReportDefinitionResult = v.InferOutput<typeof UpdateReportDefinitionResultSchema>

export const DeleteReportDefinitionRequestSchema = v.partial(v.object({}))

export type DeleteReportDefinitionRequest = v.InferOutput<
  typeof DeleteReportDefinitionRequestSchema
>

export const GetReportDefinitionRequestSchema = v.partial(v.object({}))

export type GetReportDefinitionRequest = v.InferOutput<typeof GetReportDefinitionRequestSchema>

export const SourceS3LocationSchema = v.pipe(
  v.object({
    bucket: v.intersect([S3BucketSchema, v.pipe(v.any(), v.description('Name of the bucket.'))]),
    key: v.intersect([S3KeySchema, v.pipe(v.any(), v.description('Key of the object.'))]),
    region: v.optional(
      v.intersect([
        S3BucketRegionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Region of the bucket. Only required for Regions that are disabled by default. For more infomration about Regions that are disabled by default, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable"> Enabling a Region</a> in the <i>AWS General Reference guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
  ),
)

export type SourceS3Location = v.InferOutput<typeof SourceS3LocationSchema>

export const ImportApplicationUsageRequestSchema = v.object({
  sourceS3Location: v.intersect([
    SourceS3LocationSchema,
    v.pipe(v.any(), v.description('Amazon S3 location to import application usage data from.')),
  ]),
})

export type ImportApplicationUsageRequest = v.InferOutput<
  typeof ImportApplicationUsageRequestSchema
>

export const IntegerSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ListReportDefinitionsRequestSchema = v.partial(v.object({}))

export type ListReportDefinitionsRequest = v.InferOutput<typeof ListReportDefinitionsRequestSchema>

export const PutReportDefinitionRequestSchema = v.object({
  reportId: v.intersect([
    ReportIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
      ),
    ),
  ]),
  reportDescription: v.intersect([
    ReportDescriptionSchema,
    v.pipe(v.any(), v.description('Required. Description of the report.')),
  ]),
  reportFrequency: v.intersect([
    ReportFrequencySchema,
    v.pipe(v.any(), v.description('Required. The cadence to generate the report.')),
  ]),
  format: v.intersect([
    FormatSchema,
    v.pipe(v.any(), v.description('Required. The format to use for the generated report.')),
  ]),
  destinationS3Location: v.intersect([
    S3LocationSchema,
    v.pipe(
      v.any(),
      v.description(
        'Required. Amazon Simple Storage Service (Amazon S3) location where Application Cost Profiler uploads the report.',
      ),
    ),
  ]),
})

export type PutReportDefinitionRequest = v.InferOutput<typeof PutReportDefinitionRequestSchema>

export const UpdateReportDefinitionRequestSchema = v.object({
  reportDescription: v.intersect([
    ReportDescriptionSchema,
    v.pipe(v.any(), v.description('Required. Description of the report.')),
  ]),
  reportFrequency: v.intersect([
    ReportFrequencySchema,
    v.pipe(v.any(), v.description('Required. The cadence to generate the report.')),
  ]),
  format: v.intersect([
    FormatSchema,
    v.pipe(v.any(), v.description('Required. The format to use for the generated report.')),
  ]),
  destinationS3Location: v.intersect([
    S3LocationSchema,
    v.pipe(
      v.any(),
      v.description(
        'Required. Amazon Simple Storage Service (Amazon S3) location where Application Cost Profiler uploads the report.',
      ),
    ),
  ]),
})

export type UpdateReportDefinitionRequest = v.InferOutput<
  typeof UpdateReportDefinitionRequestSchema
>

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

export const getReportDefinitionReportIdHandler = defineHandler({
  param: v.object({
    reportId: v.pipe(
      v.string(),
      v.regex(/^[0-9A-Za-z\.\-_]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetReportDefinitionResultSchema,
})

export const putReportDefinitionReportIdHandler = defineHandler({
  param: v.object({
    reportId: v.pipe(
      v.string(),
      v.regex(/^[0-9A-Za-z\.\-_]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    reportDescription: v.pipe(
      v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description('Required. Description of the report.'),
    ),
    reportFrequency: v.pipe(
      v.picklist(['MONTHLY', 'DAILY', 'ALL']),
      v.description('Required. The cadence to generate the report.'),
    ),
    format: v.pipe(
      v.picklist(['CSV', 'PARQUET']),
      v.description('Required. The format to use for the generated report.'),
    ),
    destinationS3Location: v.pipe(
      v.partial(
        v.object({
          bucket: v.intersect([
            S3BucketSchema,
            v.pipe(v.any(), v.description('Name of the S3 bucket.')),
          ]),
          prefix: v.intersect([
            S3PrefixSchema,
            v.pipe(v.any(), v.description('Prefix for the location to write to.')),
          ]),
        }),
      ),
      v.description(
        'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
      ),
    ),
  }),
  response: UpdateReportDefinitionResultSchema,
})

export const deleteReportDefinitionReportIdHandler = defineHandler({
  param: v.object({
    reportId: v.pipe(
      v.string(),
      v.regex(/^[0-9A-Za-z\.\-_]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteReportDefinitionResultSchema,
})

export const getReportDefinitionHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
        v.minCodePoints(1),
        v.maxCodePoints(102400),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListReportDefinitionsResultSchema,
})

export const postReportDefinitionHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    reportId: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9A-Za-z\.\-_]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
      ),
    ),
    reportDescription: v.pipe(
      v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description('Required. Description of the report.'),
    ),
    reportFrequency: v.pipe(
      v.picklist(['MONTHLY', 'DAILY', 'ALL']),
      v.description('Required. The cadence to generate the report.'),
    ),
    format: v.pipe(
      v.picklist(['CSV', 'PARQUET']),
      v.description('Required. The format to use for the generated report.'),
    ),
    destinationS3Location: v.pipe(
      v.partial(
        v.object({
          bucket: v.intersect([
            S3BucketSchema,
            v.pipe(v.any(), v.description('Name of the S3 bucket.')),
          ]),
          prefix: v.intersect([
            S3PrefixSchema,
            v.pipe(v.any(), v.description('Prefix for the location to write to.')),
          ]),
        }),
      ),
      v.description(
        'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
      ),
    ),
  }),
  response: PutReportDefinitionResultSchema,
})

export const postImportApplicationUsageHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    sourceS3Location: v.pipe(
      v.partial(
        v.object({
          bucket: v.intersect([
            S3BucketSchema,
            v.pipe(v.any(), v.description('Name of the bucket.')),
          ]),
          key: v.intersect([S3KeySchema, v.pipe(v.any(), v.description('Key of the object.'))]),
          region: v.intersect([
            S3BucketRegionSchema,
            v.pipe(
              v.any(),
              v.description(
                'Region of the bucket. Only required for Regions that are disabled by default. For more infomration about Regions that are disabled by default, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable"> Enabling a Region</a> in the <i>AWS General Reference guide</i>.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
      ),
    ),
  }),
  response: ImportApplicationUsageResultSchema,
})
