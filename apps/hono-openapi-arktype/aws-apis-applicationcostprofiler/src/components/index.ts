import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ReportIdSchema = type('string')
  .and(/^[0-9A-Za-z\.\-_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ReportId' })

export type ReportId = typeof ReportIdSchema.infer

export const DeleteReportDefinitionResultSchema = type({
  'reportId?': type(ReportIdSchema).and(
    type('unknown').describe('ID of the report that was deleted.'),
  ),
}).configure({ ref: 'DeleteReportDefinitionResult' })

export type DeleteReportDefinitionResult = typeof DeleteReportDefinitionResultSchema.infer

export const InternalServerExceptionSchema = type('unknown').configure({
  ref: 'InternalServerException',
})

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown').configure({ ref: 'ValidationException' })

export type ValidationException = typeof ValidationExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ReportDescriptionSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'ReportDescription' })

export type ReportDescription = typeof ReportDescriptionSchema.infer

export const ReportFrequencySchema = type("'MONTHLY' | 'DAILY' | 'ALL'").configure({
  ref: 'ReportFrequency',
})

export type ReportFrequency = typeof ReportFrequencySchema.infer

export const FormatSchema = type("'CSV' | 'PARQUET'").configure({ ref: 'Format' })

export type Format = typeof FormatSchema.infer

export const S3BucketSchema = type('string')
  .and(
    /(?=^.{3,63}$)(?!^(\d+\.)+\d+$)(^(([a-z0-9]|[a-z0-9][a-z0-9\-]*[a-z0-9])\.)*([a-z0-9]|[a-z0-9][a-z0-9\-]*[a-z0-9])$)/,
  )
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
  .configure({ ref: 'S3Bucket' })

export type S3Bucket = typeof S3BucketSchema.infer

export const S3PrefixSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'S3Prefix' })

export type S3Prefix = typeof S3PrefixSchema.infer

export const S3LocationSchema = type({
  bucket: type(S3BucketSchema).and(type('unknown').describe('Name of the S3 bucket.')),
  prefix: type(S3PrefixSchema).and(
    type('unknown').describe('Prefix for the location to write to.'),
  ),
})
  .describe(
    'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
  )
  .configure({ ref: 'S3Location' })

export type S3Location = typeof S3LocationSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const GetReportDefinitionResultSchema = type({
  reportId: type(ReportIdSchema).and(type('unknown').describe('ID of the report retrieved.')),
  reportDescription: type(ReportDescriptionSchema).and(
    type('unknown').describe('Description of the report.'),
  ),
  reportFrequency: type(ReportFrequencySchema).and(
    type('unknown').describe('Cadence used to generate the report.'),
  ),
  format: type(FormatSchema).and(type('unknown').describe('Format of the generated report.')),
  destinationS3Location: type(S3LocationSchema).and(
    type('unknown').describe(
      'Amazon Simple Storage Service (Amazon S3) location where the report is uploaded.',
    ),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('Timestamp (milliseconds) when this report definition was created.'),
  ),
  lastUpdated: type(TimestampSchema).and(
    type('unknown').describe(
      'Timestamp (milliseconds) when this report definition was last updated.',
    ),
  ),
}).configure({ ref: 'GetReportDefinitionResult' })

export type GetReportDefinitionResult = typeof GetReportDefinitionResultSchema.infer

export const ImportIdSchema = type('string')
  .and(/[0-9A-Za-z\.\-_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ImportId' })

export type ImportId = typeof ImportIdSchema.infer

export const ImportApplicationUsageResultSchema = type({
  importId: type(ImportIdSchema).and(type('unknown').describe('ID of the import request.')),
}).configure({ ref: 'ImportApplicationUsageResult' })

export type ImportApplicationUsageResult = typeof ImportApplicationUsageResultSchema.infer

export const S3KeySchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'S3Key' })

export type S3Key = typeof S3KeySchema.infer

export const S3BucketRegionSchema = type(
  "'ap-east-1' | 'me-south-1' | 'eu-south-1' | 'af-south-1'",
).configure({ ref: 'S3BucketRegion' })

export type S3BucketRegion = typeof S3BucketRegionSchema.infer

export const ReportDefinitionSchema = type({
  'reportId?': type(ReportIdSchema).and(type('unknown').describe('The ID of the report.')),
  'reportDescription?': type(ReportDescriptionSchema).and(
    type('unknown').describe('Description of the report'),
  ),
  'reportFrequency?': type(ReportFrequencySchema).and(
    type('unknown').describe('The cadence at which the report is generated.'),
  ),
  'format?': type(FormatSchema).and(
    type('unknown').describe('The format used for the generated reports.'),
  ),
  'destinationS3Location?': type(S3LocationSchema).and(
    type('unknown').describe(
      'The location in Amazon Simple Storage Service (Amazon S3) the reports should be saved to.',
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('Timestamp (milliseconds) when this report definition was created.'),
  ),
  'lastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'Timestamp (milliseconds) when this report definition was last updated.',
    ),
  ),
})
  .describe('The configuration of a report in AWS Application Cost Profiler.')
  .configure({ ref: 'ReportDefinition' })

