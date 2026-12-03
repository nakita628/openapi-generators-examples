import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = v.any()

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InternalFailureExceptionSchema = v.any()

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ConflictingOperationExceptionSchema = v.any()

export type ConflictingOperationException = v.InferOutput<
  typeof ConflictingOperationExceptionSchema
>

export const IDSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
  v.codePoints(36),
)

export type ID = v.InferOutput<typeof IDSchema>

export const AssetErrorCodeSchema = v.literal('INTERNAL_FAILURE')

export type AssetErrorCode = v.InferOutput<typeof AssetErrorCodeSchema>

export const AssetErrorMessageSchema = v.string()

export type AssetErrorMessage = v.InferOutput<typeof AssetErrorMessageSchema>

export const AssetErrorDetailsSchema = v.pipe(
  v.object({
    assetId: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the asset.'))]),
    code: v.intersect([AssetErrorCodeSchema, v.pipe(v.any(), v.description('The error code.'))]),
    message: v.intersect([
      AssetErrorMessageSchema,
      v.pipe(v.any(), v.description('The error message.')),
    ]),
  }),
  v.description('Contains error details for the requested associate project asset action.'),
)

export type AssetErrorDetails = v.InferOutput<typeof AssetErrorDetailsSchema>

export const BatchAssociateProjectAssetsErrorsSchema = v.array(AssetErrorDetailsSchema)

export type BatchAssociateProjectAssetsErrors = v.InferOutput<
  typeof BatchAssociateProjectAssetsErrorsSchema
>

export const BatchAssociateProjectAssetsResponseSchema = v.partial(
  v.object({
    errors: v.intersect([
      BatchAssociateProjectAssetsErrorsSchema,
      v.pipe(v.any(), v.description('A list of associated error information, if any.')),
    ]),
  }),
)

export type BatchAssociateProjectAssetsResponse = v.InferOutput<
  typeof BatchAssociateProjectAssetsResponseSchema
>

export const BatchDisassociateProjectAssetsErrorsSchema = v.array(AssetErrorDetailsSchema)

export type BatchDisassociateProjectAssetsErrors = v.InferOutput<
  typeof BatchDisassociateProjectAssetsErrorsSchema
>

export const BatchDisassociateProjectAssetsResponseSchema = v.partial(
  v.object({
    errors: v.intersect([
      BatchDisassociateProjectAssetsErrorsSchema,
      v.pipe(v.any(), v.description('A list of associated error information, if any.')),
    ]),
  }),
)

export type BatchDisassociateProjectAssetsResponse = v.InferOutput<
  typeof BatchDisassociateProjectAssetsResponseSchema
>

export const BatchGetAssetPropertyAggregatesErrorCodeSchema = v.picklist([
  'ResourceNotFoundException',
  'InvalidRequestException',
  'AccessDeniedException',
])

export type BatchGetAssetPropertyAggregatesErrorCode = v.InferOutput<
  typeof BatchGetAssetPropertyAggregatesErrorCodeSchema
>

export const ErrorMessageSchema = v.string()

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const EntryIdSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type EntryId = v.InferOutput<typeof EntryIdSchema>

export const BatchGetAssetPropertyAggregatesErrorEntrySchema = v.pipe(
  v.object({
    errorCode: v.intersect([
      BatchGetAssetPropertyAggregatesErrorCodeSchema,
      v.pipe(v.any(), v.description('The error code.')),
    ]),
    errorMessage: v.intersect([
      ErrorMessageSchema,
      v.pipe(v.any(), v.description('The associated error message.')),
    ]),
    entryId: v.intersect([EntryIdSchema, v.pipe(v.any(), v.description('The ID of the entry.'))]),
  }),
  v.description(
    'Contains error information for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
  ),
)

export type BatchGetAssetPropertyAggregatesErrorEntry = v.InferOutput<
  typeof BatchGetAssetPropertyAggregatesErrorEntrySchema
>

export const BatchGetAssetPropertyAggregatesErrorEntriesSchema = v.array(
  BatchGetAssetPropertyAggregatesErrorEntrySchema,
)

export type BatchGetAssetPropertyAggregatesErrorEntries = v.InferOutput<
  typeof BatchGetAssetPropertyAggregatesErrorEntriesSchema
>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const QualitySchema = v.picklist(['GOOD', 'BAD', 'UNCERTAIN'])

export type Quality = v.InferOutput<typeof QualitySchema>

export const AggregatedDoubleValueSchema = v.number()

export type AggregatedDoubleValue = v.InferOutput<typeof AggregatedDoubleValueSchema>

export const AggregatesSchema = v.pipe(
  v.partial(
    v.object({
      average: v.intersect([
        AggregatedDoubleValueSchema,
        v.pipe(
          v.any(),
          v.description('The average (mean) value of the time series over a time interval window.'),
        ),
      ]),
      count: v.intersect([
        AggregatedDoubleValueSchema,
        v.pipe(
          v.any(),
          v.description('The count of data points in the time series over a time interval window.'),
        ),
      ]),
      maximum: v.intersect([
        AggregatedDoubleValueSchema,
        v.pipe(
          v.any(),
          v.description('The maximum value of the time series over a time interval window.'),
        ),
      ]),
      minimum: v.intersect([
        AggregatedDoubleValueSchema,
        v.pipe(
          v.any(),
          v.description('The minimum value of the time series over a time interval window.'),
        ),
      ]),
      sum: v.intersect([
        AggregatedDoubleValueSchema,
        v.pipe(v.any(), v.description('The sum of the time series over a time interval window.')),
      ]),
      standardDeviation: v.intersect([
        AggregatedDoubleValueSchema,
        v.pipe(
          v.any(),
          v.description('The standard deviation of the time series over a time interval window.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the (pre-calculated) aggregate values for an asset property.'),
)

export type Aggregates = v.InferOutput<typeof AggregatesSchema>

export const AggregatedValueSchema = v.pipe(
  v.object({
    timestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date the aggregating computations occurred, in Unix epoch time.'),
      ),
    ]),
    quality: v.optional(
      v.intersect([
        QualitySchema,
        v.pipe(v.any(), v.description('The quality of the aggregated data.')),
      ]),
    ),
    value: v.intersect([
      AggregatesSchema,
      v.pipe(v.any(), v.description('The value of the aggregates.')),
    ]),
  }),
  v.description(
    'Contains aggregated asset property values (for example, average, minimum, and maximum).',
  ),
)

export type AggregatedValue = v.InferOutput<typeof AggregatedValueSchema>

export const AggregatedValuesSchema = v.array(AggregatedValueSchema)

export type AggregatedValues = v.InferOutput<typeof AggregatedValuesSchema>

export const BatchGetAssetPropertyAggregatesSuccessEntrySchema = v.pipe(
  v.object({
    entryId: v.intersect([EntryIdSchema, v.pipe(v.any(), v.description('The ID of the entry.'))]),
    aggregatedValues: v.intersect([
      AggregatedValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The requested aggregated asset property values (for example, average, minimum, and maximum).',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
  ),
)

export type BatchGetAssetPropertyAggregatesSuccessEntry = v.InferOutput<
  typeof BatchGetAssetPropertyAggregatesSuccessEntrySchema
>

export const BatchGetAssetPropertyAggregatesSuccessEntriesSchema = v.array(
  BatchGetAssetPropertyAggregatesSuccessEntrySchema,
)

export type BatchGetAssetPropertyAggregatesSuccessEntries = v.InferOutput<
  typeof BatchGetAssetPropertyAggregatesSuccessEntriesSchema
>

export const BatchEntryCompletionStatusSchema = v.picklist(['SUCCESS', 'ERROR'])

export type BatchEntryCompletionStatus = v.InferOutput<typeof BatchEntryCompletionStatusSchema>

export const BatchGetAssetPropertyAggregatesErrorInfoSchema = v.pipe(
  v.object({
    errorCode: v.intersect([
      BatchGetAssetPropertyAggregatesErrorCodeSchema,
      v.pipe(v.any(), v.description('The error code.')),
    ]),
    errorTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the error occurred, in Unix epoch time.')),
    ]),
  }),
  v.description(
    'Contains the error code and the timestamp for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
  ),
)

export type BatchGetAssetPropertyAggregatesErrorInfo = v.InferOutput<
  typeof BatchGetAssetPropertyAggregatesErrorInfoSchema
>

export const BatchGetAssetPropertyAggregatesSkippedEntrySchema = v.pipe(
  v.object({
    entryId: v.intersect([EntryIdSchema, v.pipe(v.any(), v.description('The ID of the entry.'))]),
    completionStatus: v.intersect([
      BatchEntryCompletionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The completion status of each entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
        ),
      ),
    ]),
    errorInfo: v.optional(
      v.intersect([
        BatchGetAssetPropertyAggregatesErrorInfoSchema,
        v.pipe(
          v.any(),
          v.description('The error information, such as the error code and the timestamp.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> request.',
  ),
)

export type BatchGetAssetPropertyAggregatesSkippedEntry = v.InferOutput<
  typeof BatchGetAssetPropertyAggregatesSkippedEntrySchema
>

export const BatchGetAssetPropertyAggregatesSkippedEntriesSchema = v.array(
  BatchGetAssetPropertyAggregatesSkippedEntrySchema,
)

export type BatchGetAssetPropertyAggregatesSkippedEntries = v.InferOutput<
  typeof BatchGetAssetPropertyAggregatesSkippedEntriesSchema
>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9+\/=]+/),
  v.minCodePoints(1),
  v.maxCodePoints(4096),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const BatchGetAssetPropertyAggregatesResponseSchema = v.object({
  errorEntries: v.intersect([
    BatchGetAssetPropertyAggregatesErrorEntriesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
      ),
    ),
  ]),
  successEntries: v.intersect([
    BatchGetAssetPropertyAggregatesSuccessEntriesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of entries that were processed successfully by this batch request. Each success entry contains the <code>entryId</code> of the entry that succeeded and the latest query result.',
      ),
    ),
  ]),
  skippedEntries: v.intersect([
    BatchGetAssetPropertyAggregatesSkippedEntriesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of entries that were not processed by this batch request. because these entries had been completely processed by previous paginated requests. Each skipped entry contains the <code>entryId</code> of the entry that skipped.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type BatchGetAssetPropertyAggregatesResponse = v.InferOutput<
  typeof BatchGetAssetPropertyAggregatesResponseSchema
>

export const AssetPropertyAliasSchema = v.pipe(
  v.string(),
  v.regex(/[^\u0000-\u001F\u007F]+/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type AssetPropertyAlias = v.InferOutput<typeof AssetPropertyAliasSchema>

export const AggregateTypeSchema = v.picklist([
  'AVERAGE',
  'COUNT',
  'MAXIMUM',
  'MINIMUM',
  'SUM',
  'STANDARD_DEVIATION',
])

export type AggregateType = v.InferOutput<typeof AggregateTypeSchema>

export const AggregateTypesSchema = v.pipe(v.array(AggregateTypeSchema), v.minLength(1))

export type AggregateTypes = v.InferOutput<typeof AggregateTypesSchema>

export const ResolutionSchema = v.pipe(v.string(), v.regex(/1m|1h|1d/), v.codePoints(2))

export type Resolution = v.InferOutput<typeof ResolutionSchema>

export const QualitiesSchema = v.pipe(v.array(QualitySchema), v.length(1))

export type Qualities = v.InferOutput<typeof QualitiesSchema>

export const TimeOrderingSchema = v.picklist(['ASCENDING', 'DESCENDING'])

export type TimeOrdering = v.InferOutput<typeof TimeOrderingSchema>

export const BatchGetAssetPropertyAggregatesEntrySchema = v.pipe(
  v.object({
    entryId: v.intersect([EntryIdSchema, v.pipe(v.any(), v.description('The ID of the entry.'))]),
    assetId: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the asset in which the asset property was created.'),
        ),
      ]),
    ),
    propertyId: v.optional(
      v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the asset property.'))]),
    ),
    propertyAlias: v.optional(
      v.intersect([
        AssetPropertyAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
      ]),
    ),
    aggregateTypes: v.intersect([
      AggregateTypesSchema,
      v.pipe(v.any(), v.description('The data aggregating function.')),
    ]),
    resolution: v.intersect([
      ResolutionSchema,
      v.pipe(v.any(), v.description('The time interval over which to aggregate data.')),
    ]),
    startDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The exclusive start of the range from which to query historical data, expressed in seconds in Unix epoch time.',
        ),
      ),
    ]),
    endDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The inclusive end of the range from which to query historical data, expressed in seconds in Unix epoch time.',
        ),
      ),
    ]),
    qualities: v.optional(
      v.intersect([
        QualitiesSchema,
        v.pipe(v.any(), v.description('The quality by which to filter asset data.')),
      ]),
    ),
    timeOrdering: v.optional(
      v.intersect([
        TimeOrderingSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The chronological sorting order of the requested information.</p> <p>Default: <code>ASCENDING</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains information for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
  ),
)

export type BatchGetAssetPropertyAggregatesEntry = v.InferOutput<
  typeof BatchGetAssetPropertyAggregatesEntrySchema
>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const BatchGetAssetPropertyValueErrorCodeSchema = v.picklist([
  'ResourceNotFoundException',
  'InvalidRequestException',
  'AccessDeniedException',
])

export type BatchGetAssetPropertyValueErrorCode = v.InferOutput<
  typeof BatchGetAssetPropertyValueErrorCodeSchema
>

export const BatchGetAssetPropertyValueErrorEntrySchema = v.pipe(
  v.object({
    errorCode: v.intersect([
      BatchGetAssetPropertyValueErrorCodeSchema,
      v.pipe(v.any(), v.description('The error code.')),
    ]),
    errorMessage: v.intersect([
      ErrorMessageSchema,
      v.pipe(v.any(), v.description('The associated error message.')),
    ]),
    entryId: v.intersect([EntryIdSchema, v.pipe(v.any(), v.description('The ID of the entry.'))]),
  }),
  v.description(
    'Contains error information for an asset property value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.',
  ),
)

export type BatchGetAssetPropertyValueErrorEntry = v.InferOutput<
  typeof BatchGetAssetPropertyValueErrorEntrySchema
>

export const BatchGetAssetPropertyValueErrorEntriesSchema = v.array(
  BatchGetAssetPropertyValueErrorEntrySchema,
)

export type BatchGetAssetPropertyValueErrorEntries = v.InferOutput<
  typeof BatchGetAssetPropertyValueErrorEntriesSchema
>

export const PropertyValueStringValueSchema = v.string()

export type PropertyValueStringValue = v.InferOutput<typeof PropertyValueStringValueSchema>

export const PropertyValueIntegerValueSchema = v.pipe(v.number(), v.integer())

export type PropertyValueIntegerValue = v.InferOutput<typeof PropertyValueIntegerValueSchema>

export const PropertyValueDoubleValueSchema = v.number()

export type PropertyValueDoubleValue = v.InferOutput<typeof PropertyValueDoubleValueSchema>

export const PropertyValueBooleanValueSchema = v.boolean()

export type PropertyValueBooleanValue = v.InferOutput<typeof PropertyValueBooleanValueSchema>

export const VariantSchema = v.pipe(
  v.partial(
    v.object({
      stringValue: v.intersect([
        PropertyValueStringValueSchema,
        v.pipe(
          v.any(),
          v.description('Asset property data of type string (sequence of characters).'),
        ),
      ]),
      integerValue: v.intersect([
        PropertyValueIntegerValueSchema,
        v.pipe(v.any(), v.description('Asset property data of type integer (whole number).')),
      ]),
      doubleValue: v.intersect([
        PropertyValueDoubleValueSchema,
        v.pipe(
          v.any(),
          v.description('Asset property data of type double (floating point number).'),
        ),
      ]),
      booleanValue: v.intersect([
        PropertyValueBooleanValueSchema,
        v.pipe(v.any(), v.description('Asset property data of type Boolean (true or false).')),
      ]),
    }),
  ),
  v.description('Contains an asset property value (of a single type only).'),
)

export type Variant = v.InferOutput<typeof VariantSchema>

export const TimeInSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(9223372036854774),
)

export type TimeInSeconds = v.InferOutput<typeof TimeInSecondsSchema>

export const OffsetInNanosSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(999999999),
)

export type OffsetInNanos = v.InferOutput<typeof OffsetInNanosSchema>

export const TimeInNanosSchema = v.pipe(
  v.object({
    timeInSeconds: v.intersect([
      TimeInSecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp date, in seconds, in the Unix epoch format. Fractional nanosecond data is provided by <code>offsetInNanos</code>.',
        ),
      ),
    ]),
    offsetInNanos: v.optional(
      v.intersect([
        OffsetInNanosSchema,
        v.pipe(v.any(), v.description('The nanosecond offset from <code>timeInSeconds</code>.')),
      ]),
    ),
  }),
  v.description('Contains a timestamp with optional nanosecond granularity.'),
)

export type TimeInNanos = v.InferOutput<typeof TimeInNanosSchema>

export const AssetPropertyValueSchema = v.pipe(
  v.object({
    value: v.intersect([
      VariantSchema,
      v.pipe(v.any(), v.description('The value of the asset property (see <code>Variant</code>).')),
    ]),
    timestamp: v.intersect([
      TimeInNanosSchema,
      v.pipe(v.any(), v.description('The timestamp of the asset property value.')),
    ]),
    quality: v.optional(
      v.intersect([
        QualitySchema,
        v.pipe(v.any(), v.description('The quality of the asset property value.')),
      ]),
    ),
  }),
  v.description('Contains asset property value information.'),
)

export type AssetPropertyValue = v.InferOutput<typeof AssetPropertyValueSchema>

export const BatchGetAssetPropertyValueSuccessEntrySchema = v.pipe(
  v.object({
    entryId: v.intersect([EntryIdSchema, v.pipe(v.any(), v.description('The ID of the entry.'))]),
    assetPropertyValue: v.optional(AssetPropertyValueSchema),
  }),
  v.description(
    'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.',
  ),
)

export type BatchGetAssetPropertyValueSuccessEntry = v.InferOutput<
  typeof BatchGetAssetPropertyValueSuccessEntrySchema
>

export const BatchGetAssetPropertyValueSuccessEntriesSchema = v.array(
  BatchGetAssetPropertyValueSuccessEntrySchema,
)

export type BatchGetAssetPropertyValueSuccessEntries = v.InferOutput<
  typeof BatchGetAssetPropertyValueSuccessEntriesSchema
>

export const BatchGetAssetPropertyValueErrorInfoSchema = v.pipe(
  v.object({
    errorCode: v.intersect([
      BatchGetAssetPropertyValueErrorCodeSchema,
      v.pipe(v.any(), v.description('The error code.')),
    ]),
    errorTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the error occurred, in Unix epoch time.')),
    ]),
  }),
  v.description('The error information, such as the error code and the timestamp.'),
)

export type BatchGetAssetPropertyValueErrorInfo = v.InferOutput<
  typeof BatchGetAssetPropertyValueErrorInfoSchema
>

