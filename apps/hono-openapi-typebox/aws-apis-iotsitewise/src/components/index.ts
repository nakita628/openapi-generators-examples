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

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InternalFailureExceptionSchema = Type.Any({ ref: 'InternalFailureException' })

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ConflictingOperationExceptionSchema = Type.Any({
  ref: 'ConflictingOperationException',
})

export type ConflictingOperationException = Static<typeof ConflictingOperationExceptionSchema>

export const IDSchema = Type.String({
  ref: 'ID',
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
  minLength: 36,
  maxLength: 36,
})

export type ID = Static<typeof IDSchema>

export const AssetErrorCodeSchema = Type.Literal('INTERNAL_FAILURE', { ref: 'AssetErrorCode' })

export type AssetErrorCode = Static<typeof AssetErrorCodeSchema>

export const AssetErrorMessageSchema = Type.String({ ref: 'AssetErrorMessage' })

export type AssetErrorMessage = Static<typeof AssetErrorMessageSchema>

export const AssetErrorDetailsSchema = Type.Object(
  {
    assetId: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the asset.' })]),
    code: Type.Intersect([AssetErrorCodeSchema, Type.Any({ description: 'The error code.' })]),
    message: Type.Intersect([
      AssetErrorMessageSchema,
      Type.Any({ description: 'The error message.' }),
    ]),
  },
  {
    ref: 'AssetErrorDetails',
    description: 'Contains error details for the requested associate project asset action.',
  },
)

export type AssetErrorDetails = Static<typeof AssetErrorDetailsSchema>

export const BatchAssociateProjectAssetsErrorsSchema = Type.Array(AssetErrorDetailsSchema, {
  ref: 'BatchAssociateProjectAssetsErrors',
})

export type BatchAssociateProjectAssetsErrors = Static<
  typeof BatchAssociateProjectAssetsErrorsSchema
>

export const BatchAssociateProjectAssetsResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Intersect([
        BatchAssociateProjectAssetsErrorsSchema,
        Type.Any({ description: 'A list of associated error information, if any.' }),
      ]),
    ),
  },
  { ref: 'BatchAssociateProjectAssetsResponse' },
)

export type BatchAssociateProjectAssetsResponse = Static<
  typeof BatchAssociateProjectAssetsResponseSchema
>

export const BatchDisassociateProjectAssetsErrorsSchema = Type.Array(AssetErrorDetailsSchema, {
  ref: 'BatchDisassociateProjectAssetsErrors',
})

export type BatchDisassociateProjectAssetsErrors = Static<
  typeof BatchDisassociateProjectAssetsErrorsSchema
>

export const BatchDisassociateProjectAssetsResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Intersect([
        BatchDisassociateProjectAssetsErrorsSchema,
        Type.Any({ description: 'A list of associated error information, if any.' }),
      ]),
    ),
  },
  { ref: 'BatchDisassociateProjectAssetsResponse' },
)

export type BatchDisassociateProjectAssetsResponse = Static<
  typeof BatchDisassociateProjectAssetsResponseSchema
>

export const BatchGetAssetPropertyAggregatesErrorCodeSchema = Type.Union(
  [
    Type.Literal('ResourceNotFoundException'),
    Type.Literal('InvalidRequestException'),
    Type.Literal('AccessDeniedException'),
  ],
  { ref: 'BatchGetAssetPropertyAggregatesErrorCode' },
)

export type BatchGetAssetPropertyAggregatesErrorCode = Static<
  typeof BatchGetAssetPropertyAggregatesErrorCodeSchema
>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const EntryIdSchema = Type.String({
  ref: 'EntryId',
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 64,
})

export type EntryId = Static<typeof EntryIdSchema>

export const BatchGetAssetPropertyAggregatesErrorEntrySchema = Type.Object(
  {
    errorCode: Type.Intersect([
      BatchGetAssetPropertyAggregatesErrorCodeSchema,
      Type.Any({ description: 'The error code.' }),
    ]),
    errorMessage: Type.Intersect([
      ErrorMessageSchema,
      Type.Any({ description: 'The associated error message.' }),
    ]),
    entryId: Type.Intersect([EntryIdSchema, Type.Any({ description: 'The ID of the entry.' })]),
  },
  {
    ref: 'BatchGetAssetPropertyAggregatesErrorEntry',
    description:
      'Contains error information for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
  },
)

export type BatchGetAssetPropertyAggregatesErrorEntry = Static<
  typeof BatchGetAssetPropertyAggregatesErrorEntrySchema
>

export const BatchGetAssetPropertyAggregatesErrorEntriesSchema = Type.Array(
  BatchGetAssetPropertyAggregatesErrorEntrySchema,
  { ref: 'BatchGetAssetPropertyAggregatesErrorEntries' },
)

export type BatchGetAssetPropertyAggregatesErrorEntries = Static<
  typeof BatchGetAssetPropertyAggregatesErrorEntriesSchema
>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const QualitySchema = Type.Union(
  [Type.Literal('GOOD'), Type.Literal('BAD'), Type.Literal('UNCERTAIN')],
  { ref: 'Quality' },
)

export type Quality = Static<typeof QualitySchema>

export const AggregatedDoubleValueSchema = Type.Number({ ref: 'AggregatedDoubleValue' })

export type AggregatedDoubleValue = Static<typeof AggregatedDoubleValueSchema>

export const AggregatesSchema = Type.Object(
  {
    average: Type.Optional(
      Type.Intersect([
        AggregatedDoubleValueSchema,
        Type.Any({
          description: 'The average (mean) value of the time series over a time interval window.',
        }),
      ]),
    ),
    count: Type.Optional(
      Type.Intersect([
        AggregatedDoubleValueSchema,
        Type.Any({
          description: 'The count of data points in the time series over a time interval window.',
        }),
      ]),
    ),
    maximum: Type.Optional(
      Type.Intersect([
        AggregatedDoubleValueSchema,
        Type.Any({
          description: 'The maximum value of the time series over a time interval window.',
        }),
      ]),
    ),
    minimum: Type.Optional(
      Type.Intersect([
        AggregatedDoubleValueSchema,
        Type.Any({
          description: 'The minimum value of the time series over a time interval window.',
        }),
      ]),
    ),
    sum: Type.Optional(
      Type.Intersect([
        AggregatedDoubleValueSchema,
        Type.Any({ description: 'The sum of the time series over a time interval window.' }),
      ]),
    ),
    standardDeviation: Type.Optional(
      Type.Intersect([
        AggregatedDoubleValueSchema,
        Type.Any({
          description: 'The standard deviation of the time series over a time interval window.',
        }),
      ]),
    ),
  },
  {
    ref: 'Aggregates',
    description: 'Contains the (pre-calculated) aggregate values for an asset property.',
  },
)

export type Aggregates = Static<typeof AggregatesSchema>

export const AggregatedValueSchema = Type.Object(
  {
    timestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The date the aggregating computations occurred, in Unix epoch time.',
      }),
    ]),
    quality: Type.Optional(
      Type.Intersect([
        QualitySchema,
        Type.Any({ description: 'The quality of the aggregated data.' }),
      ]),
    ),
    value: Type.Intersect([
      AggregatesSchema,
      Type.Any({ description: 'The value of the aggregates.' }),
    ]),
  },
  {
    ref: 'AggregatedValue',
    description:
      'Contains aggregated asset property values (for example, average, minimum, and maximum).',
  },
)

export type AggregatedValue = Static<typeof AggregatedValueSchema>

export const AggregatedValuesSchema = Type.Array(AggregatedValueSchema, { ref: 'AggregatedValues' })

export type AggregatedValues = Static<typeof AggregatedValuesSchema>

export const BatchGetAssetPropertyAggregatesSuccessEntrySchema = Type.Object(
  {
    entryId: Type.Intersect([EntryIdSchema, Type.Any({ description: 'The ID of the entry.' })]),
    aggregatedValues: Type.Intersect([
      AggregatedValuesSchema,
      Type.Any({
        description:
          'The requested aggregated asset property values (for example, average, minimum, and maximum).',
      }),
    ]),
  },
  {
    ref: 'BatchGetAssetPropertyAggregatesSuccessEntry',
    description:
      'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
  },
)

export type BatchGetAssetPropertyAggregatesSuccessEntry = Static<
  typeof BatchGetAssetPropertyAggregatesSuccessEntrySchema
>

export const BatchGetAssetPropertyAggregatesSuccessEntriesSchema = Type.Array(
  BatchGetAssetPropertyAggregatesSuccessEntrySchema,
  { ref: 'BatchGetAssetPropertyAggregatesSuccessEntries' },
)

export type BatchGetAssetPropertyAggregatesSuccessEntries = Static<
  typeof BatchGetAssetPropertyAggregatesSuccessEntriesSchema
>

export const BatchEntryCompletionStatusSchema = Type.Union(
  [Type.Literal('SUCCESS'), Type.Literal('ERROR')],
  { ref: 'BatchEntryCompletionStatus' },
)

export type BatchEntryCompletionStatus = Static<typeof BatchEntryCompletionStatusSchema>

export const BatchGetAssetPropertyAggregatesErrorInfoSchema = Type.Object(
  {
    errorCode: Type.Intersect([
      BatchGetAssetPropertyAggregatesErrorCodeSchema,
      Type.Any({ description: 'The error code.' }),
    ]),
    errorTimestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the error occurred, in Unix epoch time.' }),
    ]),
  },
  {
    ref: 'BatchGetAssetPropertyAggregatesErrorInfo',
    description:
      'Contains the error code and the timestamp for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
  },
)

export type BatchGetAssetPropertyAggregatesErrorInfo = Static<
  typeof BatchGetAssetPropertyAggregatesErrorInfoSchema
>