export type ReportDefinition = typeof ReportDefinitionSchema.infer

export const ReportDefinitionListSchema = type(ReportDefinitionSchema)
  .array()
  .configure({ ref: 'ReportDefinitionList' })

export type ReportDefinitionList = typeof ReportDefinitionListSchema.infer

export const TokenSchema = type('string')
  .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 102400 || ctx.mustBe('at most 102400 characters'))
  .configure({ ref: 'Token' })

export type Token = typeof TokenSchema.infer

export const ListReportDefinitionsResultSchema = type({
  'reportDefinitions?': type(ReportDefinitionListSchema).and(
    type('unknown').describe('The retrieved reports.'),
  ),
  'nextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The value of the next token, if it exists. Null if there are no more results.',
    ),
  ),
}).configure({ ref: 'ListReportDefinitionsResult' })

export type ListReportDefinitionsResult = typeof ListReportDefinitionsResultSchema.infer

export const PutReportDefinitionResultSchema = type({
  'reportId?': type(ReportIdSchema).and(type('unknown').describe('ID of the report.')),
}).configure({ ref: 'PutReportDefinitionResult' })

export type PutReportDefinitionResult = typeof PutReportDefinitionResultSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown').configure({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const UpdateReportDefinitionResultSchema = type({
  'reportId?': type(ReportIdSchema).and(type('unknown').describe('ID of the report.')),
}).configure({ ref: 'UpdateReportDefinitionResult' })

export type UpdateReportDefinitionResult = typeof UpdateReportDefinitionResultSchema.infer

export const DeleteReportDefinitionRequestSchema = type({}).configure({
  ref: 'DeleteReportDefinitionRequest',
})

export type DeleteReportDefinitionRequest = typeof DeleteReportDefinitionRequestSchema.infer

export const GetReportDefinitionRequestSchema = type({}).configure({
  ref: 'GetReportDefinitionRequest',
})

export type GetReportDefinitionRequest = typeof GetReportDefinitionRequestSchema.infer

export const SourceS3LocationSchema = type({
  bucket: type(S3BucketSchema).and(type('unknown').describe('Name of the bucket.')),
  key: type(S3KeySchema).and(type('unknown').describe('Key of the object.')),
  'region?': type(S3BucketRegionSchema).and(
    type('unknown').describe(
      'Region of the bucket. Only required for Regions that are disabled by default. For more infomration about Regions that are disabled by default, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable"> Enabling a Region</a> in the <i>AWS General Reference guide</i>.',
    ),
  ),
})
  .describe(
    'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
  )
  .configure({ ref: 'SourceS3Location' })

export type SourceS3Location = typeof SourceS3LocationSchema.infer

export const ImportApplicationUsageRequestSchema = type({
  sourceS3Location: type(SourceS3LocationSchema).and(
    type('unknown').describe('Amazon S3 location to import application usage data from.'),
  ),
}).configure({ ref: 'ImportApplicationUsageRequest' })

export type ImportApplicationUsageRequest = typeof ImportApplicationUsageRequestSchema.infer

export const IntegerSchema = type('number.integer >= 1 & number.integer <= 100').configure({
  ref: 'Integer',
})

export type Integer = typeof IntegerSchema.infer

export const ListReportDefinitionsRequestSchema = type({}).configure({
  ref: 'ListReportDefinitionsRequest',
})

export type ListReportDefinitionsRequest = typeof ListReportDefinitionsRequestSchema.infer

export const PutReportDefinitionRequestSchema = type({
  reportId: type(ReportIdSchema).and(
    type('unknown').describe(
      'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
    ),
  ),
  reportDescription: type(ReportDescriptionSchema).and(
    type('unknown').describe('Required. Description of the report.'),
  ),
  reportFrequency: type(ReportFrequencySchema).and(
    type('unknown').describe('Required. The cadence to generate the report.'),
  ),
  format: type(FormatSchema).and(
    type('unknown').describe('Required. The format to use for the generated report.'),
  ),
  destinationS3Location: type(S3LocationSchema).and(
    type('unknown').describe(
      'Required. Amazon Simple Storage Service (Amazon S3) location where Application Cost Profiler uploads the report.',
    ),
  ),
}).configure({ ref: 'PutReportDefinitionRequest' })

export type PutReportDefinitionRequest = typeof PutReportDefinitionRequestSchema.infer

export const UpdateReportDefinitionRequestSchema = type({
  reportDescription: type(ReportDescriptionSchema).and(
    type('unknown').describe('Required. Description of the report.'),
  ),
  reportFrequency: type(ReportFrequencySchema).and(
    type('unknown').describe('Required. The cadence to generate the report.'),
  ),
  format: type(FormatSchema).and(
    type('unknown').describe('Required. The format to use for the generated report.'),
  ),
  destinationS3Location: type(S3LocationSchema).and(
    type('unknown').describe(
      'Required. Amazon Simple Storage Service (Amazon S3) location where Application Cost Profiler uploads the report.',
    ),
  ),
}).configure({ ref: 'UpdateReportDefinitionRequest' })

export type UpdateReportDefinitionRequest = typeof UpdateReportDefinitionRequestSchema.infer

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