export const BatchGetAssetPropertyValueSkippedEntrySchema = v.pipe(
  v.object({
    entryId: v.intersect([EntryIdSchema, v.pipe(v.any(), v.description('The ID of the entry.'))]),
    completionStatus: v.intersect([
      BatchEntryCompletionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The completion status of each entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> request.',
        ),
      ),
    ]),
    errorInfo: v.optional(
      v.intersect([
        BatchGetAssetPropertyValueErrorInfoSchema,
        v.pipe(
          v.any(),
          v.description('The error information, such as the error code and the timestamp.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> request.',
  ),
)

export type BatchGetAssetPropertyValueSkippedEntry = v.InferOutput<
  typeof BatchGetAssetPropertyValueSkippedEntrySchema
>

export const BatchGetAssetPropertyValueSkippedEntriesSchema = v.array(
  BatchGetAssetPropertyValueSkippedEntrySchema,
)

export type BatchGetAssetPropertyValueSkippedEntries = v.InferOutput<
  typeof BatchGetAssetPropertyValueSkippedEntriesSchema
>

export const BatchGetAssetPropertyValueResponseSchema = v.object({
  errorEntries: v.intersect([
    BatchGetAssetPropertyValueErrorEntriesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
      ),
    ),
  ]),
  successEntries: v.intersect([
    BatchGetAssetPropertyValueSuccessEntriesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of entries that were processed successfully by this batch request. Each success entry contains the <code>entryId</code> of the entry that succeeded and the latest query result.',
      ),
    ),
  ]),
  skippedEntries: v.intersect([
    BatchGetAssetPropertyValueSkippedEntriesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of entries that were not processed by this batch request. because these entries had been completely processed by previous paginated requests. Each skipped entry contains the <code>entryId</code> of the entry that skipped.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type BatchGetAssetPropertyValueResponse = v.InferOutput<
  typeof BatchGetAssetPropertyValueResponseSchema
>

export const BatchGetAssetPropertyValueEntrySchema = v.pipe(
  v.object({
    entryId: v.intersect([EntryIdSchema, v.pipe(v.any(), v.description('The ID of the entry.'))]),
    assetId: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the asset in which the asset property was created.'),
        ),
      ]),
    ),
    propertyId: v.optional(
      v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the asset property.'))]),
    ),
    propertyAlias: v.optional(
      v.intersect([
        AssetPropertyAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains information for an asset property value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
  ),
)

export type BatchGetAssetPropertyValueEntry = v.InferOutput<
  typeof BatchGetAssetPropertyValueEntrySchema
>

export const BatchGetAssetPropertyValueHistoryErrorCodeSchema = v.picklist([
  'ResourceNotFoundException',
  'InvalidRequestException',
  'AccessDeniedException',
])

export type BatchGetAssetPropertyValueHistoryErrorCode = v.InferOutput<
  typeof BatchGetAssetPropertyValueHistoryErrorCodeSchema
>

export const BatchGetAssetPropertyValueHistoryErrorEntrySchema = v.pipe(
  v.object({
    errorCode: v.intersect([
      BatchGetAssetPropertyValueHistoryErrorCodeSchema,
      v.pipe(v.any(), v.description('The error code.')),
    ]),
    errorMessage: v.intersect([
      ErrorMessageSchema,
      v.pipe(v.any(), v.description('The associated error message.')),
    ]),
    entryId: v.intersect([EntryIdSchema, v.pipe(v.any(), v.description('The ID of the entry.'))]),
  }),
  v.description(
    'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
  ),
)

export type BatchGetAssetPropertyValueHistoryErrorEntry = v.InferOutput<
  typeof BatchGetAssetPropertyValueHistoryErrorEntrySchema
>

export const BatchGetAssetPropertyValueHistoryErrorEntriesSchema = v.array(
  BatchGetAssetPropertyValueHistoryErrorEntrySchema,
)

export type BatchGetAssetPropertyValueHistoryErrorEntries = v.InferOutput<
  typeof BatchGetAssetPropertyValueHistoryErrorEntriesSchema
>

export const AssetPropertyValueHistorySchema = v.array(AssetPropertyValueSchema)

export type AssetPropertyValueHistory = v.InferOutput<typeof AssetPropertyValueHistorySchema>

export const BatchGetAssetPropertyValueHistorySuccessEntrySchema = v.pipe(
  v.object({
    entryId: v.intersect([EntryIdSchema, v.pipe(v.any(), v.description('The ID of the entry.'))]),
    assetPropertyValueHistory: v.intersect([
      AssetPropertyValueHistorySchema,
      v.pipe(
        v.any(),
        v.description('The requested historical values for the specified asset property.'),
      ),
    ]),
  }),
  v.description(
    'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> API.',
  ),
)

export type BatchGetAssetPropertyValueHistorySuccessEntry = v.InferOutput<
  typeof BatchGetAssetPropertyValueHistorySuccessEntrySchema
>

export const BatchGetAssetPropertyValueHistorySuccessEntriesSchema = v.array(
  BatchGetAssetPropertyValueHistorySuccessEntrySchema,
)

export type BatchGetAssetPropertyValueHistorySuccessEntries = v.InferOutput<
  typeof BatchGetAssetPropertyValueHistorySuccessEntriesSchema
>

export const BatchGetAssetPropertyValueHistoryErrorInfoSchema = v.pipe(
  v.object({
    errorCode: v.intersect([
      BatchGetAssetPropertyValueHistoryErrorCodeSchema,
      v.pipe(v.any(), v.description('The error code.')),
    ]),
    errorTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the error occurred, in Unix epoch time.')),
    ]),
  }),
  v.description('The error information, such as the error code and the timestamp.'),
)

export type BatchGetAssetPropertyValueHistoryErrorInfo = v.InferOutput<
  typeof BatchGetAssetPropertyValueHistoryErrorInfoSchema
>

export const BatchGetAssetPropertyValueHistorySkippedEntrySchema = v.pipe(
  v.object({
    entryId: v.intersect([EntryIdSchema, v.pipe(v.any(), v.description('The ID of the entry.'))]),
    completionStatus: v.intersect([
      BatchEntryCompletionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The completion status of each entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValueHistory.html">BatchGetAssetPropertyValueHistory</a> API.',
        ),
      ),
    ]),
    errorInfo: v.optional(
      v.intersect([
        BatchGetAssetPropertyValueHistoryErrorInfoSchema,
        v.pipe(
          v.any(),
          v.description('The error information, such as the error code and the timestamp.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> request.',
  ),
)

export type BatchGetAssetPropertyValueHistorySkippedEntry = v.InferOutput<
  typeof BatchGetAssetPropertyValueHistorySkippedEntrySchema
>

export const BatchGetAssetPropertyValueHistorySkippedEntriesSchema = v.array(
  BatchGetAssetPropertyValueHistorySkippedEntrySchema,
)

export type BatchGetAssetPropertyValueHistorySkippedEntries = v.InferOutput<
  typeof BatchGetAssetPropertyValueHistorySkippedEntriesSchema
>

export const BatchGetAssetPropertyValueHistoryResponseSchema = v.object({
  errorEntries: v.intersect([
    BatchGetAssetPropertyValueHistoryErrorEntriesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
      ),
    ),
  ]),
  successEntries: v.intersect([
    BatchGetAssetPropertyValueHistorySuccessEntriesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of entries that were processed successfully by this batch request. Each success entry contains the <code>entryId</code> of the entry that succeeded and the latest query result.',
      ),
    ),
  ]),
  skippedEntries: v.intersect([
    BatchGetAssetPropertyValueHistorySkippedEntriesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of entries that were not processed by this batch request. because these entries had been completely processed by previous paginated requests. Each skipped entry contains the <code>entryId</code> of the entry that skipped.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type BatchGetAssetPropertyValueHistoryResponse = v.InferOutput<
  typeof BatchGetAssetPropertyValueHistoryResponseSchema
>

export const BatchGetAssetPropertyValueHistoryEntrySchema = v.pipe(
  v.object({
    entryId: v.intersect([EntryIdSchema, v.pipe(v.any(), v.description('The ID of the entry.'))]),
    assetId: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the asset in which the asset property was created.'),
        ),
      ]),
    ),
    propertyId: v.optional(
      v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the asset property.'))]),
    ),
    propertyAlias: v.optional(
      v.intersect([
        AssetPropertyAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
      ]),
    ),
    startDate: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The exclusive start of the range from which to query historical data, expressed in seconds in Unix epoch time.',
          ),
        ),
      ]),
    ),
    endDate: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The inclusive end of the range from which to query historical data, expressed in seconds in Unix epoch time.',
          ),
        ),
      ]),
    ),
    qualities: v.optional(
      v.intersect([
        QualitiesSchema,
        v.pipe(v.any(), v.description('The quality by which to filter asset data.')),
      ]),
    ),
    timeOrdering: v.optional(
      v.intersect([
        TimeOrderingSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The chronological sorting order of the requested information.</p> <p>Default: <code>ASCENDING</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains information for an asset property historical value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
  ),
)

export type BatchGetAssetPropertyValueHistoryEntry = v.InferOutput<
  typeof BatchGetAssetPropertyValueHistoryEntrySchema
>

export const BatchPutAssetPropertyValueErrorCodeSchema = v.picklist([
  'ResourceNotFoundException',
  'InvalidRequestException',
  'InternalFailureException',
  'ServiceUnavailableException',
  'ThrottlingException',
  'LimitExceededException',
  'ConflictingOperationException',
  'TimestampOutOfRangeException',
  'AccessDeniedException',
])

export type BatchPutAssetPropertyValueErrorCode = v.InferOutput<
  typeof BatchPutAssetPropertyValueErrorCodeSchema
>

export const TimestampsSchema = v.array(TimeInNanosSchema)

export type Timestamps = v.InferOutput<typeof TimestampsSchema>

export const BatchPutAssetPropertyErrorSchema = v.pipe(
  v.object({
    errorCode: v.intersect([
      BatchPutAssetPropertyValueErrorCodeSchema,
      v.pipe(v.any(), v.description('The error code.')),
    ]),
    errorMessage: v.intersect([
      ErrorMessageSchema,
      v.pipe(v.any(), v.description('The associated error message.')),
    ]),
    timestamps: v.intersect([
      TimestampsSchema,
      v.pipe(v.any(), v.description('A list of timestamps for each error, if any.')),
    ]),
  }),
  v.description('Contains error information from updating a batch of asset property values.'),
)

export type BatchPutAssetPropertyError = v.InferOutput<typeof BatchPutAssetPropertyErrorSchema>

export const BatchPutAssetPropertyErrorsSchema = v.array(BatchPutAssetPropertyErrorSchema)

export type BatchPutAssetPropertyErrors = v.InferOutput<typeof BatchPutAssetPropertyErrorsSchema>

export const BatchPutAssetPropertyErrorEntrySchema = v.pipe(
  v.object({
    entryId: v.intersect([
      EntryIdSchema,
      v.pipe(v.any(), v.description('The ID of the failed entry.')),
    ]),
    errors: v.intersect([
      BatchPutAssetPropertyErrorsSchema,
      v.pipe(v.any(), v.description('The list of update property value errors.')),
    ]),
  }),
  v.description(
    'Contains error information for asset property value entries that are associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchPutAssetPropertyValue.html">BatchPutAssetPropertyValue</a> API.',
  ),
)

export type BatchPutAssetPropertyErrorEntry = v.InferOutput<
  typeof BatchPutAssetPropertyErrorEntrySchema
>

export const BatchPutAssetPropertyErrorEntriesSchema = v.array(
  BatchPutAssetPropertyErrorEntrySchema,
)

export type BatchPutAssetPropertyErrorEntries = v.InferOutput<
  typeof BatchPutAssetPropertyErrorEntriesSchema
>

export const BatchPutAssetPropertyValueResponseSchema = v.object({
  errorEntries: v.intersect([
    BatchPutAssetPropertyErrorEntriesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of the errors (if any) associated with the batch put request. Each error entry contains the <code>entryId</code> of the entry that failed.',
      ),
    ),
  ]),
})

export type BatchPutAssetPropertyValueResponse = v.InferOutput<
  typeof BatchPutAssetPropertyValueResponseSchema
>

export const AssetPropertyValuesSchema = v.array(AssetPropertyValueSchema)

export type AssetPropertyValues = v.InferOutput<typeof AssetPropertyValuesSchema>

export const PutAssetPropertyValueEntrySchema = v.pipe(
  v.object({
    entryId: v.intersect([
      EntryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user specified ID for the entry. You can use this ID to identify which entries failed.',
        ),
      ),
    ]),
    assetId: v.optional(
      v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the asset to update.'))]),
    ),
    propertyId: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(v.any(), v.description('The ID of the asset property for this entry.')),
      ]),
    ),
    propertyAlias: v.optional(
      v.intersect([
        AssetPropertyAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
      ]),
    ),
    propertyValues: v.intersect([
      AssetPropertyValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of property values to upload. You can specify up to 10 <code>propertyValues</code> array elements. ',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains a list of value updates for an asset property in the list of asset entries consumed by the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchPutAssetPropertyValue.html">BatchPutAssetPropertyValue</a> API operation.',
  ),
)

export type PutAssetPropertyValueEntry = v.InferOutput<typeof PutAssetPropertyValueEntrySchema>

export const ARNSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type ARN = v.InferOutput<typeof ARNSchema>

export const CreateAccessPolicyResponseSchema = v.object({
  accessPolicyId: v.intersect([
    IDSchema,
    v.pipe(v.any(), v.description('The ID of the access policy.')),
  ]),
  accessPolicyArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the access policy, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:access-policy/${AccessPolicyId}</code> </p>',
      ),
    ),
  ]),
})

export type CreateAccessPolicyResponse = v.InferOutput<typeof CreateAccessPolicyResponseSchema>

export const IdentityIdSchema = v.pipe(
  v.string(),
  v.regex(/\S+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type IdentityId = v.InferOutput<typeof IdentityIdSchema>

export const UserIdentitySchema = v.pipe(
  v.object({
    id: v.intersect([
      IdentityIdSchema,
      v.pipe(v.any(), v.description('The IAM Identity Center ID of the user.')),
    ]),
  }),
  v.description('Contains information for a user identity in an access policy.'),
)

export type UserIdentity = v.InferOutput<typeof UserIdentitySchema>

export const GroupIdentitySchema = v.pipe(
  v.object({
    id: v.intersect([
      IdentityIdSchema,
      v.pipe(v.any(), v.description('The IAM Identity Center ID of the group.')),
    ]),
  }),
  v.description('Contains information for a group identity in an access policy.'),
)

export type GroupIdentity = v.InferOutput<typeof GroupIdentitySchema>

export const IAMUserIdentitySchema = v.pipe(
  v.object({
    arn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the IAM user. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM ARNs</a> in the <i>IAM User Guide</i>.</p> <note> <p>If you delete the IAM user, access policies that contain this identity include an empty <code>arn</code>. You can delete the access policy for the IAM user that no longer exists.</p> </note>',
        ),
      ),
    ]),
  }),
  v.description('Contains information about an Identity and Access Management user.'),
)

export type IAMUserIdentity = v.InferOutput<typeof IAMUserIdentitySchema>

export const IAMRoleIdentitySchema = v.pipe(
  v.object({
    arn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM ARNs</a> in the <i>IAM User Guide</i>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains information about an Identity and Access Management role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM roles</a> in the <i>IAM User Guide</i>.',
  ),
)

export type IAMRoleIdentity = v.InferOutput<typeof IAMRoleIdentitySchema>

export const PortalResourceSchema = v.pipe(
  v.object({
    id: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the portal.'))]),
  }),
  v.description('Identifies an IoT SiteWise Monitor portal.'),
)

export type PortalResource = v.InferOutput<typeof PortalResourceSchema>

export const ProjectResourceSchema = v.pipe(
  v.object({
    id: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the project.'))]),
  }),
  v.description('Identifies a specific IoT SiteWise Monitor project.'),
)

export type ProjectResource = v.InferOutput<typeof ProjectResourceSchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const AssetStateSchema = v.picklist(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'FAILED'])

export type AssetState = v.InferOutput<typeof AssetStateSchema>

export const ErrorCodeSchema = v.picklist(['VALIDATION_ERROR', 'INTERNAL_FAILURE'])

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const DetailedErrorCodeSchema = v.picklist([
  'INCOMPATIBLE_COMPUTE_LOCATION',
  'INCOMPATIBLE_FORWARDING_CONFIGURATION',
])

export type DetailedErrorCode = v.InferOutput<typeof DetailedErrorCodeSchema>

export const DetailedErrorMessageSchema = v.string()

export type DetailedErrorMessage = v.InferOutput<typeof DetailedErrorMessageSchema>

export const DetailedErrorSchema = v.pipe(
  v.object({
    code: v.intersect([
      DetailedErrorCodeSchema,
      v.pipe(v.any(), v.description('The error code. ')),
    ]),
    message: v.intersect([
      DetailedErrorMessageSchema,
      v.pipe(v.any(), v.description('The error message. ')),
    ]),
  }),
  v.description('Contains detailed error information. '),
)

export type DetailedError = v.InferOutput<typeof DetailedErrorSchema>

export const DetailedErrorsSchema = v.array(DetailedErrorSchema)

export type DetailedErrors = v.InferOutput<typeof DetailedErrorsSchema>

export const ErrorDetailsSchema = v.pipe(
  v.object({
    code: v.intersect([ErrorCodeSchema, v.pipe(v.any(), v.description('The error code.'))]),
    message: v.intersect([
      ErrorMessageSchema,
      v.pipe(v.any(), v.description('The error message.')),
    ]),
    details: v.optional(
      v.intersect([
        DetailedErrorsSchema,
        v.pipe(v.any(), v.description(' A list of detailed errors. ')),
      ]),
    ),
  }),
  v.description('Contains the details of an IoT SiteWise error.'),
)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const AssetStatusSchema = v.pipe(
  v.object({
    state: v.intersect([
      AssetStateSchema,
      v.pipe(v.any(), v.description('The current status of the asset.')),
    ]),
    error: v.optional(
      v.intersect([
        ErrorDetailsSchema,
        v.pipe(v.any(), v.description('Contains associated error information, if any.')),
      ]),
    ),
  }),
  v.description(
    'Contains information about the current status of an asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-and-model-states.html">Asset and model states</a> in the <i>IoT SiteWise User Guide</i>.',
  ),
)

export type AssetStatus = v.InferOutput<typeof AssetStatusSchema>

export const CreateAssetResponseSchema = v.object({
  assetId: v.intersect([
    IDSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the asset. This ID uniquely identifies the asset within IoT SiteWise and can be used with other IoT SiteWise APIs.',
      ),
    ),
  ]),
  assetArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
      ),
    ),
  ]),
  assetStatus: v.intersect([
    AssetStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'The status of the asset, which contains a state (<code>CREATING</code> after successfully calling this operation) and any error message.',
      ),
    ),
  ]),
})

export type CreateAssetResponse = v.InferOutput<typeof CreateAssetResponseSchema>

export const AssetModelStateSchema = v.picklist([
  'CREATING',
  'ACTIVE',
  'UPDATING',
  'PROPAGATING',
  'DELETING',
  'FAILED',
])

export type AssetModelState = v.InferOutput<typeof AssetModelStateSchema>

export const AssetModelStatusSchema = v.pipe(
  v.object({
    state: v.intersect([
      AssetModelStateSchema,
      v.pipe(v.any(), v.description('The current state of the asset model.')),
    ]),
    error: v.optional(
      v.intersect([
        ErrorDetailsSchema,
        v.pipe(v.any(), v.description('Contains associated error information, if any.')),
      ]),
    ),
  }),
  v.description(
    'Contains current status information for an asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-and-model-states.html">Asset and model states</a> in the <i>IoT SiteWise User Guide</i>.',
  ),
)

export type AssetModelStatus = v.InferOutput<typeof AssetModelStatusSchema>

export const CreateAssetModelResponseSchema = v.object({
  assetModelId: v.intersect([
    IDSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the asset model. You can use this ID when you call other IoT SiteWise APIs.',
      ),
    ),
  ]),
  assetModelArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset model, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}</code> </p>',
      ),
    ),
  ]),
  assetModelStatus: v.intersect([
    AssetModelStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'The status of the asset model, which contains a state (<code>CREATING</code> after successfully calling this operation) and any error message.',
      ),
    ),
  ]),
})

export type CreateAssetModelResponse = v.InferOutput<typeof CreateAssetModelResponseSchema>

export const NameSchema = v.pipe(
  v.string(),
  v.regex(/[^\u0000-\u001F\u007F]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type Name = v.InferOutput<typeof NameSchema>

export const PropertyDataTypeSchema = v.picklist([
  'STRING',
  'INTEGER',
  'DOUBLE',
  'BOOLEAN',
  'STRUCT',
])

export type PropertyDataType = v.InferOutput<typeof PropertyDataTypeSchema>

export const PropertyUnitSchema = v.pipe(
  v.string(),
  v.regex(/[^\u0000-\u001F\u007F]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type PropertyUnit = v.InferOutput<typeof PropertyUnitSchema>

export const DefaultValueSchema = v.pipe(
  v.string(),
  v.regex(/[^\u0000-\u001F\u007F]+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type DefaultValue = v.InferOutput<typeof DefaultValueSchema>

export const AttributeSchema = v.pipe(
  v.partial(
    v.object({
      defaultValue: v.intersect([
        DefaultValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default value of the asset model property attribute. All assets that you create from the asset model contain this attribute value. You can update an attribute\'s value after you create an asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/update-attribute-values.html">Updating attribute values</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains an asset attribute property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#attributes">Attributes</a> in the <i>IoT SiteWise User Guide</i>.',
  ),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const ForwardingConfigStateSchema = v.picklist(['DISABLED', 'ENABLED'])

export type ForwardingConfigState = v.InferOutput<typeof ForwardingConfigStateSchema>

export const ForwardingConfigSchema = v.pipe(
  v.object({
    state: v.intersect([
      ForwardingConfigStateSchema,
      v.pipe(v.any(), v.description('The forwarding state for the given property. ')),
    ]),
  }),
  v.description('The forwarding configuration for a given property.'),
)

export type ForwardingConfig = v.InferOutput<typeof ForwardingConfigSchema>

export const MeasurementProcessingConfigSchema = v.pipe(
  v.object({
    forwardingConfig: v.intersect([
      ForwardingConfigSchema,
      v.pipe(
        v.any(),
        v.description('The forwarding configuration for the given measurement property. '),
      ),
    ]),
  }),
  v.description(
    'The processing configuration for the given measurement property. You can configure measurements to be kept at the edge or forwarded to the Amazon Web Services Cloud. By default, measurements are forwarded to the cloud.',
  ),
)

export type MeasurementProcessingConfig = v.InferOutput<typeof MeasurementProcessingConfigSchema>

export const MeasurementSchema = v.pipe(
  v.partial(
    v.object({
      processingConfig: v.intersect([
        MeasurementProcessingConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The processing configuration for the given measurement property. You can configure measurements to be kept at the edge or forwarded to the Amazon Web Services Cloud. By default, measurements are forwarded to the cloud.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains an asset measurement property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#measurements">Measurements</a> in the <i>IoT SiteWise User Guide</i>.',
  ),
)

export type Measurement = v.InferOutput<typeof MeasurementSchema>

export const ExpressionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type Expression = v.InferOutput<typeof ExpressionSchema>

export const VariableNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z][a-z0-9_]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type VariableName = v.InferOutput<typeof VariableNameSchema>

export const MacroSchema = v.pipe(
  v.string(),
  v.regex(/[^\u0000-\u001F\u007F]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type Macro = v.InferOutput<typeof MacroSchema>

export const VariableValueSchema = v.pipe(
  v.object({
    propertyId: v.intersect([
      MacroSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ID of the property to use as the variable. You can use the property <code>name</code> if it's from the same asset model.",
        ),
      ),
    ]),
    hierarchyId: v.optional(
      v.intersect([
        MacroSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the hierarchy to query for the property ID. You can use the hierarchy\'s name instead of the hierarchy\'s ID.</p> <p>You use a hierarchy ID instead of a model ID because you can have several hierarchies using the same model and therefore the same <code>propertyId</code>. For example, you might have separately grouped assets that come from the same asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Identifies a property value used in an expression.'),
)

export type VariableValue = v.InferOutput<typeof VariableValueSchema>

export const ExpressionVariableSchema = v.pipe(
  v.object({
    name: v.intersect([
      VariableNameSchema,
      v.pipe(
        v.any(),
        v.description('The friendly name of the variable to be used in the expression.'),
      ),
    ]),
    value: v.intersect([
      VariableValueSchema,
      v.pipe(
        v.any(),
        v.description('The variable that identifies an asset property from which to use values.'),
      ),
    ]),
  }),
  v.description('Contains expression variable information.'),
)

export type ExpressionVariable = v.InferOutput<typeof ExpressionVariableSchema>

export const ExpressionVariablesSchema = v.array(ExpressionVariableSchema)

export type ExpressionVariables = v.InferOutput<typeof ExpressionVariablesSchema>

export const ComputeLocationSchema = v.picklist(['EDGE', 'CLOUD'])

export type ComputeLocation = v.InferOutput<typeof ComputeLocationSchema>

export const TransformProcessingConfigSchema = v.pipe(
  v.object({
    computeLocation: v.intersect([
      ComputeLocationSchema,
      v.pipe(v.any(), v.description('The compute location for the given transform property. ')),
    ]),
    forwardingConfig: v.optional(ForwardingConfigSchema),
  }),
  v.description(
    'The processing configuration for the given transform property. You can configure transforms to be kept at the edge or forwarded to the Amazon Web Services Cloud. You can also configure transforms to be computed at the edge or in the cloud.',
  ),
)

export type TransformProcessingConfig = v.InferOutput<typeof TransformProcessingConfigSchema>

export const TransformSchema = v.pipe(
  v.object({
    expression: v.intersect([
      ExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The mathematical expression that defines the transformation function. You can specify up to 10 variables per expression. You can specify up to 10 functions per expression. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        ),
      ),
    ]),
    variables: v.intersect([
      ExpressionVariablesSchema,
      v.pipe(v.any(), v.description('The list of variables used in the expression.')),
    ]),
    processingConfig: v.optional(
      v.intersect([
        TransformProcessingConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The processing configuration for the given transform property. You can configure transforms to be kept at the edge or forwarded to the Amazon Web Services Cloud. You can also configure transforms to be computed at the edge or in the cloud.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains an asset transform property. A transform is a one-to-one mapping of a property\'s data points from one form to another. For example, you can use a transform to convert a Celsius data stream to Fahrenheit by applying the transformation expression to each data point of the Celsius stream. A transform can only have a data type of <code>DOUBLE</code> and consume properties with data types of <code>INTEGER</code> or <code>DOUBLE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#transforms">Transforms</a> in the <i>IoT SiteWise User Guide</i>.</p>',
  ),
)

export type Transform = v.InferOutput<typeof TransformSchema>

export const IntervalSchema = v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(23))

export type Interval = v.InferOutput<typeof IntervalSchema>

export const OffsetSchema = v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(25))

export type Offset = v.InferOutput<typeof OffsetSchema>

export const TumblingWindowSchema = v.pipe(
  v.object({
    interval: v.intersect([
      IntervalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The time interval for the tumbling window. The interval time must be between 1 minute and 1 week.</p> <p>IoT SiteWise computes the <code>1w</code> interval the end of Sunday at midnight each week (UTC), the <code>1d</code> interval at the end of each day at midnight (UTC), the <code>1h</code> interval at the end of each hour, and so on. </p> <p>When IoT SiteWise aggregates data points for metric computations, the start of each interval is exclusive and the end of each interval is inclusive. IoT SiteWise places the computed data point at the end of the interval.</p>',
        ),
      ),
    ]),
    offset: v.optional(
      v.intersect([
        OffsetSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The offset for the tumbling window. The <code>offset</code> parameter accepts the following:</p> <ul> <li> <p>The offset time.</p> <p>For example, if you specify <code>18h</code> for <code>offset</code> and <code>1d</code> for <code>interval</code>, IoT SiteWise aggregates data in one of the following ways:</p> <ul> <li> <p>If you create the metric before or at 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) on the day when you create the metric.</p> </li> <li> <p>If you create the metric after 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) the next day.</p> </li> </ul> </li> <li> <p>The ISO 8601 format.</p> <p>For example, if you specify <code>PT18H</code> for <code>offset</code> and <code>1d</code> for <code>interval</code>, IoT SiteWise aggregates data in one of the following ways:</p> <ul> <li> <p>If you create the metric before or at 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) on the day when you create the metric.</p> </li> <li> <p>If you create the metric after 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) the next day.</p> </li> </ul> </li> <li> <p>The 24-hour clock.</p> <p>For example, if you specify <code>00:03:00</code> for <code>offset</code>, <code>5m</code> for <code>interval</code>, and you create the metric at 2 PM (UTC), you get the first aggregation result at 2:03 PM (UTC). You get the second aggregation result at 2:08 PM (UTC). </p> </li> <li> <p>The offset time zone.</p> <p>For example, if you specify <code>2021-07-23T18:00-08</code> for <code>offset</code> and <code>1d</code> for <code>interval</code>, IoT SiteWise aggregates data in one of the following ways:</p> <ul> <li> <p>If you create the metric before or at 6 PM (PST), you get the first aggregation result at 6 PM (PST) on the day when you create the metric.</p> </li> <li> <p>If you create the metric after 6 PM (PST), you get the first aggregation result at 6 PM (PST) the next day.</p> </li> </ul> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains a tumbling window, which is a repeating fixed-sized, non-overlapping, and contiguous time window. You can use this window in metrics to aggregate data from properties and other assets.</p> <p>You can use <code>m</code>, <code>h</code>, <code>d</code>, and <code>w</code> when you specify an interval or offset. Note that <code>m</code> represents minutes, <code>h</code> represents hours, <code>d</code> represents days, and <code>w</code> represents weeks. You can also use <code>s</code> to represent seconds in <code>offset</code>.</p> <p>The <code>interval</code> and <code>offset</code> parameters support the <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 format</a>. For example, <code>PT5S</code> represents 5 seconds, <code>PT5M</code> represents 5 minutes, and <code>PT5H</code> represents 5 hours.</p>',
  ),
)

export type TumblingWindow = v.InferOutput<typeof TumblingWindowSchema>

export const MetricWindowSchema = v.pipe(
  v.partial(
    v.object({
      tumbling: v.intersect([
        TumblingWindowSchema,
        v.pipe(v.any(), v.description('The tumbling time interval window.')),
      ]),
    }),
  ),
  v.description(
    'Contains a time interval window used for data aggregate computations (for example, average, sum, count, and so on).',
  ),
)

export type MetricWindow = v.InferOutput<typeof MetricWindowSchema>

export const MetricProcessingConfigSchema = v.pipe(
  v.object({
    computeLocation: v.intersect([
      ComputeLocationSchema,
      v.pipe(v.any(), v.description('The compute location for the given metric property. ')),
    ]),
  }),
  v.description(
    'The processing configuration for the given metric property. You can configure metrics to be computed at the edge or in the Amazon Web Services Cloud. By default, metrics are forwarded to the cloud.',
  ),
)

export type MetricProcessingConfig = v.InferOutput<typeof MetricProcessingConfigSchema>

export const MetricSchema = v.pipe(
  v.object({
    expression: v.intersect([
      ExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The mathematical expression that defines the metric aggregation function. You can specify up to 10 variables per expression. You can specify up to 10 functions per expression. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        ),
      ),
    ]),
    variables: v.intersect([
      ExpressionVariablesSchema,
      v.pipe(v.any(), v.description('The list of variables used in the expression.')),
    ]),
    window: v.intersect([
      MetricWindowSchema,
      v.pipe(
        v.any(),
        v.description(
          "The window (time interval) over which IoT SiteWise computes the metric's aggregation expression. IoT SiteWise computes one data point per <code>window</code>.",
        ),
      ),
    ]),
    processingConfig: v.optional(
      v.intersect([
        MetricProcessingConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The processing configuration for the given metric property. You can configure metrics to be computed at the edge or in the Amazon Web Services Cloud. By default, metrics are forwarded to the cloud.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains an asset metric property. With metrics, you can calculate aggregate functions, such as an average, maximum, or minimum, as specified through an expression. A metric maps several values to a single value (such as a sum).</p> <p>The maximum number of dependent/cascading variables used in any one metric calculation is 10. Therefore, a <i>root</i> metric can have up to 10 cascading metrics in its computational dependency tree. Additionally, a metric can only have a data type of <code>DOUBLE</code> and consume properties with data types of <code>INTEGER</code> or <code>DOUBLE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#metrics">Metrics</a> in the <i>IoT SiteWise User Guide</i>.</p>',
  ),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const PropertyTypeSchema = v.pipe(
  v.partial(
    v.object({
      attribute: v.intersect([
        AttributeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies an asset attribute property. An attribute generally contains static information, such as the serial number of an <a href="https://en.wikipedia.org/wiki/Internet_of_things#Industrial_applications">IIoT</a> wind turbine.',
          ),
        ),
      ]),
      measurement: v.intersect([
        MeasurementSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies an asset measurement property. A measurement represents a device's raw sensor data stream, such as timestamped temperature values or timestamped power values.",
          ),
        ),
      ]),
      transform: v.intersect([
        TransformSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies an asset transform property. A transform contains a mathematical expression that maps a property's data points from one form to another, such as a unit conversion from Celsius to Fahrenheit.",
          ),
        ),
      ]),
      metric: v.intersect([
        MetricSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies an asset metric property. A metric contains a mathematical expression that uses aggregate functions to process all input data points over a time interval and output a single data point, such as to calculate the average hourly temperature.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains a property type, which can be one of <code>attribute</code>, <code>measurement</code>, <code>metric</code>, or <code>transform</code>.',
  ),
)

export type PropertyType = v.InferOutput<typeof PropertyTypeSchema>

export const AssetModelPropertyDefinitionSchema = v.pipe(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the property definition.')),
    ]),
    dataType: v.intersect([
      PropertyDataTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The data type of the property definition.</p> <p>If you specify <code>STRUCT</code>, you must also specify <code>dataTypeSpec</code> to identify the type of the structure for this property.</p>',
        ),
      ),
    ]),
    dataTypeSpec: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The data type of the structure for this property. This parameter is required on properties that have the <code>STRUCT</code> data type.</p> <p>The options for this parameter depend on the type of the composite model in which you define this property. Use <code>AWS/ALARM_STATE</code> for alarm state in alarm composite models.</p>',
          ),
        ),
      ]),
    ),
    unit: v.optional(
      v.intersect([
        PropertyUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unit of the property definition, such as <code>Newtons</code> or <code>RPM</code>.',
          ),
        ),
      ]),
    ),
    type: v.intersect([
      PropertyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The property definition type (see <code>PropertyType</code>). You can only specify one type in a property definition.',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains an asset model property definition. This property definition is applied to all assets created from the asset model.',
  ),
)

export type AssetModelPropertyDefinition = v.InferOutput<typeof AssetModelPropertyDefinitionSchema>

export const AssetModelHierarchyDefinitionSchema = v.pipe(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the asset model hierarchy definition (as specified in the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_CreateAssetModel.html">CreateAssetModel</a> or <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetModel.html">UpdateAssetModel</a> API operation).',
        ),
      ),
    ]),
    childAssetModelId: v.intersect([
      IDSchema,
      v.pipe(v.any(), v.description('The ID of an asset model for this hierarchy.')),
    ]),
  }),
  v.description(
    'Contains an asset model hierarchy used in asset model creation. An asset model hierarchy determines the kind (or type) of asset that can belong to a hierarchy.',
  ),
)

export type AssetModelHierarchyDefinition = v.InferOutput<
  typeof AssetModelHierarchyDefinitionSchema
>

export const DescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[^\u0000-\u001F\u007F]+/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const AssetModelCompositeModelDefinitionSchema = v.pipe(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the composite model.')),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the composite model.')),
      ]),
    ),
    type: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of the composite model. For alarm composite models, this type is <code>AWS/ALARM</code>.',
        ),
      ),
    ]),
    properties: v.optional(
      v.pipe(v.any(), v.description('The asset property definitions for this composite model.')),
    ),
  }),
  v.description(
    'Contains a composite model definition in an asset model. This composite model definition is applied to all assets created from the asset model.',
  ),
)