export const BatchGetAssetPropertyAggregatesSkippedEntrySchema = Type.Object(
  {
    entryId: Type.Intersect([EntryIdSchema, Type.Any({ description: 'The ID of the entry.' })]),
    completionStatus: Type.Intersect([
      BatchEntryCompletionStatusSchema,
      Type.Any({
        description:
          'The completion status of each entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
      }),
    ]),
    errorInfo: Type.Optional(
      Type.Intersect([
        BatchGetAssetPropertyAggregatesErrorInfoSchema,
        Type.Any({
          description: 'The error information, such as the error code and the timestamp.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchGetAssetPropertyAggregatesSkippedEntry',
    description:
      'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> request.',
  },
)

export type BatchGetAssetPropertyAggregatesSkippedEntry = Static<
  typeof BatchGetAssetPropertyAggregatesSkippedEntrySchema
>

export const BatchGetAssetPropertyAggregatesSkippedEntriesSchema = Type.Array(
  BatchGetAssetPropertyAggregatesSkippedEntrySchema,
  { ref: 'BatchGetAssetPropertyAggregatesSkippedEntries' },
)

export type BatchGetAssetPropertyAggregatesSkippedEntries = Static<
  typeof BatchGetAssetPropertyAggregatesSkippedEntriesSchema
>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '[A-Za-z0-9+/=]+',
  minLength: 1,
  maxLength: 4096,
})

export type NextToken = Static<typeof NextTokenSchema>

export const BatchGetAssetPropertyAggregatesResponseSchema = Type.Object(
  {
    errorEntries: Type.Intersect([
      BatchGetAssetPropertyAggregatesErrorEntriesSchema,
      Type.Any({
        description:
          'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
      }),
    ]),
    successEntries: Type.Intersect([
      BatchGetAssetPropertyAggregatesSuccessEntriesSchema,
      Type.Any({
        description:
          'A list of entries that were processed successfully by this batch request. Each success entry contains the <code>entryId</code> of the entry that succeeded and the latest query result.',
      }),
    ]),
    skippedEntries: Type.Intersect([
      BatchGetAssetPropertyAggregatesSkippedEntriesSchema,
      Type.Any({
        description:
          'A list of entries that were not processed by this batch request. because these entries had been completely processed by previous paginated requests. Each skipped entry contains the <code>entryId</code> of the entry that skipped.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetAssetPropertyAggregatesResponse' },
)

export type BatchGetAssetPropertyAggregatesResponse = Static<
  typeof BatchGetAssetPropertyAggregatesResponseSchema
>

export const AssetPropertyAliasSchema = Type.String({
  ref: 'AssetPropertyAlias',
  pattern: '[^\\u0000-\\u001F\\u007F]+',
  minLength: 1,
  maxLength: 2048,
})

export type AssetPropertyAlias = Static<typeof AssetPropertyAliasSchema>

export const AggregateTypeSchema = Type.Union(
  [
    Type.Literal('AVERAGE'),
    Type.Literal('COUNT'),
    Type.Literal('MAXIMUM'),
    Type.Literal('MINIMUM'),
    Type.Literal('SUM'),
    Type.Literal('STANDARD_DEVIATION'),
  ],
  { ref: 'AggregateType' },
)

export type AggregateType = Static<typeof AggregateTypeSchema>

export const AggregateTypesSchema = Type.Array(AggregateTypeSchema, {
  ref: 'AggregateTypes',
  minItems: 1,
})

export type AggregateTypes = Static<typeof AggregateTypesSchema>

export const ResolutionSchema = Type.String({
  ref: 'Resolution',
  pattern: '1m|1h|1d',
  minLength: 2,
  maxLength: 2,
})

export type Resolution = Static<typeof ResolutionSchema>

export const QualitiesSchema = Type.Array(QualitySchema, {
  ref: 'Qualities',
  minItems: 1,
  maxItems: 1,
})

export type Qualities = Static<typeof QualitiesSchema>

export const TimeOrderingSchema = Type.Union(
  [Type.Literal('ASCENDING'), Type.Literal('DESCENDING')],
  { ref: 'TimeOrdering' },
)

export type TimeOrdering = Static<typeof TimeOrderingSchema>

export const BatchGetAssetPropertyAggregatesEntrySchema = Type.Object(
  {
    entryId: Type.Intersect([EntryIdSchema, Type.Any({ description: 'The ID of the entry.' })]),
    assetId: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({ description: 'The ID of the asset in which the asset property was created.' }),
      ]),
    ),
    propertyId: Type.Optional(
      Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the asset property.' })]),
    ),
    propertyAlias: Type.Optional(
      Type.Intersect([
        AssetPropertyAliasSchema,
        Type.Any({
          description:
            'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
    aggregateTypes: Type.Intersect([
      AggregateTypesSchema,
      Type.Any({ description: 'The data aggregating function.' }),
    ]),
    resolution: Type.Intersect([
      ResolutionSchema,
      Type.Any({ description: 'The time interval over which to aggregate data.' }),
    ]),
    startDate: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The exclusive start of the range from which to query historical data, expressed in seconds in Unix epoch time.',
      }),
    ]),
    endDate: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The inclusive end of the range from which to query historical data, expressed in seconds in Unix epoch time.',
      }),
    ]),
    qualities: Type.Optional(
      Type.Intersect([
        QualitiesSchema,
        Type.Any({ description: 'The quality by which to filter asset data.' }),
      ]),
    ),
    timeOrdering: Type.Optional(
      Type.Intersect([
        TimeOrderingSchema,
        Type.Any({
          description:
            '<p>The chronological sorting order of the requested information.</p> <p>Default: <code>ASCENDING</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchGetAssetPropertyAggregatesEntry',
    description:
      '<p>Contains information for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
  },
)

export type BatchGetAssetPropertyAggregatesEntry = Static<
  typeof BatchGetAssetPropertyAggregatesEntrySchema
>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const BatchGetAssetPropertyValueErrorCodeSchema = Type.Union(
  [
    Type.Literal('ResourceNotFoundException'),
    Type.Literal('InvalidRequestException'),
    Type.Literal('AccessDeniedException'),
  ],
  { ref: 'BatchGetAssetPropertyValueErrorCode' },
)

export type BatchGetAssetPropertyValueErrorCode = Static<
  typeof BatchGetAssetPropertyValueErrorCodeSchema
>

export const BatchGetAssetPropertyValueErrorEntrySchema = Type.Object(
  {
    errorCode: Type.Intersect([
      BatchGetAssetPropertyValueErrorCodeSchema,
      Type.Any({ description: 'The error code.' }),
    ]),
    errorMessage: Type.Intersect([
      ErrorMessageSchema,
      Type.Any({ description: 'The associated error message.' }),
    ]),
    entryId: Type.Intersect([EntryIdSchema, Type.Any({ description: 'The ID of the entry.' })]),
  },
  {
    ref: 'BatchGetAssetPropertyValueErrorEntry',
    description:
      'Contains error information for an asset property value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.',
  },
)

export type BatchGetAssetPropertyValueErrorEntry = Static<
  typeof BatchGetAssetPropertyValueErrorEntrySchema
>

export const BatchGetAssetPropertyValueErrorEntriesSchema = Type.Array(
  BatchGetAssetPropertyValueErrorEntrySchema,
  { ref: 'BatchGetAssetPropertyValueErrorEntries' },
)

export type BatchGetAssetPropertyValueErrorEntries = Static<
  typeof BatchGetAssetPropertyValueErrorEntriesSchema
>

export const PropertyValueStringValueSchema = Type.String({ ref: 'PropertyValueStringValue' })

export type PropertyValueStringValue = Static<typeof PropertyValueStringValueSchema>

export const PropertyValueIntegerValueSchema = Type.Integer({ ref: 'PropertyValueIntegerValue' })

export type PropertyValueIntegerValue = Static<typeof PropertyValueIntegerValueSchema>

export const PropertyValueDoubleValueSchema = Type.Number({ ref: 'PropertyValueDoubleValue' })

export type PropertyValueDoubleValue = Static<typeof PropertyValueDoubleValueSchema>

export const PropertyValueBooleanValueSchema = Type.Boolean({ ref: 'PropertyValueBooleanValue' })

export type PropertyValueBooleanValue = Static<typeof PropertyValueBooleanValueSchema>

export const VariantSchema = Type.Object(
  {
    stringValue: Type.Optional(
      Type.Intersect([
        PropertyValueStringValueSchema,
        Type.Any({ description: 'Asset property data of type string (sequence of characters).' }),
      ]),
    ),
    integerValue: Type.Optional(
      Type.Intersect([
        PropertyValueIntegerValueSchema,
        Type.Any({ description: 'Asset property data of type integer (whole number).' }),
      ]),
    ),
    doubleValue: Type.Optional(
      Type.Intersect([
        PropertyValueDoubleValueSchema,
        Type.Any({ description: 'Asset property data of type double (floating point number).' }),
      ]),
    ),
    booleanValue: Type.Optional(
      Type.Intersect([
        PropertyValueBooleanValueSchema,
        Type.Any({ description: 'Asset property data of type Boolean (true or false).' }),
      ]),
    ),
  },
  { ref: 'Variant', description: 'Contains an asset property value (of a single type only).' },
)

export type Variant = Static<typeof VariantSchema>

export const TimeInSecondsSchema = Type.Integer({
  ref: 'TimeInSeconds',
  minimum: 1,
  maximum: 9223372036854774,
})

export type TimeInSeconds = Static<typeof TimeInSecondsSchema>

export const OffsetInNanosSchema = Type.Integer({
  ref: 'OffsetInNanos',
  minimum: 0,
  maximum: 999999999,
})

export type OffsetInNanos = Static<typeof OffsetInNanosSchema>

export const TimeInNanosSchema = Type.Object(
  {
    timeInSeconds: Type.Intersect([
      TimeInSecondsSchema,
      Type.Any({
        description:
          'The timestamp date, in seconds, in the Unix epoch format. Fractional nanosecond data is provided by <code>offsetInNanos</code>.',
      }),
    ]),
    offsetInNanos: Type.Optional(
      Type.Intersect([
        OffsetInNanosSchema,
        Type.Any({ description: 'The nanosecond offset from <code>timeInSeconds</code>.' }),
      ]),
    ),
  },
  { ref: 'TimeInNanos', description: 'Contains a timestamp with optional nanosecond granularity.' },
)

export type TimeInNanos = Static<typeof TimeInNanosSchema>

export const AssetPropertyValueSchema = Type.Object(
  {
    value: Type.Intersect([
      VariantSchema,
      Type.Any({ description: 'The value of the asset property (see <code>Variant</code>).' }),
    ]),
    timestamp: Type.Intersect([
      TimeInNanosSchema,
      Type.Any({ description: 'The timestamp of the asset property value.' }),
    ]),
    quality: Type.Optional(
      Type.Intersect([
        QualitySchema,
        Type.Any({ description: 'The quality of the asset property value.' }),
      ]),
    ),
  },
  { ref: 'AssetPropertyValue', description: 'Contains asset property value information.' },
)

export type AssetPropertyValue = Static<typeof AssetPropertyValueSchema>

export const BatchGetAssetPropertyValueSuccessEntrySchema = Type.Object(
  {
    entryId: Type.Intersect([EntryIdSchema, Type.Any({ description: 'The ID of the entry.' })]),
    assetPropertyValue: Type.Optional(AssetPropertyValueSchema),
  },
  {
    ref: 'BatchGetAssetPropertyValueSuccessEntry',
    description:
      'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.',
  },
)

export type BatchGetAssetPropertyValueSuccessEntry = Static<
  typeof BatchGetAssetPropertyValueSuccessEntrySchema
>

export const BatchGetAssetPropertyValueSuccessEntriesSchema = Type.Array(
  BatchGetAssetPropertyValueSuccessEntrySchema,
  { ref: 'BatchGetAssetPropertyValueSuccessEntries' },
)

export type BatchGetAssetPropertyValueSuccessEntries = Static<
  typeof BatchGetAssetPropertyValueSuccessEntriesSchema
>

export const BatchGetAssetPropertyValueErrorInfoSchema = Type.Object(
  {
    errorCode: Type.Intersect([
      BatchGetAssetPropertyValueErrorCodeSchema,
      Type.Any({ description: 'The error code.' }),
    ]),
    errorTimestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the error occurred, in Unix epoch time.' }),
    ]),
  },
  {
    ref: 'BatchGetAssetPropertyValueErrorInfo',
    description: 'The error information, such as the error code and the timestamp.',
  },
)

export type BatchGetAssetPropertyValueErrorInfo = Static<
  typeof BatchGetAssetPropertyValueErrorInfoSchema
>

export const BatchGetAssetPropertyValueSkippedEntrySchema = Type.Object(
  {
    entryId: Type.Intersect([EntryIdSchema, Type.Any({ description: 'The ID of the entry.' })]),
    completionStatus: Type.Intersect([
      BatchEntryCompletionStatusSchema,
      Type.Any({
        description:
          'The completion status of each entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> request.',
      }),
    ]),
    errorInfo: Type.Optional(
      Type.Intersect([
        BatchGetAssetPropertyValueErrorInfoSchema,
        Type.Any({
          description: 'The error information, such as the error code and the timestamp.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchGetAssetPropertyValueSkippedEntry',
    description:
      'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> request.',
  },
)

export type BatchGetAssetPropertyValueSkippedEntry = Static<
  typeof BatchGetAssetPropertyValueSkippedEntrySchema
>

export const BatchGetAssetPropertyValueSkippedEntriesSchema = Type.Array(
  BatchGetAssetPropertyValueSkippedEntrySchema,
  { ref: 'BatchGetAssetPropertyValueSkippedEntries' },
)

export type BatchGetAssetPropertyValueSkippedEntries = Static<
  typeof BatchGetAssetPropertyValueSkippedEntriesSchema
>

export const BatchGetAssetPropertyValueResponseSchema = Type.Object(
  {
    errorEntries: Type.Intersect([
      BatchGetAssetPropertyValueErrorEntriesSchema,
      Type.Any({
        description:
          'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
      }),
    ]),
    successEntries: Type.Intersect([
      BatchGetAssetPropertyValueSuccessEntriesSchema,
      Type.Any({
        description:
          'A list of entries that were processed successfully by this batch request. Each success entry contains the <code>entryId</code> of the entry that succeeded and the latest query result.',
      }),
    ]),
    skippedEntries: Type.Intersect([
      BatchGetAssetPropertyValueSkippedEntriesSchema,
      Type.Any({
        description:
          'A list of entries that were not processed by this batch request. because these entries had been completely processed by previous paginated requests. Each skipped entry contains the <code>entryId</code> of the entry that skipped.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetAssetPropertyValueResponse' },
)

export type BatchGetAssetPropertyValueResponse = Static<
  typeof BatchGetAssetPropertyValueResponseSchema
>

export const BatchGetAssetPropertyValueEntrySchema = Type.Object(
  {
    entryId: Type.Intersect([EntryIdSchema, Type.Any({ description: 'The ID of the entry.' })]),
    assetId: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({ description: 'The ID of the asset in which the asset property was created.' }),
      ]),
    ),
    propertyId: Type.Optional(
      Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the asset property.' })]),
    ),
    propertyAlias: Type.Optional(
      Type.Intersect([
        AssetPropertyAliasSchema,
        Type.Any({
          description:
            'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchGetAssetPropertyValueEntry',
    description:
      '<p>Contains information for an asset property value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
  },
)

export type BatchGetAssetPropertyValueEntry = Static<typeof BatchGetAssetPropertyValueEntrySchema>

export const BatchGetAssetPropertyValueHistoryErrorCodeSchema = Type.Union(
  [
    Type.Literal('ResourceNotFoundException'),
    Type.Literal('InvalidRequestException'),
    Type.Literal('AccessDeniedException'),
  ],
  { ref: 'BatchGetAssetPropertyValueHistoryErrorCode' },
)

export type BatchGetAssetPropertyValueHistoryErrorCode = Static<
  typeof BatchGetAssetPropertyValueHistoryErrorCodeSchema
>

export const BatchGetAssetPropertyValueHistoryErrorEntrySchema = Type.Object(
  {
    errorCode: Type.Intersect([
      BatchGetAssetPropertyValueHistoryErrorCodeSchema,
      Type.Any({ description: 'The error code.' }),
    ]),
    errorMessage: Type.Intersect([
      ErrorMessageSchema,
      Type.Any({ description: 'The associated error message.' }),
    ]),
    entryId: Type.Intersect([EntryIdSchema, Type.Any({ description: 'The ID of the entry.' })]),
  },
  {
    ref: 'BatchGetAssetPropertyValueHistoryErrorEntry',
    description:
      'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
  },
)

export type BatchGetAssetPropertyValueHistoryErrorEntry = Static<
  typeof BatchGetAssetPropertyValueHistoryErrorEntrySchema
>

export const BatchGetAssetPropertyValueHistoryErrorEntriesSchema = Type.Array(
  BatchGetAssetPropertyValueHistoryErrorEntrySchema,
  { ref: 'BatchGetAssetPropertyValueHistoryErrorEntries' },
)

export type BatchGetAssetPropertyValueHistoryErrorEntries = Static<
  typeof BatchGetAssetPropertyValueHistoryErrorEntriesSchema
>

export const AssetPropertyValueHistorySchema = Type.Array(AssetPropertyValueSchema, {
  ref: 'AssetPropertyValueHistory',
})

export type AssetPropertyValueHistory = Static<typeof AssetPropertyValueHistorySchema>

export const BatchGetAssetPropertyValueHistorySuccessEntrySchema = Type.Object(
  {
    entryId: Type.Intersect([EntryIdSchema, Type.Any({ description: 'The ID of the entry.' })]),
    assetPropertyValueHistory: Type.Intersect([
      AssetPropertyValueHistorySchema,
      Type.Any({
        description: 'The requested historical values for the specified asset property.',
      }),
    ]),
  },
  {
    ref: 'BatchGetAssetPropertyValueHistorySuccessEntry',
    description:
      'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> API.',
  },
)

export type BatchGetAssetPropertyValueHistorySuccessEntry = Static<
  typeof BatchGetAssetPropertyValueHistorySuccessEntrySchema
>

export const BatchGetAssetPropertyValueHistorySuccessEntriesSchema = Type.Array(
  BatchGetAssetPropertyValueHistorySuccessEntrySchema,
  { ref: 'BatchGetAssetPropertyValueHistorySuccessEntries' },
)

export type BatchGetAssetPropertyValueHistorySuccessEntries = Static<
  typeof BatchGetAssetPropertyValueHistorySuccessEntriesSchema
>

export const BatchGetAssetPropertyValueHistoryErrorInfoSchema = Type.Object(
  {
    errorCode: Type.Intersect([
      BatchGetAssetPropertyValueHistoryErrorCodeSchema,
      Type.Any({ description: 'The error code.' }),
    ]),
    errorTimestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the error occurred, in Unix epoch time.' }),
    ]),
  },
  {
    ref: 'BatchGetAssetPropertyValueHistoryErrorInfo',
    description: 'The error information, such as the error code and the timestamp.',
  },
)

export type BatchGetAssetPropertyValueHistoryErrorInfo = Static<
  typeof BatchGetAssetPropertyValueHistoryErrorInfoSchema
>

export const BatchGetAssetPropertyValueHistorySkippedEntrySchema = Type.Object(
  {
    entryId: Type.Intersect([EntryIdSchema, Type.Any({ description: 'The ID of the entry.' })]),
    completionStatus: Type.Intersect([
      BatchEntryCompletionStatusSchema,
      Type.Any({
        description:
          'The completion status of each entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValueHistory.html">BatchGetAssetPropertyValueHistory</a> API.',
      }),
    ]),
    errorInfo: Type.Optional(
      Type.Intersect([
        BatchGetAssetPropertyValueHistoryErrorInfoSchema,
        Type.Any({
          description: 'The error information, such as the error code and the timestamp.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchGetAssetPropertyValueHistorySkippedEntry',
    description:
      'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> request.',
  },
)

export type BatchGetAssetPropertyValueHistorySkippedEntry = Static<
  typeof BatchGetAssetPropertyValueHistorySkippedEntrySchema
>

export const BatchGetAssetPropertyValueHistorySkippedEntriesSchema = Type.Array(
  BatchGetAssetPropertyValueHistorySkippedEntrySchema,
  { ref: 'BatchGetAssetPropertyValueHistorySkippedEntries' },
)

export type BatchGetAssetPropertyValueHistorySkippedEntries = Static<
  typeof BatchGetAssetPropertyValueHistorySkippedEntriesSchema
>

export const BatchGetAssetPropertyValueHistoryResponseSchema = Type.Object(
  {
    errorEntries: Type.Intersect([
      BatchGetAssetPropertyValueHistoryErrorEntriesSchema,
      Type.Any({
        description:
          'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
      }),
    ]),
    successEntries: Type.Intersect([
      BatchGetAssetPropertyValueHistorySuccessEntriesSchema,
      Type.Any({
        description:
          'A list of entries that were processed successfully by this batch request. Each success entry contains the <code>entryId</code> of the entry that succeeded and the latest query result.',
      }),
    ]),
    skippedEntries: Type.Intersect([
      BatchGetAssetPropertyValueHistorySkippedEntriesSchema,
      Type.Any({
        description:
          'A list of entries that were not processed by this batch request. because these entries had been completely processed by previous paginated requests. Each skipped entry contains the <code>entryId</code> of the entry that skipped.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetAssetPropertyValueHistoryResponse' },
)

export type BatchGetAssetPropertyValueHistoryResponse = Static<
  typeof BatchGetAssetPropertyValueHistoryResponseSchema
>

export const BatchGetAssetPropertyValueHistoryEntrySchema = Type.Object(
  {
    entryId: Type.Intersect([EntryIdSchema, Type.Any({ description: 'The ID of the entry.' })]),
    assetId: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({ description: 'The ID of the asset in which the asset property was created.' }),
      ]),
    ),
    propertyId: Type.Optional(
      Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the asset property.' })]),
    ),
    propertyAlias: Type.Optional(
      Type.Intersect([
        AssetPropertyAliasSchema,
        Type.Any({
          description:
            'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
    startDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The exclusive start of the range from which to query historical data, expressed in seconds in Unix epoch time.',
        }),
      ]),
    ),
    endDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The inclusive end of the range from which to query historical data, expressed in seconds in Unix epoch time.',
        }),
      ]),
    ),
    qualities: Type.Optional(
      Type.Intersect([
        QualitiesSchema,
        Type.Any({ description: 'The quality by which to filter asset data.' }),
      ]),
    ),
    timeOrdering: Type.Optional(
      Type.Intersect([
        TimeOrderingSchema,
        Type.Any({
          description:
            '<p>The chronological sorting order of the requested information.</p> <p>Default: <code>ASCENDING</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchGetAssetPropertyValueHistoryEntry',
    description:
      '<p>Contains information for an asset property historical value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
  },
)

export type BatchGetAssetPropertyValueHistoryEntry = Static<
  typeof BatchGetAssetPropertyValueHistoryEntrySchema
>

export const BatchPutAssetPropertyValueErrorCodeSchema = Type.Union(
  [
    Type.Literal('ResourceNotFoundException'),
    Type.Literal('InvalidRequestException'),
    Type.Literal('InternalFailureException'),
    Type.Literal('ServiceUnavailableException'),
    Type.Literal('ThrottlingException'),
    Type.Literal('LimitExceededException'),
    Type.Literal('ConflictingOperationException'),
    Type.Literal('TimestampOutOfRangeException'),
    Type.Literal('AccessDeniedException'),
  ],
  { ref: 'BatchPutAssetPropertyValueErrorCode' },
)

export type BatchPutAssetPropertyValueErrorCode = Static<
  typeof BatchPutAssetPropertyValueErrorCodeSchema
>

export const TimestampsSchema = Type.Array(TimeInNanosSchema, { ref: 'Timestamps' })

export type Timestamps = Static<typeof TimestampsSchema>

export const BatchPutAssetPropertyErrorSchema = Type.Object(
  {
    errorCode: Type.Intersect([
      BatchPutAssetPropertyValueErrorCodeSchema,
      Type.Any({ description: 'The error code.' }),
    ]),
    errorMessage: Type.Intersect([
      ErrorMessageSchema,
      Type.Any({ description: 'The associated error message.' }),
    ]),
    timestamps: Type.Intersect([
      TimestampsSchema,
      Type.Any({ description: 'A list of timestamps for each error, if any.' }),
    ]),
  },
  {
    ref: 'BatchPutAssetPropertyError',
    description: 'Contains error information from updating a batch of asset property values.',
  },
)

export type BatchPutAssetPropertyError = Static<typeof BatchPutAssetPropertyErrorSchema>

export const BatchPutAssetPropertyErrorsSchema = Type.Array(BatchPutAssetPropertyErrorSchema, {
  ref: 'BatchPutAssetPropertyErrors',
})

export type BatchPutAssetPropertyErrors = Static<typeof BatchPutAssetPropertyErrorsSchema>

export const BatchPutAssetPropertyErrorEntrySchema = Type.Object(
  {
    entryId: Type.Intersect([
      EntryIdSchema,
      Type.Any({ description: 'The ID of the failed entry.' }),
    ]),
    errors: Type.Intersect([
      BatchPutAssetPropertyErrorsSchema,
      Type.Any({ description: 'The list of update property value errors.' }),
    ]),
  },
  {
    ref: 'BatchPutAssetPropertyErrorEntry',
    description:
      'Contains error information for asset property value entries that are associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchPutAssetPropertyValue.html">BatchPutAssetPropertyValue</a> API.',
  },
)

export type BatchPutAssetPropertyErrorEntry = Static<typeof BatchPutAssetPropertyErrorEntrySchema>

export const BatchPutAssetPropertyErrorEntriesSchema = Type.Array(
  BatchPutAssetPropertyErrorEntrySchema,
  { ref: 'BatchPutAssetPropertyErrorEntries' },
)

export type BatchPutAssetPropertyErrorEntries = Static<
  typeof BatchPutAssetPropertyErrorEntriesSchema
>

export const BatchPutAssetPropertyValueResponseSchema = Type.Object(
  {
    errorEntries: Type.Intersect([
      BatchPutAssetPropertyErrorEntriesSchema,
      Type.Any({
        description:
          'A list of the errors (if any) associated with the batch put request. Each error entry contains the <code>entryId</code> of the entry that failed.',
      }),
    ]),
  },
  { ref: 'BatchPutAssetPropertyValueResponse' },
)

export type BatchPutAssetPropertyValueResponse = Static<
  typeof BatchPutAssetPropertyValueResponseSchema
>

export const AssetPropertyValuesSchema = Type.Array(AssetPropertyValueSchema, {
  ref: 'AssetPropertyValues',
})

export type AssetPropertyValues = Static<typeof AssetPropertyValuesSchema>

export const PutAssetPropertyValueEntrySchema = Type.Object(
  {
    entryId: Type.Intersect([
      EntryIdSchema,
      Type.Any({
        description:
          'The user specified ID for the entry. You can use this ID to identify which entries failed.',
      }),
    ]),
    assetId: Type.Optional(
      Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the asset to update.' })]),
    ),
    propertyId: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({ description: 'The ID of the asset property for this entry.' }),
      ]),
    ),
    propertyAlias: Type.Optional(
      Type.Intersect([
        AssetPropertyAliasSchema,
        Type.Any({
          description:
            'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
    propertyValues: Type.Intersect([
      AssetPropertyValuesSchema,
      Type.Any({
        description:
          'The list of property values to upload. You can specify up to 10 <code>propertyValues</code> array elements. ',
      }),
    ]),
  },
  {
    ref: 'PutAssetPropertyValueEntry',
    description:
      'Contains a list of value updates for an asset property in the list of asset entries consumed by the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchPutAssetPropertyValue.html">BatchPutAssetPropertyValue</a> API operation.',
  },
)

export type PutAssetPropertyValueEntry = Static<typeof PutAssetPropertyValueEntrySchema>

export const ARNSchema = Type.String({ ref: 'ARN', pattern: '.*', minLength: 1, maxLength: 1600 })

export type ARN = Static<typeof ARNSchema>

export const CreateAccessPolicyResponseSchema = Type.Object(
  {
    accessPolicyId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the access policy.' }),
    ]),
    accessPolicyArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the access policy, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:access-policy/${AccessPolicyId}</code> </p>',
      }),
    ]),
  },
  { ref: 'CreateAccessPolicyResponse' },
)

export type CreateAccessPolicyResponse = Static<typeof CreateAccessPolicyResponseSchema>

export const IdentityIdSchema = Type.String({
  ref: 'IdentityId',
  pattern: '\\S+',
  minLength: 1,
  maxLength: 256,
})

export type IdentityId = Static<typeof IdentityIdSchema>

export const UserIdentitySchema = Type.Object(
  {
    id: Type.Intersect([
      IdentityIdSchema,
      Type.Any({ description: 'The IAM Identity Center ID of the user.' }),
    ]),
  },
  {
    ref: 'UserIdentity',
    description: 'Contains information for a user identity in an access policy.',
  },
)

export type UserIdentity = Static<typeof UserIdentitySchema>

export const GroupIdentitySchema = Type.Object(
  {
    id: Type.Intersect([
      IdentityIdSchema,
      Type.Any({ description: 'The IAM Identity Center ID of the group.' }),
    ]),
  },
  {
    ref: 'GroupIdentity',
    description: 'Contains information for a group identity in an access policy.',
  },
)

export type GroupIdentity = Static<typeof GroupIdentitySchema>

export const IAMUserIdentitySchema = Type.Object(
  {
    arn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The ARN of the IAM user. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM ARNs</a> in the <i>IAM User Guide</i>.</p> <note> <p>If you delete the IAM user, access policies that contain this identity include an empty <code>arn</code>. You can delete the access policy for the IAM user that no longer exists.</p> </note>',
      }),
    ]),
  },
  {
    ref: 'IAMUserIdentity',
    description: 'Contains information about an Identity and Access Management user.',
  },
)

export type IAMUserIdentity = Static<typeof IAMUserIdentitySchema>

export const IAMRoleIdentitySchema = Type.Object(
  {
    arn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'The ARN of the IAM role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM ARNs</a> in the <i>IAM User Guide</i>.',
      }),
    ]),
  },
  {
    ref: 'IAMRoleIdentity',
    description:
      'Contains information about an Identity and Access Management role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM roles</a> in the <i>IAM User Guide</i>.',
  },
)

export type IAMRoleIdentity = Static<typeof IAMRoleIdentitySchema>

export const PortalResourceSchema = Type.Object(
  { id: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the portal.' })]) },
  { ref: 'PortalResource', description: 'Identifies an IoT SiteWise Monitor portal.' },
)

export type PortalResource = Static<typeof PortalResourceSchema>

export const ProjectResourceSchema = Type.Object(
  { id: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the project.' })]) },
  { ref: 'ProjectResource', description: 'Identifies a specific IoT SiteWise Monitor project.' },
)

export type ProjectResource = Static<typeof ProjectResourceSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const AssetStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'AssetState' },
)

export type AssetState = Static<typeof AssetStateSchema>

export const ErrorCodeSchema = Type.Union(
  [Type.Literal('VALIDATION_ERROR'), Type.Literal('INTERNAL_FAILURE')],
  { ref: 'ErrorCode' },
)

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const DetailedErrorCodeSchema = Type.Union(
  [
    Type.Literal('INCOMPATIBLE_COMPUTE_LOCATION'),
    Type.Literal('INCOMPATIBLE_FORWARDING_CONFIGURATION'),
  ],
  { ref: 'DetailedErrorCode' },
)

export type DetailedErrorCode = Static<typeof DetailedErrorCodeSchema>

export const DetailedErrorMessageSchema = Type.String({ ref: 'DetailedErrorMessage' })

export type DetailedErrorMessage = Static<typeof DetailedErrorMessageSchema>

export const DetailedErrorSchema = Type.Object(
  {
    code: Type.Intersect([DetailedErrorCodeSchema, Type.Any({ description: 'The error code. ' })]),
    message: Type.Intersect([
      DetailedErrorMessageSchema,
      Type.Any({ description: 'The error message. ' }),
    ]),
  },
  { ref: 'DetailedError', description: 'Contains detailed error information. ' },
)

export type DetailedError = Static<typeof DetailedErrorSchema>

export const DetailedErrorsSchema = Type.Array(DetailedErrorSchema, { ref: 'DetailedErrors' })

export type DetailedErrors = Static<typeof DetailedErrorsSchema>

export const ErrorDetailsSchema = Type.Object(
  {
    code: Type.Intersect([ErrorCodeSchema, Type.Any({ description: 'The error code.' })]),
    message: Type.Intersect([ErrorMessageSchema, Type.Any({ description: 'The error message.' })]),
    details: Type.Optional(
      Type.Intersect([
        DetailedErrorsSchema,
        Type.Any({ description: ' A list of detailed errors. ' }),
      ]),
    ),
  },
  { ref: 'ErrorDetails', description: 'Contains the details of an IoT SiteWise error.' },
)

export type ErrorDetails = Static<typeof ErrorDetailsSchema>

export const AssetStatusSchema = Type.Object(
  {
    state: Type.Intersect([
      AssetStateSchema,
      Type.Any({ description: 'The current status of the asset.' }),
    ]),
    error: Type.Optional(
      Type.Intersect([
        ErrorDetailsSchema,
        Type.Any({ description: 'Contains associated error information, if any.' }),
      ]),
    ),
  },
  {
    ref: 'AssetStatus',
    description:
      'Contains information about the current status of an asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-and-model-states.html">Asset and model states</a> in the <i>IoT SiteWise User Guide</i>.',
  },
)

export type AssetStatus = Static<typeof AssetStatusSchema>

export const CreateAssetResponseSchema = Type.Object(
  {
    assetId: Type.Intersect([
      IDSchema,
      Type.Any({
        description:
          'The ID of the asset. This ID uniquely identifies the asset within IoT SiteWise and can be used with other IoT SiteWise APIs.',
      }),
    ]),
    assetArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
      }),
    ]),
    assetStatus: Type.Intersect([
      AssetStatusSchema,
      Type.Any({
        description:
          'The status of the asset, which contains a state (<code>CREATING</code> after successfully calling this operation) and any error message.',
      }),
    ]),
  },
  { ref: 'CreateAssetResponse' },
)

export type CreateAssetResponse = Static<typeof CreateAssetResponseSchema>

export const AssetModelStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('UPDATING'),
    Type.Literal('PROPAGATING'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'AssetModelState' },
)

export type AssetModelState = Static<typeof AssetModelStateSchema>

export const AssetModelStatusSchema = Type.Object(
  {
    state: Type.Intersect([
      AssetModelStateSchema,
      Type.Any({ description: 'The current state of the asset model.' }),
    ]),
    error: Type.Optional(
      Type.Intersect([
        ErrorDetailsSchema,
        Type.Any({ description: 'Contains associated error information, if any.' }),
      ]),
    ),
  },
  {
    ref: 'AssetModelStatus',
    description:
      'Contains current status information for an asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-and-model-states.html">Asset and model states</a> in the <i>IoT SiteWise User Guide</i>.',
  },
)

export type AssetModelStatus = Static<typeof AssetModelStatusSchema>

export const CreateAssetModelResponseSchema = Type.Object(
  {
    assetModelId: Type.Intersect([
      IDSchema,
      Type.Any({
        description:
          'The ID of the asset model. You can use this ID when you call other IoT SiteWise APIs.',
      }),
    ]),
    assetModelArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset model, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}</code> </p>',
      }),
    ]),
    assetModelStatus: Type.Intersect([
      AssetModelStatusSchema,
      Type.Any({
        description:
          'The status of the asset model, which contains a state (<code>CREATING</code> after successfully calling this operation) and any error message.',
      }),
    ]),
  },
  { ref: 'CreateAssetModelResponse' },
)

