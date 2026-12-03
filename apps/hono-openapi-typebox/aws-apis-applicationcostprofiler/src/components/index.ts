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

export const ReportIdSchema = Type.String({
  ref: 'ReportId',
  pattern: '^[0-9A-Za-z\\.\\-_]+$',
  minLength: 1,
  maxLength: 255,
})

export type ReportId = Static<typeof ReportIdSchema>

export const DeleteReportDefinitionResultSchema = Type.Object(
  {
    reportId: Type.Optional(
      Type.Intersect([
        ReportIdSchema,
        Type.Any({ description: 'ID of the report that was deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteReportDefinitionResult' },
)

export type DeleteReportDefinitionResult = Static<typeof DeleteReportDefinitionResultSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ReportDescriptionSchema = Type.String({
  ref: 'ReportDescription',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 1024,
})

export type ReportDescription = Static<typeof ReportDescriptionSchema>

export const ReportFrequencySchema = Type.Union(
  [Type.Literal('MONTHLY'), Type.Literal('DAILY'), Type.Literal('ALL')],
  { ref: 'ReportFrequency' },
)

export type ReportFrequency = Static<typeof ReportFrequencySchema>

export const FormatSchema = Type.Union([Type.Literal('CSV'), Type.Literal('PARQUET')], {
  ref: 'Format',
})

export type Format = Static<typeof FormatSchema>

export const S3BucketSchema = Type.String({
  ref: 'S3Bucket',
  pattern:
    '(?=^.{3,63}$)(?!^(\\d+\\.)+\\d+$)(^(([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])\\.)*([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])$)',
  minLength: 3,
  maxLength: 63,
})

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3PrefixSchema = Type.String({
  ref: 'S3Prefix',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 512,
})

export type S3Prefix = Static<typeof S3PrefixSchema>

export const S3LocationSchema = Type.Object(
  {
    bucket: Type.Intersect([S3BucketSchema, Type.Any({ description: 'Name of the S3 bucket.' })]),
    prefix: Type.Intersect([
      S3PrefixSchema,
      Type.Any({ description: 'Prefix for the location to write to.' }),
    ]),
  },
  {
    ref: 'S3Location',
    description:
      'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
  },
)

export type S3Location = Static<typeof S3LocationSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const GetReportDefinitionResultSchema = Type.Object(
  {
    reportId: Type.Intersect([
      ReportIdSchema,
      Type.Any({ description: 'ID of the report retrieved.' }),
    ]),
    reportDescription: Type.Intersect([
      ReportDescriptionSchema,
      Type.Any({ description: 'Description of the report.' }),
    ]),
    reportFrequency: Type.Intersect([
      ReportFrequencySchema,
      Type.Any({ description: 'Cadence used to generate the report.' }),
    ]),
    format: Type.Intersect([
      FormatSchema,
      Type.Any({ description: 'Format of the generated report.' }),
    ]),
    destinationS3Location: Type.Intersect([
      S3LocationSchema,
      Type.Any({
        description:
          'Amazon Simple Storage Service (Amazon S3) location where the report is uploaded.',
      }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'Timestamp (milliseconds) when this report definition was created.',
      }),
    ]),
    lastUpdated: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'Timestamp (milliseconds) when this report definition was last updated.',
      }),
    ]),
  },
  { ref: 'GetReportDefinitionResult' },
)

export type GetReportDefinitionResult = Static<typeof GetReportDefinitionResultSchema>

export const ImportIdSchema = Type.String({
  ref: 'ImportId',
  pattern: '[0-9A-Za-z\\.\\-_]*',
  minLength: 1,
  maxLength: 255,
})

export type ImportId = Static<typeof ImportIdSchema>

export const ImportApplicationUsageResultSchema = Type.Object(
  {
    importId: Type.Intersect([
      ImportIdSchema,
      Type.Any({ description: 'ID of the import request.' }),
    ]),
  },
  { ref: 'ImportApplicationUsageResult' },
)

export type ImportApplicationUsageResult = Static<typeof ImportApplicationUsageResultSchema>

export const S3KeySchema = Type.String({
  ref: 'S3Key',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 512,
})

export type S3Key = Static<typeof S3KeySchema>

export const S3BucketRegionSchema = Type.Union(
  [
    Type.Literal('ap-east-1'),
    Type.Literal('me-south-1'),
    Type.Literal('eu-south-1'),
    Type.Literal('af-south-1'),
  ],
  { ref: 'S3BucketRegion' },
)

export type S3BucketRegion = Static<typeof S3BucketRegionSchema>