export type AssetModelCompositeModelDefinition = v.InferOutput<
  typeof AssetModelCompositeModelDefinitionSchema
>

export const JobStatusSchema = v.picklist([
  'PENDING',
  'CANCELLED',
  'RUNNING',
  'COMPLETED',
  'FAILED',
  'COMPLETED_WITH_FAILURES',
])

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const CreateBulkImportJobResponseSchema = v.object({
  jobId: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the job.'))]),
  jobName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The unique name that helps identify the job request.')),
  ]),
  jobStatus: v.intersect([
    JobStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The status of the bulk import job can be one of following values.</p> <ul> <li> <p> <code>PENDING</code> – IoT SiteWise is waiting for the current bulk import job to finish.</p> </li> <li> <p> <code>CANCELLED</code> – The bulk import job has been canceled.</p> </li> <li> <p> <code>RUNNING</code> – IoT SiteWise is processing your request to import your data from Amazon S3.</p> </li> <li> <p> <code>COMPLETED</code> – IoT SiteWise successfully completed your request to import data from Amazon S3.</p> </li> <li> <p> <code>FAILED</code> – IoT SiteWise couldn't process your request to import data from Amazon S3. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> <li> <p> <code>COMPLETED_WITH_FAILURES</code> – IoT SiteWise completed your request to import data from Amazon S3 with errors. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> </ul>",
      ),
    ),
  ]),
})

export type CreateBulkImportJobResponse = v.InferOutput<typeof CreateBulkImportJobResponseSchema>

export const BucketSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(63))

export type Bucket = v.InferOutput<typeof BucketSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const FileSchema = v.pipe(
  v.object({
    bucket: v.intersect([
      BucketSchema,
      v.pipe(
        v.any(),
        v.description('The name of the Amazon S3 bucket from which data is imported.'),
      ),
    ]),
    key: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The key of the Amazon S3 object that contains your data. Each object has a key that is a unique identifier. Each object has exactly one key.',
        ),
      ),
    ]),
    versionId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version ID to identify a specific version of the Amazon S3 object that contains your data.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The file in Amazon S3 where your data is saved. '),
)

export type File = v.InferOutput<typeof FileSchema>

export const ColumnNameSchema = v.picklist([
  'ALIAS',
  'ASSET_ID',
  'PROPERTY_ID',
  'DATA_TYPE',
  'TIMESTAMP_SECONDS',
  'TIMESTAMP_NANO_OFFSET',
  'QUALITY',
  'VALUE',
])

export type ColumnName = v.InferOutput<typeof ColumnNameSchema>

export const ColumnNamesSchema = v.array(ColumnNameSchema)

export type ColumnNames = v.InferOutput<typeof ColumnNamesSchema>

export const CsvSchema = v.pipe(
  v.partial(
    v.object({
      columnNames: v.intersect([
        ColumnNamesSchema,
        v.pipe(v.any(), v.description('The column names specified in the .csv file.')),
      ]),
    }),
  ),
  v.description('A .csv file.'),
)

export type Csv = v.InferOutput<typeof CsvSchema>

export const FileFormatSchema = v.pipe(
  v.partial(
    v.object({
      csv: v.intersect([CsvSchema, v.pipe(v.any(), v.description('The .csv file format.'))]),
    }),
  ),
  v.description('The file format of the data.'),
)

export type FileFormat = v.InferOutput<typeof FileFormatSchema>

export const CreateDashboardResponseSchema = v.object({
  dashboardId: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the dashboard.'))]),
  dashboardArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the dashboard, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:dashboard/${DashboardId}</code> </p>',
      ),
    ),
  ]),
})

export type CreateDashboardResponse = v.InferOutput<typeof CreateDashboardResponseSchema>

export const CreateGatewayResponseSchema = v.object({
  gatewayId: v.intersect([
    IDSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the gateway device. You can use this ID when you call other IoT SiteWise APIs.',
      ),
    ),
  ]),
  gatewayArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the gateway, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:gateway/${GatewayId}</code> </p>',
      ),
    ),
  ]),
})

export type CreateGatewayResponse = v.InferOutput<typeof CreateGatewayResponseSchema>

export const GreengrassSchema = v.pipe(
  v.object({
    groupArn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Greengrass group. For more information about how to find a group\'s ARN, see <a href="https://docs.aws.amazon.com/greengrass/latest/apireference/listgroups-get.html">ListGroups</a> and <a href="https://docs.aws.amazon.com/greengrass/latest/apireference/getgroup-get.html">GetGroup</a> in the <i>IoT Greengrass API Reference</i>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains details for a gateway that runs on IoT Greengrass. To create a gateway that runs on IoT Greengrass, you must add the IoT SiteWise connector to a Greengrass group and deploy it. Your Greengrass group must also have permissions to upload data to IoT SiteWise. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/gateway-connector.html">Ingesting data using a gateway</a> in the <i>IoT SiteWise User Guide</i>.',
  ),
)

export type Greengrass = v.InferOutput<typeof GreengrassSchema>

export const CoreDeviceThingNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type CoreDeviceThingName = v.InferOutput<typeof CoreDeviceThingNameSchema>

export const GreengrassV2Schema = v.pipe(
  v.object({
    coreDeviceThingName: v.intersect([
      CoreDeviceThingNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the IoT thing for your IoT Greengrass V2 core device.'),
      ),
    ]),
  }),
  v.description(
    'Contains details for a gateway that runs on IoT Greengrass V2. To create a gateway that runs on IoT Greengrass V2, you must deploy the IoT SiteWise Edge component to your gateway device. Your <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/device-service-role.html">Greengrass device role</a> must use the <code>AWSIoTSiteWiseEdgeAccess</code> policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/sw-gateways.html">Using IoT SiteWise at the edge</a> in the <i>IoT SiteWise User Guide</i>.',
  ),
)

export type GreengrassV2 = v.InferOutput<typeof GreengrassV2Schema>

export const UrlSchema = v.pipe(
  v.string(),
  v.regex(/^(http|https)\:\/\/\S+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const PortalStateSchema = v.picklist([
  'CREATING',
  'UPDATING',
  'DELETING',
  'ACTIVE',
  'FAILED',
])

export type PortalState = v.InferOutput<typeof PortalStateSchema>

export const MonitorErrorCodeSchema = v.picklist([
  'INTERNAL_FAILURE',
  'VALIDATION_ERROR',
  'LIMIT_EXCEEDED',
])

export type MonitorErrorCode = v.InferOutput<typeof MonitorErrorCodeSchema>

export const MonitorErrorMessageSchema = v.string()

export type MonitorErrorMessage = v.InferOutput<typeof MonitorErrorMessageSchema>

export const MonitorErrorDetailsSchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        MonitorErrorCodeSchema,
        v.pipe(v.any(), v.description('The error code.')),
      ]),
      message: v.intersect([
        MonitorErrorMessageSchema,
        v.pipe(v.any(), v.description('The error message.')),
      ]),
    }),
  ),
  v.description('Contains IoT SiteWise Monitor error details.'),
)

export type MonitorErrorDetails = v.InferOutput<typeof MonitorErrorDetailsSchema>

export const PortalStatusSchema = v.pipe(
  v.object({
    state: v.intersect([
      PortalStateSchema,
      v.pipe(v.any(), v.description('The current state of the portal.')),
    ]),
    error: v.optional(
      v.intersect([
        MonitorErrorDetailsSchema,
        v.pipe(v.any(), v.description('Contains associated error information, if any.')),
      ]),
    ),
  }),
  v.description('Contains information about the current status of a portal.'),
)

export type PortalStatus = v.InferOutput<typeof PortalStatusSchema>

export const SSOApplicationIdSchema = v.pipe(
  v.string(),
  v.regex(/^[!-~]*/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type SSOApplicationId = v.InferOutput<typeof SSOApplicationIdSchema>

export const CreatePortalResponseSchema = v.object({
  portalId: v.intersect([
    IDSchema,
    v.pipe(v.any(), v.description('The ID of the created portal.')),
  ]),
  portalArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the portal, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:portal/${PortalId}</code> </p>',
      ),
    ),
  ]),
  portalStartUrl: v.intersect([
    UrlSchema,
    v.pipe(
      v.any(),
      v.description(
        'The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use IAM Identity Center for authentication. For portals that use IAM for authentication, you must use the IoT SiteWise console to get a URL that you can use to access the portal.',
      ),
    ),
  ]),
  portalStatus: v.intersect([
    PortalStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'The status of the portal, which contains a state (<code>CREATING</code> after successfully calling this operation) and any error message.',
      ),
    ),
  ]),
  ssoApplicationId: v.intersect([
    SSOApplicationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The associated IAM Identity Center application ID, if the portal uses IAM Identity Center.',
      ),
    ),
  ]),
})

export type CreatePortalResponse = v.InferOutput<typeof CreatePortalResponseSchema>

export const ImageFileDataSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1500000))

export type ImageFileData = v.InferOutput<typeof ImageFileDataSchema>

export const ImageFileTypeSchema = v.literal('PNG')

export type ImageFileType = v.InferOutput<typeof ImageFileTypeSchema>

export const CreateProjectResponseSchema = v.object({
  projectId: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the project.'))]),
  projectArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the project, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:project/${ProjectId}</code> </p>',
      ),
    ),
  ]),
})

export type CreateProjectResponse = v.InferOutput<typeof CreateProjectResponseSchema>

export const DeleteAccessPolicyResponseSchema = v.partial(v.object({}))

export type DeleteAccessPolicyResponse = v.InferOutput<typeof DeleteAccessPolicyResponseSchema>

export const DeleteAssetResponseSchema = v.object({
  assetStatus: v.intersect([
    AssetStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'The status of the asset, which contains a state (<code>DELETING</code> after successfully calling this operation) and any error message.',
      ),
    ),
  ]),
})

export type DeleteAssetResponse = v.InferOutput<typeof DeleteAssetResponseSchema>

export const DeleteAssetModelResponseSchema = v.object({
  assetModelStatus: v.intersect([
    AssetModelStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'The status of the asset model, which contains a state (<code>DELETING</code> after successfully calling this operation) and any error message.',
      ),
    ),
  ]),
})

export type DeleteAssetModelResponse = v.InferOutput<typeof DeleteAssetModelResponseSchema>

export const DeleteDashboardResponseSchema = v.partial(v.object({}))

export type DeleteDashboardResponse = v.InferOutput<typeof DeleteDashboardResponseSchema>

export const DeletePortalResponseSchema = v.object({
  portalStatus: v.intersect([
    PortalStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'The status of the portal, which contains a state (<code>DELETING</code> after successfully calling this operation) and any error message.',
      ),
    ),
  ]),
})

export type DeletePortalResponse = v.InferOutput<typeof DeletePortalResponseSchema>

export const DeleteProjectResponseSchema = v.partial(v.object({}))

export type DeleteProjectResponse = v.InferOutput<typeof DeleteProjectResponseSchema>

export const IdentitySchema = v.pipe(
  v.partial(
    v.object({
      user: v.intersect([
        UserIdentitySchema,
        v.pipe(v.any(), v.description('An IAM Identity Center user identity.')),
      ]),
      group: v.intersect([
        GroupIdentitySchema,
        v.pipe(v.any(), v.description('An IAM Identity Center group identity.')),
      ]),
      iamUser: v.intersect([
        IAMUserIdentitySchema,
        v.pipe(v.any(), v.description('An IAM user identity.')),
      ]),
      iamRole: v.intersect([
        IAMRoleIdentitySchema,
        v.pipe(v.any(), v.description('An IAM role identity.')),
      ]),
    }),
  ),
  v.description(
    '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
  ),
)

export type Identity = v.InferOutput<typeof IdentitySchema>

export const ResourceSchema = v.pipe(
  v.partial(
    v.object({
      portal: v.intersect([
        PortalResourceSchema,
        v.pipe(v.any(), v.description('A portal resource.')),
      ]),
      project: v.intersect([
        ProjectResourceSchema,
        v.pipe(v.any(), v.description('A project resource.')),
      ]),
    }),
  ),
  v.description('Contains an IoT SiteWise Monitor resource ID for a portal or project.'),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const PermissionSchema = v.picklist(['ADMINISTRATOR', 'VIEWER'])

export type Permission = v.InferOutput<typeof PermissionSchema>

export const DescribeAccessPolicyResponseSchema = v.object({
  accessPolicyId: v.intersect([
    IDSchema,
    v.pipe(v.any(), v.description('The ID of the access policy.')),
  ]),
  accessPolicyArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the access policy, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:access-policy/${AccessPolicyId}</code> </p>',
      ),
    ),
  ]),
  accessPolicyIdentity: v.intersect([
    IdentitySchema,
    v.pipe(
      v.any(),
      v.description(
        'The identity (IAM Identity Center user, IAM Identity Center group, or IAM user) to which this access policy applies.',
      ),
    ),
  ]),
  accessPolicyResource: v.intersect([
    ResourceSchema,
    v.pipe(
      v.any(),
      v.description(
        'The IoT SiteWise Monitor resource (portal or project) to which this access policy provides access.',
      ),
    ),
  ]),
  accessPolicyPermission: v.intersect([
    PermissionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The access policy permission. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      ),
    ),
  ]),
  accessPolicyCreationDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the access policy was created, in Unix epoch time.')),
  ]),
  accessPolicyLastUpdateDate: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description('The date the access policy was last updated, in Unix epoch time.'),
    ),
  ]),
})

export type DescribeAccessPolicyResponse = v.InferOutput<typeof DescribeAccessPolicyResponseSchema>

export const PropertyAliasSchema = v.pipe(
  v.string(),
  v.regex(/[^\u0000-\u001F\u007F]+/),
  v.minCodePoints(1),
)

export type PropertyAlias = v.InferOutput<typeof PropertyAliasSchema>

export const PropertyNotificationTopicSchema = v.string()

export type PropertyNotificationTopic = v.InferOutput<typeof PropertyNotificationTopicSchema>

export const PropertyNotificationStateSchema = v.picklist(['ENABLED', 'DISABLED'])

export type PropertyNotificationState = v.InferOutput<typeof PropertyNotificationStateSchema>

export const PropertyNotificationSchema = v.pipe(
  v.object({
    topic: v.intersect([
      PropertyNotificationTopicSchema,
      v.pipe(
        v.any(),
        v.description(
          'The MQTT topic to which IoT SiteWise publishes property value update notifications.',
        ),
      ),
    ]),
    state: v.intersect([
      PropertyNotificationStateSchema,
      v.pipe(v.any(), v.description('The current notification state.')),
    ]),
  }),
  v.description(
    'Contains asset property value notification information. When the notification state is enabled, IoT SiteWise publishes property value updates to a unique MQTT topic. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/interact-with-other-services.html">Interacting with other services</a> in the <i>IoT SiteWise User Guide</i>.',
  ),
)

export type PropertyNotification = v.InferOutput<typeof PropertyNotificationSchema>

export const AssetPropertySchema = v.pipe(
  v.object({
    id: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the asset property.'))]),
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the property.'))]),
    alias: v.optional(
      v.intersect([
        PropertyAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
      ]),
    ),
    notification: v.optional(
      v.intersect([
        PropertyNotificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The asset property\'s notification topic and state. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.',
          ),
        ),
      ]),
    ),
    dataType: v.intersect([
      PropertyDataTypeSchema,
      v.pipe(v.any(), v.description('The data type of the asset property.')),
    ]),
    dataTypeSpec: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data type of the structure for this property. This parameter exists on properties that have the <code>STRUCT</code> data type.',
          ),
        ),
      ]),
    ),
    unit: v.optional(
      v.intersect([
        PropertyUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unit (such as <code>Newtons</code> or <code>RPM</code>) of the asset property.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains asset property information.'),
)

export type AssetProperty = v.InferOutput<typeof AssetPropertySchema>

export const AssetPropertiesSchema = v.array(AssetPropertySchema)

export type AssetProperties = v.InferOutput<typeof AssetPropertiesSchema>

export const AssetHierarchySchema = v.pipe(
  v.object({
    id: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the hierarchy. This ID is a <code>hierarchyId</code>.'),
        ),
      ]),
    ),
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The hierarchy name provided in the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_CreateAssetModel.html">CreateAssetModel</a> or <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetModel.html">UpdateAssetModel</a> API operation.',
        ),
      ),
    ]),
  }),
  v.description("Describes an asset hierarchy that contains a hierarchy's name and ID."),
)

export type AssetHierarchy = v.InferOutput<typeof AssetHierarchySchema>

export const AssetHierarchiesSchema = v.array(AssetHierarchySchema)

export type AssetHierarchies = v.InferOutput<typeof AssetHierarchiesSchema>