export type CreateAssetModelResponse = Static<typeof CreateAssetModelResponseSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  pattern: '[^\\u0000-\\u001F\\u007F]+',
  minLength: 1,
  maxLength: 256,
})

export type Name = Static<typeof NameSchema>

export const PropertyDataTypeSchema = Type.Union(
  [
    Type.Literal('STRING'),
    Type.Literal('INTEGER'),
    Type.Literal('DOUBLE'),
    Type.Literal('BOOLEAN'),
    Type.Literal('STRUCT'),
  ],
  { ref: 'PropertyDataType' },
)

export type PropertyDataType = Static<typeof PropertyDataTypeSchema>

export const PropertyUnitSchema = Type.String({
  ref: 'PropertyUnit',
  pattern: '[^\\u0000-\\u001F\\u007F]+',
  minLength: 1,
  maxLength: 256,
})

export type PropertyUnit = Static<typeof PropertyUnitSchema>

export const DefaultValueSchema = Type.String({
  ref: 'DefaultValue',
  pattern: '[^\\u0000-\\u001F\\u007F]+',
  minLength: 1,
  maxLength: 1024,
})

export type DefaultValue = Static<typeof DefaultValueSchema>

export const AttributeSchema = Type.Object(
  {
    defaultValue: Type.Optional(
      Type.Intersect([
        DefaultValueSchema,
        Type.Any({
          description:
            'The default value of the asset model property attribute. All assets that you create from the asset model contain this attribute value. You can update an attribute\'s value after you create an asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/update-attribute-values.html">Updating attribute values</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Attribute',
    description:
      'Contains an asset attribute property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#attributes">Attributes</a> in the <i>IoT SiteWise User Guide</i>.',
  },
)

export type Attribute = Static<typeof AttributeSchema>

export const ForwardingConfigStateSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED')],
  { ref: 'ForwardingConfigState' },
)

export type ForwardingConfigState = Static<typeof ForwardingConfigStateSchema>

export const ForwardingConfigSchema = Type.Object(
  {
    state: Type.Intersect([
      ForwardingConfigStateSchema,
      Type.Any({ description: 'The forwarding state for the given property. ' }),
    ]),
  },
  { ref: 'ForwardingConfig', description: 'The forwarding configuration for a given property.' },
)

export type ForwardingConfig = Static<typeof ForwardingConfigSchema>

export const MeasurementProcessingConfigSchema = Type.Object(
  {
    forwardingConfig: Type.Intersect([
      ForwardingConfigSchema,
      Type.Any({
        description: 'The forwarding configuration for the given measurement property. ',
      }),
    ]),
  },
  {
    ref: 'MeasurementProcessingConfig',
    description:
      'The processing configuration for the given measurement property. You can configure measurements to be kept at the edge or forwarded to the Amazon Web Services Cloud. By default, measurements are forwarded to the cloud.',
  },
)

export type MeasurementProcessingConfig = Static<typeof MeasurementProcessingConfigSchema>

export const MeasurementSchema = Type.Object(
  {
    processingConfig: Type.Optional(
      Type.Intersect([
        MeasurementProcessingConfigSchema,
        Type.Any({
          description:
            'The processing configuration for the given measurement property. You can configure measurements to be kept at the edge or forwarded to the Amazon Web Services Cloud. By default, measurements are forwarded to the cloud.',
        }),
      ]),
    ),
  },
  {
    ref: 'Measurement',
    description:
      'Contains an asset measurement property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#measurements">Measurements</a> in the <i>IoT SiteWise User Guide</i>.',
  },
)

export type Measurement = Static<typeof MeasurementSchema>

export const ExpressionSchema = Type.String({ ref: 'Expression', minLength: 1, maxLength: 1024 })

export type Expression = Static<typeof ExpressionSchema>

export const VariableNameSchema = Type.String({
  ref: 'VariableName',
  pattern: '^[a-z][a-z0-9_]*$',
  minLength: 1,
  maxLength: 64,
})

export type VariableName = Static<typeof VariableNameSchema>

export const MacroSchema = Type.String({
  ref: 'Macro',
  pattern: '[^\\u0000-\\u001F\\u007F]+',
  minLength: 1,
  maxLength: 256,
})

export type Macro = Static<typeof MacroSchema>

export const VariableValueSchema = Type.Object(
  {
    propertyId: Type.Intersect([
      MacroSchema,
      Type.Any({
        description:
          "The ID of the property to use as the variable. You can use the property <code>name</code> if it's from the same asset model.",
      }),
    ]),
    hierarchyId: Type.Optional(
      Type.Intersect([
        MacroSchema,
        Type.Any({
          description:
            '<p>The ID of the hierarchy to query for the property ID. You can use the hierarchy\'s name instead of the hierarchy\'s ID.</p> <p>You use a hierarchy ID instead of a model ID because you can have several hierarchies using the same model and therefore the same <code>propertyId</code>. For example, you might have separately grouped assets that come from the same asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'VariableValue', description: 'Identifies a property value used in an expression.' },
)

export type VariableValue = Static<typeof VariableValueSchema>

export const ExpressionVariableSchema = Type.Object(
  {
    name: Type.Intersect([
      VariableNameSchema,
      Type.Any({ description: 'The friendly name of the variable to be used in the expression.' }),
    ]),
    value: Type.Intersect([
      VariableValueSchema,
      Type.Any({
        description: 'The variable that identifies an asset property from which to use values.',
      }),
    ]),
  },
  { ref: 'ExpressionVariable', description: 'Contains expression variable information.' },
)

export type ExpressionVariable = Static<typeof ExpressionVariableSchema>

export const ExpressionVariablesSchema = Type.Array(ExpressionVariableSchema, {
  ref: 'ExpressionVariables',
})

export type ExpressionVariables = Static<typeof ExpressionVariablesSchema>

export const ComputeLocationSchema = Type.Union([Type.Literal('EDGE'), Type.Literal('CLOUD')], {
  ref: 'ComputeLocation',
})

export type ComputeLocation = Static<typeof ComputeLocationSchema>

export const TransformProcessingConfigSchema = Type.Object(
  {
    computeLocation: Type.Intersect([
      ComputeLocationSchema,
      Type.Any({ description: 'The compute location for the given transform property. ' }),
    ]),
    forwardingConfig: Type.Optional(ForwardingConfigSchema),
  },
  {
    ref: 'TransformProcessingConfig',
    description:
      'The processing configuration for the given transform property. You can configure transforms to be kept at the edge or forwarded to the Amazon Web Services Cloud. You can also configure transforms to be computed at the edge or in the cloud.',
  },
)

export type TransformProcessingConfig = Static<typeof TransformProcessingConfigSchema>

export const TransformSchema = Type.Object(
  {
    expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({
        description:
          '<p>The mathematical expression that defines the transformation function. You can specify up to 10 variables per expression. You can specify up to 10 functions per expression. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
      }),
    ]),
    variables: Type.Intersect([
      ExpressionVariablesSchema,
      Type.Any({ description: 'The list of variables used in the expression.' }),
    ]),
    processingConfig: Type.Optional(
      Type.Intersect([
        TransformProcessingConfigSchema,
        Type.Any({
          description:
            'The processing configuration for the given transform property. You can configure transforms to be kept at the edge or forwarded to the Amazon Web Services Cloud. You can also configure transforms to be computed at the edge or in the cloud.',
        }),
      ]),
    ),
  },
  {
    ref: 'Transform',
    description:
      '<p>Contains an asset transform property. A transform is a one-to-one mapping of a property\'s data points from one form to another. For example, you can use a transform to convert a Celsius data stream to Fahrenheit by applying the transformation expression to each data point of the Celsius stream. A transform can only have a data type of <code>DOUBLE</code> and consume properties with data types of <code>INTEGER</code> or <code>DOUBLE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#transforms">Transforms</a> in the <i>IoT SiteWise User Guide</i>.</p>',
  },
)

export type Transform = Static<typeof TransformSchema>

export const IntervalSchema = Type.String({ ref: 'Interval', minLength: 2, maxLength: 23 })

export type Interval = Static<typeof IntervalSchema>

export const OffsetSchema = Type.String({ ref: 'Offset', minLength: 2, maxLength: 25 })

export type Offset = Static<typeof OffsetSchema>

export const TumblingWindowSchema = Type.Object(
  {
    interval: Type.Intersect([
      IntervalSchema,
      Type.Any({
        description:
          '<p>The time interval for the tumbling window. The interval time must be between 1 minute and 1 week.</p> <p>IoT SiteWise computes the <code>1w</code> interval the end of Sunday at midnight each week (UTC), the <code>1d</code> interval at the end of each day at midnight (UTC), the <code>1h</code> interval at the end of each hour, and so on. </p> <p>When IoT SiteWise aggregates data points for metric computations, the start of each interval is exclusive and the end of each interval is inclusive. IoT SiteWise places the computed data point at the end of the interval.</p>',
      }),
    ]),
    offset: Type.Optional(
      Type.Intersect([
        OffsetSchema,
        Type.Any({
          description:
            '<p>The offset for the tumbling window. The <code>offset</code> parameter accepts the following:</p> <ul> <li> <p>The offset time.</p> <p>For example, if you specify <code>18h</code> for <code>offset</code> and <code>1d</code> for <code>interval</code>, IoT SiteWise aggregates data in one of the following ways:</p> <ul> <li> <p>If you create the metric before or at 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) on the day when you create the metric.</p> </li> <li> <p>If you create the metric after 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) the next day.</p> </li> </ul> </li> <li> <p>The ISO 8601 format.</p> <p>For example, if you specify <code>PT18H</code> for <code>offset</code> and <code>1d</code> for <code>interval</code>, IoT SiteWise aggregates data in one of the following ways:</p> <ul> <li> <p>If you create the metric before or at 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) on the day when you create the metric.</p> </li> <li> <p>If you create the metric after 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) the next day.</p> </li> </ul> </li> <li> <p>The 24-hour clock.</p> <p>For example, if you specify <code>00:03:00</code> for <code>offset</code>, <code>5m</code> for <code>interval</code>, and you create the metric at 2 PM (UTC), you get the first aggregation result at 2:03 PM (UTC). You get the second aggregation result at 2:08 PM (UTC). </p> </li> <li> <p>The offset time zone.</p> <p>For example, if you specify <code>2021-07-23T18:00-08</code> for <code>offset</code> and <code>1d</code> for <code>interval</code>, IoT SiteWise aggregates data in one of the following ways:</p> <ul> <li> <p>If you create the metric before or at 6 PM (PST), you get the first aggregation result at 6 PM (PST) on the day when you create the metric.</p> </li> <li> <p>If you create the metric after 6 PM (PST), you get the first aggregation result at 6 PM (PST) the next day.</p> </li> </ul> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'TumblingWindow',
    description:
      '<p>Contains a tumbling window, which is a repeating fixed-sized, non-overlapping, and contiguous time window. You can use this window in metrics to aggregate data from properties and other assets.</p> <p>You can use <code>m</code>, <code>h</code>, <code>d</code>, and <code>w</code> when you specify an interval or offset. Note that <code>m</code> represents minutes, <code>h</code> represents hours, <code>d</code> represents days, and <code>w</code> represents weeks. You can also use <code>s</code> to represent seconds in <code>offset</code>.</p> <p>The <code>interval</code> and <code>offset</code> parameters support the <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 format</a>. For example, <code>PT5S</code> represents 5 seconds, <code>PT5M</code> represents 5 minutes, and <code>PT5H</code> represents 5 hours.</p>',
  },
)

export type TumblingWindow = Static<typeof TumblingWindowSchema>

export const MetricWindowSchema = Type.Object(
  {
    tumbling: Type.Optional(
      Type.Intersect([
        TumblingWindowSchema,
        Type.Any({ description: 'The tumbling time interval window.' }),
      ]),
    ),
  },
  {
    ref: 'MetricWindow',
    description:
      'Contains a time interval window used for data aggregate computations (for example, average, sum, count, and so on).',
  },
)

export type MetricWindow = Static<typeof MetricWindowSchema>

export const MetricProcessingConfigSchema = Type.Object(
  {
    computeLocation: Type.Intersect([
      ComputeLocationSchema,
      Type.Any({ description: 'The compute location for the given metric property. ' }),
    ]),
  },
  {
    ref: 'MetricProcessingConfig',
    description:
      'The processing configuration for the given metric property. You can configure metrics to be computed at the edge or in the Amazon Web Services Cloud. By default, metrics are forwarded to the cloud.',
  },
)

export type MetricProcessingConfig = Static<typeof MetricProcessingConfigSchema>

export const MetricSchema = Type.Object(
  {
    expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({
        description:
          '<p>The mathematical expression that defines the metric aggregation function. You can specify up to 10 variables per expression. You can specify up to 10 functions per expression. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
      }),
    ]),
    variables: Type.Intersect([
      ExpressionVariablesSchema,
      Type.Any({ description: 'The list of variables used in the expression.' }),
    ]),
    window: Type.Intersect([
      MetricWindowSchema,
      Type.Any({
        description:
          "The window (time interval) over which IoT SiteWise computes the metric's aggregation expression. IoT SiteWise computes one data point per <code>window</code>.",
      }),
    ]),
    processingConfig: Type.Optional(
      Type.Intersect([
        MetricProcessingConfigSchema,
        Type.Any({
          description:
            'The processing configuration for the given metric property. You can configure metrics to be computed at the edge or in the Amazon Web Services Cloud. By default, metrics are forwarded to the cloud.',
        }),
      ]),
    ),
  },
  {
    ref: 'Metric',
    description:
      '<p>Contains an asset metric property. With metrics, you can calculate aggregate functions, such as an average, maximum, or minimum, as specified through an expression. A metric maps several values to a single value (such as a sum).</p> <p>The maximum number of dependent/cascading variables used in any one metric calculation is 10. Therefore, a <i>root</i> metric can have up to 10 cascading metrics in its computational dependency tree. Additionally, a metric can only have a data type of <code>DOUBLE</code> and consume properties with data types of <code>INTEGER</code> or <code>DOUBLE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#metrics">Metrics</a> in the <i>IoT SiteWise User Guide</i>.</p>',
  },
)

export type Metric = Static<typeof MetricSchema>

export const PropertyTypeSchema = Type.Object(
  {
    attribute: Type.Optional(
      Type.Intersect([
        AttributeSchema,
        Type.Any({
          description:
            'Specifies an asset attribute property. An attribute generally contains static information, such as the serial number of an <a href="https://en.wikipedia.org/wiki/Internet_of_things#Industrial_applications">IIoT</a> wind turbine.',
        }),
      ]),
    ),
    measurement: Type.Optional(
      Type.Intersect([
        MeasurementSchema,
        Type.Any({
          description:
            "Specifies an asset measurement property. A measurement represents a device's raw sensor data stream, such as timestamped temperature values or timestamped power values.",
        }),
      ]),
    ),
    transform: Type.Optional(
      Type.Intersect([
        TransformSchema,
        Type.Any({
          description:
            "Specifies an asset transform property. A transform contains a mathematical expression that maps a property's data points from one form to another, such as a unit conversion from Celsius to Fahrenheit.",
        }),
      ]),
    ),
    metric: Type.Optional(
      Type.Intersect([
        MetricSchema,
        Type.Any({
          description:
            'Specifies an asset metric property. A metric contains a mathematical expression that uses aggregate functions to process all input data points over a time interval and output a single data point, such as to calculate the average hourly temperature.',
        }),
      ]),
    ),
  },
  {
    ref: 'PropertyType',
    description:
      'Contains a property type, which can be one of <code>attribute</code>, <code>measurement</code>, <code>metric</code>, or <code>transform</code>.',
  },
)

export type PropertyType = Static<typeof PropertyTypeSchema>

export const AssetModelPropertyDefinitionSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the property definition.' }),
    ]),
    dataType: Type.Intersect([
      PropertyDataTypeSchema,
      Type.Any({
        description:
          '<p>The data type of the property definition.</p> <p>If you specify <code>STRUCT</code>, you must also specify <code>dataTypeSpec</code> to identify the type of the structure for this property.</p>',
      }),
    ]),
    dataTypeSpec: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            '<p>The data type of the structure for this property. This parameter is required on properties that have the <code>STRUCT</code> data type.</p> <p>The options for this parameter depend on the type of the composite model in which you define this property. Use <code>AWS/ALARM_STATE</code> for alarm state in alarm composite models.</p>',
        }),
      ]),
    ),
    unit: Type.Optional(
      Type.Intersect([
        PropertyUnitSchema,
        Type.Any({
          description:
            'The unit of the property definition, such as <code>Newtons</code> or <code>RPM</code>.',
        }),
      ]),
    ),
    type: Type.Intersect([
      PropertyTypeSchema,
      Type.Any({
        description:
          'The property definition type (see <code>PropertyType</code>). You can only specify one type in a property definition.',
      }),
    ]),
  },
  {
    ref: 'AssetModelPropertyDefinition',
    description:
      'Contains an asset model property definition. This property definition is applied to all assets created from the asset model.',
  },
)

export type AssetModelPropertyDefinition = Static<typeof AssetModelPropertyDefinitionSchema>

export const AssetModelHierarchyDefinitionSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the asset model hierarchy definition (as specified in the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_CreateAssetModel.html">CreateAssetModel</a> or <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetModel.html">UpdateAssetModel</a> API operation).',
      }),
    ]),
    childAssetModelId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of an asset model for this hierarchy.' }),
    ]),
  },
  {
    ref: 'AssetModelHierarchyDefinition',
    description:
      'Contains an asset model hierarchy used in asset model creation. An asset model hierarchy determines the kind (or type) of asset that can belong to a hierarchy.',
  },
)

export type AssetModelHierarchyDefinition = Static<typeof AssetModelHierarchyDefinitionSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  pattern: '[^\\u0000-\\u001F\\u007F]+',
  minLength: 1,
  maxLength: 2048,
})

export type Description = Static<typeof DescriptionSchema>

export const AssetModelCompositeModelDefinitionSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the composite model.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the composite model.' }),
      ]),
    ),
    type: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The type of the composite model. For alarm composite models, this type is <code>AWS/ALARM</code>.',
      }),
    ]),
    properties: Type.Optional(
      Type.Any({ description: 'The asset property definitions for this composite model.' }),
    ),
  },
  {
    ref: 'AssetModelCompositeModelDefinition',
    description:
      'Contains a composite model definition in an asset model. This composite model definition is applied to all assets created from the asset model.',
  },
)

export type AssetModelCompositeModelDefinition = Static<
  typeof AssetModelCompositeModelDefinitionSchema
>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('CANCELLED'),
    Type.Literal('RUNNING'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('COMPLETED_WITH_FAILURES'),
  ],
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const CreateBulkImportJobResponseSchema = Type.Object(
  {
    jobId: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the job.' })]),
    jobName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The unique name that helps identify the job request.' }),
    ]),
    jobStatus: Type.Intersect([
      JobStatusSchema,
      Type.Any({
        description:
          "<p>The status of the bulk import job can be one of following values.</p> <ul> <li> <p> <code>PENDING</code> – IoT SiteWise is waiting for the current bulk import job to finish.</p> </li> <li> <p> <code>CANCELLED</code> – The bulk import job has been canceled.</p> </li> <li> <p> <code>RUNNING</code> – IoT SiteWise is processing your request to import your data from Amazon S3.</p> </li> <li> <p> <code>COMPLETED</code> – IoT SiteWise successfully completed your request to import data from Amazon S3.</p> </li> <li> <p> <code>FAILED</code> – IoT SiteWise couldn't process your request to import data from Amazon S3. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> <li> <p> <code>COMPLETED_WITH_FAILURES</code> – IoT SiteWise completed your request to import data from Amazon S3 with errors. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> </ul>",
      }),
    ]),
  },
  { ref: 'CreateBulkImportJobResponse' },
)

export type CreateBulkImportJobResponse = Static<typeof CreateBulkImportJobResponseSchema>

export const BucketSchema = Type.String({ ref: 'Bucket', minLength: 3, maxLength: 63 })

export type Bucket = Static<typeof BucketSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const FileSchema = Type.Object(
  {
    bucket: Type.Intersect([
      BucketSchema,
      Type.Any({ description: 'The name of the Amazon S3 bucket from which data is imported.' }),
    ]),
    key: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The key of the Amazon S3 object that contains your data. Each object has a key that is a unique identifier. Each object has exactly one key.',
      }),
    ]),
    versionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version ID to identify a specific version of the Amazon S3 object that contains your data.',
        }),
      ]),
    ),
  },
  { ref: 'File', description: 'The file in Amazon S3 where your data is saved. ' },
)

export type File = Static<typeof FileSchema>

export const ColumnNameSchema = Type.Union(
  [
    Type.Literal('ALIAS'),
    Type.Literal('ASSET_ID'),
    Type.Literal('PROPERTY_ID'),
    Type.Literal('DATA_TYPE'),
    Type.Literal('TIMESTAMP_SECONDS'),
    Type.Literal('TIMESTAMP_NANO_OFFSET'),
    Type.Literal('QUALITY'),
    Type.Literal('VALUE'),
  ],
  { ref: 'ColumnName' },
)

export type ColumnName = Static<typeof ColumnNameSchema>

export const ColumnNamesSchema = Type.Array(ColumnNameSchema, { ref: 'ColumnNames' })

export type ColumnNames = Static<typeof ColumnNamesSchema>

export const CsvSchema = Type.Object(
  {
    columnNames: Type.Optional(
      Type.Intersect([
        ColumnNamesSchema,
        Type.Any({ description: 'The column names specified in the .csv file.' }),
      ]),
    ),
  },
  { ref: 'Csv', description: 'A .csv file.' },
)

