import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const DeleteResponseMessageSchema = Schema.String.annotate({
  description: 'Whether the deletion was successful or not.',
})

export type DeleteResponseMessage = Schema.Schema.Type<typeof DeleteResponseMessageSchema>

export const DeleteReportDefinitionResponseSchema = Schema.Struct({
  ResponseMessage: Schema.optionalKey(DeleteResponseMessageSchema),
}).annotate({
  description: 'If the action is successful, the service sends back an HTTP 200 response.',
})

export type DeleteReportDefinitionResponse = Schema.Schema.Type<
  typeof DeleteReportDefinitionResponseSchema
>

export const ReportNameSchema = Schema.String.check(
  Schema.isPattern(/[0-9A-Za-z!\-_.*\'()]+/),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({
  description:
    "The name of the report that you want to create. The name must be unique, is case sensitive, and can't include spaces. ",
})

export type ReportName = Schema.Schema.Type<typeof ReportNameSchema>

export const DeleteReportDefinitionRequestSchema = Schema.Struct({
  ReportName: Schema.optionalKey(
    (() => {
      const M0 = ReportNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The name of the report that you want to delete. The name must be unique, is case sensitive, and can't include spaces.",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Deletes the specified report.' })

export type DeleteReportDefinitionRequest = Schema.Schema.Type<
  typeof DeleteReportDefinitionRequestSchema
>

export const InternalErrorExceptionSchema = Schema.Unknown

export type InternalErrorException = Schema.Schema.Type<typeof InternalErrorExceptionSchema>

export const ValidationExceptionSchema = Schema.Unknown

export type ValidationException = Schema.Schema.Type<typeof ValidationExceptionSchema>

export const TimeUnitSchema = Schema.Literals(['HOURLY', 'DAILY', 'MONTHLY']).annotate({
  description: 'The length of time covered by the report. ',
})

export type TimeUnit = Schema.Schema.Type<typeof TimeUnitSchema>

export const ReportFormatSchema = Schema.Literals(['textORcsv', 'Parquet']).annotate({
  description: 'The format that AWS saves the report in.',
})

export type ReportFormat = Schema.Schema.Type<typeof ReportFormatSchema>

export const CompressionFormatSchema = Schema.Literals(['ZIP', 'GZIP', 'Parquet']).annotate({
  description: 'The compression format that AWS uses for the report.',
})

export type CompressionFormat = Schema.Schema.Type<typeof CompressionFormatSchema>

export const SchemaElementSchema = Schema.Literal('RESOURCES').annotate({
  description: 'Whether or not AWS includes resource IDs in the report. ',
})

export type SchemaElement = Schema.Schema.Type<typeof SchemaElementSchema>

export const SchemaElementListSchema = Schema.Array(SchemaElementSchema).annotate({
  description:
    'A list of strings that indicate the content that is included in the report, such as service or usage type.',
})

export type SchemaElementList = Schema.Schema.Type<typeof SchemaElementListSchema>

export const S3BucketSchema = Schema.String.check(
  Schema.isPattern(/[A-Za-z0-9_\.\-]+/),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ description: 'The S3 bucket where AWS delivers the report.' })

export type S3Bucket = Schema.Schema.Type<typeof S3BucketSchema>

export const S3PrefixSchema = Schema.String.check(
  Schema.isPattern(/[0-9A-Za-z!\-_.*\'()\/]*/),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({
  description:
    "The prefix that AWS adds to the report name when AWS delivers the report. Your prefix can't include spaces.",
})

export type S3Prefix = Schema.Schema.Type<typeof S3PrefixSchema>

export const AWSRegionSchema = Schema.Literals([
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
]).annotate({ description: 'The region of the S3 bucket that AWS delivers the report into.' })

export type AWSRegion = Schema.Schema.Type<typeof AWSRegionSchema>

export const AdditionalArtifactSchema = Schema.Literals([
  'REDSHIFT',
  'QUICKSIGHT',
  'ATHENA',
]).annotate({ description: 'The types of manifest that you want AWS to create for this report.' })

export type AdditionalArtifact = Schema.Schema.Type<typeof AdditionalArtifactSchema>

export const AdditionalArtifactListSchema = Schema.Array(AdditionalArtifactSchema).annotate({
  description: 'A list of additional artifacts.',
})

export type AdditionalArtifactList = Schema.Schema.Type<typeof AdditionalArtifactListSchema>

export const RefreshClosedReportsSchema = Schema.Boolean

export type RefreshClosedReports = Schema.Schema.Type<typeof RefreshClosedReportsSchema>

export const ReportVersioningSchema = Schema.Literals(['CREATE_NEW_REPORT', 'OVERWRITE_REPORT'])

export type ReportVersioning = Schema.Schema.Type<typeof ReportVersioningSchema>

export const BillingViewArnSchema = Schema.String.check(
  Schema.isPattern(/(arn:aws(-cn)?:billing::[0-9]{12}:billingview\/)?[a-zA-Z0-9_\+=\.\-@].{1,30}/),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)

export type BillingViewArn = Schema.Schema.Type<typeof BillingViewArnSchema>

export const ReportDefinitionSchema = Schema.Struct({
  ReportName: ReportNameSchema,
  TimeUnit: TimeUnitSchema,
  Format: ReportFormatSchema,
  Compression: CompressionFormatSchema,
  AdditionalSchemaElements: (() => {
    const M0 = SchemaElementListSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'A list of strings that indicate additional content that Amazon Web Services includes in the report, such as individual resource IDs. ',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  S3Bucket: S3BucketSchema,
  S3Prefix: S3PrefixSchema,
  S3Region: AWSRegionSchema,
  AdditionalArtifacts: Schema.optionalKey(
    (() => {
      const M0 = AdditionalArtifactListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A list of manifests that you want Amazon Web Services to create for this report.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  RefreshClosedReports: Schema.optionalKey(
    (() => {
      const M0 = RefreshClosedReportsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Whether you want Amazon Web Services to update your reports after they have been finalized if Amazon Web Services detects charges related to previous months. These charges can include refunds, credits, or support fees.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ReportVersioning: Schema.optionalKey(
    (() => {
      const M0 = ReportVersioningSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Whether you want Amazon Web Services to overwrite the previous version of each report or to deliver the report in addition to the previous versions.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  BillingViewArn: Schema.optionalKey(
    (() => {
      const M0 = BillingViewArnSchema
      const M1 = Schema.Unknown.annotate({
        description:
          ' The Amazon resource name of the billing view. You can get this value by using the billing view service public APIs. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    'The definition of AWS Cost and Usage Report. You can specify the report name, time unit, report format, compression format, S3 bucket, additional artifacts, and schema elements in the definition. ',
})

export type ReportDefinition = Schema.Schema.Type<typeof ReportDefinitionSchema>

export const ReportDefinitionListSchema = Schema.Array(ReportDefinitionSchema).annotate({
  description: 'A list of report definitions.',
})

export type ReportDefinitionList = Schema.Schema.Type<typeof ReportDefinitionListSchema>

export const GenericStringSchema = Schema.String.check(
  Schema.isPattern(/[A-Za-z0-9_\.\-=]*/),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ description: 'A generic string.' })

export type GenericString = Schema.Schema.Type<typeof GenericStringSchema>

export const DescribeReportDefinitionsResponseSchema = Schema.Struct({
  ReportDefinitions: Schema.optionalKey(
    (() => {
      const M0 = ReportDefinitionListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'A list of AWS Cost and Usage reports owned by the account.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(GenericStringSchema),
}).annotate({
  description: 'If the action is successful, the service sends back an HTTP 200 response.',
  jsonSchemaExamples: [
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

export type DescribeReportDefinitionsResponse = Schema.Schema.Type<
  typeof DescribeReportDefinitionsResponseSchema
>

export const MaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(5),
  Schema.isLessThanOrEqualTo(5),
).annotate({ description: 'The maximum number of results that AWS returns for the operation.' })

export type MaxResults = Schema.Schema.Type<typeof MaxResultsSchema>

export const DescribeReportDefinitionsRequestSchema = Schema.Struct({
  MaxResults: Schema.optionalKey(MaxResultsSchema),
  NextToken: Schema.optionalKey(GenericStringSchema),
}).annotate({ description: 'Requests a list of AWS Cost and Usage reports owned by the account.' })

export type DescribeReportDefinitionsRequest = Schema.Schema.Type<
  typeof DescribeReportDefinitionsRequestSchema
>

export const ModifyReportDefinitionResponseSchema = Schema.Struct({})

export type ModifyReportDefinitionResponse = Schema.Schema.Type<
  typeof ModifyReportDefinitionResponseSchema
>

export const ModifyReportDefinitionRequestSchema = Schema.Struct({
  ReportName: ReportNameSchema,
  ReportDefinition: ReportDefinitionSchema,
})

export type ModifyReportDefinitionRequest = Schema.Schema.Type<
  typeof ModifyReportDefinitionRequestSchema
>

export const PutReportDefinitionResponseSchema = Schema.Struct({}).annotate({
  description:
    'If the action is successful, the service sends back an HTTP 200 response with an empty HTTP body.',
})

export type PutReportDefinitionResponse = Schema.Schema.Type<
  typeof PutReportDefinitionResponseSchema
>

export const PutReportDefinitionRequestSchema = Schema.Struct({
  ReportDefinition: (() => {
    const M0 = ReportDefinitionSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Represents the output of the PutReportDefinition operation. The content consists of the detailed metadata and data file information. ',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'Creates a Cost and Usage Report.' })

export type PutReportDefinitionRequest = Schema.Schema.Type<typeof PutReportDefinitionRequestSchema>

export const DuplicateReportNameExceptionSchema = Schema.Unknown

export type DuplicateReportNameException = Schema.Schema.Type<
  typeof DuplicateReportNameExceptionSchema
>

export const ReportLimitReachedExceptionSchema = Schema.Unknown

export type ReportLimitReachedException = Schema.Schema.Type<
  typeof ReportLimitReachedExceptionSchema
>

export const XAmzContentSha256ParamsSchema = Schema.String
export const XAmzDateParamsSchema = Schema.String
export const XAmzAlgorithmParamsSchema = Schema.String
export const XAmzCredentialParamsSchema = Schema.String
export const XAmzSecurityTokenParamsSchema = Schema.String
export const XAmzSignatureParamsSchema = Schema.String
export const XAmzSignedHeadersParamsSchema = Schema.String

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinitionHandler =
  defineHandler({
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AWSOrigamiServiceGatewayService.DeleteReportDefinition'),
      }),
    ),
    json: Schema.toStandardSchemaV1(DeleteReportDefinitionRequestSchema),
    response: Schema.toStandardSchemaV1(DeleteReportDefinitionResponseSchema),
  })

export const postXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitionsHandler =
  defineHandler({
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AWSOrigamiServiceGatewayService.DescribeReportDefinitions'),
      }),
    ),
    json: Schema.toStandardSchemaV1(DescribeReportDefinitionsRequestSchema),
    response: Schema.toStandardSchemaV1(DescribeReportDefinitionsResponseSchema),
  })

export const postXAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinitionHandler =
  defineHandler({
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AWSOrigamiServiceGatewayService.ModifyReportDefinition'),
      }),
    ),
    json: Schema.toStandardSchemaV1(ModifyReportDefinitionRequestSchema),
    response: Schema.toStandardSchemaV1(ModifyReportDefinitionResponseSchema),
  })

export const postXAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinitionHandler =
  defineHandler({
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AWSOrigamiServiceGatewayService.PutReportDefinition'),
      }),
    ),
    json: Schema.toStandardSchemaV1(PutReportDefinitionRequestSchema),
    response: Schema.toStandardSchemaV1(PutReportDefinitionResponseSchema),
  })