export const AssetCompositeModelSchema = v.pipe(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the composite model.')),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the composite model.')),
      ]),
    ),
    type: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of the composite model. For alarm composite models, this type is <code>AWS/ALARM</code>.',
        ),
      ),
    ]),
    properties: v.pipe(
      v.any(),
      v.description('The asset properties that this composite model defines.'),
    ),
    id: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(v.any(), v.description(' The ID of the asset composite model. ')),
      ]),
    ),
  }),
  v.description(
    "Contains information about a composite model in an asset. This object contains the asset's properties that you define in the composite model.",
  ),
)

export type AssetCompositeModel = v.InferOutput<typeof AssetCompositeModelSchema>

export const AssetCompositeModelsSchema = v.array(AssetCompositeModelSchema)

export type AssetCompositeModels = v.InferOutput<typeof AssetCompositeModelsSchema>

export const DescribeAssetResponseSchema = v.object({
  assetId: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the asset.'))]),
  assetArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
      ),
    ),
  ]),
  assetName: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the asset.'))]),
  assetModelId: v.intersect([
    IDSchema,
    v.pipe(v.any(), v.description('The ID of the asset model that was used to create the asset.')),
  ]),
  assetProperties: v.intersect([
    AssetPropertiesSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The list of asset properties for the asset.</p> <p>This object doesn't include properties that you define in composite models. You can find composite model properties in the <code>assetCompositeModels</code> object.</p>",
      ),
    ),
  ]),
  assetHierarchies: v.intersect([
    AssetHierarchiesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of asset hierarchies that each contain a <code>hierarchyId</code>. A hierarchy specifies allowed parent/child asset relationships.',
      ),
    ),
  ]),
  assetCompositeModels: v.optional(
    v.intersect([
      AssetCompositeModelsSchema,
      v.pipe(v.any(), v.description('The composite models for the asset.')),
    ]),
  ),
  assetCreationDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the asset was created, in Unix epoch time.')),
  ]),
  assetLastUpdateDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the asset was last updated, in Unix epoch time.')),
  ]),
  assetStatus: v.intersect([
    AssetStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'The current status of the asset, which contains a state and any error message.',
      ),
    ),
  ]),
  assetDescription: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description for the asset.')),
    ]),
  ),
})

export type DescribeAssetResponse = v.InferOutput<typeof DescribeAssetResponseSchema>

export const AssetModelPropertySchema = v.pipe(
  v.object({
    id: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(v.any(), v.description('The ID of the asset model property.')),
      ]),
    ),
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the asset model property.')),
    ]),
    dataType: v.intersect([
      PropertyDataTypeSchema,
      v.pipe(v.any(), v.description('The data type of the asset model property.')),
    ]),
    dataTypeSpec: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data type of the structure for this property. This parameter exists on properties that have the <code>STRUCT</code> data type.',
          ),
        ),
      ]),
    ),
    unit: v.optional(
      v.intersect([
        PropertyUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unit of the asset model property, such as <code>Newtons</code> or <code>RPM</code>.',
          ),
        ),
      ]),
    ),
    type: v.intersect([
      PropertyTypeSchema,
      v.pipe(v.any(), v.description('The property type (see <code>PropertyType</code>).')),
    ]),
  }),
  v.description('Contains information about an asset model property.'),
)

export type AssetModelProperty = v.InferOutput<typeof AssetModelPropertySchema>

export const AssetModelPropertiesSchema = v.array(AssetModelPropertySchema)

export type AssetModelProperties = v.InferOutput<typeof AssetModelPropertiesSchema>

export const AssetModelHierarchySchema = v.pipe(
  v.object({
    id: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the asset model hierarchy. This ID is a <code>hierarchyId</code>.',
          ),
        ),
      ]),
    ),
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the asset model hierarchy that you specify by using the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_CreateAssetModel.html">CreateAssetModel</a> or <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetModel.html">UpdateAssetModel</a> API operation.',
        ),
      ),
    ]),
    childAssetModelId: v.intersect([
      IDSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the asset model. All assets in this hierarchy must be instances of the <code>childAssetModelId</code> asset model.',
        ),
      ),
    ]),
  }),
  v.description(
    "Describes an asset hierarchy that contains a hierarchy's name, ID, and child asset model ID that specifies the type of asset that can be in this hierarchy.",
  ),
)

export type AssetModelHierarchy = v.InferOutput<typeof AssetModelHierarchySchema>

export const AssetModelHierarchiesSchema = v.array(AssetModelHierarchySchema)

export type AssetModelHierarchies = v.InferOutput<typeof AssetModelHierarchiesSchema>

export const AssetModelCompositeModelSchema = v.pipe(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the composite model.')),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the composite model.')),
      ]),
    ),
    type: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of the composite model. For alarm composite models, this type is <code>AWS/ALARM</code>.',
        ),
      ),
    ]),
    properties: v.optional(
      v.pipe(v.any(), v.description('The asset property definitions for this composite model.')),
    ),
    id: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(v.any(), v.description(' The ID of the asset model composite model. ')),
      ]),
    ),
  }),
  v.description(
    'Contains information about a composite model in an asset model. This object contains the asset property definitions that you define in the composite model.',
  ),
)

export type AssetModelCompositeModel = v.InferOutput<typeof AssetModelCompositeModelSchema>

export const AssetModelCompositeModelsSchema = v.array(AssetModelCompositeModelSchema)

export type AssetModelCompositeModels = v.InferOutput<typeof AssetModelCompositeModelsSchema>

export const DescribeAssetModelResponseSchema = v.object({
  assetModelId: v.intersect([
    IDSchema,
    v.pipe(v.any(), v.description('The ID of the asset model.')),
  ]),
  assetModelArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset model, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}</code> </p>',
      ),
    ),
  ]),
  assetModelName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The name of the asset model.')),
  ]),
  assetModelDescription: v.intersect([
    DescriptionSchema,
    v.pipe(v.any(), v.description("The asset model's description.")),
  ]),
  assetModelProperties: v.intersect([
    AssetModelPropertiesSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The list of asset properties for the asset model.</p> <p>This object doesn't include properties that you define in composite models. You can find composite model properties in the <code>assetModelCompositeModels</code> object.</p>",
      ),
    ),
  ]),
  assetModelHierarchies: v.intersect([
    AssetModelHierarchiesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of asset model hierarchies that each contain a <code>childAssetModelId</code> and a <code>hierarchyId</code> (named <code>id</code>). A hierarchy specifies allowed parent/child asset relationships for an asset model.',
      ),
    ),
  ]),
  assetModelCompositeModels: v.optional(
    v.intersect([
      AssetModelCompositeModelsSchema,
      v.pipe(v.any(), v.description('The list of composite asset models for the asset model.')),
    ]),
  ),
  assetModelCreationDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the asset model was created, in Unix epoch time.')),
  ]),
  assetModelLastUpdateDate: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description('The date the asset model was last updated, in Unix epoch time.'),
    ),
  ]),
  assetModelStatus: v.intersect([
    AssetModelStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'The current status of the asset model, which contains a state and any error message.',
      ),
    ),
  ]),
})

export type DescribeAssetModelResponse = v.InferOutput<typeof DescribeAssetModelResponseSchema>

export const PropertySchema = v.pipe(
  v.object({
    id: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the asset property.'))]),
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the property.'))]),
    alias: v.optional(
      v.intersect([
        PropertyAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
      ]),
    ),
    notification: v.optional(
      v.intersect([
        PropertyNotificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The asset property\'s notification topic and state. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.',
          ),
        ),
      ]),
    ),
    dataType: v.intersect([
      PropertyDataTypeSchema,
      v.pipe(v.any(), v.description('The property data type.')),
    ]),
    unit: v.optional(
      v.intersect([
        PropertyUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unit (such as <code>Newtons</code> or <code>RPM</code>) of the asset property.',
          ),
        ),
      ]),
    ),
    type: v.optional(
      v.intersect([
        PropertyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The property type (see <code>PropertyType</code>). A property contains one type.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains asset property information.'),
)

export type Property = v.InferOutput<typeof PropertySchema>

export const CompositeModelPropertySchema = v.pipe(
  v.object({
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the property.'))]),
    type: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The type of the composite model that defines this property.')),
    ]),
    assetProperty: PropertySchema,
    id: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(
          v.any(),
          v.description(' The ID of the composite model that contains the property. '),
        ),
      ]),
    ),
  }),
  v.description('Contains information about a composite model property on an asset.'),
)

export type CompositeModelProperty = v.InferOutput<typeof CompositeModelPropertySchema>

export const DescribeAssetPropertyResponseSchema = v.object({
  assetId: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the asset.'))]),
  assetName: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the asset.'))]),
  assetModelId: v.intersect([
    IDSchema,
    v.pipe(v.any(), v.description('The ID of the asset model.')),
  ]),
  assetProperty: v.optional(
    v.intersect([
      PropertySchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The asset property's definition, alias, and notification state.</p> <p>This response includes this object for normal asset properties. If you describe an asset property in a composite model, this response includes the asset property information in <code>compositeModel</code>.</p>",
        ),
      ),
    ]),
  ),
  compositeModel: v.optional(
    v.intersect([
      CompositeModelPropertySchema,
      v.pipe(
        v.any(),
        v.description(
          'The composite asset model that declares this asset property, if this asset property exists in a composite model.',
        ),
      ),
    ]),
  ),
})

export type DescribeAssetPropertyResponse = v.InferOutput<
  typeof DescribeAssetPropertyResponseSchema
>

export const FilesSchema = v.array(FileSchema)

export type Files = v.InferOutput<typeof FilesSchema>

export const ErrorReportLocationSchema = v.pipe(
  v.object({
    bucket: v.intersect([
      BucketSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Amazon S3 bucket to which errors associated with the bulk import job are sent.',
        ),
      ),
    ]),
    prefix: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon S3 uses the prefix as a folder name to organize data in the bucket. Each Amazon S3 object has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Organizing objects using prefixes</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
        ),
      ),
    ]),
  }),
  v.description(
    'The Amazon S3 destination where errors associated with the job creation request are saved.',
  ),
)

export type ErrorReportLocation = v.InferOutput<typeof ErrorReportLocationSchema>

export const JobConfigurationSchema = v.pipe(
  v.object({
    fileFormat: v.intersect([
      FileFormatSchema,
      v.pipe(v.any(), v.description('The file format of the data in Amazon S3.')),
    ]),
  }),
  v.description(
    'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
  ),
)

export type JobConfiguration = v.InferOutput<typeof JobConfigurationSchema>

export const DescribeBulkImportJobResponseSchema = v.object({
  jobId: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the job.'))]),
  jobName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The unique name that helps identify the job request.')),
  ]),
  jobStatus: v.intersect([
    JobStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The status of the bulk import job can be one of following values.</p> <ul> <li> <p> <code>PENDING</code> – IoT SiteWise is waiting for the current bulk import job to finish.</p> </li> <li> <p> <code>CANCELLED</code> – The bulk import job has been canceled.</p> </li> <li> <p> <code>RUNNING</code> – IoT SiteWise is processing your request to import your data from Amazon S3.</p> </li> <li> <p> <code>COMPLETED</code> – IoT SiteWise successfully completed your request to import data from Amazon S3.</p> </li> <li> <p> <code>FAILED</code> – IoT SiteWise couldn't process your request to import data from Amazon S3. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> <li> <p> <code>COMPLETED_WITH_FAILURES</code> – IoT SiteWise completed your request to import data from Amazon S3 with errors. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> </ul>",
      ),
    ),
  ]),
  jobRoleArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
      ),
    ),
  ]),
  files: v.intersect([
    FilesSchema,
    v.pipe(
      v.any(),
      v.description('The files in the specified Amazon S3 bucket that contain your data.'),
    ),
  ]),
  errorReportLocation: v.intersect([
    ErrorReportLocationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon S3 destination where errors associated with the job creation request are saved.',
      ),
    ),
  ]),
  jobConfiguration: v.intersect([
    JobConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
      ),
    ),
  ]),
  jobCreationDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the job was created, in Unix epoch TIME.')),
  ]),
  jobLastUpdateDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the job was last updated, in Unix epoch time.')),
  ]),
})

export type DescribeBulkImportJobResponse = v.InferOutput<
  typeof DescribeBulkImportJobResponseSchema
>

export const DashboardDefinitionSchema = v.pipe(
  v.string(),
  v.regex(/.+/),
  v.minCodePoints(0),
  v.maxCodePoints(204800),
)

export type DashboardDefinition = v.InferOutput<typeof DashboardDefinitionSchema>

export const DescribeDashboardResponseSchema = v.object({
  dashboardId: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the dashboard.'))]),
  dashboardArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the dashboard, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:dashboard/${DashboardId}</code> </p>',
      ),
    ),
  ]),
  dashboardName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The name of the dashboard.')),
  ]),
  projectId: v.intersect([
    IDSchema,
    v.pipe(v.any(), v.description('The ID of the project that the dashboard is in.')),
  ]),
  dashboardDescription: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description("The dashboard's description.")),
    ]),
  ),
  dashboardDefinition: v.intersect([
    DashboardDefinitionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The dashboard\'s definition JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
  ]),
  dashboardCreationDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the dashboard was created, in Unix epoch time.')),
  ]),
  dashboardLastUpdateDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the dashboard was last updated, in Unix epoch time.')),
  ]),
})

export type DescribeDashboardResponse = v.InferOutput<typeof DescribeDashboardResponseSchema>

export const EncryptionTypeSchema = v.picklist([
  'SITEWISE_DEFAULT_ENCRYPTION',
  'KMS_BASED_ENCRYPTION',
])

export type EncryptionType = v.InferOutput<typeof EncryptionTypeSchema>

export const ConfigurationStateSchema = v.picklist([
  'ACTIVE',
  'UPDATE_IN_PROGRESS',
  'UPDATE_FAILED',
])

export type ConfigurationState = v.InferOutput<typeof ConfigurationStateSchema>

export const ConfigurationErrorDetailsSchema = v.pipe(
  v.object({
    code: v.intersect([ErrorCodeSchema, v.pipe(v.any(), v.description('The error code.'))]),
    message: v.intersect([
      ErrorMessageSchema,
      v.pipe(v.any(), v.description('The error message.')),
    ]),
  }),
  v.description('Contains the details of an IoT SiteWise configuration error.'),
)

export type ConfigurationErrorDetails = v.InferOutput<typeof ConfigurationErrorDetailsSchema>

export const ConfigurationStatusSchema = v.pipe(
  v.object({
    state: v.intersect([
      ConfigurationStateSchema,
      v.pipe(v.any(), v.description('The current state of the configuration.')),
    ]),
    error: v.optional(
      v.intersect([
        ConfigurationErrorDetailsSchema,
        v.pipe(v.any(), v.description('Contains associated error information, if any.')),
      ]),
    ),
  }),
  v.description('Contains current status information for the configuration.'),
)

export type ConfigurationStatus = v.InferOutput<typeof ConfigurationStatusSchema>

export const DescribeDefaultEncryptionConfigurationResponseSchema = v.object({
  encryptionType: v.intersect([
    EncryptionTypeSchema,
    v.pipe(v.any(), v.description('The type of encryption used for the encryption configuration.')),
  ]),
  kmsKeyArn: v.optional(
    v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The key ARN of the customer managed key used for KMS encryption if you use <code>KMS_BASED_ENCRYPTION</code>.',
        ),
      ),
    ]),
  ),
  configurationStatus: v.intersect([
    ConfigurationStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        "The status of the account configuration. This contains the <code>ConfigurationState</code>. If there's an error, it also contains the <code>ErrorDetails</code>.",
      ),
    ),
  ]),
})

export type DescribeDefaultEncryptionConfigurationResponse = v.InferOutput<
  typeof DescribeDefaultEncryptionConfigurationResponseSchema
>

export const GatewayPlatformSchema = v.pipe(
  v.partial(
    v.object({
      greengrass: v.intersect([
        GreengrassSchema,
        v.pipe(v.any(), v.description('A gateway that runs on IoT Greengrass.')),
      ]),
      greengrassV2: v.intersect([
        GreengrassV2Schema,
        v.pipe(v.any(), v.description('A gateway that runs on IoT Greengrass V2.')),
      ]),
    }),
  ),
  v.description("Contains a gateway's platform information."),
)

export type GatewayPlatform = v.InferOutput<typeof GatewayPlatformSchema>

export const CapabilityNamespaceSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type CapabilityNamespace = v.InferOutput<typeof CapabilityNamespaceSchema>

export const CapabilitySyncStatusSchema = v.picklist([
  'IN_SYNC',
  'OUT_OF_SYNC',
  'SYNC_FAILED',
  'UNKNOWN',
])

export type CapabilitySyncStatus = v.InferOutput<typeof CapabilitySyncStatusSchema>

export const GatewayCapabilitySummarySchema = v.pipe(
  v.object({
    capabilityNamespace: v.intersect([
      CapabilityNamespaceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The namespace of the capability configuration. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
        ),
      ),
    ]),
    capabilitySyncStatus: v.intersect([
      CapabilitySyncStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The synchronization status of the capability configuration. The sync status can be one of the following:</p> <ul> <li> <p> <code>IN_SYNC</code> – The gateway is running the capability configuration.</p> </li> <li> <p> <code>OUT_OF_SYNC</code> – The gateway hasn't received the capability configuration.</p> </li> <li> <p> <code>SYNC_FAILED</code> – The gateway rejected the capability configuration.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
  v.description('Contains a summary of a gateway capability configuration.'),
)

export type GatewayCapabilitySummary = v.InferOutput<typeof GatewayCapabilitySummarySchema>

export const GatewayCapabilitySummariesSchema = v.array(GatewayCapabilitySummarySchema)

export type GatewayCapabilitySummaries = v.InferOutput<typeof GatewayCapabilitySummariesSchema>

export const DescribeGatewayResponseSchema = v.object({
  gatewayId: v.intersect([
    IDSchema,
    v.pipe(v.any(), v.description('The ID of the gateway device.')),
  ]),
  gatewayName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The name of the gateway.')),
  ]),
  gatewayArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the gateway, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:gateway/${GatewayId}</code> </p>',
      ),
    ),
  ]),
  gatewayPlatform: v.optional(
    v.intersect([GatewayPlatformSchema, v.pipe(v.any(), v.description("The gateway's platform."))]),
  ),
  gatewayCapabilitySummaries: v.intersect([
    GatewayCapabilitySummariesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of gateway capability summaries that each contain a namespace and status. Each gateway capability defines data sources for the gateway. To retrieve a capability configuration\'s definition, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeGatewayCapabilityConfiguration.html">DescribeGatewayCapabilityConfiguration</a>.',
      ),
    ),
  ]),
  creationDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the gateway was created, in Unix epoch time.')),
  ]),
  lastUpdateDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the gateway was last updated, in Unix epoch time.')),
  ]),
})

export type DescribeGatewayResponse = v.InferOutput<typeof DescribeGatewayResponseSchema>

export const CapabilityConfigurationSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(104857600),
)

export type CapabilityConfiguration = v.InferOutput<typeof CapabilityConfigurationSchema>

export const DescribeGatewayCapabilityConfigurationResponseSchema = v.object({
  gatewayId: v.intersect([
    IDSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the gateway that defines the capability configuration.'),
    ),
  ]),
  capabilityNamespace: v.intersect([
    CapabilityNamespaceSchema,
    v.pipe(v.any(), v.description('The namespace of the gateway capability.')),
  ]),
  capabilityConfiguration: v.intersect([
    CapabilityConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The JSON document that defines the gateway capability\'s configuration. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
  ]),
  capabilitySyncStatus: v.intersect([
    CapabilitySyncStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The synchronization status of the capability configuration. The sync status can be one of the following:</p> <ul> <li> <p> <code>IN_SYNC</code> – The gateway is running the capability configuration.</p> </li> <li> <p> <code>OUT_OF_SYNC</code> – The gateway hasn't received the capability configuration.</p> </li> <li> <p> <code>SYNC_FAILED</code> – The gateway rejected the capability configuration.</p> </li> </ul>",
      ),
    ),
  ]),
})

export type DescribeGatewayCapabilityConfigurationResponse = v.InferOutput<
  typeof DescribeGatewayCapabilityConfigurationResponseSchema
>

export const LoggingLevelSchema = v.picklist(['ERROR', 'INFO', 'OFF'])

export type LoggingLevel = v.InferOutput<typeof LoggingLevelSchema>

export const LoggingOptionsSchema = v.pipe(
  v.object({
    level: v.intersect([
      LoggingLevelSchema,
      v.pipe(v.any(), v.description('The IoT SiteWise logging verbosity level.')),
    ]),
  }),
  v.description('Contains logging options.'),
)

export type LoggingOptions = v.InferOutput<typeof LoggingOptionsSchema>

export const DescribeLoggingOptionsResponseSchema = v.object({
  loggingOptions: v.intersect([
    LoggingOptionsSchema,
    v.pipe(v.any(), v.description('The current logging options.')),
  ]),
})

export type DescribeLoggingOptionsResponse = v.InferOutput<
  typeof DescribeLoggingOptionsResponseSchema
>

export const PortalClientIdSchema = v.pipe(
  v.string(),
  v.regex(/^[!-~]*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type PortalClientId = v.InferOutput<typeof PortalClientIdSchema>

export const EmailSchema = v.pipe(
  v.string(),
  v.regex(/[^@]+@[^@]+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const ImageLocationSchema = v.pipe(
  v.object({
    id: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the image.'))]),
    url: v.intersect([
      UrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL where the image is available. The URL is valid for 15 minutes so that you can view and download the image',
        ),
      ),
    ]),
  }),
  v.description('Contains an image that is uploaded to IoT SiteWise and available at a URL.'),
)

export type ImageLocation = v.InferOutput<typeof ImageLocationSchema>

export const AuthModeSchema = v.picklist(['IAM', 'SSO'])

export type AuthMode = v.InferOutput<typeof AuthModeSchema>

export const AlarmsSchema = v.pipe(
  v.object({
    alarmRoleArn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows the alarm to perform actions and access Amazon Web Services resources and services, such as IoT Events.',
        ),
      ),
    ]),
    notificationLambdaArn: v.optional(
      v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function that manages alarm notifications. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">Managing alarm notifications</a> in the <i>IoT Events Developer Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
  ),
)

export type Alarms = v.InferOutput<typeof AlarmsSchema>

export const DescribePortalResponseSchema = v.object({
  portalId: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the portal.'))]),
  portalArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the portal, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:portal/${PortalId}</code> </p>',
      ),
    ),
  ]),
  portalName: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the portal.'))]),
  portalDescription: v.optional(
    v.intersect([DescriptionSchema, v.pipe(v.any(), v.description("The portal's description."))]),
  ),
  portalClientId: v.intersect([
    PortalClientIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The IAM Identity Center application generated client ID (used with IAM Identity Center APIs). IoT SiteWise includes <code>portalClientId</code> for only portals that use IAM Identity Center to authenticate users.',
      ),
    ),
  ]),
  portalStartUrl: v.intersect([
    UrlSchema,
    v.pipe(
      v.any(),
      v.description(
        'The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use IAM Identity Center for authentication. For portals that use IAM for authentication, you must use the IoT SiteWise console to get a URL that you can use to access the portal.',
      ),
    ),
  ]),
  portalContactEmail: v.intersect([
    EmailSchema,
    v.pipe(
      v.any(),
      v.description("The Amazon Web Services administrator's contact email address."),
    ),
  ]),
  portalStatus: v.intersect([
    PortalStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'The current status of the portal, which contains a state and any error message.',
      ),
    ),
  ]),
  portalCreationDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the portal was created, in Unix epoch time.')),
  ]),
  portalLastUpdateDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the portal was last updated, in Unix epoch time.')),
  ]),
  portalLogoImageLocation: v.optional(
    v.intersect([
      ImageLocationSchema,
      v.pipe(v.any(), v.description("The portal's logo image, which is available at a URL.")),
    ]),
  ),
  roleArn: v.optional(
    v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
    ]),
  ),
  portalAuthMode: v.optional(
    v.intersect([
      AuthModeSchema,
      v.pipe(v.any(), v.description('The service to use to authenticate users to the portal.')),
    ]),
  ),
  notificationSenderEmail: v.optional(
    v.intersect([
      EmailSchema,
      v.pipe(v.any(), v.description('The email address that sends alarm notifications.')),
    ]),
  ),
  alarms: v.optional(
    v.intersect([
      AlarmsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal.',
        ),
      ),
    ]),
  ),
})