export type Csv = Static<typeof CsvSchema>

export const FileFormatSchema = Type.Object(
  {
    csv: Type.Optional(
      Type.Intersect([CsvSchema, Type.Any({ description: 'The .csv file format.' })]),
    ),
  },
  { ref: 'FileFormat', description: 'The file format of the data.' },
)

export type FileFormat = Static<typeof FileFormatSchema>

export const CreateDashboardResponseSchema = Type.Object(
  {
    dashboardId: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the dashboard.' })]),
    dashboardArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the dashboard, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:dashboard/${DashboardId}</code> </p>',
      }),
    ]),
  },
  { ref: 'CreateDashboardResponse' },
)

export type CreateDashboardResponse = Static<typeof CreateDashboardResponseSchema>

export const CreateGatewayResponseSchema = Type.Object(
  {
    gatewayId: Type.Intersect([
      IDSchema,
      Type.Any({
        description:
          'The ID of the gateway device. You can use this ID when you call other IoT SiteWise APIs.',
      }),
    ]),
    gatewayArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the gateway, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:gateway/${GatewayId}</code> </p>',
      }),
    ]),
  },
  { ref: 'CreateGatewayResponse' },
)

export type CreateGatewayResponse = Static<typeof CreateGatewayResponseSchema>

export const GreengrassSchema = Type.Object(
  {
    groupArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Greengrass group. For more information about how to find a group\'s ARN, see <a href="https://docs.aws.amazon.com/greengrass/latest/apireference/listgroups-get.html">ListGroups</a> and <a href="https://docs.aws.amazon.com/greengrass/latest/apireference/getgroup-get.html">GetGroup</a> in the <i>IoT Greengrass API Reference</i>.',
      }),
    ]),
  },
  {
    ref: 'Greengrass',
    description:
      'Contains details for a gateway that runs on IoT Greengrass. To create a gateway that runs on IoT Greengrass, you must add the IoT SiteWise connector to a Greengrass group and deploy it. Your Greengrass group must also have permissions to upload data to IoT SiteWise. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/gateway-connector.html">Ingesting data using a gateway</a> in the <i>IoT SiteWise User Guide</i>.',
  },
)

export type Greengrass = Static<typeof GreengrassSchema>

export const CoreDeviceThingNameSchema = Type.String({
  ref: 'CoreDeviceThingName',
  minLength: 1,
  maxLength: 128,
})

export type CoreDeviceThingName = Static<typeof CoreDeviceThingNameSchema>

export const GreengrassV2Schema = Type.Object(
  {
    coreDeviceThingName: Type.Intersect([
      CoreDeviceThingNameSchema,
      Type.Any({
        description: 'The name of the IoT thing for your IoT Greengrass V2 core device.',
      }),
    ]),
  },
  {
    ref: 'GreengrassV2',
    description:
      'Contains details for a gateway that runs on IoT Greengrass V2. To create a gateway that runs on IoT Greengrass V2, you must deploy the IoT SiteWise Edge component to your gateway device. Your <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/device-service-role.html">Greengrass device role</a> must use the <code>AWSIoTSiteWiseEdgeAccess</code> policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/sw-gateways.html">Using IoT SiteWise at the edge</a> in the <i>IoT SiteWise User Guide</i>.',
  },
)

export type GreengrassV2 = Static<typeof GreengrassV2Schema>

export const UrlSchema = Type.String({
  ref: 'Url',
  pattern: '^(http|https)\\://\\S+',
  minLength: 1,
  maxLength: 256,
})

export type Url = Static<typeof UrlSchema>

export const PortalStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('ACTIVE'),
    Type.Literal('FAILED'),
  ],
  { ref: 'PortalState' },
)

export type PortalState = Static<typeof PortalStateSchema>

export const MonitorErrorCodeSchema = Type.Union(
  [
    Type.Literal('INTERNAL_FAILURE'),
    Type.Literal('VALIDATION_ERROR'),
    Type.Literal('LIMIT_EXCEEDED'),
  ],
  { ref: 'MonitorErrorCode' },
)

export type MonitorErrorCode = Static<typeof MonitorErrorCodeSchema>

export const MonitorErrorMessageSchema = Type.String({ ref: 'MonitorErrorMessage' })

export type MonitorErrorMessage = Static<typeof MonitorErrorMessageSchema>

export const MonitorErrorDetailsSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([MonitorErrorCodeSchema, Type.Any({ description: 'The error code.' })]),
    ),
    message: Type.Optional(
      Type.Intersect([MonitorErrorMessageSchema, Type.Any({ description: 'The error message.' })]),
    ),
  },
  { ref: 'MonitorErrorDetails', description: 'Contains IoT SiteWise Monitor error details.' },
)

export type MonitorErrorDetails = Static<typeof MonitorErrorDetailsSchema>

export const PortalStatusSchema = Type.Object(
  {
    state: Type.Intersect([
      PortalStateSchema,
      Type.Any({ description: 'The current state of the portal.' }),
    ]),
    error: Type.Optional(
      Type.Intersect([
        MonitorErrorDetailsSchema,
        Type.Any({ description: 'Contains associated error information, if any.' }),
      ]),
    ),
  },
  {
    ref: 'PortalStatus',
    description: 'Contains information about the current status of a portal.',
  },
)

export type PortalStatus = Static<typeof PortalStatusSchema>

export const SSOApplicationIdSchema = Type.String({
  ref: 'SSOApplicationId',
  pattern: '^[!-~]*',
  minLength: 1,
  maxLength: 64,
})

export type SSOApplicationId = Static<typeof SSOApplicationIdSchema>

export const CreatePortalResponseSchema = Type.Object(
  {
    portalId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the created portal.' }),
    ]),
    portalArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the portal, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:portal/${PortalId}</code> </p>',
      }),
    ]),
    portalStartUrl: Type.Intersect([
      UrlSchema,
      Type.Any({
        description:
          'The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use IAM Identity Center for authentication. For portals that use IAM for authentication, you must use the IoT SiteWise console to get a URL that you can use to access the portal.',
      }),
    ]),
    portalStatus: Type.Intersect([
      PortalStatusSchema,
      Type.Any({
        description:
          'The status of the portal, which contains a state (<code>CREATING</code> after successfully calling this operation) and any error message.',
      }),
    ]),
    ssoApplicationId: Type.Intersect([
      SSOApplicationIdSchema,
      Type.Any({
        description:
          'The associated IAM Identity Center application ID, if the portal uses IAM Identity Center.',
      }),
    ]),
  },
  { ref: 'CreatePortalResponse' },
)

export type CreatePortalResponse = Static<typeof CreatePortalResponseSchema>

export const ImageFileDataSchema = Type.String({
  ref: 'ImageFileData',
  minLength: 1,
  maxLength: 1500000,
})

export type ImageFileData = Static<typeof ImageFileDataSchema>

export const ImageFileTypeSchema = Type.Literal('PNG', { ref: 'ImageFileType' })

export type ImageFileType = Static<typeof ImageFileTypeSchema>

export const CreateProjectResponseSchema = Type.Object(
  {
    projectId: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the project.' })]),
    projectArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the project, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:project/${ProjectId}</code> </p>',
      }),
    ]),
  },
  { ref: 'CreateProjectResponse' },
)

export type CreateProjectResponse = Static<typeof CreateProjectResponseSchema>

export const DeleteAccessPolicyResponseSchema = Type.Object(
  {},
  { ref: 'DeleteAccessPolicyResponse' },
)

export type DeleteAccessPolicyResponse = Static<typeof DeleteAccessPolicyResponseSchema>

export const DeleteAssetResponseSchema = Type.Object(
  {
    assetStatus: Type.Intersect([
      AssetStatusSchema,
      Type.Any({
        description:
          'The status of the asset, which contains a state (<code>DELETING</code> after successfully calling this operation) and any error message.',
      }),
    ]),
  },
  { ref: 'DeleteAssetResponse' },
)

export type DeleteAssetResponse = Static<typeof DeleteAssetResponseSchema>

export const DeleteAssetModelResponseSchema = Type.Object(
  {
    assetModelStatus: Type.Intersect([
      AssetModelStatusSchema,
      Type.Any({
        description:
          'The status of the asset model, which contains a state (<code>DELETING</code> after successfully calling this operation) and any error message.',
      }),
    ]),
  },
  { ref: 'DeleteAssetModelResponse' },
)

export type DeleteAssetModelResponse = Static<typeof DeleteAssetModelResponseSchema>

export const DeleteDashboardResponseSchema = Type.Object({}, { ref: 'DeleteDashboardResponse' })

export type DeleteDashboardResponse = Static<typeof DeleteDashboardResponseSchema>

export const DeletePortalResponseSchema = Type.Object(
  {
    portalStatus: Type.Intersect([
      PortalStatusSchema,
      Type.Any({
        description:
          'The status of the portal, which contains a state (<code>DELETING</code> after successfully calling this operation) and any error message.',
      }),
    ]),
  },
  { ref: 'DeletePortalResponse' },
)

export type DeletePortalResponse = Static<typeof DeletePortalResponseSchema>

export const DeleteProjectResponseSchema = Type.Object({}, { ref: 'DeleteProjectResponse' })

export type DeleteProjectResponse = Static<typeof DeleteProjectResponseSchema>

export const IdentitySchema = Type.Object(
  {
    user: Type.Optional(
      Type.Intersect([
        UserIdentitySchema,
        Type.Any({ description: 'An IAM Identity Center user identity.' }),
      ]),
    ),
    group: Type.Optional(
      Type.Intersect([
        GroupIdentitySchema,
        Type.Any({ description: 'An IAM Identity Center group identity.' }),
      ]),
    ),
    iamUser: Type.Optional(
      Type.Intersect([IAMUserIdentitySchema, Type.Any({ description: 'An IAM user identity.' })]),
    ),
    iamRole: Type.Optional(
      Type.Intersect([IAMRoleIdentitySchema, Type.Any({ description: 'An IAM role identity.' })]),
    ),
  },
  {
    ref: 'Identity',
    description:
      '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
  },
)

export type Identity = Static<typeof IdentitySchema>

export const ResourceSchema = Type.Object(
  {
    portal: Type.Optional(
      Type.Intersect([PortalResourceSchema, Type.Any({ description: 'A portal resource.' })]),
    ),
    project: Type.Optional(
      Type.Intersect([ProjectResourceSchema, Type.Any({ description: 'A project resource.' })]),
    ),
  },
  {
    ref: 'Resource',
    description: 'Contains an IoT SiteWise Monitor resource ID for a portal or project.',
  },
)

export type Resource = Static<typeof ResourceSchema>

export const PermissionSchema = Type.Union(
  [Type.Literal('ADMINISTRATOR'), Type.Literal('VIEWER')],
  { ref: 'Permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const DescribeAccessPolicyResponseSchema = Type.Object(
  {
    accessPolicyId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the access policy.' }),
    ]),
    accessPolicyArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the access policy, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:access-policy/${AccessPolicyId}</code> </p>',
      }),
    ]),
    accessPolicyIdentity: Type.Intersect([
      IdentitySchema,
      Type.Any({
        description:
          'The identity (IAM Identity Center user, IAM Identity Center group, or IAM user) to which this access policy applies.',
      }),
    ]),
    accessPolicyResource: Type.Intersect([
      ResourceSchema,
      Type.Any({
        description:
          'The IoT SiteWise Monitor resource (portal or project) to which this access policy provides access.',
      }),
    ]),
    accessPolicyPermission: Type.Intersect([
      PermissionSchema,
      Type.Any({
        description:
          'The access policy permission. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      }),
    ]),
    accessPolicyCreationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the access policy was created, in Unix epoch time.' }),
    ]),
    accessPolicyLastUpdateDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the access policy was last updated, in Unix epoch time.' }),
    ]),
  },
  { ref: 'DescribeAccessPolicyResponse' },
)

export type DescribeAccessPolicyResponse = Static<typeof DescribeAccessPolicyResponseSchema>

export const PropertyAliasSchema = Type.String({
  ref: 'PropertyAlias',
  pattern: '[^\\u0000-\\u001F\\u007F]+',
  minLength: 1,
})

export type PropertyAlias = Static<typeof PropertyAliasSchema>

export const PropertyNotificationTopicSchema = Type.String({ ref: 'PropertyNotificationTopic' })

export type PropertyNotificationTopic = Static<typeof PropertyNotificationTopicSchema>

export const PropertyNotificationStateSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'PropertyNotificationState' },
)

export type PropertyNotificationState = Static<typeof PropertyNotificationStateSchema>

export const PropertyNotificationSchema = Type.Object(
  {
    topic: Type.Intersect([
      PropertyNotificationTopicSchema,
      Type.Any({
        description:
          'The MQTT topic to which IoT SiteWise publishes property value update notifications.',
      }),
    ]),
    state: Type.Intersect([
      PropertyNotificationStateSchema,
      Type.Any({ description: 'The current notification state.' }),
    ]),
  },
  {
    ref: 'PropertyNotification',
    description:
      'Contains asset property value notification information. When the notification state is enabled, IoT SiteWise publishes property value updates to a unique MQTT topic. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/interact-with-other-services.html">Interacting with other services</a> in the <i>IoT SiteWise User Guide</i>.',
  },
)

export type PropertyNotification = Static<typeof PropertyNotificationSchema>

export const AssetPropertySchema = Type.Object(
  {
    id: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the asset property.' })]),
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the property.' })]),
    alias: Type.Optional(
      Type.Intersect([
        PropertyAliasSchema,
        Type.Any({
          description:
            'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
    notification: Type.Optional(
      Type.Intersect([
        PropertyNotificationSchema,
        Type.Any({
          description:
            'The asset property\'s notification topic and state. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.',
        }),
      ]),
    ),
    dataType: Type.Intersect([
      PropertyDataTypeSchema,
      Type.Any({ description: 'The data type of the asset property.' }),
    ]),
    dataTypeSpec: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'The data type of the structure for this property. This parameter exists on properties that have the <code>STRUCT</code> data type.',
        }),
      ]),
    ),
    unit: Type.Optional(
      Type.Intersect([
        PropertyUnitSchema,
        Type.Any({
          description:
            'The unit (such as <code>Newtons</code> or <code>RPM</code>) of the asset property.',
        }),
      ]),
    ),
  },
  { ref: 'AssetProperty', description: 'Contains asset property information.' },
)

export type AssetProperty = Static<typeof AssetPropertySchema>

export const AssetPropertiesSchema = Type.Array(AssetPropertySchema, { ref: 'AssetProperties' })

export type AssetProperties = Static<typeof AssetPropertiesSchema>

export const AssetHierarchySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({
          description: 'The ID of the hierarchy. This ID is a <code>hierarchyId</code>.',
        }),
      ]),
    ),
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The hierarchy name provided in the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_CreateAssetModel.html">CreateAssetModel</a> or <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetModel.html">UpdateAssetModel</a> API operation.',
      }),
    ]),
  },
  {
    ref: 'AssetHierarchy',
    description: "Describes an asset hierarchy that contains a hierarchy's name and ID.",
  },
)

export type AssetHierarchy = Static<typeof AssetHierarchySchema>

export const AssetHierarchiesSchema = Type.Array(AssetHierarchySchema, { ref: 'AssetHierarchies' })

export type AssetHierarchies = Static<typeof AssetHierarchiesSchema>

export const AssetCompositeModelSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the composite model.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the composite model.' }),
      ]),
    ),
    type: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The type of the composite model. For alarm composite models, this type is <code>AWS/ALARM</code>.',
      }),
    ]),
    properties: Type.Any({
      description: 'The asset properties that this composite model defines.',
    }),
    id: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({ description: ' The ID of the asset composite model. ' }),
      ]),
    ),
  },
  {
    ref: 'AssetCompositeModel',
    description:
      "Contains information about a composite model in an asset. This object contains the asset's properties that you define in the composite model.",
  },
)

export type AssetCompositeModel = Static<typeof AssetCompositeModelSchema>

export const AssetCompositeModelsSchema = Type.Array(AssetCompositeModelSchema, {
  ref: 'AssetCompositeModels',
})

export type AssetCompositeModels = Static<typeof AssetCompositeModelsSchema>

export const DescribeAssetResponseSchema = Type.Object(
  {
    assetId: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the asset.' })]),
    assetArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
      }),
    ]),
    assetName: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the asset.' })]),
    assetModelId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the asset model that was used to create the asset.' }),
    ]),
    assetProperties: Type.Intersect([
      AssetPropertiesSchema,
      Type.Any({
        description:
          "<p>The list of asset properties for the asset.</p> <p>This object doesn't include properties that you define in composite models. You can find composite model properties in the <code>assetCompositeModels</code> object.</p>",
      }),
    ]),
    assetHierarchies: Type.Intersect([
      AssetHierarchiesSchema,
      Type.Any({
        description:
          'A list of asset hierarchies that each contain a <code>hierarchyId</code>. A hierarchy specifies allowed parent/child asset relationships.',
      }),
    ]),
    assetCompositeModels: Type.Optional(
      Type.Intersect([
        AssetCompositeModelsSchema,
        Type.Any({ description: 'The composite models for the asset.' }),
      ]),
    ),
    assetCreationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the asset was created, in Unix epoch time.' }),
    ]),
    assetLastUpdateDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the asset was last updated, in Unix epoch time.' }),
    ]),
    assetStatus: Type.Intersect([
      AssetStatusSchema,
      Type.Any({
        description:
          'The current status of the asset, which contains a state and any error message.',
      }),
    ]),
    assetDescription: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description for the asset.' }),
      ]),
    ),
  },
  { ref: 'DescribeAssetResponse' },
)

export type DescribeAssetResponse = Static<typeof DescribeAssetResponseSchema>

export const AssetModelPropertySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the asset model property.' })]),
    ),
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the asset model property.' }),
    ]),
    dataType: Type.Intersect([
      PropertyDataTypeSchema,
      Type.Any({ description: 'The data type of the asset model property.' }),
    ]),
    dataTypeSpec: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'The data type of the structure for this property. This parameter exists on properties that have the <code>STRUCT</code> data type.',
        }),
      ]),
    ),
    unit: Type.Optional(
      Type.Intersect([
        PropertyUnitSchema,
        Type.Any({
          description:
            'The unit of the asset model property, such as <code>Newtons</code> or <code>RPM</code>.',
        }),
      ]),
    ),
    type: Type.Intersect([
      PropertyTypeSchema,
      Type.Any({ description: 'The property type (see <code>PropertyType</code>).' }),
    ]),
  },
  { ref: 'AssetModelProperty', description: 'Contains information about an asset model property.' },
)

export type AssetModelProperty = Static<typeof AssetModelPropertySchema>

export const AssetModelPropertiesSchema = Type.Array(AssetModelPropertySchema, {
  ref: 'AssetModelProperties',
})

export type AssetModelProperties = Static<typeof AssetModelPropertiesSchema>

export const AssetModelHierarchySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({
          description:
            'The ID of the asset model hierarchy. This ID is a <code>hierarchyId</code>.',
        }),
      ]),
    ),
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the asset model hierarchy that you specify by using the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_CreateAssetModel.html">CreateAssetModel</a> or <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetModel.html">UpdateAssetModel</a> API operation.',
      }),
    ]),
    childAssetModelId: Type.Intersect([
      IDSchema,
      Type.Any({
        description:
          'The ID of the asset model. All assets in this hierarchy must be instances of the <code>childAssetModelId</code> asset model.',
      }),
    ]),
  },
  {
    ref: 'AssetModelHierarchy',
    description:
      "Describes an asset hierarchy that contains a hierarchy's name, ID, and child asset model ID that specifies the type of asset that can be in this hierarchy.",
  },
)

export type AssetModelHierarchy = Static<typeof AssetModelHierarchySchema>

export const AssetModelHierarchiesSchema = Type.Array(AssetModelHierarchySchema, {
  ref: 'AssetModelHierarchies',
})

export type AssetModelHierarchies = Static<typeof AssetModelHierarchiesSchema>

export const AssetModelCompositeModelSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the composite model.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the composite model.' }),
      ]),
    ),
    type: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The type of the composite model. For alarm composite models, this type is <code>AWS/ALARM</code>.',
      }),
    ]),
    properties: Type.Optional(
      Type.Any({ description: 'The asset property definitions for this composite model.' }),
    ),
    id: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({ description: ' The ID of the asset model composite model. ' }),
      ]),
    ),
  },
  {
    ref: 'AssetModelCompositeModel',
    description:
      'Contains information about a composite model in an asset model. This object contains the asset property definitions that you define in the composite model.',
  },
)

export type AssetModelCompositeModel = Static<typeof AssetModelCompositeModelSchema>

export const AssetModelCompositeModelsSchema = Type.Array(AssetModelCompositeModelSchema, {
  ref: 'AssetModelCompositeModels',
})

export type AssetModelCompositeModels = Static<typeof AssetModelCompositeModelsSchema>

export const DescribeAssetModelResponseSchema = Type.Object(
  {
    assetModelId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the asset model.' }),
    ]),
    assetModelArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset model, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}</code> </p>',
      }),
    ]),
    assetModelName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the asset model.' }),
    ]),
    assetModelDescription: Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: "The asset model's description." }),
    ]),
    assetModelProperties: Type.Intersect([
      AssetModelPropertiesSchema,
      Type.Any({
        description:
          "<p>The list of asset properties for the asset model.</p> <p>This object doesn't include properties that you define in composite models. You can find composite model properties in the <code>assetModelCompositeModels</code> object.</p>",
      }),
    ]),
    assetModelHierarchies: Type.Intersect([
      AssetModelHierarchiesSchema,
      Type.Any({
        description:
          'A list of asset model hierarchies that each contain a <code>childAssetModelId</code> and a <code>hierarchyId</code> (named <code>id</code>). A hierarchy specifies allowed parent/child asset relationships for an asset model.',
      }),
    ]),
    assetModelCompositeModels: Type.Optional(
      Type.Intersect([
        AssetModelCompositeModelsSchema,
        Type.Any({ description: 'The list of composite asset models for the asset model.' }),
      ]),
    ),
    assetModelCreationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the asset model was created, in Unix epoch time.' }),
    ]),
    assetModelLastUpdateDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the asset model was last updated, in Unix epoch time.' }),
    ]),
    assetModelStatus: Type.Intersect([
      AssetModelStatusSchema,
      Type.Any({
        description:
          'The current status of the asset model, which contains a state and any error message.',
      }),
    ]),
  },
  { ref: 'DescribeAssetModelResponse' },
)