export const ReportDefinitionSchema = Type.Object(
  {
    reportId: Type.Optional(
      Type.Intersect([ReportIdSchema, Type.Any({ description: 'The ID of the report.' })]),
    ),
    reportDescription: Type.Optional(
      Type.Intersect([
        ReportDescriptionSchema,
        Type.Any({ description: 'Description of the report' }),
      ]),
    ),
    reportFrequency: Type.Optional(
      Type.Intersect([
        ReportFrequencySchema,
        Type.Any({ description: 'The cadence at which the report is generated.' }),
      ]),
    ),
    format: Type.Optional(
      Type.Intersect([
        FormatSchema,
        Type.Any({ description: 'The format used for the generated reports.' }),
      ]),
    ),
    destinationS3Location: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({
          description:
            'The location in Amazon Simple Storage Service (Amazon S3) the reports should be saved to.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'Timestamp (milliseconds) when this report definition was created.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'Timestamp (milliseconds) when this report definition was last updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReportDefinition',
    description: 'The configuration of a report in AWS Application Cost Profiler.',
  },
)

export type ReportDefinition = Static<typeof ReportDefinitionSchema>

export const ReportDefinitionListSchema = Type.Array(ReportDefinitionSchema, {
  ref: 'ReportDefinitionList',
})

export type ReportDefinitionList = Static<typeof ReportDefinitionListSchema>

export const TokenSchema = Type.String({
  ref: 'Token',
  pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
  minLength: 1,
  maxLength: 102400,
})

export type Token = Static<typeof TokenSchema>

export const ListReportDefinitionsResultSchema = Type.Object(
  {
    reportDefinitions: Type.Optional(
      Type.Intersect([
        ReportDefinitionListSchema,
        Type.Any({ description: 'The retrieved reports.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'The value of the next token, if it exists. Null if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListReportDefinitionsResult' },
)

export type ListReportDefinitionsResult = Static<typeof ListReportDefinitionsResultSchema>

export const PutReportDefinitionResultSchema = Type.Object(
  {
    reportId: Type.Optional(
      Type.Intersect([ReportIdSchema, Type.Any({ description: 'ID of the report.' })]),
    ),
  },
  { ref: 'PutReportDefinitionResult' },
)

export type PutReportDefinitionResult = Static<typeof PutReportDefinitionResultSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const UpdateReportDefinitionResultSchema = Type.Object(
  {
    reportId: Type.Optional(
      Type.Intersect([ReportIdSchema, Type.Any({ description: 'ID of the report.' })]),
    ),
  },
  { ref: 'UpdateReportDefinitionResult' },
)

export type UpdateReportDefinitionResult = Static<typeof UpdateReportDefinitionResultSchema>

export const DeleteReportDefinitionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteReportDefinitionRequest' },
)

export type DeleteReportDefinitionRequest = Static<typeof DeleteReportDefinitionRequestSchema>

export const GetReportDefinitionRequestSchema = Type.Object(
  {},
  { ref: 'GetReportDefinitionRequest' },
)

export type GetReportDefinitionRequest = Static<typeof GetReportDefinitionRequestSchema>

export const SourceS3LocationSchema = Type.Object(
  {
    bucket: Type.Intersect([S3BucketSchema, Type.Any({ description: 'Name of the bucket.' })]),
    key: Type.Intersect([S3KeySchema, Type.Any({ description: 'Key of the object.' })]),
    region: Type.Optional(
      Type.Intersect([
        S3BucketRegionSchema,
        Type.Any({
          description:
            'Region of the bucket. Only required for Regions that are disabled by default. For more infomration about Regions that are disabled by default, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable"> Enabling a Region</a> in the <i>AWS General Reference guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceS3Location',
    description:
      'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
  },
)

export type SourceS3Location = Static<typeof SourceS3LocationSchema>

export const ImportApplicationUsageRequestSchema = Type.Object(
  {
    sourceS3Location: Type.Intersect([
      SourceS3LocationSchema,
      Type.Any({ description: 'Amazon S3 location to import application usage data from.' }),
    ]),
  },
  { ref: 'ImportApplicationUsageRequest' },
)

export type ImportApplicationUsageRequest = Static<typeof ImportApplicationUsageRequestSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer', minimum: 1, maximum: 100 })

export type Integer = Static<typeof IntegerSchema>

export const ListReportDefinitionsRequestSchema = Type.Object(
  {},
  { ref: 'ListReportDefinitionsRequest' },
)

export type ListReportDefinitionsRequest = Static<typeof ListReportDefinitionsRequestSchema>

export const PutReportDefinitionRequestSchema = Type.Object(
  {
    reportId: Type.Intersect([
      ReportIdSchema,
      Type.Any({
        description:
          'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
      }),
    ]),
    reportDescription: Type.Intersect([
      ReportDescriptionSchema,
      Type.Any({ description: 'Required. Description of the report.' }),
    ]),
    reportFrequency: Type.Intersect([
      ReportFrequencySchema,
      Type.Any({ description: 'Required. The cadence to generate the report.' }),
    ]),
    format: Type.Intersect([
      FormatSchema,
      Type.Any({ description: 'Required. The format to use for the generated report.' }),
    ]),
    destinationS3Location: Type.Intersect([
      S3LocationSchema,
      Type.Any({
        description:
          'Required. Amazon Simple Storage Service (Amazon S3) location where Application Cost Profiler uploads the report.',
      }),
    ]),
  },
  { ref: 'PutReportDefinitionRequest' },
)

export type PutReportDefinitionRequest = Static<typeof PutReportDefinitionRequestSchema>

export const UpdateReportDefinitionRequestSchema = Type.Object(
  {
    reportDescription: Type.Intersect([
      ReportDescriptionSchema,
      Type.Any({ description: 'Required. Description of the report.' }),
    ]),
    reportFrequency: Type.Intersect([
      ReportFrequencySchema,
      Type.Any({ description: 'Required. The cadence to generate the report.' }),
    ]),
    format: Type.Intersect([
      FormatSchema,
      Type.Any({ description: 'Required. The format to use for the generated report.' }),
    ]),
    destinationS3Location: Type.Intersect([
      S3LocationSchema,
      Type.Any({
        description:
          'Required. Amazon Simple Storage Service (Amazon S3) location where Application Cost Profiler uploads the report.',
      }),
    ]),
  },
  { ref: 'UpdateReportDefinitionRequest' },
)

export type UpdateReportDefinitionRequest = Static<typeof UpdateReportDefinitionRequestSchema>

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