export type DescribePortalResponse = v.InferOutput<typeof DescribePortalResponseSchema>

export const DescribeProjectResponseSchema = v.object({
  projectId: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the project.'))]),
  projectArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the project, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:project/${ProjectId}</code> </p>',
      ),
    ),
  ]),
  projectName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The name of the project.')),
  ]),
  portalId: v.intersect([
    IDSchema,
    v.pipe(v.any(), v.description('The ID of the portal that the project is in.')),
  ]),
  projectDescription: v.optional(
    v.intersect([DescriptionSchema, v.pipe(v.any(), v.description("The project's description."))]),
  ),
  projectCreationDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the project was created, in Unix epoch time.')),
  ]),
  projectLastUpdateDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date the project was last updated, in Unix epoch time.')),
  ]),
})

export type DescribeProjectResponse = v.InferOutput<typeof DescribeProjectResponseSchema>

export const StorageTypeSchema = v.picklist(['SITEWISE_DEFAULT_STORAGE', 'MULTI_LAYER_STORAGE'])

export type StorageType = v.InferOutput<typeof StorageTypeSchema>

export const CustomerManagedS3StorageSchema = v.pipe(
  v.object({
    s3ResourceArn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Amazon S3 object. For more information about how to find the ARN for an Amazon S3 object, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-arn-format.html">Amazon S3 resources</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
        ),
      ),
    ]),
    roleArn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Identity and Access Management role that allows IoT SiteWise to send data to Amazon S3.',
        ),
      ),
    ]),
  }),
  v.description('Contains information about a customer managed Amazon S3 bucket.'),
)

export type CustomerManagedS3Storage = v.InferOutput<typeof CustomerManagedS3StorageSchema>

export const MultiLayerStorageSchema = v.pipe(
  v.object({
    customerManagedS3Storage: v.intersect([
      CustomerManagedS3StorageSchema,
      v.pipe(
        v.any(),
        v.description('Contains information about a customer managed Amazon S3 bucket.'),
      ),
    ]),
  }),
  v.description('Contains information about the storage destination.'),
)

export type MultiLayerStorage = v.InferOutput<typeof MultiLayerStorageSchema>

export const DisassociatedDataStorageStateSchema = v.picklist(['ENABLED', 'DISABLED'])

export type DisassociatedDataStorageState = v.InferOutput<
  typeof DisassociatedDataStorageStateSchema
>

export const NumberOfDaysSchema = v.pipe(v.number(), v.integer(), v.minValue(30))

export type NumberOfDays = v.InferOutput<typeof NumberOfDaysSchema>

export const UnlimitedSchema = v.boolean()

export type Unlimited = v.InferOutput<typeof UnlimitedSchema>

export const RetentionPeriodSchema = v.pipe(
  v.partial(
    v.object({
      numberOfDays: v.intersect([
        NumberOfDaysSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of days that your data is kept.</p> <note> <p>If you specified a value for this parameter, the <code>unlimited</code> parameter must be <code>false</code>.</p> </note>',
          ),
        ),
      ]),
      unlimited: v.intersect([
        UnlimitedSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If true, your data is kept indefinitely.</p> <note> <p>If configured to <code>true</code>, you must not specify a value for the <code>numberOfDays</code> parameter.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
  ),
)

export type RetentionPeriod = v.InferOutput<typeof RetentionPeriodSchema>

export const DescribeStorageConfigurationResponseSchema = v.object({
  storageType: v.intersect([
    StorageTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
      ),
    ),
  ]),
  multiLayerStorage: v.optional(
    v.intersect([
      MultiLayerStorageSchema,
      v.pipe(v.any(), v.description('Contains information about the storage destination.')),
    ]),
  ),
  disassociatedDataStorage: v.optional(
    v.intersect([
      DisassociatedDataStorageStateSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
        ),
      ),
    ]),
  ),
  retentionPeriod: v.optional(
    v.intersect([
      RetentionPeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
        ),
      ),
    ]),
  ),
  configurationStatus: ConfigurationStatusSchema,
  lastUpdateDate: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date the storage configuration was last updated, in Unix epoch time.'),
      ),
    ]),
  ),
})

export type DescribeStorageConfigurationResponse = v.InferOutput<
  typeof DescribeStorageConfigurationResponseSchema
>

export const TimeSeriesIdSchema = v.pipe(v.string(), v.minCodePoints(36), v.maxCodePoints(73))

export type TimeSeriesId = v.InferOutput<typeof TimeSeriesIdSchema>

export const DescribeTimeSeriesResponseSchema = v.object({
  assetId: v.optional(
    v.intersect([
      IDSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the asset in which the asset property was created.'),
      ),
    ]),
  ),
  propertyId: v.optional(
    v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the asset property.'))]),
  ),
  alias: v.optional(
    v.intersect([
      PropertyAliasSchema,
      v.pipe(v.any(), v.description('The alias that identifies the time series.')),
    ]),
  ),
  timeSeriesId: v.intersect([
    TimeSeriesIdSchema,
    v.pipe(v.any(), v.description('The ID of the time series.')),
  ]),
  dataType: v.intersect([
    PropertyDataTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The data type of the time series.</p> <p>If you specify <code>STRUCT</code>, you must also specify <code>dataTypeSpec</code> to identify the type of the structure for this time series.</p>',
      ),
    ),
  ]),
  dataTypeSpec: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The data type of the structure for this time series. This parameter is required for time series that have the <code>STRUCT</code> data type.</p> <p>The options for this parameter depend on the type of the composite model in which you created the asset property that is associated with your time series. Use <code>AWS/ALARM_STATE</code> for alarm state in alarm composite models.</p>',
        ),
      ),
    ]),
  ),
  timeSeriesCreationDate: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description('The date that the time series was created, in Unix epoch time.'),
    ),
  ]),
  timeSeriesLastUpdateDate: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description('The date that the time series was last updated, in Unix epoch time.'),
    ),
  ]),
  timeSeriesArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the time series, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:time-series/${TimeSeriesId}</code> </p>',
      ),
    ),
  ]),
})

export type DescribeTimeSeriesResponse = v.InferOutput<typeof DescribeTimeSeriesResponseSchema>

export const GetAssetPropertyAggregatesResponseSchema = v.object({
  aggregatedValues: v.intersect([
    AggregatedValuesSchema,
    v.pipe(v.any(), v.description('The requested aggregated values.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type GetAssetPropertyAggregatesResponse = v.InferOutput<
  typeof GetAssetPropertyAggregatesResponseSchema
>

export const GetAssetPropertyValueResponseSchema = v.partial(
  v.object({
    propertyValue: v.intersect([
      AssetPropertyValueSchema,
      v.pipe(v.any(), v.description('The current asset property value.')),
    ]),
  }),
)

export type GetAssetPropertyValueResponse = v.InferOutput<
  typeof GetAssetPropertyValueResponseSchema
>

export const GetAssetPropertyValueHistoryResponseSchema = v.object({
  assetPropertyValueHistory: v.intersect([
    AssetPropertyValueHistorySchema,
    v.pipe(v.any(), v.description("The asset property's value history.")),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type GetAssetPropertyValueHistoryResponse = v.InferOutput<
  typeof GetAssetPropertyValueHistoryResponseSchema
>

export const InterpolatedAssetPropertyValueSchema = v.pipe(
  v.object({ timestamp: TimeInNanosSchema, value: VariantSchema }),
  v.description('Contains information about an interpolated asset property value.'),
)

export type InterpolatedAssetPropertyValue = v.InferOutput<
  typeof InterpolatedAssetPropertyValueSchema
>

export const InterpolatedAssetPropertyValuesSchema = v.array(InterpolatedAssetPropertyValueSchema)

export type InterpolatedAssetPropertyValues = v.InferOutput<
  typeof InterpolatedAssetPropertyValuesSchema
>

export const GetInterpolatedAssetPropertyValuesResponseSchema = v.object({
  interpolatedAssetPropertyValues: v.intersect([
    InterpolatedAssetPropertyValuesSchema,
    v.pipe(v.any(), v.description('The requested interpolated values.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type GetInterpolatedAssetPropertyValuesResponse = v.InferOutput<
  typeof GetInterpolatedAssetPropertyValuesResponseSchema
>

export const AccessPolicySummarySchema = v.pipe(
  v.object({
    id: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the access policy.'))]),
    identity: v.intersect([
      IdentitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The identity (an IAM Identity Center user, an IAM Identity Center group, or an IAM user).',
        ),
      ),
    ]),
    resource: v.intersect([
      ResourceSchema,
      v.pipe(v.any(), v.description('The IoT SiteWise Monitor resource (a portal or project).')),
    ]),
    permission: v.intersect([
      PermissionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The permissions for the access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
        ),
      ),
    ]),
    creationDate: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date the access policy was created, in Unix epoch time.'),
        ),
      ]),
    ),
    lastUpdateDate: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date the access policy was last updated, in Unix epoch time.'),
        ),
      ]),
    ),
  }),
  v.description(
    "Contains an access policy that defines an identity's access to an IoT SiteWise Monitor resource.",
  ),
)

export type AccessPolicySummary = v.InferOutput<typeof AccessPolicySummarySchema>

export const AccessPolicySummariesSchema = v.array(AccessPolicySummarySchema)

export type AccessPolicySummaries = v.InferOutput<typeof AccessPolicySummariesSchema>

export const ListAccessPoliciesResponseSchema = v.object({
  accessPolicySummaries: v.intersect([
    AccessPolicySummariesSchema,
    v.pipe(v.any(), v.description('A list that summarizes each access policy.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type ListAccessPoliciesResponse = v.InferOutput<typeof ListAccessPoliciesResponseSchema>

export const AssetModelPropertySummarySchema = v.pipe(
  v.object({
    id: v.optional(
      v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the property.'))]),
    ),
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the property.'))]),
    dataType: v.intersect([
      PropertyDataTypeSchema,
      v.pipe(v.any(), v.description('The data type of the property.')),
    ]),
    dataTypeSpec: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data type of the structure for this property. This parameter exists on properties that have the <code>STRUCT</code> data type.',
          ),
        ),
      ]),
    ),
    unit: v.optional(
      v.intersect([
        PropertyUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unit (such as <code>Newtons</code> or <code>RPM</code>) of the property.',
          ),
        ),
      ]),
    ),
    type: PropertyTypeSchema,
    assetModelCompositeModelId: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(
          v.any(),
          v.description(' The ID of the composite model that contains the asset model property. '),
        ),
      ]),
    ),
  }),
  v.description('Contains a summary of a property associated with a model.'),
)

export type AssetModelPropertySummary = v.InferOutput<typeof AssetModelPropertySummarySchema>

export const AssetModelPropertySummariesSchema = v.array(AssetModelPropertySummarySchema)

export type AssetModelPropertySummaries = v.InferOutput<typeof AssetModelPropertySummariesSchema>

export const ListAssetModelPropertiesResponseSchema = v.object({
  assetModelPropertySummaries: v.intersect([
    AssetModelPropertySummariesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list that summarizes the properties associated with the specified asset model.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type ListAssetModelPropertiesResponse = v.InferOutput<
  typeof ListAssetModelPropertiesResponseSchema
>

export const AssetModelSummarySchema = v.pipe(
  v.object({
    id: v.intersect([
      IDSchema,
      v.pipe(v.any(), v.description('The ID of the asset model (used with IoT SiteWise APIs).')),
    ]),
    arn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset model, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}</code> </p>',
        ),
      ),
    ]),
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the asset model.'))]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The asset model description.')),
    ]),
    creationDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the asset model was created, in Unix epoch time.')),
    ]),
    lastUpdateDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date the asset model was last updated, in Unix epoch time.'),
      ),
    ]),
    status: v.intersect([
      AssetModelStatusSchema,
      v.pipe(v.any(), v.description('The current status of the asset model.')),
    ]),
  }),
  v.description('Contains a summary of an asset model.'),
)

export type AssetModelSummary = v.InferOutput<typeof AssetModelSummarySchema>

export const AssetModelSummariesSchema = v.array(AssetModelSummarySchema)

export type AssetModelSummaries = v.InferOutput<typeof AssetModelSummariesSchema>

export const ListAssetModelsResponseSchema = v.object({
  assetModelSummaries: v.intersect([
    AssetModelSummariesSchema,
    v.pipe(v.any(), v.description('A list that summarizes each asset model.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type ListAssetModelsResponse = v.InferOutput<typeof ListAssetModelsResponseSchema>

export const AssetPropertySummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the property.'))]),
      alias: v.intersect([
        PropertyAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
      ]),
      unit: v.intersect([
        PropertyUnitSchema,
        v.pipe(
          v.any(),
          v.description(' The unit of measure (such as Newtons or RPM) of the asset property. '),
        ),
      ]),
      notification: PropertyNotificationSchema,
      assetCompositeModelId: v.intersect([
        IDSchema,
        v.pipe(
          v.any(),
          v.description(' The ID of the composite model that contains the asset property. '),
        ),
      ]),
    }),
  ),
  v.description('Contains a summary of a property associated with an asset.'),
)

export type AssetPropertySummary = v.InferOutput<typeof AssetPropertySummarySchema>

export const AssetPropertySummariesSchema = v.array(AssetPropertySummarySchema)

export type AssetPropertySummaries = v.InferOutput<typeof AssetPropertySummariesSchema>

export const ListAssetPropertiesResponseSchema = v.object({
  assetPropertySummaries: v.intersect([
    AssetPropertySummariesSchema,
    v.pipe(
      v.any(),
      v.description('A list that summarizes the properties associated with the specified asset.'),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type ListAssetPropertiesResponse = v.InferOutput<typeof ListAssetPropertiesResponseSchema>

export const AssetHierarchyInfoSchema = v.pipe(
  v.partial(
    v.object({
      parentAssetId: v.intersect([
        IDSchema,
        v.pipe(v.any(), v.description('The ID of the parent asset in this asset relationship.')),
      ]),
      childAssetId: v.intersect([
        IDSchema,
        v.pipe(v.any(), v.description('The ID of the child asset in this asset relationship.')),
      ]),
    }),
  ),
  v.description(
    'Contains information about a parent asset and a child asset that are related through an asset hierarchy.',
  ),
)

export type AssetHierarchyInfo = v.InferOutput<typeof AssetHierarchyInfoSchema>

export const AssetRelationshipTypeSchema = v.literal('HIERARCHY')

export type AssetRelationshipType = v.InferOutput<typeof AssetRelationshipTypeSchema>

export const AssetRelationshipSummarySchema = v.pipe(
  v.object({
    hierarchyInfo: v.optional(
      v.intersect([
        AssetHierarchyInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The assets that are related through an asset hierarchy.</p> <p>This object is present if the <code>relationshipType</code> is <code>HIERARCHY</code>.</p>',
          ),
        ),
      ]),
    ),
    relationshipType: v.intersect([
      AssetRelationshipTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The relationship type of the assets in this relationship. This value is one of the following:</p> <ul> <li> <p> <code>HIERARCHY</code> – The assets are related through an asset hierarchy. If you specify this relationship type, this asset relationship includes the <code>hierarchyInfo</code> object.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('Contains information about assets that are related to one another.'),
)

export type AssetRelationshipSummary = v.InferOutput<typeof AssetRelationshipSummarySchema>

export const AssetRelationshipSummariesSchema = v.array(AssetRelationshipSummarySchema)

export type AssetRelationshipSummaries = v.InferOutput<typeof AssetRelationshipSummariesSchema>

export const ListAssetRelationshipsResponseSchema = v.object({
  assetRelationshipSummaries: v.intersect([
    AssetRelationshipSummariesSchema,
    v.pipe(v.any(), v.description('A list that summarizes each asset relationship.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type ListAssetRelationshipsResponse = v.InferOutput<
  typeof ListAssetRelationshipsResponseSchema
>

export const AssetSummarySchema = v.pipe(
  v.object({
    id: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the asset.'))]),
    arn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
        ),
      ),
    ]),
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the asset.'))]),
    assetModelId: v.intersect([
      IDSchema,
      v.pipe(v.any(), v.description('The ID of the asset model used to create this asset.')),
    ]),
    creationDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the asset was created, in Unix epoch time.')),
    ]),
    lastUpdateDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the asset was last updated, in Unix epoch time.')),
    ]),
    status: v.intersect([
      AssetStatusSchema,
      v.pipe(v.any(), v.description('The current status of the asset.')),
    ]),
    hierarchies: v.intersect([
      AssetHierarchiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of asset hierarchies that each contain a <code>hierarchyId</code>. A hierarchy specifies allowed parent/child asset relationships.',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description for the asset.')),
      ]),
    ),
  }),
  v.description('Contains a summary of an asset.'),
)

export type AssetSummary = v.InferOutput<typeof AssetSummarySchema>

export const AssetSummariesSchema = v.array(AssetSummarySchema)

export type AssetSummaries = v.InferOutput<typeof AssetSummariesSchema>

export const ListAssetsResponseSchema = v.object({
  assetSummaries: v.intersect([
    AssetSummariesSchema,
    v.pipe(v.any(), v.description('A list that summarizes each asset.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type ListAssetsResponse = v.InferOutput<typeof ListAssetsResponseSchema>

export const AssociatedAssetsSummarySchema = v.pipe(
  v.object({
    id: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the asset.'))]),
    arn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
        ),
      ),
    ]),
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the asset.'))]),
    assetModelId: v.intersect([
      IDSchema,
      v.pipe(v.any(), v.description('The ID of the asset model used to create the asset.')),
    ]),
    creationDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the asset was created, in Unix epoch time.')),
    ]),
    lastUpdateDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the asset was last updated, in Unix epoch time.')),
    ]),
    status: v.intersect([
      AssetStatusSchema,
      v.pipe(v.any(), v.description('The current status of the asset.')),
    ]),
    hierarchies: v.intersect([
      AssetHierarchiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of asset hierarchies that each contain a <code>hierarchyId</code>. A hierarchy specifies allowed parent/child asset relationships.',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description for the asset.')),
      ]),
    ),
  }),
  v.description('Contains a summary of an associated asset.'),
)

export type AssociatedAssetsSummary = v.InferOutput<typeof AssociatedAssetsSummarySchema>

export const AssociatedAssetsSummariesSchema = v.array(AssociatedAssetsSummarySchema)

export type AssociatedAssetsSummaries = v.InferOutput<typeof AssociatedAssetsSummariesSchema>

export const ListAssociatedAssetsResponseSchema = v.object({
  assetSummaries: v.intersect([
    AssociatedAssetsSummariesSchema,
    v.pipe(v.any(), v.description('A list that summarizes the associated assets.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type ListAssociatedAssetsResponse = v.InferOutput<typeof ListAssociatedAssetsResponseSchema>

export const JobSummarySchema = v.pipe(
  v.object({
    id: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the job.'))]),
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The unique name that helps identify the job request.')),
    ]),
    status: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The status of the bulk import job can be one of following values.</p> <ul> <li> <p> <code>PENDING</code> – IoT SiteWise is waiting for the current bulk import job to finish.</p> </li> <li> <p> <code>CANCELLED</code> – The bulk import job has been canceled.</p> </li> <li> <p> <code>RUNNING</code> – IoT SiteWise is processing your request to import your data from Amazon S3.</p> </li> <li> <p> <code>COMPLETED</code> – IoT SiteWise successfully completed your request to import data from Amazon S3.</p> </li> <li> <p> <code>FAILED</code> – IoT SiteWise couldn't process your request to import data from Amazon S3. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> <li> <p> <code>COMPLETED_WITH_FAILURES</code> – IoT SiteWise completed your request to import data from Amazon S3 with errors. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
  v.description('Contains a job summary information.'),
)

export type JobSummary = v.InferOutput<typeof JobSummarySchema>

export const JobSummariesSchema = v.array(JobSummarySchema)

export type JobSummaries = v.InferOutput<typeof JobSummariesSchema>

export const ListBulkImportJobsResponseSchema = v.object({
  jobSummaries: v.intersect([
    JobSummariesSchema,
    v.pipe(v.any(), v.description('One or more job summaries to list.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type ListBulkImportJobsResponse = v.InferOutput<typeof ListBulkImportJobsResponseSchema>

export const DashboardSummarySchema = v.pipe(
  v.object({
    id: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the dashboard.'))]),
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the dashboard'))]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description("The dashboard's description.")),
      ]),
    ),
    creationDate: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date the dashboard was created, in Unix epoch time.')),
      ]),
    ),
    lastUpdateDate: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date the dashboard was last updated, in Unix epoch time.'),
        ),
      ]),
    ),
  }),
  v.description('Contains a dashboard summary.'),
)

export type DashboardSummary = v.InferOutput<typeof DashboardSummarySchema>

export const DashboardSummariesSchema = v.array(DashboardSummarySchema)

export type DashboardSummaries = v.InferOutput<typeof DashboardSummariesSchema>

export const ListDashboardsResponseSchema = v.object({
  dashboardSummaries: v.intersect([
    DashboardSummariesSchema,
    v.pipe(v.any(), v.description('A list that summarizes each dashboard in the project.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type ListDashboardsResponse = v.InferOutput<typeof ListDashboardsResponseSchema>

export const GatewaySummarySchema = v.pipe(
  v.object({
    gatewayId: v.intersect([
      IDSchema,
      v.pipe(v.any(), v.description('The ID of the gateway device.')),
    ]),
    gatewayName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the asset.')),
    ]),
    gatewayPlatform: v.optional(GatewayPlatformSchema),
    gatewayCapabilitySummaries: v.optional(
      v.intersect([
        GatewayCapabilitySummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of gateway capability summaries that each contain a namespace and status. Each gateway capability defines data sources for the gateway. To retrieve a capability configuration\'s definition, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeGatewayCapabilityConfiguration.html">DescribeGatewayCapabilityConfiguration</a>.',
          ),
        ),
      ]),
    ),
    creationDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the gateway was created, in Unix epoch time.')),
    ]),
    lastUpdateDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the gateway was last updated, in Unix epoch time.')),
    ]),
  }),
  v.description('Contains a summary of a gateway.'),
)

export type GatewaySummary = v.InferOutput<typeof GatewaySummarySchema>

export const GatewaySummariesSchema = v.array(GatewaySummarySchema)

export type GatewaySummaries = v.InferOutput<typeof GatewaySummariesSchema>

export const ListGatewaysResponseSchema = v.object({
  gatewaySummaries: v.intersect([
    GatewaySummariesSchema,
    v.pipe(v.any(), v.description('A list that summarizes each gateway.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type ListGatewaysResponse = v.InferOutput<typeof ListGatewaysResponseSchema>

export const PortalSummarySchema = v.pipe(
  v.object({
    id: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the portal.'))]),
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the portal.'))]),
    description: v.optional(
      v.intersect([DescriptionSchema, v.pipe(v.any(), v.description("The portal's description."))]),
    ),
    startUrl: v.intersect([
      UrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use IAM Identity Center for authentication. For portals that use IAM for authentication, you must use the IoT SiteWise console to get a URL that you can use to access the portal.',
        ),
      ),
    ]),
    creationDate: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date the portal was created, in Unix epoch time.')),
      ]),
    ),
    lastUpdateDate: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date the portal was last updated, in Unix epoch time.')),
      ]),
    ),
    roleArn: v.optional(
      v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
      ]),
    ),
    status: PortalStatusSchema,
  }),
  v.description('Contains a portal summary.'),
)

export type PortalSummary = v.InferOutput<typeof PortalSummarySchema>

export const PortalSummariesSchema = v.array(PortalSummarySchema)

export type PortalSummaries = v.InferOutput<typeof PortalSummariesSchema>