export type DescribeAssetModelResponse = Static<typeof DescribeAssetModelResponseSchema>

export const PropertySchema = Type.Object(
  {
    id: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the asset property.' })]),
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the property.' })]),
    alias: Type.Optional(
      Type.Intersect([
        PropertyAliasSchema,
        Type.Any({
          description:
            'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
    notification: Type.Optional(
      Type.Intersect([
        PropertyNotificationSchema,
        Type.Any({
          description:
            'The asset property\'s notification topic and state. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.',
        }),
      ]),
    ),
    dataType: Type.Intersect([
      PropertyDataTypeSchema,
      Type.Any({ description: 'The property data type.' }),
    ]),
    unit: Type.Optional(
      Type.Intersect([
        PropertyUnitSchema,
        Type.Any({
          description:
            'The unit (such as <code>Newtons</code> or <code>RPM</code>) of the asset property.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        PropertyTypeSchema,
        Type.Any({
          description:
            'The property type (see <code>PropertyType</code>). A property contains one type.',
        }),
      ]),
    ),
  },
  { ref: 'Property', description: 'Contains asset property information.' },
)

export type Property = Static<typeof PropertySchema>

export const CompositeModelPropertySchema = Type.Object(
  {
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the property.' })]),
    type: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The type of the composite model that defines this property.' }),
    ]),
    assetProperty: PropertySchema,
    id: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({ description: ' The ID of the composite model that contains the property. ' }),
      ]),
    ),
  },
  {
    ref: 'CompositeModelProperty',
    description: 'Contains information about a composite model property on an asset.',
  },
)

export type CompositeModelProperty = Static<typeof CompositeModelPropertySchema>

export const DescribeAssetPropertyResponseSchema = Type.Object(
  {
    assetId: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the asset.' })]),
    assetName: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the asset.' })]),
    assetModelId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the asset model.' }),
    ]),
    assetProperty: Type.Optional(
      Type.Intersect([
        PropertySchema,
        Type.Any({
          description:
            "<p>The asset property's definition, alias, and notification state.</p> <p>This response includes this object for normal asset properties. If you describe an asset property in a composite model, this response includes the asset property information in <code>compositeModel</code>.</p>",
        }),
      ]),
    ),
    compositeModel: Type.Optional(
      Type.Intersect([
        CompositeModelPropertySchema,
        Type.Any({
          description:
            'The composite asset model that declares this asset property, if this asset property exists in a composite model.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAssetPropertyResponse' },
)

export type DescribeAssetPropertyResponse = Static<typeof DescribeAssetPropertyResponseSchema>

export const FilesSchema = Type.Array(FileSchema, { ref: 'Files' })

export type Files = Static<typeof FilesSchema>

export const ErrorReportLocationSchema = Type.Object(
  {
    bucket: Type.Intersect([
      BucketSchema,
      Type.Any({
        description:
          'The name of the Amazon S3 bucket to which errors associated with the bulk import job are sent.',
      }),
    ]),
    prefix: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Amazon S3 uses the prefix as a folder name to organize data in the bucket. Each Amazon S3 object has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Organizing objects using prefixes</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
      }),
    ]),
  },
  {
    ref: 'ErrorReportLocation',
    description:
      'The Amazon S3 destination where errors associated with the job creation request are saved.',
  },
)

export type ErrorReportLocation = Static<typeof ErrorReportLocationSchema>

export const JobConfigurationSchema = Type.Object(
  {
    fileFormat: Type.Intersect([
      FileFormatSchema,
      Type.Any({ description: 'The file format of the data in Amazon S3.' }),
    ]),
  },
  {
    ref: 'JobConfiguration',
    description:
      'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
  },
)

export type JobConfiguration = Static<typeof JobConfigurationSchema>

export const DescribeBulkImportJobResponseSchema = Type.Object(
  {
    jobId: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the job.' })]),
    jobName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The unique name that helps identify the job request.' }),
    ]),
    jobStatus: Type.Intersect([
      JobStatusSchema,
      Type.Any({
        description:
          "<p>The status of the bulk import job can be one of following values.</p> <ul> <li> <p> <code>PENDING</code> – IoT SiteWise is waiting for the current bulk import job to finish.</p> </li> <li> <p> <code>CANCELLED</code> – The bulk import job has been canceled.</p> </li> <li> <p> <code>RUNNING</code> – IoT SiteWise is processing your request to import your data from Amazon S3.</p> </li> <li> <p> <code>COMPLETED</code> – IoT SiteWise successfully completed your request to import data from Amazon S3.</p> </li> <li> <p> <code>FAILED</code> – IoT SiteWise couldn't process your request to import data from Amazon S3. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> <li> <p> <code>COMPLETED_WITH_FAILURES</code> – IoT SiteWise completed your request to import data from Amazon S3 with errors. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> </ul>",
      }),
    ]),
    jobRoleArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
      }),
    ]),
    files: Type.Intersect([
      FilesSchema,
      Type.Any({
        description: 'The files in the specified Amazon S3 bucket that contain your data.',
      }),
    ]),
    errorReportLocation: Type.Intersect([
      ErrorReportLocationSchema,
      Type.Any({
        description:
          'The Amazon S3 destination where errors associated with the job creation request are saved.',
      }),
    ]),
    jobConfiguration: Type.Intersect([
      JobConfigurationSchema,
      Type.Any({
        description:
          'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
      }),
    ]),
    jobCreationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the job was created, in Unix epoch TIME.' }),
    ]),
    jobLastUpdateDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the job was last updated, in Unix epoch time.' }),
    ]),
  },
  { ref: 'DescribeBulkImportJobResponse' },
)

export type DescribeBulkImportJobResponse = Static<typeof DescribeBulkImportJobResponseSchema>

export const DashboardDefinitionSchema = Type.String({
  ref: 'DashboardDefinition',
  pattern: '.+',
  minLength: 0,
  maxLength: 204800,
})

export type DashboardDefinition = Static<typeof DashboardDefinitionSchema>

export const DescribeDashboardResponseSchema = Type.Object(
  {
    dashboardId: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the dashboard.' })]),
    dashboardArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the dashboard, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:dashboard/${DashboardId}</code> </p>',
      }),
    ]),
    dashboardName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the dashboard.' }),
    ]),
    projectId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the project that the dashboard is in.' }),
    ]),
    dashboardDescription: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: "The dashboard's description." }),
      ]),
    ),
    dashboardDefinition: Type.Intersect([
      DashboardDefinitionSchema,
      Type.Any({
        description:
          'The dashboard\'s definition JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
    ]),
    dashboardCreationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the dashboard was created, in Unix epoch time.' }),
    ]),
    dashboardLastUpdateDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the dashboard was last updated, in Unix epoch time.' }),
    ]),
  },
  { ref: 'DescribeDashboardResponse' },
)

export type DescribeDashboardResponse = Static<typeof DescribeDashboardResponseSchema>

export const EncryptionTypeSchema = Type.Union(
  [Type.Literal('SITEWISE_DEFAULT_ENCRYPTION'), Type.Literal('KMS_BASED_ENCRYPTION')],
  { ref: 'EncryptionType' },
)

export type EncryptionType = Static<typeof EncryptionTypeSchema>

export const ConfigurationStateSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('UPDATE_IN_PROGRESS'), Type.Literal('UPDATE_FAILED')],
  { ref: 'ConfigurationState' },
)

export type ConfigurationState = Static<typeof ConfigurationStateSchema>

export const ConfigurationErrorDetailsSchema = Type.Object(
  {
    code: Type.Intersect([ErrorCodeSchema, Type.Any({ description: 'The error code.' })]),
    message: Type.Intersect([ErrorMessageSchema, Type.Any({ description: 'The error message.' })]),
  },
  {
    ref: 'ConfigurationErrorDetails',
    description: 'Contains the details of an IoT SiteWise configuration error.',
  },
)

export type ConfigurationErrorDetails = Static<typeof ConfigurationErrorDetailsSchema>

export const ConfigurationStatusSchema = Type.Object(
  {
    state: Type.Intersect([
      ConfigurationStateSchema,
      Type.Any({ description: 'The current state of the configuration.' }),
    ]),
    error: Type.Optional(
      Type.Intersect([
        ConfigurationErrorDetailsSchema,
        Type.Any({ description: 'Contains associated error information, if any.' }),
      ]),
    ),
  },
  {
    ref: 'ConfigurationStatus',
    description: 'Contains current status information for the configuration.',
  },
)

export type ConfigurationStatus = Static<typeof ConfigurationStatusSchema>

export const DescribeDefaultEncryptionConfigurationResponseSchema = Type.Object(
  {
    encryptionType: Type.Intersect([
      EncryptionTypeSchema,
      Type.Any({ description: 'The type of encryption used for the encryption configuration.' }),
    ]),
    kmsKeyArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The key ARN of the customer managed key used for KMS encryption if you use <code>KMS_BASED_ENCRYPTION</code>.',
        }),
      ]),
    ),
    configurationStatus: Type.Intersect([
      ConfigurationStatusSchema,
      Type.Any({
        description:
          "The status of the account configuration. This contains the <code>ConfigurationState</code>. If there's an error, it also contains the <code>ErrorDetails</code>.",
      }),
    ]),
  },
  { ref: 'DescribeDefaultEncryptionConfigurationResponse' },
)

export type DescribeDefaultEncryptionConfigurationResponse = Static<
  typeof DescribeDefaultEncryptionConfigurationResponseSchema
>

export const GatewayPlatformSchema = Type.Object(
  {
    greengrass: Type.Optional(
      Type.Intersect([
        GreengrassSchema,
        Type.Any({ description: 'A gateway that runs on IoT Greengrass.' }),
      ]),
    ),
    greengrassV2: Type.Optional(
      Type.Intersect([
        GreengrassV2Schema,
        Type.Any({ description: 'A gateway that runs on IoT Greengrass V2.' }),
      ]),
    ),
  },
  { ref: 'GatewayPlatform', description: "Contains a gateway's platform information." },
)

export type GatewayPlatform = Static<typeof GatewayPlatformSchema>

export const CapabilityNamespaceSchema = Type.String({
  ref: 'CapabilityNamespace',
  pattern: '^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$',
  minLength: 1,
  maxLength: 512,
})

export type CapabilityNamespace = Static<typeof CapabilityNamespaceSchema>

export const CapabilitySyncStatusSchema = Type.Union(
  [
    Type.Literal('IN_SYNC'),
    Type.Literal('OUT_OF_SYNC'),
    Type.Literal('SYNC_FAILED'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'CapabilitySyncStatus' },
)

export type CapabilitySyncStatus = Static<typeof CapabilitySyncStatusSchema>

export const GatewayCapabilitySummarySchema = Type.Object(
  {
    capabilityNamespace: Type.Intersect([
      CapabilityNamespaceSchema,
      Type.Any({
        description:
          'The namespace of the capability configuration. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
      }),
    ]),
    capabilitySyncStatus: Type.Intersect([
      CapabilitySyncStatusSchema,
      Type.Any({
        description:
          "<p>The synchronization status of the capability configuration. The sync status can be one of the following:</p> <ul> <li> <p> <code>IN_SYNC</code> – The gateway is running the capability configuration.</p> </li> <li> <p> <code>OUT_OF_SYNC</code> – The gateway hasn't received the capability configuration.</p> </li> <li> <p> <code>SYNC_FAILED</code> – The gateway rejected the capability configuration.</p> </li> </ul>",
      }),
    ]),
  },
  {
    ref: 'GatewayCapabilitySummary',
    description: 'Contains a summary of a gateway capability configuration.',
  },
)

export type GatewayCapabilitySummary = Static<typeof GatewayCapabilitySummarySchema>

export const GatewayCapabilitySummariesSchema = Type.Array(GatewayCapabilitySummarySchema, {
  ref: 'GatewayCapabilitySummaries',
})

export type GatewayCapabilitySummaries = Static<typeof GatewayCapabilitySummariesSchema>

export const DescribeGatewayResponseSchema = Type.Object(
  {
    gatewayId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the gateway device.' }),
    ]),
    gatewayName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the gateway.' }),
    ]),
    gatewayArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the gateway, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:gateway/${GatewayId}</code> </p>',
      }),
    ]),
    gatewayPlatform: Type.Optional(
      Type.Intersect([GatewayPlatformSchema, Type.Any({ description: "The gateway's platform." })]),
    ),
    gatewayCapabilitySummaries: Type.Intersect([
      GatewayCapabilitySummariesSchema,
      Type.Any({
        description:
          'A list of gateway capability summaries that each contain a namespace and status. Each gateway capability defines data sources for the gateway. To retrieve a capability configuration\'s definition, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeGatewayCapabilityConfiguration.html">DescribeGatewayCapabilityConfiguration</a>.',
      }),
    ]),
    creationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the gateway was created, in Unix epoch time.' }),
    ]),
    lastUpdateDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the gateway was last updated, in Unix epoch time.' }),
    ]),
  },
  { ref: 'DescribeGatewayResponse' },
)

export type DescribeGatewayResponse = Static<typeof DescribeGatewayResponseSchema>

export const CapabilityConfigurationSchema = Type.String({
  ref: 'CapabilityConfiguration',
  minLength: 1,
  maxLength: 104857600,
})

export type CapabilityConfiguration = Static<typeof CapabilityConfigurationSchema>

export const DescribeGatewayCapabilityConfigurationResponseSchema = Type.Object(
  {
    gatewayId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the gateway that defines the capability configuration.' }),
    ]),
    capabilityNamespace: Type.Intersect([
      CapabilityNamespaceSchema,
      Type.Any({ description: 'The namespace of the gateway capability.' }),
    ]),
    capabilityConfiguration: Type.Intersect([
      CapabilityConfigurationSchema,
      Type.Any({
        description:
          'The JSON document that defines the gateway capability\'s configuration. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
    ]),
    capabilitySyncStatus: Type.Intersect([
      CapabilitySyncStatusSchema,
      Type.Any({
        description:
          "<p>The synchronization status of the capability configuration. The sync status can be one of the following:</p> <ul> <li> <p> <code>IN_SYNC</code> – The gateway is running the capability configuration.</p> </li> <li> <p> <code>OUT_OF_SYNC</code> – The gateway hasn't received the capability configuration.</p> </li> <li> <p> <code>SYNC_FAILED</code> – The gateway rejected the capability configuration.</p> </li> </ul>",
      }),
    ]),
  },
  { ref: 'DescribeGatewayCapabilityConfigurationResponse' },
)

export type DescribeGatewayCapabilityConfigurationResponse = Static<
  typeof DescribeGatewayCapabilityConfigurationResponseSchema
>

export const LoggingLevelSchema = Type.Union(
  [Type.Literal('ERROR'), Type.Literal('INFO'), Type.Literal('OFF')],
  { ref: 'LoggingLevel' },
)

export type LoggingLevel = Static<typeof LoggingLevelSchema>

export const LoggingOptionsSchema = Type.Object(
  {
    level: Type.Intersect([
      LoggingLevelSchema,
      Type.Any({ description: 'The IoT SiteWise logging verbosity level.' }),
    ]),
  },
  { ref: 'LoggingOptions', description: 'Contains logging options.' },
)

export type LoggingOptions = Static<typeof LoggingOptionsSchema>

export const DescribeLoggingOptionsResponseSchema = Type.Object(
  {
    loggingOptions: Type.Intersect([
      LoggingOptionsSchema,
      Type.Any({ description: 'The current logging options.' }),
    ]),
  },
  { ref: 'DescribeLoggingOptionsResponse' },
)

export type DescribeLoggingOptionsResponse = Static<typeof DescribeLoggingOptionsResponseSchema>

export const PortalClientIdSchema = Type.String({
  ref: 'PortalClientId',
  pattern: '^[!-~]*',
  minLength: 1,
  maxLength: 256,
})

export type PortalClientId = Static<typeof PortalClientIdSchema>

export const EmailSchema = Type.String({
  ref: 'Email',
  pattern: '[^@]+@[^@]+',
  minLength: 1,
  maxLength: 255,
})

export type Email = Static<typeof EmailSchema>

export const ImageLocationSchema = Type.Object(
  {
    id: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the image.' })]),
    url: Type.Intersect([
      UrlSchema,
      Type.Any({
        description:
          'The URL where the image is available. The URL is valid for 15 minutes so that you can view and download the image',
      }),
    ]),
  },
  {
    ref: 'ImageLocation',
    description: 'Contains an image that is uploaded to IoT SiteWise and available at a URL.',
  },
)

export type ImageLocation = Static<typeof ImageLocationSchema>

export const AuthModeSchema = Type.Union([Type.Literal('IAM'), Type.Literal('SSO')], {
  ref: 'AuthMode',
})

export type AuthMode = Static<typeof AuthModeSchema>

export const AlarmsSchema = Type.Object(
  {
    alarmRoleArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows the alarm to perform actions and access Amazon Web Services resources and services, such as IoT Events.',
      }),
    ]),
    notificationLambdaArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function that manages alarm notifications. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">Managing alarm notifications</a> in the <i>IoT Events Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Alarms',
    description:
      'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
  },
)

export type Alarms = Static<typeof AlarmsSchema>

export const DescribePortalResponseSchema = Type.Object(
  {
    portalId: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the portal.' })]),
    portalArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the portal, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:portal/${PortalId}</code> </p>',
      }),
    ]),
    portalName: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the portal.' })]),
    portalDescription: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: "The portal's description." })]),
    ),
    portalClientId: Type.Intersect([
      PortalClientIdSchema,
      Type.Any({
        description:
          'The IAM Identity Center application generated client ID (used with IAM Identity Center APIs). IoT SiteWise includes <code>portalClientId</code> for only portals that use IAM Identity Center to authenticate users.',
      }),
    ]),
    portalStartUrl: Type.Intersect([
      UrlSchema,
      Type.Any({
        description:
          'The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use IAM Identity Center for authentication. For portals that use IAM for authentication, you must use the IoT SiteWise console to get a URL that you can use to access the portal.',
      }),
    ]),
    portalContactEmail: Type.Intersect([
      EmailSchema,
      Type.Any({ description: "The Amazon Web Services administrator's contact email address." }),
    ]),
    portalStatus: Type.Intersect([
      PortalStatusSchema,
      Type.Any({
        description:
          'The current status of the portal, which contains a state and any error message.',
      }),
    ]),
    portalCreationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the portal was created, in Unix epoch time.' }),
    ]),
    portalLastUpdateDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the portal was last updated, in Unix epoch time.' }),
    ]),
    portalLogoImageLocation: Type.Optional(
      Type.Intersect([
        ImageLocationSchema,
        Type.Any({ description: "The portal's logo image, which is available at a URL." }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
    portalAuthMode: Type.Optional(
      Type.Intersect([
        AuthModeSchema,
        Type.Any({ description: 'The service to use to authenticate users to the portal.' }),
      ]),
    ),
    notificationSenderEmail: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({ description: 'The email address that sends alarm notifications.' }),
      ]),
    ),
    alarms: Type.Optional(
      Type.Intersect([
        AlarmsSchema,
        Type.Any({
          description:
            'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal.',
        }),
      ]),
    ),
  },
  { ref: 'DescribePortalResponse' },
)

export type DescribePortalResponse = Static<typeof DescribePortalResponseSchema>

export const DescribeProjectResponseSchema = Type.Object(
  {
    projectId: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the project.' })]),
    projectArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the project, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:project/${ProjectId}</code> </p>',
      }),
    ]),
    projectName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the project.' }),
    ]),
    portalId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the portal that the project is in.' }),
    ]),
    projectDescription: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: "The project's description." })]),
    ),
    projectCreationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the project was created, in Unix epoch time.' }),
    ]),
    projectLastUpdateDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the project was last updated, in Unix epoch time.' }),
    ]),
  },
  { ref: 'DescribeProjectResponse' },
)

export type DescribeProjectResponse = Static<typeof DescribeProjectResponseSchema>

export const StorageTypeSchema = Type.Union(
  [Type.Literal('SITEWISE_DEFAULT_STORAGE'), Type.Literal('MULTI_LAYER_STORAGE')],
  { ref: 'StorageType' },
)

export type StorageType = Static<typeof StorageTypeSchema>

export const CustomerManagedS3StorageSchema = Type.Object(
  {
    s3ResourceArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Amazon S3 object. For more information about how to find the ARN for an Amazon S3 object, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-arn-format.html">Amazon S3 resources</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
      }),
    ]),
    roleArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Identity and Access Management role that allows IoT SiteWise to send data to Amazon S3.',
      }),
    ]),
  },
  {
    ref: 'CustomerManagedS3Storage',
    description: 'Contains information about a customer managed Amazon S3 bucket.',
  },
)

export type CustomerManagedS3Storage = Static<typeof CustomerManagedS3StorageSchema>

export const MultiLayerStorageSchema = Type.Object(
  {
    customerManagedS3Storage: Type.Intersect([
      CustomerManagedS3StorageSchema,
      Type.Any({ description: 'Contains information about a customer managed Amazon S3 bucket.' }),
    ]),
  },
  { ref: 'MultiLayerStorage', description: 'Contains information about the storage destination.' },
)

export type MultiLayerStorage = Static<typeof MultiLayerStorageSchema>

export const DisassociatedDataStorageStateSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'DisassociatedDataStorageState' },
)

export type DisassociatedDataStorageState = Static<typeof DisassociatedDataStorageStateSchema>

export const NumberOfDaysSchema = Type.Integer({ ref: 'NumberOfDays', minimum: 30 })

export type NumberOfDays = Static<typeof NumberOfDaysSchema>

export const UnlimitedSchema = Type.Boolean({ ref: 'Unlimited' })

export type Unlimited = Static<typeof UnlimitedSchema>