export const ListPortalsResponseSchema = v.partial(
  v.object({
    portalSummaries: v.intersect([
      PortalSummariesSchema,
      v.pipe(v.any(), v.description('A list that summarizes each portal.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListPortalsResponse = v.InferOutput<typeof ListPortalsResponseSchema>

export const AssetIDsSchema = v.array(IDSchema)

export type AssetIDs = v.InferOutput<typeof AssetIDsSchema>

export const ListProjectAssetsResponseSchema = v.object({
  assetIds: v.intersect([
    AssetIDsSchema,
    v.pipe(
      v.any(),
      v.description('A list that contains the IDs of each asset associated with the project.'),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type ListProjectAssetsResponse = v.InferOutput<typeof ListProjectAssetsResponseSchema>

export const ProjectSummarySchema = v.pipe(
  v.object({
    id: v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the project.'))]),
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the project.'))]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description("The project's description.")),
      ]),
    ),
    creationDate: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date the project was created, in Unix epoch time.')),
      ]),
    ),
    lastUpdateDate: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date the project was last updated, in Unix epoch time.'),
        ),
      ]),
    ),
  }),
  v.description('Contains project summary information.'),
)

export type ProjectSummary = v.InferOutput<typeof ProjectSummarySchema>

export const ProjectSummariesSchema = v.array(ProjectSummarySchema)

export type ProjectSummaries = v.InferOutput<typeof ProjectSummariesSchema>

export const ListProjectsResponseSchema = v.object({
  projectSummaries: v.intersect([
    ProjectSummariesSchema,
    v.pipe(v.any(), v.description('A list that summarizes each project in the portal.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type ListProjectsResponse = v.InferOutput<typeof ListProjectsResponseSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const UnauthorizedExceptionSchema = v.any()

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const TimeSeriesSummarySchema = v.pipe(
  v.object({
    assetId: v.optional(
      v.intersect([
        IDSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the asset in which the asset property was created.'),
        ),
      ]),
    ),
    propertyId: v.optional(
      v.intersect([IDSchema, v.pipe(v.any(), v.description('The ID of the asset property.'))]),
    ),
    alias: v.optional(
      v.intersect([
        PropertyAliasSchema,
        v.pipe(v.any(), v.description('The alias that identifies the time series.')),
      ]),
    ),
    timeSeriesId: v.intersect([
      TimeSeriesIdSchema,
      v.pipe(v.any(), v.description('The ID of the time series.')),
    ]),
    dataType: v.intersect([
      PropertyDataTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The data type of the time series.</p> <p>If you specify <code>STRUCT</code>, you must also specify <code>dataTypeSpec</code> to identify the type of the structure for this time series.</p>',
        ),
      ),
    ]),
    dataTypeSpec: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The data type of the structure for this time series. This parameter is required for time series that have the <code>STRUCT</code> data type.</p> <p>The options for this parameter depend on the type of the composite model in which you created the asset property that is associated with your time series. Use <code>AWS/ALARM_STATE</code> for alarm state in alarm composite models.</p>',
          ),
        ),
      ]),
    ),
    timeSeriesCreationDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date that the time series was created, in Unix epoch time.'),
      ),
    ]),
    timeSeriesLastUpdateDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date that the time series was last updated, in Unix epoch time.'),
      ),
    ]),
    timeSeriesArn: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the time series, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:time-series/${TimeSeriesId}</code> </p>',
        ),
      ),
    ]),
  }),
  v.description('Contains a summary of a time series (data stream).'),
)

export type TimeSeriesSummary = v.InferOutput<typeof TimeSeriesSummarySchema>

export const TimeSeriesSummariesSchema = v.array(TimeSeriesSummarySchema)

export type TimeSeriesSummaries = v.InferOutput<typeof TimeSeriesSummariesSchema>

export const ListTimeSeriesResponseSchema = v.object({
  TimeSeriesSummaries: v.intersect([
    TimeSeriesSummariesSchema,
    v.pipe(v.any(), v.description('One or more time series summaries to list.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  ),
})

export type ListTimeSeriesResponse = v.InferOutput<typeof ListTimeSeriesResponseSchema>

export const PutDefaultEncryptionConfigurationResponseSchema = v.object({
  encryptionType: v.intersect([
    EncryptionTypeSchema,
    v.pipe(v.any(), v.description('The type of encryption used for the encryption configuration.')),
  ]),
  kmsKeyArn: v.optional(
    v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Key ARN of the KMS key used for KMS encryption if you use <code>KMS_BASED_ENCRYPTION</code>.',
        ),
      ),
    ]),
  ),
  configurationStatus: v.intersect([
    ConfigurationStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'The status of the account configuration. This contains the <code>ConfigurationState</code>. If there is an error, it also contains the <code>ErrorDetails</code>.',
      ),
    ),
  ]),
})

export type PutDefaultEncryptionConfigurationResponse = v.InferOutput<
  typeof PutDefaultEncryptionConfigurationResponseSchema
>

export const PutLoggingOptionsResponseSchema = v.partial(v.object({}))

export type PutLoggingOptionsResponse = v.InferOutput<typeof PutLoggingOptionsResponseSchema>

export const PutStorageConfigurationResponseSchema = v.object({
  storageType: v.intersect([
    StorageTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
      ),
    ),
  ]),
  multiLayerStorage: v.optional(
    v.intersect([
      MultiLayerStorageSchema,
      v.pipe(v.any(), v.description('Contains information about the storage destination.')),
    ]),
  ),
  disassociatedDataStorage: v.optional(
    v.intersect([
      DisassociatedDataStorageStateSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
        ),
      ),
    ]),
  ),
  retentionPeriod: v.optional(RetentionPeriodSchema),
  configurationStatus: ConfigurationStatusSchema,
})

export type PutStorageConfigurationResponse = v.InferOutput<
  typeof PutStorageConfigurationResponseSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateAccessPolicyResponseSchema = v.partial(v.object({}))

export type UpdateAccessPolicyResponse = v.InferOutput<typeof UpdateAccessPolicyResponseSchema>

export const UpdateAssetResponseSchema = v.object({
  assetStatus: v.intersect([
    AssetStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'The status of the asset, which contains a state (<code>UPDATING</code> after successfully calling this operation) and any error message.',
      ),
    ),
  ]),
})

export type UpdateAssetResponse = v.InferOutput<typeof UpdateAssetResponseSchema>

export const UpdateAssetModelResponseSchema = v.object({
  assetModelStatus: v.intersect([
    AssetModelStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'The status of the asset model, which contains a state (<code>UPDATING</code> after successfully calling this operation) and any error message.',
      ),
    ),
  ]),
})

export type UpdateAssetModelResponse = v.InferOutput<typeof UpdateAssetModelResponseSchema>

export const UpdateDashboardResponseSchema = v.partial(v.object({}))

export type UpdateDashboardResponse = v.InferOutput<typeof UpdateDashboardResponseSchema>

export const UpdateGatewayCapabilityConfigurationResponseSchema = v.object({
  capabilityNamespace: v.intersect([
    CapabilityNamespaceSchema,
    v.pipe(v.any(), v.description('The namespace of the gateway capability.')),
  ]),
  capabilitySyncStatus: v.intersect([
    CapabilitySyncStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The synchronization status of the capability configuration. The sync status can be one of the following:</p> <ul> <li> <p> <code>IN_SYNC</code> – The gateway is running the capability configuration.</p> </li> <li> <p> <code>OUT_OF_SYNC</code> – The gateway hasn't received the capability configuration.</p> </li> <li> <p> <code>SYNC_FAILED</code> – The gateway rejected the capability configuration.</p> </li> </ul> <p>After you update a capability configuration, its sync status is <code>OUT_OF_SYNC</code> until the gateway receives and applies or rejects the updated configuration.</p>",
      ),
    ),
  ]),
})

export type UpdateGatewayCapabilityConfigurationResponse = v.InferOutput<
  typeof UpdateGatewayCapabilityConfigurationResponseSchema
>

export const UpdatePortalResponseSchema = v.object({
  portalStatus: v.intersect([
    PortalStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'The status of the portal, which contains a state (<code>UPDATING</code> after successfully calling this operation) and any error message.',
      ),
    ),
  ]),
})

export type UpdatePortalResponse = v.InferOutput<typeof UpdatePortalResponseSchema>

export const ImageFileSchema = v.pipe(
  v.object({
    data: v.intersect([
      ImageFileDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'The image file contents, represented as a base64-encoded string. The file size must be less than 1 MB.',
        ),
      ),
    ]),
    type: v.intersect([
      ImageFileTypeSchema,
      v.pipe(v.any(), v.description('The file type of the image.')),
    ]),
  }),
  v.description('Contains an image file.'),
)

export type ImageFile = v.InferOutput<typeof ImageFileSchema>

export const UpdateProjectResponseSchema = v.partial(v.object({}))

export type UpdateProjectResponse = v.InferOutput<typeof UpdateProjectResponseSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const AssetModelCompositeModelDefinitionsSchema = v.array(
  AssetModelCompositeModelDefinitionSchema,
)

export type AssetModelCompositeModelDefinitions = v.InferOutput<
  typeof AssetModelCompositeModelDefinitionsSchema
>

export const AssetModelHierarchyDefinitionsSchema = v.array(AssetModelHierarchyDefinitionSchema)

export type AssetModelHierarchyDefinitions = v.InferOutput<
  typeof AssetModelHierarchyDefinitionsSchema
>

export const AssetModelPropertyDefinitionsSchema = v.array(AssetModelPropertyDefinitionSchema)

export type AssetModelPropertyDefinitions = v.InferOutput<
  typeof AssetModelPropertyDefinitionsSchema
>

export const ClientTokenSchema = v.pipe(
  v.string(),
  v.regex(/\S{36,64}/),
  v.minCodePoints(36),
  v.maxCodePoints(64),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const AssociateAssetsRequestSchema = v.object({
  hierarchyId: v.intersect([
    IDSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
  ]),
  childAssetId: v.intersect([
    IDSchema,
    v.pipe(v.any(), v.description('The ID of the child asset to be associated.')),
  ]),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  ),
})

export type AssociateAssetsRequest = v.InferOutput<typeof AssociateAssetsRequestSchema>

export const AssociateTimeSeriesToAssetPropertyRequestSchema = v.partial(
  v.object({
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  }),
)

export type AssociateTimeSeriesToAssetPropertyRequest = v.InferOutput<
  typeof AssociateTimeSeriesToAssetPropertyRequestSchema
>

export const IDsSchema = v.pipe(v.array(IDSchema), v.minLength(1), v.maxLength(100))

export type IDs = v.InferOutput<typeof IDsSchema>

export const BatchAssociateProjectAssetsRequestSchema = v.object({
  assetIds: v.intersect([
    IDsSchema,
    v.pipe(v.any(), v.description('The IDs of the assets to be associated to the project.')),
  ]),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  ),
})

export type BatchAssociateProjectAssetsRequest = v.InferOutput<
  typeof BatchAssociateProjectAssetsRequestSchema
>

export const BatchDisassociateProjectAssetsRequestSchema = v.object({
  assetIds: v.intersect([
    IDsSchema,
    v.pipe(v.any(), v.description('The IDs of the assets to be disassociated from the project.')),
  ]),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  ),
})

export type BatchDisassociateProjectAssetsRequest = v.InferOutput<
  typeof BatchDisassociateProjectAssetsRequestSchema
>

export const BatchGetAssetPropertyAggregatesEntriesSchema = v.array(
  BatchGetAssetPropertyAggregatesEntrySchema,
)

export type BatchGetAssetPropertyAggregatesEntries = v.InferOutput<
  typeof BatchGetAssetPropertyAggregatesEntriesSchema
>

export const BatchGetAssetPropertyAggregatesMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
)

export type BatchGetAssetPropertyAggregatesMaxResults = v.InferOutput<
  typeof BatchGetAssetPropertyAggregatesMaxResultsSchema
>

export const BatchGetAssetPropertyAggregatesRequestSchema = v.object({
  entries: v.intersect([
    BatchGetAssetPropertyAggregatesEntriesSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of asset property aggregate entries for the batch get request. You can specify up to 16 entries per request.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token to be used for the next set of paginated results.')),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      BatchGetAssetPropertyAggregatesMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first.</p> <ul> <li> <p>The size of the result set is less than 1 MB.</p> </li> <li> <p>The number of data points in the result set is less than the value of <code>maxResults</code>. The maximum value of <code>maxResults</code> is 4000.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type BatchGetAssetPropertyAggregatesRequest = v.InferOutput<
  typeof BatchGetAssetPropertyAggregatesRequestSchema
>

export const BatchGetAssetPropertyValueEntriesSchema = v.array(
  BatchGetAssetPropertyValueEntrySchema,
)

export type BatchGetAssetPropertyValueEntries = v.InferOutput<
  typeof BatchGetAssetPropertyValueEntriesSchema
>

export const BatchGetAssetPropertyValueHistoryEntriesSchema = v.array(
  BatchGetAssetPropertyValueHistoryEntrySchema,
)

export type BatchGetAssetPropertyValueHistoryEntries = v.InferOutput<
  typeof BatchGetAssetPropertyValueHistoryEntriesSchema
>

export const BatchGetAssetPropertyValueHistoryMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
)

export type BatchGetAssetPropertyValueHistoryMaxResults = v.InferOutput<
  typeof BatchGetAssetPropertyValueHistoryMaxResultsSchema
>

export const BatchGetAssetPropertyValueHistoryRequestSchema = v.object({
  entries: v.intersect([
    BatchGetAssetPropertyValueHistoryEntriesSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of asset property historical value entries for the batch get request. You can specify up to 16 entries per request.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token to be used for the next set of paginated results.')),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      BatchGetAssetPropertyValueHistoryMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first.</p> <ul> <li> <p>The size of the result set is less than 1 MB.</p> </li> <li> <p>The number of data points in the result set is less than the value of <code>maxResults</code>. The maximum value of <code>maxResults</code> is 4000.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type BatchGetAssetPropertyValueHistoryRequest = v.InferOutput<
  typeof BatchGetAssetPropertyValueHistoryRequestSchema
>

export const BatchGetAssetPropertyValueRequestSchema = v.object({
  entries: v.intersect([
    BatchGetAssetPropertyValueEntriesSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of asset property value entries for the batch get request. You can specify up to 128 entries per request.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token to be used for the next set of paginated results.')),
    ]),
  ),
})

export type BatchGetAssetPropertyValueRequest = v.InferOutput<
  typeof BatchGetAssetPropertyValueRequestSchema
>

export const PutAssetPropertyValueEntriesSchema = v.array(PutAssetPropertyValueEntrySchema)

export type PutAssetPropertyValueEntries = v.InferOutput<typeof PutAssetPropertyValueEntriesSchema>

export const BatchPutAssetPropertyValueRequestSchema = v.object({
  entries: v.intersect([
    PutAssetPropertyValueEntriesSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of asset property value entries for the batch put request. You can specify up to 10 entries per request.',
      ),
    ),
  ]),
})

export type BatchPutAssetPropertyValueRequest = v.InferOutput<
  typeof BatchPutAssetPropertyValueRequestSchema
>

export const CreateAccessPolicyRequestSchema = v.object({
  accessPolicyIdentity: v.intersect([
    IdentitySchema,
    v.pipe(
      v.any(),
      v.description(
        'The identity for this access policy. Choose an IAM Identity Center user, an IAM Identity Center group, or an IAM user.',
      ),
    ),
  ]),
  accessPolicyResource: v.intersect([
    ResourceSchema,
    v.pipe(
      v.any(),
      v.description(
        'The IoT SiteWise Monitor resource for this access policy. Choose either a portal or a project.',
      ),
    ),
  ]),
  accessPolicyPermission: v.intersect([
    PermissionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      ),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of key-value pairs that contain metadata for the access policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
    ]),
  ),
})

export type CreateAccessPolicyRequest = v.InferOutput<typeof CreateAccessPolicyRequestSchema>

export const CreateAssetModelRequestSchema = v.object({
  assetModelName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('A unique, friendly name for the asset model.')),
  ]),
  assetModelDescription: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description for the asset model.')),
    ]),
  ),
  assetModelProperties: v.optional(
    v.intersect([
      AssetModelPropertyDefinitionsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  assetModelHierarchies: v.optional(
    v.intersect([
      AssetModelHierarchyDefinitionsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  assetModelCompositeModels: v.optional(
    v.intersect([
      AssetModelCompositeModelDefinitionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
        ),
      ),
    ]),
  ),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of key-value pairs that contain metadata for the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
    ]),
  ),
})

export type CreateAssetModelRequest = v.InferOutput<typeof CreateAssetModelRequestSchema>

export const CreateAssetRequestSchema = v.object({
  assetName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('A friendly name for the asset.')),
  ]),
  assetModelId: v.intersect([
    IDSchema,
    v.pipe(v.any(), v.description('The ID of the asset model from which to create the asset.')),
  ]),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of key-value pairs that contain metadata for the asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
    ]),
  ),
  assetDescription: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description for the asset.')),
    ]),
  ),
})

export type CreateAssetRequest = v.InferOutput<typeof CreateAssetRequestSchema>

export const CreateBulkImportJobRequestSchema = v.object({
  jobName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The unique name that helps identify the job request.')),
  ]),
  jobRoleArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
      ),
    ),
  ]),
  files: v.intersect([
    FilesSchema,
    v.pipe(
      v.any(),
      v.description('The files in the specified Amazon S3 bucket that contain your data.'),
    ),
  ]),
  errorReportLocation: v.intersect([
    ErrorReportLocationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon S3 destination where errors associated with the job creation request are saved.',
      ),
    ),
  ]),
  jobConfiguration: v.intersect([
    JobConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
      ),
    ),
  ]),
})

export type CreateBulkImportJobRequest = v.InferOutput<typeof CreateBulkImportJobRequestSchema>

export const CreateDashboardRequestSchema = v.object({
  projectId: v.intersect([
    IDSchema,
    v.pipe(v.any(), v.description('The ID of the project in which to create the dashboard.')),
  ]),
  dashboardName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('A friendly name for the dashboard.')),
  ]),
  dashboardDescription: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description for the dashboard.')),
    ]),
  ),
  dashboardDefinition: v.intersect([
    DashboardDefinitionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The dashboard definition specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of key-value pairs that contain metadata for the dashboard. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
    ]),
  ),
})

export type CreateDashboardRequest = v.InferOutput<typeof CreateDashboardRequestSchema>

export const CreateGatewayRequestSchema = v.object({
  gatewayName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('A unique, friendly name for the gateway.')),
  ]),
  gatewayPlatform: v.intersect([
    GatewayPlatformSchema,
    v.pipe(
      v.any(),
      v.description("The gateway's platform. You can only specify one platform in a gateway."),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of key-value pairs that contain metadata for the gateway. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
    ]),
  ),
})

export type CreateGatewayRequest = v.InferOutput<typeof CreateGatewayRequestSchema>

export const CreatePortalRequestSchema = v.object({
  portalName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('A friendly name for the portal.')),
  ]),
  portalDescription: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description for the portal.')),
    ]),
  ),
  portalContactEmail: v.intersect([
    EmailSchema,
    v.pipe(
      v.any(),
      v.description("The Amazon Web Services administrator's contact email address."),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  ),
  portalLogoImageFile: v.optional(
    v.intersect([
      ImageFileSchema,
      v.pipe(
        v.any(),
        v.description(
          'A logo image to display in the portal. Upload a square, high-resolution image. The image is displayed on a dark background.',
        ),
      ),
    ]),
  ),
  roleArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of key-value pairs that contain metadata for the portal. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
    ]),
  ),
  portalAuthMode: v.optional(
    v.intersect([
      AuthModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The service to use to authenticate users to the portal. Choose from the following options:</p> <ul> <li> <p> <code>SSO</code> – The portal uses IAM Identity Center (successor to Single Sign-On) to authenticate users and manage user permissions. Before you can create a portal that uses IAM Identity Center, you must enable IAM Identity Center. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-get-started.html#mon-gs-sso">Enabling IAM Identity Center</a> in the <i>IoT SiteWise User Guide</i>. This option is only available in Amazon Web Services Regions other than the China Regions.</p> </li> <li> <p> <code>IAM</code> – The portal uses Identity and Access Management to authenticate users and manage user permissions.</p> </li> </ul> <p>You can\'t change this value after you create a portal.</p> <p>Default: <code>SSO</code> </p>',
        ),
      ),
    ]),
  ),
  notificationSenderEmail: v.optional(
    v.intersect([
      EmailSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The email address that sends alarm notifications.</p> <important> <p>If you use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">IoT Events managed Lambda function</a> to manage your emails, you must <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">verify the sender email address in Amazon SES</a>.</p> </important>',
        ),
      ),
    ]),
  ),
  alarms: v.optional(
    v.intersect([
      AlarmsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
        ),
      ),
    ]),
  ),
})

export type CreatePortalRequest = v.InferOutput<typeof CreatePortalRequestSchema>

export const CreateProjectRequestSchema = v.object({
  portalId: v.intersect([
    IDSchema,
    v.pipe(v.any(), v.description('The ID of the portal in which to create the project.')),
  ]),
  projectName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('A friendly name for the project.')),
  ]),
  projectDescription: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description for the project.')),
    ]),
  ),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of key-value pairs that contain metadata for the project. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
    ]),
  ),
})

export type CreateProjectRequest = v.InferOutput<typeof CreateProjectRequestSchema>

export const DeleteAccessPolicyRequestSchema = v.partial(v.object({}))

export type DeleteAccessPolicyRequest = v.InferOutput<typeof DeleteAccessPolicyRequestSchema>

export const DeleteAssetModelRequestSchema = v.partial(v.object({}))

export type DeleteAssetModelRequest = v.InferOutput<typeof DeleteAssetModelRequestSchema>

export const DeleteAssetRequestSchema = v.partial(v.object({}))

export type DeleteAssetRequest = v.InferOutput<typeof DeleteAssetRequestSchema>

export const DeleteDashboardRequestSchema = v.partial(v.object({}))

export type DeleteDashboardRequest = v.InferOutput<typeof DeleteDashboardRequestSchema>

export const DeleteGatewayRequestSchema = v.partial(v.object({}))

export type DeleteGatewayRequest = v.InferOutput<typeof DeleteGatewayRequestSchema>

export const DeletePortalRequestSchema = v.partial(v.object({}))

export type DeletePortalRequest = v.InferOutput<typeof DeletePortalRequestSchema>

export const DeleteProjectRequestSchema = v.partial(v.object({}))

export type DeleteProjectRequest = v.InferOutput<typeof DeleteProjectRequestSchema>

export const DeleteTimeSeriesRequestSchema = v.partial(
  v.object({
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  }),
)

export type DeleteTimeSeriesRequest = v.InferOutput<typeof DeleteTimeSeriesRequestSchema>

export const DescribeAccessPolicyRequestSchema = v.partial(v.object({}))

export type DescribeAccessPolicyRequest = v.InferOutput<typeof DescribeAccessPolicyRequestSchema>

export const ExcludePropertiesSchema = v.boolean()

export type ExcludeProperties = v.InferOutput<typeof ExcludePropertiesSchema>

export const DescribeAssetModelRequestSchema = v.partial(v.object({}))

export type DescribeAssetModelRequest = v.InferOutput<typeof DescribeAssetModelRequestSchema>

export const DescribeAssetPropertyRequestSchema = v.partial(v.object({}))

export type DescribeAssetPropertyRequest = v.InferOutput<typeof DescribeAssetPropertyRequestSchema>

export const DescribeAssetRequestSchema = v.partial(v.object({}))

export type DescribeAssetRequest = v.InferOutput<typeof DescribeAssetRequestSchema>

export const DescribeBulkImportJobRequestSchema = v.partial(v.object({}))

export type DescribeBulkImportJobRequest = v.InferOutput<typeof DescribeBulkImportJobRequestSchema>

export const DescribeDashboardRequestSchema = v.partial(v.object({}))

export type DescribeDashboardRequest = v.InferOutput<typeof DescribeDashboardRequestSchema>

export const DescribeDefaultEncryptionConfigurationRequestSchema = v.partial(v.object({}))

export type DescribeDefaultEncryptionConfigurationRequest = v.InferOutput<
  typeof DescribeDefaultEncryptionConfigurationRequestSchema