export const RetentionPeriodSchema = Type.Object(
  {
    numberOfDays: Type.Optional(
      Type.Intersect([
        NumberOfDaysSchema,
        Type.Any({
          description:
            '<p>The number of days that your data is kept.</p> <note> <p>If you specified a value for this parameter, the <code>unlimited</code> parameter must be <code>false</code>.</p> </note>',
        }),
      ]),
    ),
    unlimited: Type.Optional(
      Type.Intersect([
        UnlimitedSchema,
        Type.Any({
          description:
            '<p>If true, your data is kept indefinitely.</p> <note> <p>If configured to <code>true</code>, you must not specify a value for the <code>numberOfDays</code> parameter.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'RetentionPeriod',
    description:
      'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
  },
)

export type RetentionPeriod = Static<typeof RetentionPeriodSchema>

export const DescribeStorageConfigurationResponseSchema = Type.Object(
  {
    storageType: Type.Intersect([
      StorageTypeSchema,
      Type.Any({
        description:
          '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
      }),
    ]),
    multiLayerStorage: Type.Optional(
      Type.Intersect([
        MultiLayerStorageSchema,
        Type.Any({ description: 'Contains information about the storage destination.' }),
      ]),
    ),
    disassociatedDataStorage: Type.Optional(
      Type.Intersect([
        DisassociatedDataStorageStateSchema,
        Type.Any({
          description:
            "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
        }),
      ]),
    ),
    retentionPeriod: Type.Optional(
      Type.Intersect([
        RetentionPeriodSchema,
        Type.Any({
          description:
            'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
        }),
      ]),
    ),
    configurationStatus: ConfigurationStatusSchema,
    lastUpdateDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date the storage configuration was last updated, in Unix epoch time.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeStorageConfigurationResponse' },
)

export type DescribeStorageConfigurationResponse = Static<
  typeof DescribeStorageConfigurationResponseSchema
>

export const TimeSeriesIdSchema = Type.String({ ref: 'TimeSeriesId', minLength: 36, maxLength: 73 })

export type TimeSeriesId = Static<typeof TimeSeriesIdSchema>

export const DescribeTimeSeriesResponseSchema = Type.Object(
  {
    assetId: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({ description: 'The ID of the asset in which the asset property was created.' }),
      ]),
    ),
    propertyId: Type.Optional(
      Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the asset property.' })]),
    ),
    alias: Type.Optional(
      Type.Intersect([
        PropertyAliasSchema,
        Type.Any({ description: 'The alias that identifies the time series.' }),
      ]),
    ),
    timeSeriesId: Type.Intersect([
      TimeSeriesIdSchema,
      Type.Any({ description: 'The ID of the time series.' }),
    ]),
    dataType: Type.Intersect([
      PropertyDataTypeSchema,
      Type.Any({
        description:
          '<p>The data type of the time series.</p> <p>If you specify <code>STRUCT</code>, you must also specify <code>dataTypeSpec</code> to identify the type of the structure for this time series.</p>',
      }),
    ]),
    dataTypeSpec: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            '<p>The data type of the structure for this time series. This parameter is required for time series that have the <code>STRUCT</code> data type.</p> <p>The options for this parameter depend on the type of the composite model in which you created the asset property that is associated with your time series. Use <code>AWS/ALARM_STATE</code> for alarm state in alarm composite models.</p>',
        }),
      ]),
    ),
    timeSeriesCreationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date that the time series was created, in Unix epoch time.' }),
    ]),
    timeSeriesLastUpdateDate: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The date that the time series was last updated, in Unix epoch time.',
      }),
    ]),
    timeSeriesArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the time series, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:time-series/${TimeSeriesId}</code> </p>',
      }),
    ]),
  },
  { ref: 'DescribeTimeSeriesResponse' },
)

export type DescribeTimeSeriesResponse = Static<typeof DescribeTimeSeriesResponseSchema>

export const GetAssetPropertyAggregatesResponseSchema = Type.Object(
  {
    aggregatedValues: Type.Intersect([
      AggregatedValuesSchema,
      Type.Any({ description: 'The requested aggregated values.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'GetAssetPropertyAggregatesResponse' },
)

export type GetAssetPropertyAggregatesResponse = Static<
  typeof GetAssetPropertyAggregatesResponseSchema
>

export const GetAssetPropertyValueResponseSchema = Type.Object(
  {
    propertyValue: Type.Optional(
      Type.Intersect([
        AssetPropertyValueSchema,
        Type.Any({ description: 'The current asset property value.' }),
      ]),
    ),
  },
  { ref: 'GetAssetPropertyValueResponse' },
)

export type GetAssetPropertyValueResponse = Static<typeof GetAssetPropertyValueResponseSchema>

export const GetAssetPropertyValueHistoryResponseSchema = Type.Object(
  {
    assetPropertyValueHistory: Type.Intersect([
      AssetPropertyValueHistorySchema,
      Type.Any({ description: "The asset property's value history." }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'GetAssetPropertyValueHistoryResponse' },
)

export type GetAssetPropertyValueHistoryResponse = Static<
  typeof GetAssetPropertyValueHistoryResponseSchema
>

export const InterpolatedAssetPropertyValueSchema = Type.Object(
  { timestamp: TimeInNanosSchema, value: VariantSchema },
  {
    ref: 'InterpolatedAssetPropertyValue',
    description: 'Contains information about an interpolated asset property value.',
  },
)

export type InterpolatedAssetPropertyValue = Static<typeof InterpolatedAssetPropertyValueSchema>

export const InterpolatedAssetPropertyValuesSchema = Type.Array(
  InterpolatedAssetPropertyValueSchema,
  { ref: 'InterpolatedAssetPropertyValues' },
)

export type InterpolatedAssetPropertyValues = Static<typeof InterpolatedAssetPropertyValuesSchema>

export const GetInterpolatedAssetPropertyValuesResponseSchema = Type.Object(
  {
    interpolatedAssetPropertyValues: Type.Intersect([
      InterpolatedAssetPropertyValuesSchema,
      Type.Any({ description: 'The requested interpolated values.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'GetInterpolatedAssetPropertyValuesResponse' },
)

export type GetInterpolatedAssetPropertyValuesResponse = Static<
  typeof GetInterpolatedAssetPropertyValuesResponseSchema
>

export const AccessPolicySummarySchema = Type.Object(
  {
    id: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the access policy.' })]),
    identity: Type.Intersect([
      IdentitySchema,
      Type.Any({
        description:
          'The identity (an IAM Identity Center user, an IAM Identity Center group, or an IAM user).',
      }),
    ]),
    resource: Type.Intersect([
      ResourceSchema,
      Type.Any({ description: 'The IoT SiteWise Monitor resource (a portal or project).' }),
    ]),
    permission: Type.Intersect([
      PermissionSchema,
      Type.Any({
        description:
          'The permissions for the access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      }),
    ]),
    creationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date the access policy was created, in Unix epoch time.' }),
      ]),
    ),
    lastUpdateDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date the access policy was last updated, in Unix epoch time.',
        }),
      ]),
    ),
  },
  {
    ref: 'AccessPolicySummary',
    description:
      "Contains an access policy that defines an identity's access to an IoT SiteWise Monitor resource.",
  },
)

export type AccessPolicySummary = Static<typeof AccessPolicySummarySchema>

export const AccessPolicySummariesSchema = Type.Array(AccessPolicySummarySchema, {
  ref: 'AccessPolicySummaries',
})

export type AccessPolicySummaries = Static<typeof AccessPolicySummariesSchema>

export const ListAccessPoliciesResponseSchema = Type.Object(
  {
    accessPolicySummaries: Type.Intersect([
      AccessPolicySummariesSchema,
      Type.Any({ description: 'A list that summarizes each access policy.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAccessPoliciesResponse' },
)

export type ListAccessPoliciesResponse = Static<typeof ListAccessPoliciesResponseSchema>

export const AssetModelPropertySummarySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the property.' })]),
    ),
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the property.' })]),
    dataType: Type.Intersect([
      PropertyDataTypeSchema,
      Type.Any({ description: 'The data type of the property.' }),
    ]),
    dataTypeSpec: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'The data type of the structure for this property. This parameter exists on properties that have the <code>STRUCT</code> data type.',
        }),
      ]),
    ),
    unit: Type.Optional(
      Type.Intersect([
        PropertyUnitSchema,
        Type.Any({
          description:
            'The unit (such as <code>Newtons</code> or <code>RPM</code>) of the property.',
        }),
      ]),
    ),
    type: PropertyTypeSchema,
    assetModelCompositeModelId: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({
          description: ' The ID of the composite model that contains the asset model property. ',
        }),
      ]),
    ),
  },
  {
    ref: 'AssetModelPropertySummary',
    description: 'Contains a summary of a property associated with a model.',
  },
)

export type AssetModelPropertySummary = Static<typeof AssetModelPropertySummarySchema>

export const AssetModelPropertySummariesSchema = Type.Array(AssetModelPropertySummarySchema, {
  ref: 'AssetModelPropertySummaries',
})

export type AssetModelPropertySummaries = Static<typeof AssetModelPropertySummariesSchema>

export const ListAssetModelPropertiesResponseSchema = Type.Object(
  {
    assetModelPropertySummaries: Type.Intersect([
      AssetModelPropertySummariesSchema,
      Type.Any({
        description:
          'A list that summarizes the properties associated with the specified asset model.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAssetModelPropertiesResponse' },
)

export type ListAssetModelPropertiesResponse = Static<typeof ListAssetModelPropertiesResponseSchema>

export const AssetModelSummarySchema = Type.Object(
  {
    id: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the asset model (used with IoT SiteWise APIs).' }),
    ]),
    arn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset model, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}</code> </p>',
      }),
    ]),
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the asset model.' })]),
    description: Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'The asset model description.' }),
    ]),
    creationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the asset model was created, in Unix epoch time.' }),
    ]),
    lastUpdateDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the asset model was last updated, in Unix epoch time.' }),
    ]),
    status: Type.Intersect([
      AssetModelStatusSchema,
      Type.Any({ description: 'The current status of the asset model.' }),
    ]),
  },
  { ref: 'AssetModelSummary', description: 'Contains a summary of an asset model.' },
)

export type AssetModelSummary = Static<typeof AssetModelSummarySchema>

export const AssetModelSummariesSchema = Type.Array(AssetModelSummarySchema, {
  ref: 'AssetModelSummaries',
})

export type AssetModelSummaries = Static<typeof AssetModelSummariesSchema>

export const ListAssetModelsResponseSchema = Type.Object(
  {
    assetModelSummaries: Type.Intersect([
      AssetModelSummariesSchema,
      Type.Any({ description: 'A list that summarizes each asset model.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAssetModelsResponse' },
)

export type ListAssetModelsResponse = Static<typeof ListAssetModelsResponseSchema>

export const AssetPropertySummarySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the property.' })]),
    ),
    alias: Type.Optional(
      Type.Intersect([
        PropertyAliasSchema,
        Type.Any({
          description:
            'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
    unit: Type.Optional(
      Type.Intersect([
        PropertyUnitSchema,
        Type.Any({
          description: ' The unit of measure (such as Newtons or RPM) of the asset property. ',
        }),
      ]),
    ),
    notification: Type.Optional(PropertyNotificationSchema),
    assetCompositeModelId: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({
          description: ' The ID of the composite model that contains the asset property. ',
        }),
      ]),
    ),
  },
  {
    ref: 'AssetPropertySummary',
    description: 'Contains a summary of a property associated with an asset.',
  },
)

export type AssetPropertySummary = Static<typeof AssetPropertySummarySchema>

export const AssetPropertySummariesSchema = Type.Array(AssetPropertySummarySchema, {
  ref: 'AssetPropertySummaries',
})

export type AssetPropertySummaries = Static<typeof AssetPropertySummariesSchema>

export const ListAssetPropertiesResponseSchema = Type.Object(
  {
    assetPropertySummaries: Type.Intersect([
      AssetPropertySummariesSchema,
      Type.Any({
        description: 'A list that summarizes the properties associated with the specified asset.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAssetPropertiesResponse' },
)

export type ListAssetPropertiesResponse = Static<typeof ListAssetPropertiesResponseSchema>

export const AssetHierarchyInfoSchema = Type.Object(
  {
    parentAssetId: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({ description: 'The ID of the parent asset in this asset relationship.' }),
      ]),
    ),
    childAssetId: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({ description: 'The ID of the child asset in this asset relationship.' }),
      ]),
    ),
  },
  {
    ref: 'AssetHierarchyInfo',
    description:
      'Contains information about a parent asset and a child asset that are related through an asset hierarchy.',
  },
)

export type AssetHierarchyInfo = Static<typeof AssetHierarchyInfoSchema>

export const AssetRelationshipTypeSchema = Type.Literal('HIERARCHY', {
  ref: 'AssetRelationshipType',
})

export type AssetRelationshipType = Static<typeof AssetRelationshipTypeSchema>

export const AssetRelationshipSummarySchema = Type.Object(
  {
    hierarchyInfo: Type.Optional(
      Type.Intersect([
        AssetHierarchyInfoSchema,
        Type.Any({
          description:
            '<p>The assets that are related through an asset hierarchy.</p> <p>This object is present if the <code>relationshipType</code> is <code>HIERARCHY</code>.</p>',
        }),
      ]),
    ),
    relationshipType: Type.Intersect([
      AssetRelationshipTypeSchema,
      Type.Any({
        description:
          '<p>The relationship type of the assets in this relationship. This value is one of the following:</p> <ul> <li> <p> <code>HIERARCHY</code> – The assets are related through an asset hierarchy. If you specify this relationship type, this asset relationship includes the <code>hierarchyInfo</code> object.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'AssetRelationshipSummary',
    description: 'Contains information about assets that are related to one another.',
  },
)

export type AssetRelationshipSummary = Static<typeof AssetRelationshipSummarySchema>

export const AssetRelationshipSummariesSchema = Type.Array(AssetRelationshipSummarySchema, {
  ref: 'AssetRelationshipSummaries',
})

export type AssetRelationshipSummaries = Static<typeof AssetRelationshipSummariesSchema>

export const ListAssetRelationshipsResponseSchema = Type.Object(
  {
    assetRelationshipSummaries: Type.Intersect([
      AssetRelationshipSummariesSchema,
      Type.Any({ description: 'A list that summarizes each asset relationship.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAssetRelationshipsResponse' },
)

export type ListAssetRelationshipsResponse = Static<typeof ListAssetRelationshipsResponseSchema>

export const AssetSummarySchema = Type.Object(
  {
    id: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the asset.' })]),
    arn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
      }),
    ]),
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the asset.' })]),
    assetModelId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the asset model used to create this asset.' }),
    ]),
    creationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the asset was created, in Unix epoch time.' }),
    ]),
    lastUpdateDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the asset was last updated, in Unix epoch time.' }),
    ]),
    status: Type.Intersect([
      AssetStatusSchema,
      Type.Any({ description: 'The current status of the asset.' }),
    ]),
    hierarchies: Type.Intersect([
      AssetHierarchiesSchema,
      Type.Any({
        description:
          'A list of asset hierarchies that each contain a <code>hierarchyId</code>. A hierarchy specifies allowed parent/child asset relationships.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description for the asset.' }),
      ]),
    ),
  },
  { ref: 'AssetSummary', description: 'Contains a summary of an asset.' },
)

export type AssetSummary = Static<typeof AssetSummarySchema>

export const AssetSummariesSchema = Type.Array(AssetSummarySchema, { ref: 'AssetSummaries' })

export type AssetSummaries = Static<typeof AssetSummariesSchema>

export const ListAssetsResponseSchema = Type.Object(
  {
    assetSummaries: Type.Intersect([
      AssetSummariesSchema,
      Type.Any({ description: 'A list that summarizes each asset.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAssetsResponse' },
)

export type ListAssetsResponse = Static<typeof ListAssetsResponseSchema>

export const AssociatedAssetsSummarySchema = Type.Object(
  {
    id: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the asset.' })]),
    arn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
      }),
    ]),
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the asset.' })]),
    assetModelId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the asset model used to create the asset.' }),
    ]),
    creationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the asset was created, in Unix epoch time.' }),
    ]),
    lastUpdateDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the asset was last updated, in Unix epoch time.' }),
    ]),
    status: Type.Intersect([
      AssetStatusSchema,
      Type.Any({ description: 'The current status of the asset.' }),
    ]),
    hierarchies: Type.Intersect([
      AssetHierarchiesSchema,
      Type.Any({
        description:
          'A list of asset hierarchies that each contain a <code>hierarchyId</code>. A hierarchy specifies allowed parent/child asset relationships.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description for the asset.' }),
      ]),
    ),
  },
  { ref: 'AssociatedAssetsSummary', description: 'Contains a summary of an associated asset.' },
)

export type AssociatedAssetsSummary = Static<typeof AssociatedAssetsSummarySchema>

export const AssociatedAssetsSummariesSchema = Type.Array(AssociatedAssetsSummarySchema, {
  ref: 'AssociatedAssetsSummaries',
})

export type AssociatedAssetsSummaries = Static<typeof AssociatedAssetsSummariesSchema>

export const ListAssociatedAssetsResponseSchema = Type.Object(
  {
    assetSummaries: Type.Intersect([
      AssociatedAssetsSummariesSchema,
      Type.Any({ description: 'A list that summarizes the associated assets.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAssociatedAssetsResponse' },
)

export type ListAssociatedAssetsResponse = Static<typeof ListAssociatedAssetsResponseSchema>

export const JobSummarySchema = Type.Object(
  {
    id: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the job.' })]),
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The unique name that helps identify the job request.' }),
    ]),
    status: Type.Intersect([
      JobStatusSchema,
      Type.Any({
        description:
          "<p>The status of the bulk import job can be one of following values.</p> <ul> <li> <p> <code>PENDING</code> – IoT SiteWise is waiting for the current bulk import job to finish.</p> </li> <li> <p> <code>CANCELLED</code> – The bulk import job has been canceled.</p> </li> <li> <p> <code>RUNNING</code> – IoT SiteWise is processing your request to import your data from Amazon S3.</p> </li> <li> <p> <code>COMPLETED</code> – IoT SiteWise successfully completed your request to import data from Amazon S3.</p> </li> <li> <p> <code>FAILED</code> – IoT SiteWise couldn't process your request to import data from Amazon S3. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> <li> <p> <code>COMPLETED_WITH_FAILURES</code> – IoT SiteWise completed your request to import data from Amazon S3 with errors. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> </ul>",
      }),
    ]),
  },
  { ref: 'JobSummary', description: 'Contains a job summary information.' },
)

export type JobSummary = Static<typeof JobSummarySchema>

export const JobSummariesSchema = Type.Array(JobSummarySchema, { ref: 'JobSummaries' })

export type JobSummaries = Static<typeof JobSummariesSchema>

export const ListBulkImportJobsResponseSchema = Type.Object(
  {
    jobSummaries: Type.Intersect([
      JobSummariesSchema,
      Type.Any({ description: 'One or more job summaries to list.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListBulkImportJobsResponse' },
)

export type ListBulkImportJobsResponse = Static<typeof ListBulkImportJobsResponseSchema>

export const DashboardSummarySchema = Type.Object(
  {
    id: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the dashboard.' })]),
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the dashboard' })]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: "The dashboard's description." }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date the dashboard was created, in Unix epoch time.' }),
      ]),
    ),
    lastUpdateDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date the dashboard was last updated, in Unix epoch time.' }),
      ]),
    ),
  },
  { ref: 'DashboardSummary', description: 'Contains a dashboard summary.' },
)

export type DashboardSummary = Static<typeof DashboardSummarySchema>

export const DashboardSummariesSchema = Type.Array(DashboardSummarySchema, {
  ref: 'DashboardSummaries',
})

export type DashboardSummaries = Static<typeof DashboardSummariesSchema>

export const ListDashboardsResponseSchema = Type.Object(
  {
    dashboardSummaries: Type.Intersect([
      DashboardSummariesSchema,
      Type.Any({ description: 'A list that summarizes each dashboard in the project.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDashboardsResponse' },
)

export type ListDashboardsResponse = Static<typeof ListDashboardsResponseSchema>

export const GatewaySummarySchema = Type.Object(
  {
    gatewayId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the gateway device.' }),
    ]),
    gatewayName: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the asset.' })]),
    gatewayPlatform: Type.Optional(GatewayPlatformSchema),
    gatewayCapabilitySummaries: Type.Optional(
      Type.Intersect([
        GatewayCapabilitySummariesSchema,
        Type.Any({
          description:
            'A list of gateway capability summaries that each contain a namespace and status. Each gateway capability defines data sources for the gateway. To retrieve a capability configuration\'s definition, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeGatewayCapabilityConfiguration.html">DescribeGatewayCapabilityConfiguration</a>.',
        }),
      ]),
    ),
    creationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the gateway was created, in Unix epoch time.' }),
    ]),
    lastUpdateDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date the gateway was last updated, in Unix epoch time.' }),
    ]),
  },
  { ref: 'GatewaySummary', description: 'Contains a summary of a gateway.' },
)

export type GatewaySummary = Static<typeof GatewaySummarySchema>

export const GatewaySummariesSchema = Type.Array(GatewaySummarySchema, { ref: 'GatewaySummaries' })

export type GatewaySummaries = Static<typeof GatewaySummariesSchema>

export const ListGatewaysResponseSchema = Type.Object(
  {
    gatewaySummaries: Type.Intersect([
      GatewaySummariesSchema,
      Type.Any({ description: 'A list that summarizes each gateway.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListGatewaysResponse' },
)

export type ListGatewaysResponse = Static<typeof ListGatewaysResponseSchema>

export const PortalSummarySchema = Type.Object(
  {
    id: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the portal.' })]),
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the portal.' })]),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: "The portal's description." })]),
    ),
    startUrl: Type.Intersect([
      UrlSchema,
      Type.Any({
        description:
          'The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use IAM Identity Center for authentication. For portals that use IAM for authentication, you must use the IoT SiteWise console to get a URL that you can use to access the portal.',
      }),
    ]),
    creationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date the portal was created, in Unix epoch time.' }),
      ]),
    ),
    lastUpdateDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date the portal was last updated, in Unix epoch time.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
    status: PortalStatusSchema,
  },
  { ref: 'PortalSummary', description: 'Contains a portal summary.' },
)

export type PortalSummary = Static<typeof PortalSummarySchema>

export const PortalSummariesSchema = Type.Array(PortalSummarySchema, { ref: 'PortalSummaries' })

export type PortalSummaries = Static<typeof PortalSummariesSchema>

export const ListPortalsResponseSchema = Type.Object(
  {
    portalSummaries: Type.Optional(
      Type.Intersect([
        PortalSummariesSchema,
        Type.Any({ description: 'A list that summarizes each portal.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPortalsResponse' },
)

export type ListPortalsResponse = Static<typeof ListPortalsResponseSchema>

export const AssetIDsSchema = Type.Array(IDSchema, { ref: 'AssetIDs' })

export type AssetIDs = Static<typeof AssetIDsSchema>

export const ListProjectAssetsResponseSchema = Type.Object(
  {
    assetIds: Type.Intersect([
      AssetIDsSchema,
      Type.Any({
        description: 'A list that contains the IDs of each asset associated with the project.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListProjectAssetsResponse' },
)

export type ListProjectAssetsResponse = Static<typeof ListProjectAssetsResponseSchema>

export const ProjectSummarySchema = Type.Object(
  {
    id: Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the project.' })]),
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the project.' })]),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: "The project's description." })]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date the project was created, in Unix epoch time.' }),
      ]),
    ),
    lastUpdateDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date the project was last updated, in Unix epoch time.' }),
      ]),
    ),
  },
  { ref: 'ProjectSummary', description: 'Contains project summary information.' },
)

export type ProjectSummary = Static<typeof ProjectSummarySchema>

export const ProjectSummariesSchema = Type.Array(ProjectSummarySchema, { ref: 'ProjectSummaries' })

export type ProjectSummaries = Static<typeof ProjectSummariesSchema>

export const ListProjectsResponseSchema = Type.Object(
  {
    projectSummaries: Type.Intersect([
      ProjectSummariesSchema,
      Type.Any({ description: 'A list that summarizes each project in the portal.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListProjectsResponse' },
)

export type ListProjectsResponse = Static<typeof ListProjectsResponseSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const UnauthorizedExceptionSchema = Type.Any({ ref: 'UnauthorizedException' })

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const TimeSeriesSummarySchema = Type.Object(
  {
    assetId: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({ description: 'The ID of the asset in which the asset property was created.' }),
      ]),
    ),
    propertyId: Type.Optional(
      Type.Intersect([IDSchema, Type.Any({ description: 'The ID of the asset property.' })]),
    ),
    alias: Type.Optional(
      Type.Intersect([
        PropertyAliasSchema,
        Type.Any({ description: 'The alias that identifies the time series.' }),
      ]),
    ),
    timeSeriesId: Type.Intersect([
      TimeSeriesIdSchema,
      Type.Any({ description: 'The ID of the time series.' }),
    ]),
    dataType: Type.Intersect([
      PropertyDataTypeSchema,
      Type.Any({
        description:
          '<p>The data type of the time series.</p> <p>If you specify <code>STRUCT</code>, you must also specify <code>dataTypeSpec</code> to identify the type of the structure for this time series.</p>',
      }),
    ]),
    dataTypeSpec: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            '<p>The data type of the structure for this time series. This parameter is required for time series that have the <code>STRUCT</code> data type.</p> <p>The options for this parameter depend on the type of the composite model in which you created the asset property that is associated with your time series. Use <code>AWS/ALARM_STATE</code> for alarm state in alarm composite models.</p>',
        }),
      ]),
    ),
    timeSeriesCreationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date that the time series was created, in Unix epoch time.' }),
    ]),
    timeSeriesLastUpdateDate: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The date that the time series was last updated, in Unix epoch time.',
      }),
    ]),
    timeSeriesArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the time series, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:time-series/${TimeSeriesId}</code> </p>',
      }),
    ]),
  },
  { ref: 'TimeSeriesSummary', description: 'Contains a summary of a time series (data stream).' },
)

export type TimeSeriesSummary = Static<typeof TimeSeriesSummarySchema>

export const TimeSeriesSummariesSchema = Type.Array(TimeSeriesSummarySchema, {
  ref: 'TimeSeriesSummaries',
})

export type TimeSeriesSummaries = Static<typeof TimeSeriesSummariesSchema>

export const ListTimeSeriesResponseSchema = Type.Object(
  {
    TimeSeriesSummaries: Type.Intersect([
      TimeSeriesSummariesSchema,
      Type.Any({ description: 'One or more time series summaries to list.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListTimeSeriesResponse' },
)

export type ListTimeSeriesResponse = Static<typeof ListTimeSeriesResponseSchema>

export const PutDefaultEncryptionConfigurationResponseSchema = Type.Object(
  {
    encryptionType: Type.Intersect([
      EncryptionTypeSchema,
      Type.Any({ description: 'The type of encryption used for the encryption configuration.' }),
    ]),
    kmsKeyArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The Key ARN of the KMS key used for KMS encryption if you use <code>KMS_BASED_ENCRYPTION</code>.',
        }),
      ]),
    ),
    configurationStatus: Type.Intersect([
      ConfigurationStatusSchema,
      Type.Any({
        description:
          'The status of the account configuration. This contains the <code>ConfigurationState</code>. If there is an error, it also contains the <code>ErrorDetails</code>.',
      }),
    ]),
  },
  { ref: 'PutDefaultEncryptionConfigurationResponse' },
)

export type PutDefaultEncryptionConfigurationResponse = Static<
  typeof PutDefaultEncryptionConfigurationResponseSchema
>

export const PutLoggingOptionsResponseSchema = Type.Object({}, { ref: 'PutLoggingOptionsResponse' })

export type PutLoggingOptionsResponse = Static<typeof PutLoggingOptionsResponseSchema>

export const PutStorageConfigurationResponseSchema = Type.Object(
  {
    storageType: Type.Intersect([
      StorageTypeSchema,
      Type.Any({
        description:
          '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
      }),
    ]),
    multiLayerStorage: Type.Optional(
      Type.Intersect([
        MultiLayerStorageSchema,
        Type.Any({ description: 'Contains information about the storage destination.' }),
      ]),
    ),
    disassociatedDataStorage: Type.Optional(
      Type.Intersect([
        DisassociatedDataStorageStateSchema,
        Type.Any({
          description:
            "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
        }),
      ]),
    ),
    retentionPeriod: Type.Optional(RetentionPeriodSchema),
    configurationStatus: ConfigurationStatusSchema,
  },
  { ref: 'PutStorageConfigurationResponse' },
)

export type PutStorageConfigurationResponse = Static<typeof PutStorageConfigurationResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const UpdateAccessPolicyResponseSchema = Type.Object(
  {},
  { ref: 'UpdateAccessPolicyResponse' },
)

export type UpdateAccessPolicyResponse = Static<typeof UpdateAccessPolicyResponseSchema>

export const UpdateAssetResponseSchema = Type.Object(
  {
    assetStatus: Type.Intersect([
      AssetStatusSchema,
      Type.Any({
        description:
          'The status of the asset, which contains a state (<code>UPDATING</code> after successfully calling this operation) and any error message.',
      }),
    ]),
  },
  { ref: 'UpdateAssetResponse' },
)

export type UpdateAssetResponse = Static<typeof UpdateAssetResponseSchema>

export const UpdateAssetModelResponseSchema = Type.Object(
  {
    assetModelStatus: Type.Intersect([
      AssetModelStatusSchema,
      Type.Any({
        description:
          'The status of the asset model, which contains a state (<code>UPDATING</code> after successfully calling this operation) and any error message.',
      }),
    ]),
  },
  { ref: 'UpdateAssetModelResponse' },
)

export type UpdateAssetModelResponse = Static<typeof UpdateAssetModelResponseSchema>

export const UpdateDashboardResponseSchema = Type.Object({}, { ref: 'UpdateDashboardResponse' })

export type UpdateDashboardResponse = Static<typeof UpdateDashboardResponseSchema>

export const UpdateGatewayCapabilityConfigurationResponseSchema = Type.Object(
  {
    capabilityNamespace: Type.Intersect([
      CapabilityNamespaceSchema,
      Type.Any({ description: 'The namespace of the gateway capability.' }),
    ]),
    capabilitySyncStatus: Type.Intersect([
      CapabilitySyncStatusSchema,
      Type.Any({
        description:
          "<p>The synchronization status of the capability configuration. The sync status can be one of the following:</p> <ul> <li> <p> <code>IN_SYNC</code> – The gateway is running the capability configuration.</p> </li> <li> <p> <code>OUT_OF_SYNC</code> – The gateway hasn't received the capability configuration.</p> </li> <li> <p> <code>SYNC_FAILED</code> – The gateway rejected the capability configuration.</p> </li> </ul> <p>After you update a capability configuration, its sync status is <code>OUT_OF_SYNC</code> until the gateway receives and applies or rejects the updated configuration.</p>",
      }),
    ]),
  },
  { ref: 'UpdateGatewayCapabilityConfigurationResponse' },
)

export type UpdateGatewayCapabilityConfigurationResponse = Static<
  typeof UpdateGatewayCapabilityConfigurationResponseSchema
>

export const UpdatePortalResponseSchema = Type.Object(
  {
    portalStatus: Type.Intersect([
      PortalStatusSchema,
      Type.Any({
        description:
          'The status of the portal, which contains a state (<code>UPDATING</code> after successfully calling this operation) and any error message.',
      }),
    ]),
  },
  { ref: 'UpdatePortalResponse' },
)

export type UpdatePortalResponse = Static<typeof UpdatePortalResponseSchema>

export const ImageFileSchema = Type.Object(
  {
    data: Type.Intersect([
      ImageFileDataSchema,
      Type.Any({
        description:
          'The image file contents, represented as a base64-encoded string. The file size must be less than 1 MB.',
      }),
    ]),
    type: Type.Intersect([
      ImageFileTypeSchema,
      Type.Any({ description: 'The file type of the image.' }),
    ]),
  },
  { ref: 'ImageFile', description: 'Contains an image file.' },
)

export type ImageFile = Static<typeof ImageFileSchema>

export const UpdateProjectResponseSchema = Type.Object({}, { ref: 'UpdateProjectResponse' })

export type UpdateProjectResponse = Static<typeof UpdateProjectResponseSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const AssetModelCompositeModelDefinitionsSchema = Type.Array(
  AssetModelCompositeModelDefinitionSchema,
  { ref: 'AssetModelCompositeModelDefinitions' },
)

export type AssetModelCompositeModelDefinitions = Static<
  typeof AssetModelCompositeModelDefinitionsSchema
>

export const AssetModelHierarchyDefinitionsSchema = Type.Array(
  AssetModelHierarchyDefinitionSchema,
  { ref: 'AssetModelHierarchyDefinitions' },
)

export type AssetModelHierarchyDefinitions = Static<typeof AssetModelHierarchyDefinitionsSchema>

export const AssetModelPropertyDefinitionsSchema = Type.Array(AssetModelPropertyDefinitionSchema, {
  ref: 'AssetModelPropertyDefinitions',
})

export type AssetModelPropertyDefinitions = Static<typeof AssetModelPropertyDefinitionsSchema>

export const ClientTokenSchema = Type.String({
  ref: 'ClientToken',
  pattern: '\\S{36,64}',
  minLength: 36,
  maxLength: 64,
})

export type ClientToken = Static<typeof ClientTokenSchema>

export const AssociateAssetsRequestSchema = Type.Object(
  {
    hierarchyId: Type.Intersect([
      IDSchema,
      Type.Any({
        description:
          'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
    ]),
    childAssetId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the child asset to be associated.' }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
  },
  { ref: 'AssociateAssetsRequest' },
)

export type AssociateAssetsRequest = Static<typeof AssociateAssetsRequestSchema>

export const AssociateTimeSeriesToAssetPropertyRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
  },
  { ref: 'AssociateTimeSeriesToAssetPropertyRequest' },
)

export type AssociateTimeSeriesToAssetPropertyRequest = Static<
  typeof AssociateTimeSeriesToAssetPropertyRequestSchema
>

export const IDsSchema = Type.Array(IDSchema, { ref: 'IDs', minItems: 1, maxItems: 100 })

export type IDs = Static<typeof IDsSchema>

export const BatchAssociateProjectAssetsRequestSchema = Type.Object(
  {
    assetIds: Type.Intersect([
      IDsSchema,
      Type.Any({ description: 'The IDs of the assets to be associated to the project.' }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
  },
  { ref: 'BatchAssociateProjectAssetsRequest' },
)

export type BatchAssociateProjectAssetsRequest = Static<
  typeof BatchAssociateProjectAssetsRequestSchema
>

export const BatchDisassociateProjectAssetsRequestSchema = Type.Object(
  {
    assetIds: Type.Intersect([
      IDsSchema,
      Type.Any({ description: 'The IDs of the assets to be disassociated from the project.' }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
  },
  { ref: 'BatchDisassociateProjectAssetsRequest' },
)

export type BatchDisassociateProjectAssetsRequest = Static<
  typeof BatchDisassociateProjectAssetsRequestSchema
>

export const BatchGetAssetPropertyAggregatesEntriesSchema = Type.Array(
  BatchGetAssetPropertyAggregatesEntrySchema,
  { ref: 'BatchGetAssetPropertyAggregatesEntries' },
)

export type BatchGetAssetPropertyAggregatesEntries = Static<
  typeof BatchGetAssetPropertyAggregatesEntriesSchema
>

export const BatchGetAssetPropertyAggregatesMaxResultsSchema = Type.Integer({
  ref: 'BatchGetAssetPropertyAggregatesMaxResults',
  minimum: 1,
})

export type BatchGetAssetPropertyAggregatesMaxResults = Static<
  typeof BatchGetAssetPropertyAggregatesMaxResultsSchema
>

export const BatchGetAssetPropertyAggregatesRequestSchema = Type.Object(
  {
    entries: Type.Intersect([
      BatchGetAssetPropertyAggregatesEntriesSchema,
      Type.Any({
        description:
          'The list of asset property aggregate entries for the batch get request. You can specify up to 16 entries per request.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token to be used for the next set of paginated results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        BatchGetAssetPropertyAggregatesMaxResultsSchema,
        Type.Any({
          description:
            '<p>The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first.</p> <ul> <li> <p>The size of the result set is less than 1 MB.</p> </li> <li> <p>The number of data points in the result set is less than the value of <code>maxResults</code>. The maximum value of <code>maxResults</code> is 4000.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetAssetPropertyAggregatesRequest' },
)

export type BatchGetAssetPropertyAggregatesRequest = Static<
  typeof BatchGetAssetPropertyAggregatesRequestSchema
>

export const BatchGetAssetPropertyValueEntriesSchema = Type.Array(
  BatchGetAssetPropertyValueEntrySchema,
  { ref: 'BatchGetAssetPropertyValueEntries' },
)

export type BatchGetAssetPropertyValueEntries = Static<
  typeof BatchGetAssetPropertyValueEntriesSchema
>

export const BatchGetAssetPropertyValueHistoryEntriesSchema = Type.Array(
  BatchGetAssetPropertyValueHistoryEntrySchema,
  { ref: 'BatchGetAssetPropertyValueHistoryEntries' },
)

export type BatchGetAssetPropertyValueHistoryEntries = Static<
  typeof BatchGetAssetPropertyValueHistoryEntriesSchema
>

export const BatchGetAssetPropertyValueHistoryMaxResultsSchema = Type.Integer({
  ref: 'BatchGetAssetPropertyValueHistoryMaxResults',
  minimum: 1,
})

export type BatchGetAssetPropertyValueHistoryMaxResults = Static<
  typeof BatchGetAssetPropertyValueHistoryMaxResultsSchema
>

export const BatchGetAssetPropertyValueHistoryRequestSchema = Type.Object(
  {
    entries: Type.Intersect([
      BatchGetAssetPropertyValueHistoryEntriesSchema,
      Type.Any({
        description:
          'The list of asset property historical value entries for the batch get request. You can specify up to 16 entries per request.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token to be used for the next set of paginated results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        BatchGetAssetPropertyValueHistoryMaxResultsSchema,
        Type.Any({
          description:
            '<p>The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first.</p> <ul> <li> <p>The size of the result set is less than 1 MB.</p> </li> <li> <p>The number of data points in the result set is less than the value of <code>maxResults</code>. The maximum value of <code>maxResults</code> is 4000.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetAssetPropertyValueHistoryRequest' },
)

export type BatchGetAssetPropertyValueHistoryRequest = Static<
  typeof BatchGetAssetPropertyValueHistoryRequestSchema
>

export const BatchGetAssetPropertyValueRequestSchema = Type.Object(
  {
    entries: Type.Intersect([
      BatchGetAssetPropertyValueEntriesSchema,
      Type.Any({
        description:
          'The list of asset property value entries for the batch get request. You can specify up to 128 entries per request.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token to be used for the next set of paginated results.' }),
      ]),
    ),
  },
  { ref: 'BatchGetAssetPropertyValueRequest' },
)

export type BatchGetAssetPropertyValueRequest = Static<
  typeof BatchGetAssetPropertyValueRequestSchema
>

export const PutAssetPropertyValueEntriesSchema = Type.Array(PutAssetPropertyValueEntrySchema, {
  ref: 'PutAssetPropertyValueEntries',
})

export type PutAssetPropertyValueEntries = Static<typeof PutAssetPropertyValueEntriesSchema>

export const BatchPutAssetPropertyValueRequestSchema = Type.Object(
  {
    entries: Type.Intersect([
      PutAssetPropertyValueEntriesSchema,
      Type.Any({
        description:
          'The list of asset property value entries for the batch put request. You can specify up to 10 entries per request.',
      }),
    ]),
  },
  { ref: 'BatchPutAssetPropertyValueRequest' },
)

export type BatchPutAssetPropertyValueRequest = Static<
  typeof BatchPutAssetPropertyValueRequestSchema
>

export const CreateAccessPolicyRequestSchema = Type.Object(
  {
    accessPolicyIdentity: Type.Intersect([
      IdentitySchema,
      Type.Any({
        description:
          'The identity for this access policy. Choose an IAM Identity Center user, an IAM Identity Center group, or an IAM user.',
      }),
    ]),
    accessPolicyResource: Type.Intersect([
      ResourceSchema,
      Type.Any({
        description:
          'The IoT SiteWise Monitor resource for this access policy. Choose either a portal or a project.',
      }),
    ]),
    accessPolicyPermission: Type.Intersect([
      PermissionSchema,
      Type.Any({
        description:
          'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A list of key-value pairs that contain metadata for the access policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAccessPolicyRequest' },
)

export type CreateAccessPolicyRequest = Static<typeof CreateAccessPolicyRequestSchema>

export const CreateAssetModelRequestSchema = Type.Object(
  {
    assetModelName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A unique, friendly name for the asset model.' }),
    ]),
    assetModelDescription: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description for the asset model.' }),
      ]),
    ),
    assetModelProperties: Type.Optional(
      Type.Intersect([
        AssetModelPropertyDefinitionsSchema,
        Type.Any({
          description:
            '<p>The property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        }),
      ]),
    ),
    assetModelHierarchies: Type.Optional(
      Type.Intersect([
        AssetModelHierarchyDefinitionsSchema,
        Type.Any({
          description:
            '<p>The hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        }),
      ]),
    ),
    assetModelCompositeModels: Type.Optional(
      Type.Intersect([
        AssetModelCompositeModelDefinitionsSchema,
        Type.Any({
          description:
            'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A list of key-value pairs that contain metadata for the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAssetModelRequest' },
)

export type CreateAssetModelRequest = Static<typeof CreateAssetModelRequestSchema>

export const CreateAssetRequestSchema = Type.Object(
  {
    assetName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A friendly name for the asset.' }),
    ]),
    assetModelId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the asset model from which to create the asset.' }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A list of key-value pairs that contain metadata for the asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
    assetDescription: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description for the asset.' }),
      ]),
    ),
  },
  { ref: 'CreateAssetRequest' },
)

export type CreateAssetRequest = Static<typeof CreateAssetRequestSchema>

export const CreateBulkImportJobRequestSchema = Type.Object(
  {
    jobName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The unique name that helps identify the job request.' }),
    ]),
    jobRoleArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
      }),
    ]),
    files: Type.Intersect([
      FilesSchema,
      Type.Any({
        description: 'The files in the specified Amazon S3 bucket that contain your data.',
      }),
    ]),
    errorReportLocation: Type.Intersect([
      ErrorReportLocationSchema,
      Type.Any({
        description:
          'The Amazon S3 destination where errors associated with the job creation request are saved.',
      }),
    ]),
    jobConfiguration: Type.Intersect([
      JobConfigurationSchema,
      Type.Any({
        description:
          'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
      }),
    ]),
  },
  { ref: 'CreateBulkImportJobRequest' },
)

export type CreateBulkImportJobRequest = Static<typeof CreateBulkImportJobRequestSchema>

export const CreateDashboardRequestSchema = Type.Object(
  {
    projectId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the project in which to create the dashboard.' }),
    ]),
    dashboardName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A friendly name for the dashboard.' }),
    ]),
    dashboardDescription: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description for the dashboard.' }),
      ]),
    ),
    dashboardDefinition: Type.Intersect([
      DashboardDefinitionSchema,
      Type.Any({
        description:
          'The dashboard definition specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A list of key-value pairs that contain metadata for the dashboard. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDashboardRequest' },
)

export type CreateDashboardRequest = Static<typeof CreateDashboardRequestSchema>

export const CreateGatewayRequestSchema = Type.Object(
  {
    gatewayName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A unique, friendly name for the gateway.' }),
    ]),
    gatewayPlatform: Type.Intersect([
      GatewayPlatformSchema,
      Type.Any({
        description: "The gateway's platform. You can only specify one platform in a gateway.",
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A list of key-value pairs that contain metadata for the gateway. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateGatewayRequest' },
)

export type CreateGatewayRequest = Static<typeof CreateGatewayRequestSchema>

export const CreatePortalRequestSchema = Type.Object(
  {
    portalName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A friendly name for the portal.' }),
    ]),
    portalDescription: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description for the portal.' }),
      ]),
    ),
    portalContactEmail: Type.Intersect([
      EmailSchema,
      Type.Any({ description: "The Amazon Web Services administrator's contact email address." }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
    portalLogoImageFile: Type.Optional(
      Type.Intersect([
        ImageFileSchema,
        Type.Any({
          description:
            'A logo image to display in the portal. Upload a square, high-resolution image. The image is displayed on a dark background.',
        }),
      ]),
    ),
    roleArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A list of key-value pairs that contain metadata for the portal. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
    portalAuthMode: Type.Optional(
      Type.Intersect([
        AuthModeSchema,
        Type.Any({
          description:
            '<p>The service to use to authenticate users to the portal. Choose from the following options:</p> <ul> <li> <p> <code>SSO</code> – The portal uses IAM Identity Center (successor to Single Sign-On) to authenticate users and manage user permissions. Before you can create a portal that uses IAM Identity Center, you must enable IAM Identity Center. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-get-started.html#mon-gs-sso">Enabling IAM Identity Center</a> in the <i>IoT SiteWise User Guide</i>. This option is only available in Amazon Web Services Regions other than the China Regions.</p> </li> <li> <p> <code>IAM</code> – The portal uses Identity and Access Management to authenticate users and manage user permissions.</p> </li> </ul> <p>You can\'t change this value after you create a portal.</p> <p>Default: <code>SSO</code> </p>',
        }),
      ]),
    ),
    notificationSenderEmail: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({
          description:
            '<p>The email address that sends alarm notifications.</p> <important> <p>If you use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">IoT Events managed Lambda function</a> to manage your emails, you must <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">verify the sender email address in Amazon SES</a>.</p> </important>',
        }),
      ]),
    ),
    alarms: Type.Optional(
      Type.Intersect([
        AlarmsSchema,
        Type.Any({
          description:
            'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePortalRequest' },
)

export type CreatePortalRequest = Static<typeof CreatePortalRequestSchema>

export const CreateProjectRequestSchema = Type.Object(
  {
    portalId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the portal in which to create the project.' }),
    ]),
    projectName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A friendly name for the project.' }),
    ]),
    projectDescription: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description for the project.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A list of key-value pairs that contain metadata for the project. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateProjectRequest' },
)

export type CreateProjectRequest = Static<typeof CreateProjectRequestSchema>

export const DeleteAccessPolicyRequestSchema = Type.Object({}, { ref: 'DeleteAccessPolicyRequest' })

export type DeleteAccessPolicyRequest = Static<typeof DeleteAccessPolicyRequestSchema>

export const DeleteAssetModelRequestSchema = Type.Object({}, { ref: 'DeleteAssetModelRequest' })

export type DeleteAssetModelRequest = Static<typeof DeleteAssetModelRequestSchema>

export const DeleteAssetRequestSchema = Type.Object({}, { ref: 'DeleteAssetRequest' })

export type DeleteAssetRequest = Static<typeof DeleteAssetRequestSchema>

export const DeleteDashboardRequestSchema = Type.Object({}, { ref: 'DeleteDashboardRequest' })

export type DeleteDashboardRequest = Static<typeof DeleteDashboardRequestSchema>

export const DeleteGatewayRequestSchema = Type.Object({}, { ref: 'DeleteGatewayRequest' })

export type DeleteGatewayRequest = Static<typeof DeleteGatewayRequestSchema>

export const DeletePortalRequestSchema = Type.Object({}, { ref: 'DeletePortalRequest' })

export type DeletePortalRequest = Static<typeof DeletePortalRequestSchema>

export const DeleteProjectRequestSchema = Type.Object({}, { ref: 'DeleteProjectRequest' })

export type DeleteProjectRequest = Static<typeof DeleteProjectRequestSchema>

export const DeleteTimeSeriesRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
  },
  { ref: 'DeleteTimeSeriesRequest' },
)

export type DeleteTimeSeriesRequest = Static<typeof DeleteTimeSeriesRequestSchema>

export const DescribeAccessPolicyRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAccessPolicyRequest' },
)

export type DescribeAccessPolicyRequest = Static<typeof DescribeAccessPolicyRequestSchema>

export const ExcludePropertiesSchema = Type.Boolean({ ref: 'ExcludeProperties' })

export type ExcludeProperties = Static<typeof ExcludePropertiesSchema>

export const DescribeAssetModelRequestSchema = Type.Object({}, { ref: 'DescribeAssetModelRequest' })

export type DescribeAssetModelRequest = Static<typeof DescribeAssetModelRequestSchema>

export const DescribeAssetPropertyRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAssetPropertyRequest' },
)

export type DescribeAssetPropertyRequest = Static<typeof DescribeAssetPropertyRequestSchema>

export const DescribeAssetRequestSchema = Type.Object({}, { ref: 'DescribeAssetRequest' })

export type DescribeAssetRequest = Static<typeof DescribeAssetRequestSchema>

export const DescribeBulkImportJobRequestSchema = Type.Object(
  {},
  { ref: 'DescribeBulkImportJobRequest' },
)

export type DescribeBulkImportJobRequest = Static<typeof DescribeBulkImportJobRequestSchema>

export const DescribeDashboardRequestSchema = Type.Object({}, { ref: 'DescribeDashboardRequest' })

export type DescribeDashboardRequest = Static<typeof DescribeDashboardRequestSchema>

export const DescribeDefaultEncryptionConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeDefaultEncryptionConfigurationRequest' },
)

export type DescribeDefaultEncryptionConfigurationRequest = Static<
  typeof DescribeDefaultEncryptionConfigurationRequestSchema
>

export const DescribeGatewayCapabilityConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeGatewayCapabilityConfigurationRequest' },
)

export type DescribeGatewayCapabilityConfigurationRequest = Static<
  typeof DescribeGatewayCapabilityConfigurationRequestSchema
>

export const DescribeGatewayRequestSchema = Type.Object({}, { ref: 'DescribeGatewayRequest' })

export type DescribeGatewayRequest = Static<typeof DescribeGatewayRequestSchema>

export const DescribeLoggingOptionsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeLoggingOptionsRequest' },
)

export type DescribeLoggingOptionsRequest = Static<typeof DescribeLoggingOptionsRequestSchema>

export const DescribePortalRequestSchema = Type.Object({}, { ref: 'DescribePortalRequest' })

export type DescribePortalRequest = Static<typeof DescribePortalRequestSchema>

export const DescribeProjectRequestSchema = Type.Object({}, { ref: 'DescribeProjectRequest' })

export type DescribeProjectRequest = Static<typeof DescribeProjectRequestSchema>

export const DescribeStorageConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeStorageConfigurationRequest' },
)

export type DescribeStorageConfigurationRequest = Static<
  typeof DescribeStorageConfigurationRequestSchema
>

export const DescribeTimeSeriesRequestSchema = Type.Object({}, { ref: 'DescribeTimeSeriesRequest' })

export type DescribeTimeSeriesRequest = Static<typeof DescribeTimeSeriesRequestSchema>

export const DisassociateAssetsRequestSchema = Type.Object(
  {
    hierarchyId: Type.Intersect([
      IDSchema,
      Type.Any({
        description:
          'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. You can use the hierarchy ID to identify the correct asset to disassociate. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
    ]),
    childAssetId: Type.Intersect([
      IDSchema,
      Type.Any({ description: 'The ID of the child asset to disassociate.' }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
  },
  { ref: 'DisassociateAssetsRequest' },
)

export type DisassociateAssetsRequest = Static<typeof DisassociateAssetsRequestSchema>

export const DisassociateTimeSeriesFromAssetPropertyRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
  },
  { ref: 'DisassociateTimeSeriesFromAssetPropertyRequest' },
)

export type DisassociateTimeSeriesFromAssetPropertyRequest = Static<
  typeof DisassociateTimeSeriesFromAssetPropertyRequestSchema
>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 250 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const GetAssetPropertyAggregatesRequestSchema = Type.Object(
  {},
  { ref: 'GetAssetPropertyAggregatesRequest' },
)

export type GetAssetPropertyAggregatesRequest = Static<
  typeof GetAssetPropertyAggregatesRequestSchema
>

export const GetAssetPropertyValueHistoryRequestSchema = Type.Object(
  {},
  { ref: 'GetAssetPropertyValueHistoryRequest' },
)

export type GetAssetPropertyValueHistoryRequest = Static<
  typeof GetAssetPropertyValueHistoryRequestSchema
>

export const GetAssetPropertyValueRequestSchema = Type.Object(
  {},
  { ref: 'GetAssetPropertyValueRequest' },
)

export type GetAssetPropertyValueRequest = Static<typeof GetAssetPropertyValueRequestSchema>

export const IntervalInSecondsSchema = Type.Integer({
  ref: 'IntervalInSeconds',
  minimum: 1,
  maximum: 320000000,
})

export type IntervalInSeconds = Static<typeof IntervalInSecondsSchema>

export const MaxInterpolatedResultsSchema = Type.Integer({
  ref: 'MaxInterpolatedResults',
  minimum: 1,
})

export type MaxInterpolatedResults = Static<typeof MaxInterpolatedResultsSchema>

export const InterpolationTypeSchema = Type.String({
  ref: 'InterpolationType',
  minLength: 1,
  maxLength: 256,
})

export type InterpolationType = Static<typeof InterpolationTypeSchema>

export const IntervalWindowInSecondsSchema = Type.Integer({
  ref: 'IntervalWindowInSeconds',
  minimum: 1,
  maximum: 320000000,
})

export type IntervalWindowInSeconds = Static<typeof IntervalWindowInSecondsSchema>

export const GetInterpolatedAssetPropertyValuesRequestSchema = Type.Object(
  {},
  { ref: 'GetInterpolatedAssetPropertyValuesRequest' },
)

export type GetInterpolatedAssetPropertyValuesRequest = Static<
  typeof GetInterpolatedAssetPropertyValuesRequestSchema
>

export const IdentityTypeSchema = Type.Union(
  [Type.Literal('USER'), Type.Literal('GROUP'), Type.Literal('IAM')],
  { ref: 'IdentityType' },
)

export type IdentityType = Static<typeof IdentityTypeSchema>

export const ImageSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        IDSchema,
        Type.Any({
          description:
            'The ID of an existing image. Specify this parameter to keep an existing image.',
        }),
      ]),
    ),
    file: Type.Optional(ImageFileSchema),
  },
  {
    ref: 'Image',
    description:
      '<p>Contains an image that is one of the following:</p> <ul> <li> <p>An image file. Choose this option to upload a new image.</p> </li> <li> <p>The ID of an existing image. Choose this option to keep an existing image.</p> </li> </ul>',
  },
)

export type Image = Static<typeof ImageSchema>

export const KmsKeyIdSchema = Type.String({ ref: 'KmsKeyId', minLength: 1, maxLength: 2048 })

export type KmsKeyId = Static<typeof KmsKeyIdSchema>

export const ResourceTypeSchema = Type.Union([Type.Literal('PORTAL'), Type.Literal('PROJECT')], {
  ref: 'ResourceType',
})

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ListAccessPoliciesRequestSchema = Type.Object({}, { ref: 'ListAccessPoliciesRequest' })

export type ListAccessPoliciesRequest = Static<typeof ListAccessPoliciesRequestSchema>

export const ListAssetModelPropertiesFilterSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('BASE')],
  { ref: 'ListAssetModelPropertiesFilter' },
)