>

export const DescribeGatewayCapabilityConfigurationRequestSchema = v.partial(v.object({}))

export type DescribeGatewayCapabilityConfigurationRequest = v.InferOutput<
  typeof DescribeGatewayCapabilityConfigurationRequestSchema
>

export const DescribeGatewayRequestSchema = v.partial(v.object({}))

export type DescribeGatewayRequest = v.InferOutput<typeof DescribeGatewayRequestSchema>

export const DescribeLoggingOptionsRequestSchema = v.partial(v.object({}))

export type DescribeLoggingOptionsRequest = v.InferOutput<
  typeof DescribeLoggingOptionsRequestSchema
>

export const DescribePortalRequestSchema = v.partial(v.object({}))

export type DescribePortalRequest = v.InferOutput<typeof DescribePortalRequestSchema>

export const DescribeProjectRequestSchema = v.partial(v.object({}))

export type DescribeProjectRequest = v.InferOutput<typeof DescribeProjectRequestSchema>

export const DescribeStorageConfigurationRequestSchema = v.partial(v.object({}))

export type DescribeStorageConfigurationRequest = v.InferOutput<
  typeof DescribeStorageConfigurationRequestSchema
>

export const DescribeTimeSeriesRequestSchema = v.partial(v.object({}))

export type DescribeTimeSeriesRequest = v.InferOutput<typeof DescribeTimeSeriesRequestSchema>

export const DisassociateAssetsRequestSchema = v.object({
  hierarchyId: v.intersect([
    IDSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. You can use the hierarchy ID to identify the correct asset to disassociate. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
  ]),
  childAssetId: v.intersect([
    IDSchema,
    v.pipe(v.any(), v.description('The ID of the child asset to disassociate.')),
  ]),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  ),
})

export type DisassociateAssetsRequest = v.InferOutput<typeof DisassociateAssetsRequestSchema>

export const DisassociateTimeSeriesFromAssetPropertyRequestSchema = v.partial(
  v.object({
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  }),
)

export type DisassociateTimeSeriesFromAssetPropertyRequest = v.InferOutput<
  typeof DisassociateTimeSeriesFromAssetPropertyRequestSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const GetAssetPropertyAggregatesRequestSchema = v.partial(v.object({}))

export type GetAssetPropertyAggregatesRequest = v.InferOutput<
  typeof GetAssetPropertyAggregatesRequestSchema
>

export const GetAssetPropertyValueHistoryRequestSchema = v.partial(v.object({}))

export type GetAssetPropertyValueHistoryRequest = v.InferOutput<
  typeof GetAssetPropertyValueHistoryRequestSchema
>

export const GetAssetPropertyValueRequestSchema = v.partial(v.object({}))

export type GetAssetPropertyValueRequest = v.InferOutput<typeof GetAssetPropertyValueRequestSchema>

export const IntervalInSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(320000000),
)

export type IntervalInSeconds = v.InferOutput<typeof IntervalInSecondsSchema>

export const MaxInterpolatedResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MaxInterpolatedResults = v.InferOutput<typeof MaxInterpolatedResultsSchema>

export const InterpolationTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type InterpolationType = v.InferOutput<typeof InterpolationTypeSchema>

export const IntervalWindowInSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(320000000),
)

export type IntervalWindowInSeconds = v.InferOutput<typeof IntervalWindowInSecondsSchema>

export const GetInterpolatedAssetPropertyValuesRequestSchema = v.partial(v.object({}))

export type GetInterpolatedAssetPropertyValuesRequest = v.InferOutput<
  typeof GetInterpolatedAssetPropertyValuesRequestSchema
>

export const IdentityTypeSchema = v.picklist(['USER', 'GROUP', 'IAM'])

export type IdentityType = v.InferOutput<typeof IdentityTypeSchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        IDSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of an existing image. Specify this parameter to keep an existing image.',
          ),
        ),
      ]),
      file: ImageFileSchema,
    }),
  ),
  v.description(
    '<p>Contains an image that is one of the following:</p> <ul> <li> <p>An image file. Choose this option to upload a new image.</p> </li> <li> <p>The ID of an existing image. Choose this option to keep an existing image.</p> </li> </ul>',
  ),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const KmsKeyIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type KmsKeyId = v.InferOutput<typeof KmsKeyIdSchema>

export const ResourceTypeSchema = v.picklist(['PORTAL', 'PROJECT'])

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ListAccessPoliciesRequestSchema = v.partial(v.object({}))

export type ListAccessPoliciesRequest = v.InferOutput<typeof ListAccessPoliciesRequestSchema>

export const ListAssetModelPropertiesFilterSchema = v.picklist(['ALL', 'BASE'])

export type ListAssetModelPropertiesFilter = v.InferOutput<
  typeof ListAssetModelPropertiesFilterSchema
>

export const ListAssetModelPropertiesRequestSchema = v.partial(v.object({}))

export type ListAssetModelPropertiesRequest = v.InferOutput<
  typeof ListAssetModelPropertiesRequestSchema
>

export const ListAssetModelsRequestSchema = v.partial(v.object({}))

export type ListAssetModelsRequest = v.InferOutput<typeof ListAssetModelsRequestSchema>

export const ListAssetPropertiesFilterSchema = v.picklist(['ALL', 'BASE'])

export type ListAssetPropertiesFilter = v.InferOutput<typeof ListAssetPropertiesFilterSchema>

export const ListAssetPropertiesRequestSchema = v.partial(v.object({}))

export type ListAssetPropertiesRequest = v.InferOutput<typeof ListAssetPropertiesRequestSchema>

export const TraversalTypeSchema = v.literal('PATH_TO_ROOT')

export type TraversalType = v.InferOutput<typeof TraversalTypeSchema>

export const ListAssetRelationshipsRequestSchema = v.partial(v.object({}))

export type ListAssetRelationshipsRequest = v.InferOutput<
  typeof ListAssetRelationshipsRequestSchema
>

export const ListAssetsFilterSchema = v.picklist(['ALL', 'TOP_LEVEL'])

export type ListAssetsFilter = v.InferOutput<typeof ListAssetsFilterSchema>

export const ListAssetsRequestSchema = v.partial(v.object({}))

export type ListAssetsRequest = v.InferOutput<typeof ListAssetsRequestSchema>

export const TraversalDirectionSchema = v.picklist(['PARENT', 'CHILD'])

export type TraversalDirection = v.InferOutput<typeof TraversalDirectionSchema>

export const ListAssociatedAssetsRequestSchema = v.partial(v.object({}))

export type ListAssociatedAssetsRequest = v.InferOutput<typeof ListAssociatedAssetsRequestSchema>

export const ListBulkImportJobsFilterSchema = v.picklist([
  'ALL',
  'PENDING',
  'RUNNING',
  'CANCELLED',
  'FAILED',
  'COMPLETED_WITH_FAILURES',
  'COMPLETED',
])

export type ListBulkImportJobsFilter = v.InferOutput<typeof ListBulkImportJobsFilterSchema>

export const ListBulkImportJobsRequestSchema = v.partial(v.object({}))

export type ListBulkImportJobsRequest = v.InferOutput<typeof ListBulkImportJobsRequestSchema>

export const ListDashboardsRequestSchema = v.partial(v.object({}))

export type ListDashboardsRequest = v.InferOutput<typeof ListDashboardsRequestSchema>

export const ListGatewaysRequestSchema = v.partial(v.object({}))

export type ListGatewaysRequest = v.InferOutput<typeof ListGatewaysRequestSchema>

export const ListPortalsRequestSchema = v.partial(v.object({}))

export type ListPortalsRequest = v.InferOutput<typeof ListPortalsRequestSchema>

export const ListProjectAssetsRequestSchema = v.partial(v.object({}))

export type ListProjectAssetsRequest = v.InferOutput<typeof ListProjectAssetsRequestSchema>

export const ListProjectsRequestSchema = v.partial(v.object({}))

export type ListProjectsRequest = v.InferOutput<typeof ListProjectsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListTimeSeriesTypeSchema = v.picklist(['ASSOCIATED', 'DISASSOCIATED'])

export type ListTimeSeriesType = v.InferOutput<typeof ListTimeSeriesTypeSchema>

export const ListTimeSeriesRequestSchema = v.partial(v.object({}))

export type ListTimeSeriesRequest = v.InferOutput<typeof ListTimeSeriesRequestSchema>

export const PutDefaultEncryptionConfigurationRequestSchema = v.object({
  encryptionType: v.intersect([
    EncryptionTypeSchema,
    v.pipe(v.any(), v.description('The type of encryption used for the encryption configuration.')),
  ]),
  kmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Key ID of the customer managed key used for KMS encryption. This is required if you use <code>KMS_BASED_ENCRYPTION</code>.',
        ),
      ),
    ]),
  ),
})

export type PutDefaultEncryptionConfigurationRequest = v.InferOutput<
  typeof PutDefaultEncryptionConfigurationRequestSchema
>

export const PutLoggingOptionsRequestSchema = v.object({
  loggingOptions: v.intersect([
    LoggingOptionsSchema,
    v.pipe(v.any(), v.description('The logging options to set.')),
  ]),
})

export type PutLoggingOptionsRequest = v.InferOutput<typeof PutLoggingOptionsRequestSchema>

export const PutStorageConfigurationRequestSchema = v.object({
  storageType: v.intersect([
    StorageTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
      ),
    ),
  ]),
  multiLayerStorage: v.optional(
    v.intersect([
      MultiLayerStorageSchema,
      v.pipe(
        v.any(),
        v.description(
          'Identifies a storage destination. If you specified <code>MULTI_LAYER_STORAGE</code> for the storage type, you must specify a <code>MultiLayerStorage</code> object.',
        ),
      ),
    ]),
  ),
  disassociatedDataStorage: v.optional(
    v.intersect([
      DisassociatedDataStorageStateSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
        ),
      ),
    ]),
  ),
  retentionPeriod: v.optional(RetentionPeriodSchema),
})

export type PutStorageConfigurationRequest = v.InferOutput<
  typeof PutStorageConfigurationRequestSchema
>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagMapSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAccessPolicyRequestSchema = v.object({
  accessPolicyIdentity: v.intersect([
    IdentitySchema,
    v.pipe(
      v.any(),
      v.description(
        'The identity for this access policy. Choose an IAM Identity Center user, an IAM Identity Center group, or an IAM user.',
      ),
    ),
  ]),
  accessPolicyResource: v.intersect([
    ResourceSchema,
    v.pipe(
      v.any(),
      v.description(
        'The IoT SiteWise Monitor resource for this access policy. Choose either a portal or a project.',
      ),
    ),
  ]),
  accessPolicyPermission: v.intersect([
    PermissionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      ),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  ),
})

export type UpdateAccessPolicyRequest = v.InferOutput<typeof UpdateAccessPolicyRequestSchema>

export const UpdateAssetModelRequestSchema = v.object({
  assetModelName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('A unique, friendly name for the asset model.')),
  ]),
  assetModelDescription: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description for the asset model.')),
    ]),
  ),
  assetModelProperties: v.optional(
    v.intersect([
      AssetModelPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The updated property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  assetModelHierarchies: v.optional(
    v.intersect([
      AssetModelHierarchiesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The updated hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  assetModelCompositeModels: v.optional(
    v.intersect([
      AssetModelCompositeModelsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
        ),
      ),
    ]),
  ),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  ),
})

export type UpdateAssetModelRequest = v.InferOutput<typeof UpdateAssetModelRequestSchema>

export const UpdateAssetPropertyRequestSchema = v.partial(
  v.object({
    propertyAlias: v.intersect([
      PropertyAliasSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the alias is removed from the property.</p>',
        ),
      ),
    ]),
    propertyNotificationState: v.intersect([
      PropertyNotificationStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The MQTT notification state (enabled or disabled) for this asset property. When the notification state is enabled, IoT SiteWise publishes property value updates to a unique MQTT topic. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/interact-with-other-services.html">Interacting with other services</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the notification state is set to <code>DISABLED</code>.</p>',
        ),
      ),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
    propertyUnit: v.intersect([
      PropertyUnitSchema,
      v.pipe(
        v.any(),
        v.description(
          "The unit of measure (such as Newtons or RPM) of the asset property. If you don't specify a value for this parameter, the service uses the value of the <code>assetModelProperty</code> in the asset model.",
        ),
      ),
    ]),
  }),
)

export type UpdateAssetPropertyRequest = v.InferOutput<typeof UpdateAssetPropertyRequestSchema>

export const UpdateAssetRequestSchema = v.object({
  assetName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('A friendly name for the asset.')),
  ]),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  ),
  assetDescription: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description for the asset.')),
    ]),
  ),
})

export type UpdateAssetRequest = v.InferOutput<typeof UpdateAssetRequestSchema>

export const UpdateDashboardRequestSchema = v.object({
  dashboardName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('A new friendly name for the dashboard.')),
  ]),
  dashboardDescription: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A new description for the dashboard.')),
    ]),
  ),
  dashboardDefinition: v.intersect([
    DashboardDefinitionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The new dashboard definition, as specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  ),
})

export type UpdateDashboardRequest = v.InferOutput<typeof UpdateDashboardRequestSchema>

export const UpdateGatewayCapabilityConfigurationRequestSchema = v.object({
  capabilityNamespace: v.intersect([
    CapabilityNamespaceSchema,
    v.pipe(
      v.any(),
      v.description(
        'The namespace of the gateway capability configuration to be updated. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
      ),
    ),
  ]),
  capabilityConfiguration: v.intersect([
    CapabilityConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The JSON document that defines the configuration for the gateway capability. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
  ]),
})

export type UpdateGatewayCapabilityConfigurationRequest = v.InferOutput<
  typeof UpdateGatewayCapabilityConfigurationRequestSchema
>

export const UpdateGatewayRequestSchema = v.object({
  gatewayName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('A unique, friendly name for the gateway.')),
  ]),
})

export type UpdateGatewayRequest = v.InferOutput<typeof UpdateGatewayRequestSchema>

export const UpdatePortalRequestSchema = v.object({
  portalName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('A new friendly name for the portal.')),
  ]),
  portalDescription: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A new description for the portal.')),
    ]),
  ),
  portalContactEmail: v.intersect([
    EmailSchema,
    v.pipe(
      v.any(),
      v.description("The Amazon Web Services administrator's contact email address."),
    ),
  ]),
  portalLogoImage: v.optional(ImageSchema),
  roleArn: v.intersect([
    ARNSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  ),
  notificationSenderEmail: v.optional(
    v.intersect([
      EmailSchema,
      v.pipe(v.any(), v.description('The email address that sends alarm notifications.')),
    ]),
  ),
  alarms: v.optional(
    v.intersect([
      AlarmsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
        ),
      ),
    ]),
  ),
})

export type UpdatePortalRequest = v.InferOutput<typeof UpdatePortalRequestSchema>

export const UpdateProjectRequestSchema = v.object({
  projectName: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('A new friendly name for the project.')),
  ]),
  projectDescription: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A new description for the project.')),
    ]),
  ),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ]),
  ),
})

export type UpdateProjectRequest = v.InferOutput<typeof UpdateProjectRequestSchema>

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

export const postAssetsAssetIdAssociateHandler = defineHandler({
  param: v.object({
    assetId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
    hierarchyId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      v.description(
        'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
    childAssetId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      v.description('The ID of the child asset to be associated.'),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ),
  }),
})

export const getAssetsHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9+\/=]+/),
        v.minCodePoints(1),
        v.maxCodePoints(4096),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
      assetModelId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      filter: v.picklist(['ALL', 'TOP_LEVEL']),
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
  response: ListAssetsResponseSchema,
})

export const postAssetsHandler = defineHandler({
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
    assetName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[^\u0000-\u001F\u007F]+/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      v.description('A friendly name for the asset.'),
    ),
    assetModelId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      v.description('The ID of the asset model from which to create the asset.'),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A list of key-value pairs that contain metadata for the asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
    ),
    assetDescription: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description('A description for the asset.'),
      ),
    ),
  }),
  response: CreateAssetResponseSchema,
})

export const getAssetsAssetIdHandler = defineHandler({
  param: v.object({
    assetId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
  }),
  query: v.partial(
    v.object({
      excludeProperties: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
  response: DescribeAssetResponseSchema,
})

export const putAssetsAssetIdHandler = defineHandler({
  param: v.object({
    assetId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
    assetName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[^\u0000-\u001F\u007F]+/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      v.description('A friendly name for the asset.'),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ),
    assetDescription: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description('A description for the asset.'),
      ),
    ),
  }),
  response: UpdateAssetResponseSchema,
})

export const deleteAssetsAssetIdHandler = defineHandler({
  param: v.object({
    assetId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
  }),
  query: v.partial(
    v.object({
      clientToken: v.pipe(
        v.string(),
        v.regex(/\S{36,64}/),
        v.minCodePoints(36),
        v.maxCodePoints(64),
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
  response: DeleteAssetResponseSchema,
})

export const getAssetsAssetIdPropertiesPropertyIdHandler = defineHandler({
  param: v.object({
    assetId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
    propertyId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
  response: DescribeAssetPropertyResponseSchema,
})

export const putAssetsAssetIdPropertiesPropertyIdHandler = defineHandler({
  param: v.object({
    assetId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
    propertyId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
  json: v.partial(
    v.object({
      propertyAlias: v.pipe(
        v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
        v.description(
          '<p>The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the alias is removed from the property.</p>',
        ),
      ),
      propertyNotificationState: v.pipe(
        v.picklist(['ENABLED', 'DISABLED']),
        v.description(
          '<p>The MQTT notification state (enabled or disabled) for this asset property. When the notification state is enabled, IoT SiteWise publishes property value updates to a unique MQTT topic. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/interact-with-other-services.html">Interacting with other services</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the notification state is set to <code>DISABLED</code>.</p>',
        ),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
      propertyUnit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        v.description(
          "The unit of measure (such as Newtons or RPM) of the asset property. If you don't specify a value for this parameter, the service uses the value of the <code>assetModelProperty</code> in the asset model.",
        ),
      ),
    }),
  ),
})

export const postAssetsAssetIdDisassociateHandler = defineHandler({
  param: v.object({
    assetId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
    hierarchyId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      v.description(
        'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. You can use the hierarchy ID to identify the correct asset to disassociate. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
    childAssetId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      v.description('The ID of the child asset to disassociate.'),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ),
  }),
})

export const getAssetsAssetIdPropertiesHandler = defineHandler({
  param: v.object({
    assetId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9+\/=]+/),
        v.minCodePoints(1),
        v.maxCodePoints(4096),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
      filter: v.picklist(['ALL', 'BASE']),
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
  response: ListAssetPropertiesResponseSchema,
})

export const getAssetsAssetIdAssetRelationshipsTraversalTypeHandler = defineHandler({
  param: v.object({
    assetId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
  }),
  query: v.object({
    traversalType: v.literal('PATH_TO_ROOT'),
    nextToken: v.optional(
      v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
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
  response: ListAssetRelationshipsResponseSchema,
})

export const getAssetsAssetIdHierarchiesHandler = defineHandler({
  param: v.object({
    assetId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
  }),
  query: v.partial(
    v.object({
      hierarchyId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      traversalDirection: v.picklist(['PARENT', 'CHILD']),
      nextToken: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9+\/=]+/),
        v.minCodePoints(1),
        v.maxCodePoints(4096),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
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
  response: ListAssociatedAssetsResponseSchema,
})

export const postTimeseriesAssociateAliasAssetIdPropertyIdHandler = defineHandler({
  query: v.object({
    alias: v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
    assetId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
    propertyId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
  json: v.partial(
    v.object({
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    }),
  ),
})

export const postTimeseriesDeleteIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      alias: v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
      assetId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      propertyId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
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
  json: v.partial(
    v.object({
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    }),
  ),
})

export const getTimeseriesDescribeIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      alias: v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
      assetId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      propertyId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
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
  response: DescribeTimeSeriesResponseSchema,
})

export const postTimeseriesDisassociateAliasAssetIdPropertyIdHandler = defineHandler({
  query: v.object({
    alias: v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
    assetId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
    propertyId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
  json: v.partial(
    v.object({
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    }),
  ),
})

export const getTimeseriesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9+\/=]+/),
        v.minCodePoints(1),
        v.maxCodePoints(4096),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
      assetId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      aliasPrefix: v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
      timeSeriesType: v.picklist(['ASSOCIATED', 'DISASSOCIATED']),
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
  response: ListTimeSeriesResponseSchema,
})

export const postProjectsProjectIdAssetsAssociateHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
    assetIds: v.pipe(
      v.pipe(v.array(IDSchema), v.minLength(1), v.maxLength(100)),
      v.description('The IDs of the assets to be associated to the project.'),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ),
  }),
  response: BatchAssociateProjectAssetsResponseSchema,
})

export const postProjectsProjectIdAssetsDisassociateHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
    assetIds: v.pipe(
      v.pipe(v.array(IDSchema), v.minLength(1), v.maxLength(100)),
      v.description('The IDs of the assets to be disassociated from the project.'),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ),
  }),
  response: BatchDisassociateProjectAssetsResponseSchema,
})

export const postProjectsHandler = defineHandler({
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
    portalId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      v.description('The ID of the portal in which to create the project.'),
    ),
    projectName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[^\u0000-\u001F\u007F]+/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      v.description('A friendly name for the project.'),
    ),
    projectDescription: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description('A description for the project.'),
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A list of key-value pairs that contain metadata for the project. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
    ),
  }),
  response: CreateProjectResponseSchema,
})

export const getProjectsProjectIdHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
  response: DescribeProjectResponseSchema,
})

export const putProjectsProjectIdHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
    projectName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[^\u0000-\u001F\u007F]+/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      v.description('A new friendly name for the project.'),
    ),
    projectDescription: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description('A new description for the project.'),
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ),
  }),
  response: UpdateProjectResponseSchema,
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
  }),
  query: v.partial(
    v.object({
      clientToken: v.pipe(
        v.string(),
        v.regex(/\S{36,64}/),
        v.minCodePoints(36),
        v.maxCodePoints(64),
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
  response: DeleteProjectResponseSchema,
})

export const getProjectsProjectIdAssetsHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9+\/=]+/),
        v.minCodePoints(1),
        v.maxCodePoints(4096),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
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
  response: ListProjectAssetsResponseSchema,
})

export const postPropertiesBatchAggregatesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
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
    entries: v.pipe(
      v.array(BatchGetAssetPropertyAggregatesEntrySchema),
      v.description(
        'The list of asset property aggregate entries for the batch get request. You can specify up to 16 entries per request.',
      ),
    ),
    nextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
        v.description('The token to be used for the next set of paginated results.'),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          '<p>The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first.</p> <ul> <li> <p>The size of the result set is less than 1 MB.</p> </li> <li> <p>The number of data points in the result set is less than the value of <code>maxResults</code>. The maximum value of <code>maxResults</code> is 4000.</p> </li> </ul>',
        ),
      ),
    ),
  }),
  response: BatchGetAssetPropertyAggregatesResponseSchema,
})

export const postPropertiesBatchLatestHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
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
    entries: v.pipe(
      v.array(BatchGetAssetPropertyValueEntrySchema),
      v.description(
        'The list of asset property value entries for the batch get request. You can specify up to 128 entries per request.',
      ),
    ),
    nextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
        v.description('The token to be used for the next set of paginated results.'),
      ),
    ),
  }),
  response: BatchGetAssetPropertyValueResponseSchema,
})

export const postPropertiesBatchHistoryHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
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
    entries: v.pipe(
      v.array(BatchGetAssetPropertyValueHistoryEntrySchema),
      v.description(
        'The list of asset property historical value entries for the batch get request. You can specify up to 16 entries per request.',
      ),
    ),
    nextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
        v.description('The token to be used for the next set of paginated results.'),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          '<p>The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first.</p> <ul> <li> <p>The size of the result set is less than 1 MB.</p> </li> <li> <p>The number of data points in the result set is less than the value of <code>maxResults</code>. The maximum value of <code>maxResults</code> is 4000.</p> </li> </ul>',
        ),
      ),
    ),
  }),
  response: BatchGetAssetPropertyValueHistoryResponseSchema,
})

export const postPropertiesHandler = defineHandler({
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
    entries: v.pipe(
      v.array(PutAssetPropertyValueEntrySchema),
      v.description(
        'The list of asset property value entries for the batch put request. You can specify up to 10 entries per request.',
      ),
    ),
  }),
  response: BatchPutAssetPropertyValueResponseSchema,
})

export const getPropertiesAggregatesAggregateTypesResolutionStartDateEndDateHandler = defineHandler(
  {
    query: v.object({
      assetId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
      ),
      propertyId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
      ),
      propertyAlias: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
      ),
      aggregateTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AggregateTypeSchema),
        v.minLength(1),
      ),
      resolution: v.pipe(v.string(), v.regex(/1m|1h|1d/), v.codePoints(2)),
      qualities: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(QualitySchema),
          v.length(1),
        ),
      ),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      timeOrdering: v.optional(v.picklist(['ASCENDING', 'DESCENDING'])),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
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
    response: GetAssetPropertyAggregatesResponseSchema,
  },
)

export const getPropertiesLatestHandler = defineHandler({
  query: v.partial(
    v.object({
      assetId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      propertyId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      propertyAlias: v.pipe(
        v.string(),
        v.regex(/[^\u0000-\u001F\u007F]+/),
        v.minCodePoints(1),
        v.maxCodePoints(2048),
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
  response: GetAssetPropertyValueResponseSchema,
})

export const getPropertiesHistoryHandler = defineHandler({
  query: v.partial(
    v.object({
      assetId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      propertyId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      propertyAlias: v.pipe(
        v.string(),
        v.regex(/[^\u0000-\u001F\u007F]+/),
        v.minCodePoints(1),
        v.maxCodePoints(2048),
      ),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      qualities: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(QualitySchema),
        v.length(1),
      ),
      timeOrdering: v.picklist(['ASCENDING', 'DESCENDING']),
      nextToken: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9+\/=]+/),
        v.minCodePoints(1),
        v.maxCodePoints(4096),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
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
  response: GetAssetPropertyValueHistoryResponseSchema,
})

export const getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsTypeHandler =
  defineHandler({
    query: v.object({
      assetId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
      ),
      propertyId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
      ),
      propertyAlias: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
      ),
      startTimeInSeconds: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 9223372036854774 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(9223372036854774),
      ),
      startTimeOffsetInNanos: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 999999999 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(999999999),
        ),
      ),
      endTimeInSeconds: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 9223372036854774 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(9223372036854774),
      ),
      endTimeOffsetInNanos: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 999999999 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(999999999),
        ),
      ),
      quality: v.picklist(['GOOD', 'BAD', 'UNCERTAIN']),
      intervalInSeconds: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 320000000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(320000000),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      type: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      intervalWindowInSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 320000000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(320000000),
        ),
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
    response: GetInterpolatedAssetPropertyValuesResponseSchema,
  })

export const getAccessPoliciesHandler = defineHandler({
  query: v.partial(
    v.object({
      identityType: v.picklist(['USER', 'GROUP', 'IAM']),
      identityId: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(256)),
      resourceType: v.picklist(['PORTAL', 'PROJECT']),
      resourceId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      iamArn: v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1600)),
      nextToken: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9+\/=]+/),
        v.minCodePoints(1),
        v.maxCodePoints(4096),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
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
  response: ListAccessPoliciesResponseSchema,
})

export const postAccessPoliciesHandler = defineHandler({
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
    accessPolicyIdentity: v.pipe(
      v.partial(
        v.object({
          user: v.intersect([
            UserIdentitySchema,
            v.pipe(v.any(), v.description('An IAM Identity Center user identity.')),
          ]),
          group: v.intersect([
            GroupIdentitySchema,
            v.pipe(v.any(), v.description('An IAM Identity Center group identity.')),
          ]),
          iamUser: v.intersect([
            IAMUserIdentitySchema,
            v.pipe(v.any(), v.description('An IAM user identity.')),
          ]),
          iamRole: v.intersect([
            IAMRoleIdentitySchema,
            v.pipe(v.any(), v.description('An IAM role identity.')),
          ]),
        }),
      ),
      v.description(
        '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
      ),
    ),
    accessPolicyResource: v.pipe(
      v.partial(
        v.object({
          portal: v.intersect([
            PortalResourceSchema,
            v.pipe(v.any(), v.description('A portal resource.')),
          ]),
          project: v.intersect([
            ProjectResourceSchema,
            v.pipe(v.any(), v.description('A project resource.')),
          ]),
        }),
      ),
      v.description('Contains an IoT SiteWise Monitor resource ID for a portal or project.'),
    ),
    accessPolicyPermission: v.pipe(
      v.picklist(['ADMINISTRATOR', 'VIEWER']),
      v.description(
        'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A list of key-value pairs that contain metadata for the access policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
    ),
  }),
  response: CreateAccessPolicyResponseSchema,
})

export const getAccessPoliciesAccessPolicyIdHandler = defineHandler({
  param: v.object({
    accessPolicyId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
  response: DescribeAccessPolicyResponseSchema,
})

export const putAccessPoliciesAccessPolicyIdHandler = defineHandler({
  param: v.object({
    accessPolicyId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
    accessPolicyIdentity: v.pipe(
      v.partial(
        v.object({
          user: v.intersect([
            UserIdentitySchema,
            v.pipe(v.any(), v.description('An IAM Identity Center user identity.')),
          ]),
          group: v.intersect([
            GroupIdentitySchema,
            v.pipe(v.any(), v.description('An IAM Identity Center group identity.')),
          ]),
          iamUser: v.intersect([
            IAMUserIdentitySchema,
            v.pipe(v.any(), v.description('An IAM user identity.')),
          ]),
          iamRole: v.intersect([
            IAMRoleIdentitySchema,
            v.pipe(v.any(), v.description('An IAM role identity.')),
          ]),
        }),
      ),
      v.description(
        '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
      ),
    ),
    accessPolicyResource: v.pipe(
      v.partial(
        v.object({
          portal: v.intersect([
            PortalResourceSchema,
            v.pipe(v.any(), v.description('A portal resource.')),
          ]),
          project: v.intersect([
            ProjectResourceSchema,
            v.pipe(v.any(), v.description('A project resource.')),
          ]),
        }),
      ),
      v.description('Contains an IoT SiteWise Monitor resource ID for a portal or project.'),
    ),
    accessPolicyPermission: v.pipe(
      v.picklist(['ADMINISTRATOR', 'VIEWER']),
      v.description(
        'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ),
  }),
  response: UpdateAccessPolicyResponseSchema,
})

export const deleteAccessPoliciesAccessPolicyIdHandler = defineHandler({
  param: v.object({
    accessPolicyId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
  }),
  query: v.partial(
    v.object({
      clientToken: v.pipe(
        v.string(),
        v.regex(/\S{36,64}/),
        v.minCodePoints(36),
        v.maxCodePoints(64),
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
  response: DeleteAccessPolicyResponseSchema,
})

export const getAssetModelsHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9+\/=]+/),
        v.minCodePoints(1),
        v.maxCodePoints(4096),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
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
  response: ListAssetModelsResponseSchema,
})

export const postAssetModelsHandler = defineHandler({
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
    assetModelName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[^\u0000-\u001F\u007F]+/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      v.description('A unique, friendly name for the asset model.'),
    ),
    assetModelDescription: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description('A description for the asset model.'),
      ),
    ),
    assetModelProperties: v.optional(
      v.pipe(
        v.array(AssetModelPropertyDefinitionSchema),
        v.description(
          '<p>The property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        ),
      ),
    ),
    assetModelHierarchies: v.optional(
      v.pipe(
        v.array(AssetModelHierarchyDefinitionSchema),
        v.description(
          '<p>The hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        ),
      ),
    ),
    assetModelCompositeModels: v.optional(
      v.pipe(
        v.array(AssetModelCompositeModelDefinitionSchema),
        v.description(
          'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
        ),
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A list of key-value pairs that contain metadata for the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
    ),
  }),
  response: CreateAssetModelResponseSchema,
})

export const getAssetModelsAssetModelIdHandler = defineHandler({
  param: v.object({
    assetModelId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
  }),
  query: v.partial(
    v.object({
      excludeProperties: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
  response: DescribeAssetModelResponseSchema,
})

export const putAssetModelsAssetModelIdHandler = defineHandler({
  param: v.object({
    assetModelId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
    assetModelName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[^\u0000-\u001F\u007F]+/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      v.description('A unique, friendly name for the asset model.'),
    ),
    assetModelDescription: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description('A description for the asset model.'),
      ),
    ),
    assetModelProperties: v.optional(
      v.pipe(
        v.array(AssetModelPropertySchema),
        v.description(
          '<p>The updated property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        ),
      ),
    ),
    assetModelHierarchies: v.optional(
      v.pipe(
        v.array(AssetModelHierarchySchema),
        v.description(
          '<p>The updated hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        ),
      ),
    ),
    assetModelCompositeModels: v.optional(
      v.pipe(
        v.array(AssetModelCompositeModelSchema),
        v.description(
          'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
        ),
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ),
  }),
  response: UpdateAssetModelResponseSchema,
})

export const deleteAssetModelsAssetModelIdHandler = defineHandler({
  param: v.object({
    assetModelId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
  }),
  query: v.partial(
    v.object({
      clientToken: v.pipe(
        v.string(),
        v.regex(/\S{36,64}/),
        v.minCodePoints(36),
        v.maxCodePoints(64),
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
  response: DeleteAssetModelResponseSchema,
})

export const getAssetModelsAssetModelIdPropertiesHandler = defineHandler({
  param: v.object({
    assetModelId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9+\/=]+/),
        v.minCodePoints(1),
        v.maxCodePoints(4096),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
      filter: v.picklist(['ALL', 'BASE']),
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
  response: ListAssetModelPropertiesResponseSchema,
})

export const getJobsHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9+\/=]+/),
        v.minCodePoints(1),
        v.maxCodePoints(4096),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
      filter: v.picklist([
        'ALL',
        'PENDING',
        'RUNNING',
        'CANCELLED',
        'FAILED',
        'COMPLETED_WITH_FAILURES',
        'COMPLETED',
      ]),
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
  response: ListBulkImportJobsResponseSchema,
})

export const postJobsHandler = defineHandler({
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
    jobName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[^\u0000-\u001F\u007F]+/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      v.description('The unique name that helps identify the job request.'),
    ),
    jobRoleArn: v.pipe(
      v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1600)),
      v.description(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
      ),
    ),
    files: v.pipe(
      v.array(FileSchema),
      v.description('The files in the specified Amazon S3 bucket that contain your data.'),
    ),
    errorReportLocation: v.pipe(
      v.partial(
        v.object({
          bucket: v.intersect([
            BucketSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the Amazon S3 bucket to which errors associated with the bulk import job are sent.',
              ),
            ),
          ]),
          prefix: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'Amazon S3 uses the prefix as a folder name to organize data in the bucket. Each Amazon S3 object has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Organizing objects using prefixes</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'The Amazon S3 destination where errors associated with the job creation request are saved.',
      ),
    ),
    jobConfiguration: v.pipe(
      v.partial(
        v.object({
          fileFormat: v.intersect([
            FileFormatSchema,
            v.pipe(v.any(), v.description('The file format of the data in Amazon S3.')),
          ]),
        }),
      ),
      v.description(
        'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
      ),
    ),
  }),
  response: CreateBulkImportJobResponseSchema,
})

export const getJobsJobIdHandler = defineHandler({
  param: v.object({
    jobId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
  response: DescribeBulkImportJobResponseSchema,
})

export const postDashboardsHandler = defineHandler({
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
    projectId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      v.description('The ID of the project in which to create the dashboard.'),
    ),
    dashboardName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[^\u0000-\u001F\u007F]+/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      v.description('A friendly name for the dashboard.'),
    ),
    dashboardDescription: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description('A description for the dashboard.'),
      ),
    ),
    dashboardDefinition: v.pipe(
      v.pipe(v.string(), v.regex(/.+/), v.minCodePoints(0), v.maxCodePoints(204800)),
      v.description(
        'The dashboard definition specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A list of key-value pairs that contain metadata for the dashboard. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
    ),
  }),
  response: CreateDashboardResponseSchema,
})

export const getDashboardsDashboardIdHandler = defineHandler({
  param: v.object({
    dashboardId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
  response: DescribeDashboardResponseSchema,
})

export const putDashboardsDashboardIdHandler = defineHandler({
  param: v.object({
    dashboardId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
    dashboardName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[^\u0000-\u001F\u007F]+/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      v.description('A new friendly name for the dashboard.'),
    ),
    dashboardDescription: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description('A new description for the dashboard.'),
      ),
    ),
    dashboardDefinition: v.pipe(
      v.pipe(v.string(), v.regex(/.+/), v.minCodePoints(0), v.maxCodePoints(204800)),
      v.description(
        'The new dashboard definition, as specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ),
  }),
  response: UpdateDashboardResponseSchema,
})

export const deleteDashboardsDashboardIdHandler = defineHandler({
  param: v.object({
    dashboardId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
  }),
  query: v.partial(
    v.object({
      clientToken: v.pipe(
        v.string(),
        v.regex(/\S{36,64}/),
        v.minCodePoints(36),
        v.maxCodePoints(64),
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
  response: DeleteDashboardResponseSchema,
})

export const get20200301GatewaysHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9+\/=]+/),
        v.minCodePoints(1),
        v.maxCodePoints(4096),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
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
  response: ListGatewaysResponseSchema,
})

export const post20200301GatewaysHandler = defineHandler({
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
    gatewayName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[^\u0000-\u001F\u007F]+/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      v.description('A unique, friendly name for the gateway.'),
    ),
    gatewayPlatform: v.pipe(
      v.partial(
        v.object({
          greengrass: v.intersect([
            GreengrassSchema,
            v.pipe(v.any(), v.description('A gateway that runs on IoT Greengrass.')),
          ]),
          greengrassV2: v.intersect([
            GreengrassV2Schema,
            v.pipe(v.any(), v.description('A gateway that runs on IoT Greengrass V2.')),
          ]),
        }),
      ),
      v.description("Contains a gateway's platform information."),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A list of key-value pairs that contain metadata for the gateway. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
    ),
  }),
  response: CreateGatewayResponseSchema,
})

export const get20200301GatewaysGatewayIdHandler = defineHandler({
  param: v.object({
    gatewayId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
  response: DescribeGatewayResponseSchema,
})

export const put20200301GatewaysGatewayIdHandler = defineHandler({
  param: v.object({
    gatewayId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
    gatewayName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[^\u0000-\u001F\u007F]+/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      v.description('A unique, friendly name for the gateway.'),
    ),
  }),
})

export const delete20200301GatewaysGatewayIdHandler = defineHandler({
  param: v.object({
    gatewayId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
})

export const get20200301GatewaysGatewayIdCapabilityCapabilityNamespaceHandler = defineHandler({
  param: v.object({
    gatewayId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
    capabilityNamespace: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(512),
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
  response: DescribeGatewayCapabilityConfigurationResponseSchema,
})

export const post20200301GatewaysGatewayIdCapabilityHandler = defineHandler({
  param: v.object({
    gatewayId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
    capabilityNamespace: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
      v.description(
        'The namespace of the gateway capability configuration to be updated. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
      ),
    ),
    capabilityConfiguration: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(104857600)),
      v.description(
        'The JSON document that defines the configuration for the gateway capability. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
  }),
  response: UpdateGatewayCapabilityConfigurationResponseSchema,
})

export const getPortalsHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9+\/=]+/),
        v.minCodePoints(1),
        v.maxCodePoints(4096),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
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
  response: ListPortalsResponseSchema,
})

export const postPortalsHandler = defineHandler({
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
    portalName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[^\u0000-\u001F\u007F]+/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      v.description('A friendly name for the portal.'),
    ),
    portalDescription: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description('A description for the portal.'),
      ),
    ),
    portalContactEmail: v.pipe(
      v.pipe(v.string(), v.regex(/[^@]+@[^@]+/), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description("The Amazon Web Services administrator's contact email address."),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ),
    portalLogoImageFile: v.optional(
      v.pipe(
        v.partial(
          v.object({
            data: v.intersect([
              ImageFileDataSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The image file contents, represented as a base64-encoded string. The file size must be less than 1 MB.',
                ),
              ),
            ]),
            type: v.intersect([
              ImageFileTypeSchema,
              v.pipe(v.any(), v.description('The file type of the image.')),
            ]),
          }),
        ),
        v.description('Contains an image file.'),
      ),
    ),
    roleArn: v.pipe(
      v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1600)),
      v.description(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A list of key-value pairs that contain metadata for the portal. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
    ),
    portalAuthMode: v.optional(
      v.pipe(
        v.picklist(['IAM', 'SSO']),
        v.description(
          '<p>The service to use to authenticate users to the portal. Choose from the following options:</p> <ul> <li> <p> <code>SSO</code> – The portal uses IAM Identity Center (successor to Single Sign-On) to authenticate users and manage user permissions. Before you can create a portal that uses IAM Identity Center, you must enable IAM Identity Center. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-get-started.html#mon-gs-sso">Enabling IAM Identity Center</a> in the <i>IoT SiteWise User Guide</i>. This option is only available in Amazon Web Services Regions other than the China Regions.</p> </li> <li> <p> <code>IAM</code> – The portal uses Identity and Access Management to authenticate users and manage user permissions.</p> </li> </ul> <p>You can\'t change this value after you create a portal.</p> <p>Default: <code>SSO</code> </p>',
        ),
      ),
    ),
    notificationSenderEmail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[^@]+@[^@]+/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          '<p>The email address that sends alarm notifications.</p> <important> <p>If you use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">IoT Events managed Lambda function</a> to manage your emails, you must <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">verify the sender email address in Amazon SES</a>.</p> </important>',
        ),
      ),
    ),
    alarms: v.optional(
      v.pipe(
        v.partial(
          v.object({
            alarmRoleArn: v.intersect([
              ARNSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows the alarm to perform actions and access Amazon Web Services resources and services, such as IoT Events.',
                ),
              ),
            ]),
            notificationLambdaArn: v.intersect([
              ARNSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function that manages alarm notifications. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">Managing alarm notifications</a> in the <i>IoT Events Developer Guide</i>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
        ),
      ),
    ),
  }),
  response: CreatePortalResponseSchema,
})

export const getPortalsPortalIdHandler = defineHandler({
  param: v.object({
    portalId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
  response: DescribePortalResponseSchema,
})

export const putPortalsPortalIdHandler = defineHandler({
  param: v.object({
    portalId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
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
    portalName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[^\u0000-\u001F\u007F]+/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      v.description('A new friendly name for the portal.'),
    ),
    portalDescription: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description('A new description for the portal.'),
      ),
    ),
    portalContactEmail: v.pipe(
      v.pipe(v.string(), v.regex(/[^@]+@[^@]+/), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description("The Amazon Web Services administrator's contact email address."),
    ),
    portalLogoImage: v.optional(
      v.pipe(
        v.partial(
          v.object({
            id: v.intersect([
              IDSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The ID of an existing image. Specify this parameter to keep an existing image.',
                ),
              ),
            ]),
            file: ImageFileSchema,
          }),
        ),
        v.description(
          '<p>Contains an image that is one of the following:</p> <ul> <li> <p>An image file. Choose this option to upload a new image.</p> </li> <li> <p>The ID of an existing image. Choose this option to keep an existing image.</p> </li> </ul>',
        ),
      ),
    ),
    roleArn: v.pipe(
      v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1600)),
      v.description(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        v.description(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      ),
    ),
    notificationSenderEmail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[^@]+@[^@]+/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The email address that sends alarm notifications.'),
      ),
    ),
    alarms: v.optional(
      v.pipe(
        v.partial(
          v.object({
            alarmRoleArn: v.intersect([
              ARNSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows the alarm to perform actions and access Amazon Web Services resources and services, such as IoT Events.',
                ),
              ),
            ]),
            notificationLambdaArn: v.intersect([
              ARNSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function that manages alarm notifications. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">Managing alarm notifications</a> in the <i>IoT Events Developer Guide</i>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
        ),
      ),
    ),
  }),
  response: UpdatePortalResponseSchema,
})

export const deletePortalsPortalIdHandler = defineHandler({
  param: v.object({
    portalId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
  }),
  query: v.partial(
    v.object({
      clientToken: v.pipe(
        v.string(),
        v.regex(/\S{36,64}/),
        v.minCodePoints(36),
        v.maxCodePoints(64),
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
  response: DeletePortalResponseSchema,
})

export const getConfigurationAccountEncryptionHandler = defineHandler({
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
  response: DescribeDefaultEncryptionConfigurationResponseSchema,
})

export const postConfigurationAccountEncryptionHandler = defineHandler({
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
    encryptionType: v.pipe(
      v.picklist(['SITEWISE_DEFAULT_ENCRYPTION', 'KMS_BASED_ENCRYPTION']),
      v.description('The type of encryption used for the encryption configuration.'),
    ),
    kmsKeyId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        v.description(
          'The Key ID of the customer managed key used for KMS encryption. This is required if you use <code>KMS_BASED_ENCRYPTION</code>.',
        ),
      ),
    ),
  }),
  response: PutDefaultEncryptionConfigurationResponseSchema,
})

export const getConfigurationAccountStorageHandler = defineHandler({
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
  response: DescribeStorageConfigurationResponseSchema,
})

export const postConfigurationAccountStorageHandler = defineHandler({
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
    storageType: v.pipe(
      v.picklist(['SITEWISE_DEFAULT_STORAGE', 'MULTI_LAYER_STORAGE']),
      v.description(
        '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
      ),
    ),
    multiLayerStorage: v.optional(
      v.pipe(
        v.partial(
          v.object({
            customerManagedS3Storage: v.intersect([
              CustomerManagedS3StorageSchema,
              v.pipe(
                v.any(),
                v.description('Contains information about a customer managed Amazon S3 bucket.'),
              ),
            ]),
          }),
        ),
        v.description('Contains information about the storage destination.'),
      ),
    ),
    disassociatedDataStorage: v.optional(
      v.pipe(
        v.picklist(['ENABLED', 'DISABLED']),
        v.description(
          "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
        ),
      ),
    ),
    retentionPeriod: v.optional(
      v.pipe(
        v.partial(
          v.object({
            numberOfDays: v.intersect([
              NumberOfDaysSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The number of days that your data is kept.</p> <note> <p>If you specified a value for this parameter, the <code>unlimited</code> parameter must be <code>false</code>.</p> </note>',
                ),
              ),
            ]),
            unlimited: v.intersect([
              UnlimitedSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>If true, your data is kept indefinitely.</p> <note> <p>If configured to <code>true</code>, you must not specify a value for the <code>numberOfDays</code> parameter.</p> </note>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
        ),
      ),
    ),
  }),
  response: PutStorageConfigurationResponseSchema,
})

export const getLoggingHandler = defineHandler({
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
  response: DescribeLoggingOptionsResponseSchema,
})

export const putLoggingHandler = defineHandler({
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
    loggingOptions: v.pipe(
      v.partial(
        v.object({
          level: v.intersect([
            LoggingLevelSchema,
            v.pipe(v.any(), v.description('The IoT SiteWise logging verbosity level.')),
          ]),
        }),
      ),
      v.description('Contains logging options.'),
    ),
  }),
  response: PutLoggingOptionsResponseSchema,
})

export const getDashboardsProjectIdHandler = defineHandler({
  query: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
    nextToken: v.optional(
      v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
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
  response: ListDashboardsResponseSchema,
})

export const getProjectsPortalIdHandler = defineHandler({
  query: v.object({
    portalId: v.pipe(
      v.string(),
      v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
      v.codePoints(36),
    ),
    nextToken: v.optional(
      v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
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
  response: ListProjectsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  query: v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)) }),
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
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  query: v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)) }),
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
    tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description(
        'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  query: v.object({
    resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(0),
      v.maxLength(200),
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
  response: UntagResourceResponseSchema,
})