export type ListAssetModelPropertiesFilter = Static<typeof ListAssetModelPropertiesFilterSchema>

export const ListAssetModelPropertiesRequestSchema = Type.Object(
  {},
  { ref: 'ListAssetModelPropertiesRequest' },
)

export type ListAssetModelPropertiesRequest = Static<typeof ListAssetModelPropertiesRequestSchema>

export const ListAssetModelsRequestSchema = Type.Object({}, { ref: 'ListAssetModelsRequest' })

export type ListAssetModelsRequest = Static<typeof ListAssetModelsRequestSchema>

export const ListAssetPropertiesFilterSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('BASE')],
  { ref: 'ListAssetPropertiesFilter' },
)

export type ListAssetPropertiesFilter = Static<typeof ListAssetPropertiesFilterSchema>

export const ListAssetPropertiesRequestSchema = Type.Object(
  {},
  { ref: 'ListAssetPropertiesRequest' },
)

export type ListAssetPropertiesRequest = Static<typeof ListAssetPropertiesRequestSchema>

export const TraversalTypeSchema = Type.Literal('PATH_TO_ROOT', { ref: 'TraversalType' })

export type TraversalType = Static<typeof TraversalTypeSchema>

export const ListAssetRelationshipsRequestSchema = Type.Object(
  {},
  { ref: 'ListAssetRelationshipsRequest' },
)

export type ListAssetRelationshipsRequest = Static<typeof ListAssetRelationshipsRequestSchema>

export const ListAssetsFilterSchema = Type.Union([Type.Literal('ALL'), Type.Literal('TOP_LEVEL')], {
  ref: 'ListAssetsFilter',
})

export type ListAssetsFilter = Static<typeof ListAssetsFilterSchema>

export const ListAssetsRequestSchema = Type.Object({}, { ref: 'ListAssetsRequest' })

export type ListAssetsRequest = Static<typeof ListAssetsRequestSchema>

export const TraversalDirectionSchema = Type.Union(
  [Type.Literal('PARENT'), Type.Literal('CHILD')],
  { ref: 'TraversalDirection' },
)

export type TraversalDirection = Static<typeof TraversalDirectionSchema>

export const ListAssociatedAssetsRequestSchema = Type.Object(
  {},
  { ref: 'ListAssociatedAssetsRequest' },
)

export type ListAssociatedAssetsRequest = Static<typeof ListAssociatedAssetsRequestSchema>

export const ListBulkImportJobsFilterSchema = Type.Union(
  [
    Type.Literal('ALL'),
    Type.Literal('PENDING'),
    Type.Literal('RUNNING'),
    Type.Literal('CANCELLED'),
    Type.Literal('FAILED'),
    Type.Literal('COMPLETED_WITH_FAILURES'),
    Type.Literal('COMPLETED'),
  ],
  { ref: 'ListBulkImportJobsFilter' },
)

export type ListBulkImportJobsFilter = Static<typeof ListBulkImportJobsFilterSchema>

export const ListBulkImportJobsRequestSchema = Type.Object({}, { ref: 'ListBulkImportJobsRequest' })

export type ListBulkImportJobsRequest = Static<typeof ListBulkImportJobsRequestSchema>

export const ListDashboardsRequestSchema = Type.Object({}, { ref: 'ListDashboardsRequest' })

export type ListDashboardsRequest = Static<typeof ListDashboardsRequestSchema>

export const ListGatewaysRequestSchema = Type.Object({}, { ref: 'ListGatewaysRequest' })

export type ListGatewaysRequest = Static<typeof ListGatewaysRequestSchema>

export const ListPortalsRequestSchema = Type.Object({}, { ref: 'ListPortalsRequest' })

export type ListPortalsRequest = Static<typeof ListPortalsRequestSchema>

export const ListProjectAssetsRequestSchema = Type.Object({}, { ref: 'ListProjectAssetsRequest' })

export type ListProjectAssetsRequest = Static<typeof ListProjectAssetsRequestSchema>

export const ListProjectsRequestSchema = Type.Object({}, { ref: 'ListProjectsRequest' })

export type ListProjectsRequest = Static<typeof ListProjectsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListTimeSeriesTypeSchema = Type.Union(
  [Type.Literal('ASSOCIATED'), Type.Literal('DISASSOCIATED')],
  { ref: 'ListTimeSeriesType' },
)

export type ListTimeSeriesType = Static<typeof ListTimeSeriesTypeSchema>

export const ListTimeSeriesRequestSchema = Type.Object({}, { ref: 'ListTimeSeriesRequest' })

export type ListTimeSeriesRequest = Static<typeof ListTimeSeriesRequestSchema>

export const PutDefaultEncryptionConfigurationRequestSchema = Type.Object(
  {
    encryptionType: Type.Intersect([
      EncryptionTypeSchema,
      Type.Any({ description: 'The type of encryption used for the encryption configuration.' }),
    ]),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            'The Key ID of the customer managed key used for KMS encryption. This is required if you use <code>KMS_BASED_ENCRYPTION</code>.',
        }),
      ]),
    ),
  },
  { ref: 'PutDefaultEncryptionConfigurationRequest' },
)

export type PutDefaultEncryptionConfigurationRequest = Static<
  typeof PutDefaultEncryptionConfigurationRequestSchema
>

export const PutLoggingOptionsRequestSchema = Type.Object(
  {
    loggingOptions: Type.Intersect([
      LoggingOptionsSchema,
      Type.Any({ description: 'The logging options to set.' }),
    ]),
  },
  { ref: 'PutLoggingOptionsRequest' },
)

export type PutLoggingOptionsRequest = Static<typeof PutLoggingOptionsRequestSchema>

export const PutStorageConfigurationRequestSchema = Type.Object(
  {
    storageType: Type.Intersect([
      StorageTypeSchema,
      Type.Any({
        description:
          '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
      }),
    ]),
    multiLayerStorage: Type.Optional(
      Type.Intersect([
        MultiLayerStorageSchema,
        Type.Any({
          description:
            'Identifies a storage destination. If you specified <code>MULTI_LAYER_STORAGE</code> for the storage type, you must specify a <code>MultiLayerStorage</code> object.',
        }),
      ]),
    ),
    disassociatedDataStorage: Type.Optional(
      Type.Intersect([
        DisassociatedDataStorageStateSchema,
        Type.Any({
          description:
            "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
        }),
      ]),
    ),
    retentionPeriod: Type.Optional(RetentionPeriodSchema),
  },
  { ref: 'PutStorageConfigurationRequest' },
)

export type PutStorageConfigurationRequest = Static<typeof PutStorageConfigurationRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({
        description:
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAccessPolicyRequestSchema = Type.Object(
  {
    accessPolicyIdentity: Type.Intersect([
      IdentitySchema,
      Type.Any({
        description:
          'The identity for this access policy. Choose an IAM Identity Center user, an IAM Identity Center group, or an IAM user.',
      }),
    ]),
    accessPolicyResource: Type.Intersect([
      ResourceSchema,
      Type.Any({
        description:
          'The IoT SiteWise Monitor resource for this access policy. Choose either a portal or a project.',
      }),
    ]),
    accessPolicyPermission: Type.Intersect([
      PermissionSchema,
      Type.Any({
        description:
          'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateAccessPolicyRequest' },
)

export type UpdateAccessPolicyRequest = Static<typeof UpdateAccessPolicyRequestSchema>

export const UpdateAssetModelRequestSchema = Type.Object(
  {
    assetModelName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A unique, friendly name for the asset model.' }),
    ]),
    assetModelDescription: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description for the asset model.' }),
      ]),
    ),
    assetModelProperties: Type.Optional(
      Type.Intersect([
        AssetModelPropertiesSchema,
        Type.Any({
          description:
            '<p>The updated property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        }),
      ]),
    ),
    assetModelHierarchies: Type.Optional(
      Type.Intersect([
        AssetModelHierarchiesSchema,
        Type.Any({
          description:
            '<p>The updated hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        }),
      ]),
    ),
    assetModelCompositeModels: Type.Optional(
      Type.Intersect([
        AssetModelCompositeModelsSchema,
        Type.Any({
          description:
            'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateAssetModelRequest' },
)

export type UpdateAssetModelRequest = Static<typeof UpdateAssetModelRequestSchema>

export const UpdateAssetPropertyRequestSchema = Type.Object(
  {
    propertyAlias: Type.Optional(
      Type.Intersect([
        PropertyAliasSchema,
        Type.Any({
          description:
            '<p>The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the alias is removed from the property.</p>',
        }),
      ]),
    ),
    propertyNotificationState: Type.Optional(
      Type.Intersect([
        PropertyNotificationStateSchema,
        Type.Any({
          description:
            '<p>The MQTT notification state (enabled or disabled) for this asset property. When the notification state is enabled, IoT SiteWise publishes property value updates to a unique MQTT topic. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/interact-with-other-services.html">Interacting with other services</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the notification state is set to <code>DISABLED</code>.</p>',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
    propertyUnit: Type.Optional(
      Type.Intersect([
        PropertyUnitSchema,
        Type.Any({
          description:
            "The unit of measure (such as Newtons or RPM) of the asset property. If you don't specify a value for this parameter, the service uses the value of the <code>assetModelProperty</code> in the asset model.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateAssetPropertyRequest' },
)

export type UpdateAssetPropertyRequest = Static<typeof UpdateAssetPropertyRequestSchema>

export const UpdateAssetRequestSchema = Type.Object(
  {
    assetName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A friendly name for the asset.' }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
    assetDescription: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description for the asset.' }),
      ]),
    ),
  },
  { ref: 'UpdateAssetRequest' },
)

export type UpdateAssetRequest = Static<typeof UpdateAssetRequestSchema>

export const UpdateDashboardRequestSchema = Type.Object(
  {
    dashboardName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A new friendly name for the dashboard.' }),
    ]),
    dashboardDescription: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A new description for the dashboard.' }),
      ]),
    ),
    dashboardDefinition: Type.Intersect([
      DashboardDefinitionSchema,
      Type.Any({
        description:
          'The new dashboard definition, as specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateDashboardRequest' },
)

export type UpdateDashboardRequest = Static<typeof UpdateDashboardRequestSchema>

export const UpdateGatewayCapabilityConfigurationRequestSchema = Type.Object(
  {
    capabilityNamespace: Type.Intersect([
      CapabilityNamespaceSchema,
      Type.Any({
        description:
          'The namespace of the gateway capability configuration to be updated. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
      }),
    ]),
    capabilityConfiguration: Type.Intersect([
      CapabilityConfigurationSchema,
      Type.Any({
        description:
          'The JSON document that defines the configuration for the gateway capability. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
    ]),
  },
  { ref: 'UpdateGatewayCapabilityConfigurationRequest' },
)

export type UpdateGatewayCapabilityConfigurationRequest = Static<
  typeof UpdateGatewayCapabilityConfigurationRequestSchema
>

export const UpdateGatewayRequestSchema = Type.Object(
  {
    gatewayName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A unique, friendly name for the gateway.' }),
    ]),
  },
  { ref: 'UpdateGatewayRequest' },
)

export type UpdateGatewayRequest = Static<typeof UpdateGatewayRequestSchema>

export const UpdatePortalRequestSchema = Type.Object(
  {
    portalName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A new friendly name for the portal.' }),
    ]),
    portalDescription: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A new description for the portal.' }),
      ]),
    ),
    portalContactEmail: Type.Intersect([
      EmailSchema,
      Type.Any({ description: "The Amazon Web Services administrator's contact email address." }),
    ]),
    portalLogoImage: Type.Optional(ImageSchema),
    roleArn: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
    notificationSenderEmail: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({ description: 'The email address that sends alarm notifications.' }),
      ]),
    ),
    alarms: Type.Optional(
      Type.Intersect([
        AlarmsSchema,
        Type.Any({
          description:
            'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdatePortalRequest' },
)

export type UpdatePortalRequest = Static<typeof UpdatePortalRequestSchema>

export const UpdateProjectRequestSchema = Type.Object(
  {
    projectName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A new friendly name for the project.' }),
    ]),
    projectDescription: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A new description for the project.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateProjectRequest' },
)

export type UpdateProjectRequest = Static<typeof UpdateProjectRequestSchema>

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
