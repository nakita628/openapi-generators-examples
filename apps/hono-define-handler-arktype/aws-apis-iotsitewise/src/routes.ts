import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown')

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ConflictingOperationExceptionSchema = type('unknown')

export type ConflictingOperationException = typeof ConflictingOperationExceptionSchema.infer

export const IDSchema = type('string')
  .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type ID = typeof IDSchema.infer

export const AssetErrorCodeSchema = type("'INTERNAL_FAILURE'")

export type AssetErrorCode = typeof AssetErrorCodeSchema.infer

export const AssetErrorMessageSchema = type('string')

export type AssetErrorMessage = typeof AssetErrorMessageSchema.infer

export const AssetErrorDetailsSchema = type({
  assetId: type(IDSchema).and(type('unknown').describe('The ID of the asset.')),
  code: type(AssetErrorCodeSchema).and(type('unknown').describe('The error code.')),
  message: type(AssetErrorMessageSchema).and(type('unknown').describe('The error message.')),
}).describe('Contains error details for the requested associate project asset action.')

export type AssetErrorDetails = typeof AssetErrorDetailsSchema.infer

export const BatchAssociateProjectAssetsErrorsSchema = type(AssetErrorDetailsSchema).array()

export type BatchAssociateProjectAssetsErrors = typeof BatchAssociateProjectAssetsErrorsSchema.infer

export const BatchAssociateProjectAssetsResponseSchema = type({
  'errors?': type(BatchAssociateProjectAssetsErrorsSchema).and(
    type('unknown').describe('A list of associated error information, if any.'),
  ),
})

export type BatchAssociateProjectAssetsResponse =
  typeof BatchAssociateProjectAssetsResponseSchema.infer

export const BatchDisassociateProjectAssetsErrorsSchema = type(AssetErrorDetailsSchema).array()

export type BatchDisassociateProjectAssetsErrors =
  typeof BatchDisassociateProjectAssetsErrorsSchema.infer

export const BatchDisassociateProjectAssetsResponseSchema = type({
  'errors?': type(BatchDisassociateProjectAssetsErrorsSchema).and(
    type('unknown').describe('A list of associated error information, if any.'),
  ),
})

export type BatchDisassociateProjectAssetsResponse =
  typeof BatchDisassociateProjectAssetsResponseSchema.infer

export const BatchGetAssetPropertyAggregatesErrorCodeSchema = type(
  "'ResourceNotFoundException' | 'InvalidRequestException' | 'AccessDeniedException'",
)

export type BatchGetAssetPropertyAggregatesErrorCode =
  typeof BatchGetAssetPropertyAggregatesErrorCodeSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const EntryIdSchema = type('string')
  .and(/^[a-zA-Z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type EntryId = typeof EntryIdSchema.infer

export const BatchGetAssetPropertyAggregatesErrorEntrySchema = type({
  errorCode: type(BatchGetAssetPropertyAggregatesErrorCodeSchema).and(
    type('unknown').describe('The error code.'),
  ),
  errorMessage: type(ErrorMessageSchema).and(
    type('unknown').describe('The associated error message.'),
  ),
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
}).describe(
  'Contains error information for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
)

export type BatchGetAssetPropertyAggregatesErrorEntry =
  typeof BatchGetAssetPropertyAggregatesErrorEntrySchema.infer

export const BatchGetAssetPropertyAggregatesErrorEntriesSchema = type(
  BatchGetAssetPropertyAggregatesErrorEntrySchema,
).array()

export type BatchGetAssetPropertyAggregatesErrorEntries =
  typeof BatchGetAssetPropertyAggregatesErrorEntriesSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const QualitySchema = type("'GOOD' | 'BAD' | 'UNCERTAIN'")

export type Quality = typeof QualitySchema.infer

export const AggregatedDoubleValueSchema = type('number')

export type AggregatedDoubleValue = typeof AggregatedDoubleValueSchema.infer

export const AggregatesSchema = type({
  'average?': type(AggregatedDoubleValueSchema).and(
    type('unknown').describe(
      'The average (mean) value of the time series over a time interval window.',
    ),
  ),
  'count?': type(AggregatedDoubleValueSchema).and(
    type('unknown').describe(
      'The count of data points in the time series over a time interval window.',
    ),
  ),
  'maximum?': type(AggregatedDoubleValueSchema).and(
    type('unknown').describe('The maximum value of the time series over a time interval window.'),
  ),
  'minimum?': type(AggregatedDoubleValueSchema).and(
    type('unknown').describe('The minimum value of the time series over a time interval window.'),
  ),
  'sum?': type(AggregatedDoubleValueSchema).and(
    type('unknown').describe('The sum of the time series over a time interval window.'),
  ),
  'standardDeviation?': type(AggregatedDoubleValueSchema).and(
    type('unknown').describe(
      'The standard deviation of the time series over a time interval window.',
    ),
  ),
}).describe('Contains the (pre-calculated) aggregate values for an asset property.')

export type Aggregates = typeof AggregatesSchema.infer

export const AggregatedValueSchema = type({
  timestamp: type(TimestampSchema).and(
    type('unknown').describe('The date the aggregating computations occurred, in Unix epoch time.'),
  ),
  'quality?': type(QualitySchema).and(
    type('unknown').describe('The quality of the aggregated data.'),
  ),
  value: type(AggregatesSchema).and(type('unknown').describe('The value of the aggregates.')),
}).describe(
  'Contains aggregated asset property values (for example, average, minimum, and maximum).',
)

export type AggregatedValue = typeof AggregatedValueSchema.infer

export const AggregatedValuesSchema = type(AggregatedValueSchema).array()

export type AggregatedValues = typeof AggregatedValuesSchema.infer

export const BatchGetAssetPropertyAggregatesSuccessEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  aggregatedValues: type(AggregatedValuesSchema).and(
    type('unknown').describe(
      'The requested aggregated asset property values (for example, average, minimum, and maximum).',
    ),
  ),
}).describe(
  'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
)

export type BatchGetAssetPropertyAggregatesSuccessEntry =
  typeof BatchGetAssetPropertyAggregatesSuccessEntrySchema.infer

export const BatchGetAssetPropertyAggregatesSuccessEntriesSchema = type(
  BatchGetAssetPropertyAggregatesSuccessEntrySchema,
).array()

export type BatchGetAssetPropertyAggregatesSuccessEntries =
  typeof BatchGetAssetPropertyAggregatesSuccessEntriesSchema.infer

export const BatchEntryCompletionStatusSchema = type("'SUCCESS' | 'ERROR'")

export type BatchEntryCompletionStatus = typeof BatchEntryCompletionStatusSchema.infer

export const BatchGetAssetPropertyAggregatesErrorInfoSchema = type({
  errorCode: type(BatchGetAssetPropertyAggregatesErrorCodeSchema).and(
    type('unknown').describe('The error code.'),
  ),
  errorTimestamp: type(TimestampSchema).and(
    type('unknown').describe('The date the error occurred, in Unix epoch time.'),
  ),
}).describe(
  'Contains the error code and the timestamp for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
)

export type BatchGetAssetPropertyAggregatesErrorInfo =
  typeof BatchGetAssetPropertyAggregatesErrorInfoSchema.infer

export const BatchGetAssetPropertyAggregatesSkippedEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  completionStatus: type(BatchEntryCompletionStatusSchema).and(
    type('unknown').describe(
      'The completion status of each entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
    ),
  ),
  'errorInfo?': type(BatchGetAssetPropertyAggregatesErrorInfoSchema).and(
    type('unknown').describe('The error information, such as the error code and the timestamp.'),
  ),
}).describe(
  'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> request.',
)

export type BatchGetAssetPropertyAggregatesSkippedEntry =
  typeof BatchGetAssetPropertyAggregatesSkippedEntrySchema.infer

export const BatchGetAssetPropertyAggregatesSkippedEntriesSchema = type(
  BatchGetAssetPropertyAggregatesSkippedEntrySchema,
).array()

export type BatchGetAssetPropertyAggregatesSkippedEntries =
  typeof BatchGetAssetPropertyAggregatesSkippedEntriesSchema.infer

export const NextTokenSchema = type('string')
  .and(/[A-Za-z0-9+\/=]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const BatchGetAssetPropertyAggregatesResponseSchema = type({
  errorEntries: type(BatchGetAssetPropertyAggregatesErrorEntriesSchema).and(
    type('unknown').describe(
      'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
    ),
  ),
  successEntries: type(BatchGetAssetPropertyAggregatesSuccessEntriesSchema).and(
    type('unknown').describe(
      'A list of entries that were processed successfully by this batch request. Each success entry contains the <code>entryId</code> of the entry that succeeded and the latest query result.',
    ),
  ),
  skippedEntries: type(BatchGetAssetPropertyAggregatesSkippedEntriesSchema).and(
    type('unknown').describe(
      'A list of entries that were not processed by this batch request. because these entries had been completely processed by previous paginated requests. Each skipped entry contains the <code>entryId</code> of the entry that skipped.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type BatchGetAssetPropertyAggregatesResponse =
  typeof BatchGetAssetPropertyAggregatesResponseSchema.infer

export const AssetPropertyAliasSchema = type('string')
  .and(/[^\u0000-\u001F\u007F]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AssetPropertyAlias = typeof AssetPropertyAliasSchema.infer

export const AggregateTypeSchema = type(
  "'AVERAGE' | 'COUNT' | 'MAXIMUM' | 'MINIMUM' | 'SUM' | 'STANDARD_DEVIATION'",
)

export type AggregateType = typeof AggregateTypeSchema.infer

export const AggregateTypesSchema = type(type(AggregateTypeSchema).array()).and(
  type('unknown[] >= 1'),
)

export type AggregateTypes = typeof AggregateTypesSchema.infer

export const ResolutionSchema = type('string')
  .and(/1m|1h|1d/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))

export type Resolution = typeof ResolutionSchema.infer

export const QualitiesSchema = type(type(QualitySchema).array()).and(type('unknown[] == 1'))

export type Qualities = typeof QualitiesSchema.infer

export const TimeOrderingSchema = type("'ASCENDING' | 'DESCENDING'")

export type TimeOrdering = typeof TimeOrderingSchema.infer

export const BatchGetAssetPropertyAggregatesEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  'assetId?': type(IDSchema).and(
    type('unknown').describe('The ID of the asset in which the asset property was created.'),
  ),
  'propertyId?': type(IDSchema).and(type('unknown').describe('The ID of the asset property.')),
  'propertyAlias?': type(AssetPropertyAliasSchema).and(
    type('unknown').describe(
      'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  aggregateTypes: type(AggregateTypesSchema).and(
    type('unknown').describe('The data aggregating function.'),
  ),
  resolution: type(ResolutionSchema).and(
    type('unknown').describe('The time interval over which to aggregate data.'),
  ),
  startDate: type(TimestampSchema).and(
    type('unknown').describe(
      'The exclusive start of the range from which to query historical data, expressed in seconds in Unix epoch time.',
    ),
  ),
  endDate: type(TimestampSchema).and(
    type('unknown').describe(
      'The inclusive end of the range from which to query historical data, expressed in seconds in Unix epoch time.',
    ),
  ),
  'qualities?': type(QualitiesSchema).and(
    type('unknown').describe('The quality by which to filter asset data.'),
  ),
  'timeOrdering?': type(TimeOrderingSchema).and(
    type('unknown').describe(
      '<p>The chronological sorting order of the requested information.</p> <p>Default: <code>ASCENDING</code> </p>',
    ),
  ),
}).describe(
  '<p>Contains information for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
)

export type BatchGetAssetPropertyAggregatesEntry =
  typeof BatchGetAssetPropertyAggregatesEntrySchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const BatchGetAssetPropertyValueErrorCodeSchema = type(
  "'ResourceNotFoundException' | 'InvalidRequestException' | 'AccessDeniedException'",
)

export type BatchGetAssetPropertyValueErrorCode =
  typeof BatchGetAssetPropertyValueErrorCodeSchema.infer

export const BatchGetAssetPropertyValueErrorEntrySchema = type({
  errorCode: type(BatchGetAssetPropertyValueErrorCodeSchema).and(
    type('unknown').describe('The error code.'),
  ),
  errorMessage: type(ErrorMessageSchema).and(
    type('unknown').describe('The associated error message.'),
  ),
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
}).describe(
  'Contains error information for an asset property value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.',
)

export type BatchGetAssetPropertyValueErrorEntry =
  typeof BatchGetAssetPropertyValueErrorEntrySchema.infer

export const BatchGetAssetPropertyValueErrorEntriesSchema = type(
  BatchGetAssetPropertyValueErrorEntrySchema,
).array()

export type BatchGetAssetPropertyValueErrorEntries =
  typeof BatchGetAssetPropertyValueErrorEntriesSchema.infer

export const PropertyValueStringValueSchema = type('string')

export type PropertyValueStringValue = typeof PropertyValueStringValueSchema.infer

export const PropertyValueIntegerValueSchema = type('number.integer')

export type PropertyValueIntegerValue = typeof PropertyValueIntegerValueSchema.infer

export const PropertyValueDoubleValueSchema = type('number')

export type PropertyValueDoubleValue = typeof PropertyValueDoubleValueSchema.infer

export const PropertyValueBooleanValueSchema = type('boolean')

export type PropertyValueBooleanValue = typeof PropertyValueBooleanValueSchema.infer

export const VariantSchema = type({
  'stringValue?': type(PropertyValueStringValueSchema).and(
    type('unknown').describe('Asset property data of type string (sequence of characters).'),
  ),
  'integerValue?': type(PropertyValueIntegerValueSchema).and(
    type('unknown').describe('Asset property data of type integer (whole number).'),
  ),
  'doubleValue?': type(PropertyValueDoubleValueSchema).and(
    type('unknown').describe('Asset property data of type double (floating point number).'),
  ),
  'booleanValue?': type(PropertyValueBooleanValueSchema).and(
    type('unknown').describe('Asset property data of type Boolean (true or false).'),
  ),
}).describe('Contains an asset property value (of a single type only).')

export type Variant = typeof VariantSchema.infer

export const TimeInSecondsSchema = type('number.integer >= 1 & number.integer <= 9223372036854774')

export type TimeInSeconds = typeof TimeInSecondsSchema.infer

export const OffsetInNanosSchema = type('number.integer >= 0 & number.integer <= 999999999')

export type OffsetInNanos = typeof OffsetInNanosSchema.infer

export const TimeInNanosSchema = type({
  timeInSeconds: type(TimeInSecondsSchema).and(
    type('unknown').describe(
      'The timestamp date, in seconds, in the Unix epoch format. Fractional nanosecond data is provided by <code>offsetInNanos</code>.',
    ),
  ),
  'offsetInNanos?': type(OffsetInNanosSchema).and(
    type('unknown').describe('The nanosecond offset from <code>timeInSeconds</code>.'),
  ),
}).describe('Contains a timestamp with optional nanosecond granularity.')

export type TimeInNanos = typeof TimeInNanosSchema.infer

export const AssetPropertyValueSchema = type({
  value: type(VariantSchema).and(
    type('unknown').describe('The value of the asset property (see <code>Variant</code>).'),
  ),
  timestamp: type(TimeInNanosSchema).and(
    type('unknown').describe('The timestamp of the asset property value.'),
  ),
  'quality?': type(QualitySchema).and(
    type('unknown').describe('The quality of the asset property value.'),
  ),
}).describe('Contains asset property value information.')

export type AssetPropertyValue = typeof AssetPropertyValueSchema.infer

export const BatchGetAssetPropertyValueSuccessEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  'assetPropertyValue?': AssetPropertyValueSchema,
}).describe(
  'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.',
)

export type BatchGetAssetPropertyValueSuccessEntry =
  typeof BatchGetAssetPropertyValueSuccessEntrySchema.infer

export const BatchGetAssetPropertyValueSuccessEntriesSchema = type(
  BatchGetAssetPropertyValueSuccessEntrySchema,
).array()

export type BatchGetAssetPropertyValueSuccessEntries =
  typeof BatchGetAssetPropertyValueSuccessEntriesSchema.infer

export const BatchGetAssetPropertyValueErrorInfoSchema = type({
  errorCode: type(BatchGetAssetPropertyValueErrorCodeSchema).and(
    type('unknown').describe('The error code.'),
  ),
  errorTimestamp: type(TimestampSchema).and(
    type('unknown').describe('The date the error occurred, in Unix epoch time.'),
  ),
}).describe('The error information, such as the error code and the timestamp.')

export type BatchGetAssetPropertyValueErrorInfo =
  typeof BatchGetAssetPropertyValueErrorInfoSchema.infer

export const BatchGetAssetPropertyValueSkippedEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  completionStatus: type(BatchEntryCompletionStatusSchema).and(
    type('unknown').describe(
      'The completion status of each entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> request.',
    ),
  ),
  'errorInfo?': type(BatchGetAssetPropertyValueErrorInfoSchema).and(
    type('unknown').describe('The error information, such as the error code and the timestamp.'),
  ),
}).describe(
  'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> request.',
)

export type BatchGetAssetPropertyValueSkippedEntry =
  typeof BatchGetAssetPropertyValueSkippedEntrySchema.infer

export const BatchGetAssetPropertyValueSkippedEntriesSchema = type(
  BatchGetAssetPropertyValueSkippedEntrySchema,
).array()

export type BatchGetAssetPropertyValueSkippedEntries =
  typeof BatchGetAssetPropertyValueSkippedEntriesSchema.infer

export const BatchGetAssetPropertyValueResponseSchema = type({
  errorEntries: type(BatchGetAssetPropertyValueErrorEntriesSchema).and(
    type('unknown').describe(
      'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
    ),
  ),
  successEntries: type(BatchGetAssetPropertyValueSuccessEntriesSchema).and(
    type('unknown').describe(
      'A list of entries that were processed successfully by this batch request. Each success entry contains the <code>entryId</code> of the entry that succeeded and the latest query result.',
    ),
  ),
  skippedEntries: type(BatchGetAssetPropertyValueSkippedEntriesSchema).and(
    type('unknown').describe(
      'A list of entries that were not processed by this batch request. because these entries had been completely processed by previous paginated requests. Each skipped entry contains the <code>entryId</code> of the entry that skipped.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type BatchGetAssetPropertyValueResponse =
  typeof BatchGetAssetPropertyValueResponseSchema.infer

export const BatchGetAssetPropertyValueEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  'assetId?': type(IDSchema).and(
    type('unknown').describe('The ID of the asset in which the asset property was created.'),
  ),
  'propertyId?': type(IDSchema).and(type('unknown').describe('The ID of the asset property.')),
  'propertyAlias?': type(AssetPropertyAliasSchema).and(
    type('unknown').describe(
      'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
}).describe(
  '<p>Contains information for an asset property value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
)

export type BatchGetAssetPropertyValueEntry = typeof BatchGetAssetPropertyValueEntrySchema.infer

export const BatchGetAssetPropertyValueHistoryErrorCodeSchema = type(
  "'ResourceNotFoundException' | 'InvalidRequestException' | 'AccessDeniedException'",
)

export type BatchGetAssetPropertyValueHistoryErrorCode =
  typeof BatchGetAssetPropertyValueHistoryErrorCodeSchema.infer

export const BatchGetAssetPropertyValueHistoryErrorEntrySchema = type({
  errorCode: type(BatchGetAssetPropertyValueHistoryErrorCodeSchema).and(
    type('unknown').describe('The error code.'),
  ),
  errorMessage: type(ErrorMessageSchema).and(
    type('unknown').describe('The associated error message.'),
  ),
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
}).describe(
  'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
)

export type BatchGetAssetPropertyValueHistoryErrorEntry =
  typeof BatchGetAssetPropertyValueHistoryErrorEntrySchema.infer

export const BatchGetAssetPropertyValueHistoryErrorEntriesSchema = type(
  BatchGetAssetPropertyValueHistoryErrorEntrySchema,
).array()

export type BatchGetAssetPropertyValueHistoryErrorEntries =
  typeof BatchGetAssetPropertyValueHistoryErrorEntriesSchema.infer

export const AssetPropertyValueHistorySchema = type(AssetPropertyValueSchema).array()

export type AssetPropertyValueHistory = typeof AssetPropertyValueHistorySchema.infer

export const BatchGetAssetPropertyValueHistorySuccessEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  assetPropertyValueHistory: type(AssetPropertyValueHistorySchema).and(
    type('unknown').describe('The requested historical values for the specified asset property.'),
  ),
}).describe(
  'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> API.',
)

export type BatchGetAssetPropertyValueHistorySuccessEntry =
  typeof BatchGetAssetPropertyValueHistorySuccessEntrySchema.infer

export const BatchGetAssetPropertyValueHistorySuccessEntriesSchema = type(
  BatchGetAssetPropertyValueHistorySuccessEntrySchema,
).array()

export type BatchGetAssetPropertyValueHistorySuccessEntries =
  typeof BatchGetAssetPropertyValueHistorySuccessEntriesSchema.infer

export const BatchGetAssetPropertyValueHistoryErrorInfoSchema = type({
  errorCode: type(BatchGetAssetPropertyValueHistoryErrorCodeSchema).and(
    type('unknown').describe('The error code.'),
  ),
  errorTimestamp: type(TimestampSchema).and(
    type('unknown').describe('The date the error occurred, in Unix epoch time.'),
  ),
}).describe('The error information, such as the error code and the timestamp.')

export type BatchGetAssetPropertyValueHistoryErrorInfo =
  typeof BatchGetAssetPropertyValueHistoryErrorInfoSchema.infer

export const BatchGetAssetPropertyValueHistorySkippedEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  completionStatus: type(BatchEntryCompletionStatusSchema).and(
    type('unknown').describe(
      'The completion status of each entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValueHistory.html">BatchGetAssetPropertyValueHistory</a> API.',
    ),
  ),
  'errorInfo?': type(BatchGetAssetPropertyValueHistoryErrorInfoSchema).and(
    type('unknown').describe('The error information, such as the error code and the timestamp.'),
  ),
}).describe(
  'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> request.',
)

export type BatchGetAssetPropertyValueHistorySkippedEntry =
  typeof BatchGetAssetPropertyValueHistorySkippedEntrySchema.infer

export const BatchGetAssetPropertyValueHistorySkippedEntriesSchema = type(
  BatchGetAssetPropertyValueHistorySkippedEntrySchema,
).array()

export type BatchGetAssetPropertyValueHistorySkippedEntries =
  typeof BatchGetAssetPropertyValueHistorySkippedEntriesSchema.infer

export const BatchGetAssetPropertyValueHistoryResponseSchema = type({
  errorEntries: type(BatchGetAssetPropertyValueHistoryErrorEntriesSchema).and(
    type('unknown').describe(
      'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
    ),
  ),
  successEntries: type(BatchGetAssetPropertyValueHistorySuccessEntriesSchema).and(
    type('unknown').describe(
      'A list of entries that were processed successfully by this batch request. Each success entry contains the <code>entryId</code> of the entry that succeeded and the latest query result.',
    ),
  ),
  skippedEntries: type(BatchGetAssetPropertyValueHistorySkippedEntriesSchema).and(
    type('unknown').describe(
      'A list of entries that were not processed by this batch request. because these entries had been completely processed by previous paginated requests. Each skipped entry contains the <code>entryId</code> of the entry that skipped.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type BatchGetAssetPropertyValueHistoryResponse =
  typeof BatchGetAssetPropertyValueHistoryResponseSchema.infer

export const BatchGetAssetPropertyValueHistoryEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  'assetId?': type(IDSchema).and(
    type('unknown').describe('The ID of the asset in which the asset property was created.'),
  ),
  'propertyId?': type(IDSchema).and(type('unknown').describe('The ID of the asset property.')),
  'propertyAlias?': type(AssetPropertyAliasSchema).and(
    type('unknown').describe(
      'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'startDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The exclusive start of the range from which to query historical data, expressed in seconds in Unix epoch time.',
    ),
  ),
  'endDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The inclusive end of the range from which to query historical data, expressed in seconds in Unix epoch time.',
    ),
  ),
  'qualities?': type(QualitiesSchema).and(
    type('unknown').describe('The quality by which to filter asset data.'),
  ),
  'timeOrdering?': type(TimeOrderingSchema).and(
    type('unknown').describe(
      '<p>The chronological sorting order of the requested information.</p> <p>Default: <code>ASCENDING</code> </p>',
    ),
  ),
}).describe(
  '<p>Contains information for an asset property historical value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
)

export type BatchGetAssetPropertyValueHistoryEntry =
  typeof BatchGetAssetPropertyValueHistoryEntrySchema.infer

export const BatchPutAssetPropertyValueErrorCodeSchema = type(
  "'ResourceNotFoundException' | 'InvalidRequestException' | 'InternalFailureException' | 'ServiceUnavailableException' | 'ThrottlingException' | 'LimitExceededException' | 'ConflictingOperationException' | 'TimestampOutOfRangeException' | 'AccessDeniedException'",
)

export type BatchPutAssetPropertyValueErrorCode =
  typeof BatchPutAssetPropertyValueErrorCodeSchema.infer

export const TimestampsSchema = type(TimeInNanosSchema).array()

export type Timestamps = typeof TimestampsSchema.infer

export const BatchPutAssetPropertyErrorSchema = type({
  errorCode: type(BatchPutAssetPropertyValueErrorCodeSchema).and(
    type('unknown').describe('The error code.'),
  ),
  errorMessage: type(ErrorMessageSchema).and(
    type('unknown').describe('The associated error message.'),
  ),
  timestamps: type(TimestampsSchema).and(
    type('unknown').describe('A list of timestamps for each error, if any.'),
  ),
}).describe('Contains error information from updating a batch of asset property values.')

export type BatchPutAssetPropertyError = typeof BatchPutAssetPropertyErrorSchema.infer

export const BatchPutAssetPropertyErrorsSchema = type(BatchPutAssetPropertyErrorSchema).array()

export type BatchPutAssetPropertyErrors = typeof BatchPutAssetPropertyErrorsSchema.infer

export const BatchPutAssetPropertyErrorEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the failed entry.')),
  errors: type(BatchPutAssetPropertyErrorsSchema).and(
    type('unknown').describe('The list of update property value errors.'),
  ),
}).describe(
  'Contains error information for asset property value entries that are associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchPutAssetPropertyValue.html">BatchPutAssetPropertyValue</a> API.',
)

export type BatchPutAssetPropertyErrorEntry = typeof BatchPutAssetPropertyErrorEntrySchema.infer

export const BatchPutAssetPropertyErrorEntriesSchema = type(
  BatchPutAssetPropertyErrorEntrySchema,
).array()

export type BatchPutAssetPropertyErrorEntries = typeof BatchPutAssetPropertyErrorEntriesSchema.infer

export const BatchPutAssetPropertyValueResponseSchema = type({
  errorEntries: type(BatchPutAssetPropertyErrorEntriesSchema).and(
    type('unknown').describe(
      'A list of the errors (if any) associated with the batch put request. Each error entry contains the <code>entryId</code> of the entry that failed.',
    ),
  ),
})

export type BatchPutAssetPropertyValueResponse =
  typeof BatchPutAssetPropertyValueResponseSchema.infer

export const AssetPropertyValuesSchema = type(AssetPropertyValueSchema).array()

export type AssetPropertyValues = typeof AssetPropertyValuesSchema.infer

export const PutAssetPropertyValueEntrySchema = type({
  entryId: type(EntryIdSchema).and(
    type('unknown').describe(
      'The user specified ID for the entry. You can use this ID to identify which entries failed.',
    ),
  ),
  'assetId?': type(IDSchema).and(type('unknown').describe('The ID of the asset to update.')),
  'propertyId?': type(IDSchema).and(
    type('unknown').describe('The ID of the asset property for this entry.'),
  ),
  'propertyAlias?': type(AssetPropertyAliasSchema).and(
    type('unknown').describe(
      'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  propertyValues: type(AssetPropertyValuesSchema).and(
    type('unknown').describe(
      'The list of property values to upload. You can specify up to 10 <code>propertyValues</code> array elements. ',
    ),
  ),
}).describe(
  'Contains a list of value updates for an asset property in the list of asset entries consumed by the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchPutAssetPropertyValue.html">BatchPutAssetPropertyValue</a> API operation.',
)

export type PutAssetPropertyValueEntry = typeof PutAssetPropertyValueEntrySchema.infer

export const ARNSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type ARN = typeof ARNSchema.infer

export const CreateAccessPolicyResponseSchema = type({
  accessPolicyId: type(IDSchema).and(type('unknown').describe('The ID of the access policy.')),
  accessPolicyArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the access policy, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:access-policy/${AccessPolicyId}</code> </p>',
    ),
  ),
})

export type CreateAccessPolicyResponse = typeof CreateAccessPolicyResponseSchema.infer

export const IdentityIdSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type IdentityId = typeof IdentityIdSchema.infer

export const UserIdentitySchema = type({
  id: type(IdentityIdSchema).and(
    type('unknown').describe('The IAM Identity Center ID of the user.'),
  ),
}).describe('Contains information for a user identity in an access policy.')

export type UserIdentity = typeof UserIdentitySchema.infer

export const GroupIdentitySchema = type({
  id: type(IdentityIdSchema).and(
    type('unknown').describe('The IAM Identity Center ID of the group.'),
  ),
}).describe('Contains information for a group identity in an access policy.')

export type GroupIdentity = typeof GroupIdentitySchema.infer

export const IAMUserIdentitySchema = type({
  arn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM user. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM ARNs</a> in the <i>IAM User Guide</i>.</p> <note> <p>If you delete the IAM user, access policies that contain this identity include an empty <code>arn</code>. You can delete the access policy for the IAM user that no longer exists.</p> </note>',
    ),
  ),
}).describe('Contains information about an Identity and Access Management user.')

export type IAMUserIdentity = typeof IAMUserIdentitySchema.infer

export const IAMRoleIdentitySchema = type({
  arn: type(ARNSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM ARNs</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe(
  'Contains information about an Identity and Access Management role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM roles</a> in the <i>IAM User Guide</i>.',
)

export type IAMRoleIdentity = typeof IAMRoleIdentitySchema.infer

export const PortalResourceSchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the portal.')),
}).describe('Identifies an IoT SiteWise Monitor portal.')

export type PortalResource = typeof PortalResourceSchema.infer

export const ProjectResourceSchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the project.')),
}).describe('Identifies a specific IoT SiteWise Monitor project.')

export type ProjectResource = typeof ProjectResourceSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const AssetStateSchema = type("'CREATING' | 'ACTIVE' | 'UPDATING' | 'DELETING' | 'FAILED'")

export type AssetState = typeof AssetStateSchema.infer

export const ErrorCodeSchema = type("'VALIDATION_ERROR' | 'INTERNAL_FAILURE'")

export type ErrorCode = typeof ErrorCodeSchema.infer

export const DetailedErrorCodeSchema = type(
  "'INCOMPATIBLE_COMPUTE_LOCATION' | 'INCOMPATIBLE_FORWARDING_CONFIGURATION'",
)

export type DetailedErrorCode = typeof DetailedErrorCodeSchema.infer

export const DetailedErrorMessageSchema = type('string')

export type DetailedErrorMessage = typeof DetailedErrorMessageSchema.infer

export const DetailedErrorSchema = type({
  code: type(DetailedErrorCodeSchema).and(type('unknown').describe('The error code. ')),
  message: type(DetailedErrorMessageSchema).and(type('unknown').describe('The error message. ')),
}).describe('Contains detailed error information. ')

export type DetailedError = typeof DetailedErrorSchema.infer

export const DetailedErrorsSchema = type(DetailedErrorSchema).array()

export type DetailedErrors = typeof DetailedErrorsSchema.infer

export const ErrorDetailsSchema = type({
  code: type(ErrorCodeSchema).and(type('unknown').describe('The error code.')),
  message: type(ErrorMessageSchema).and(type('unknown').describe('The error message.')),
  'details?': type(DetailedErrorsSchema).and(
    type('unknown').describe(' A list of detailed errors. '),
  ),
}).describe('Contains the details of an IoT SiteWise error.')

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const AssetStatusSchema = type({
  state: type(AssetStateSchema).and(type('unknown').describe('The current status of the asset.')),
  'error?': type(ErrorDetailsSchema).and(
    type('unknown').describe('Contains associated error information, if any.'),
  ),
}).describe(
  'Contains information about the current status of an asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-and-model-states.html">Asset and model states</a> in the <i>IoT SiteWise User Guide</i>.',
)

export type AssetStatus = typeof AssetStatusSchema.infer

export const CreateAssetResponseSchema = type({
  assetId: type(IDSchema).and(
    type('unknown').describe(
      'The ID of the asset. This ID uniquely identifies the asset within IoT SiteWise and can be used with other IoT SiteWise APIs.',
    ),
  ),
  assetArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
    ),
  ),
  assetStatus: type(AssetStatusSchema).and(
    type('unknown').describe(
      'The status of the asset, which contains a state (<code>CREATING</code> after successfully calling this operation) and any error message.',
    ),
  ),
})

export type CreateAssetResponse = typeof CreateAssetResponseSchema.infer

export const AssetModelStateSchema = type(
  "'CREATING' | 'ACTIVE' | 'UPDATING' | 'PROPAGATING' | 'DELETING' | 'FAILED'",
)

export type AssetModelState = typeof AssetModelStateSchema.infer

export const AssetModelStatusSchema = type({
  state: type(AssetModelStateSchema).and(
    type('unknown').describe('The current state of the asset model.'),
  ),
  'error?': type(ErrorDetailsSchema).and(
    type('unknown').describe('Contains associated error information, if any.'),
  ),
}).describe(
  'Contains current status information for an asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-and-model-states.html">Asset and model states</a> in the <i>IoT SiteWise User Guide</i>.',
)

export type AssetModelStatus = typeof AssetModelStatusSchema.infer

export const CreateAssetModelResponseSchema = type({
  assetModelId: type(IDSchema).and(
    type('unknown').describe(
      'The ID of the asset model. You can use this ID when you call other IoT SiteWise APIs.',
    ),
  ),
  assetModelArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset model, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}</code> </p>',
    ),
  ),
  assetModelStatus: type(AssetModelStatusSchema).and(
    type('unknown').describe(
      'The status of the asset model, which contains a state (<code>CREATING</code> after successfully calling this operation) and any error message.',
    ),
  ),
})

export type CreateAssetModelResponse = typeof CreateAssetModelResponseSchema.infer

export const NameSchema = type('string')
  .and(/[^\u0000-\u001F\u007F]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Name = typeof NameSchema.infer

export const PropertyDataTypeSchema = type("'STRING' | 'INTEGER' | 'DOUBLE' | 'BOOLEAN' | 'STRUCT'")

export type PropertyDataType = typeof PropertyDataTypeSchema.infer

export const PropertyUnitSchema = type('string')
  .and(/[^\u0000-\u001F\u007F]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PropertyUnit = typeof PropertyUnitSchema.infer

export const DefaultValueSchema = type('string')
  .and(/[^\u0000-\u001F\u007F]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type DefaultValue = typeof DefaultValueSchema.infer

export const AttributeSchema = type({
  'defaultValue?': type(DefaultValueSchema).and(
    type('unknown').describe(
      'The default value of the asset model property attribute. All assets that you create from the asset model contain this attribute value. You can update an attribute\'s value after you create an asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/update-attribute-values.html">Updating attribute values</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
}).describe(
  'Contains an asset attribute property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#attributes">Attributes</a> in the <i>IoT SiteWise User Guide</i>.',
)

export type Attribute = typeof AttributeSchema.infer

export const ForwardingConfigStateSchema = type("'DISABLED' | 'ENABLED'")

export type ForwardingConfigState = typeof ForwardingConfigStateSchema.infer

export const ForwardingConfigSchema = type({
  state: type(ForwardingConfigStateSchema).and(
    type('unknown').describe('The forwarding state for the given property. '),
  ),
}).describe('The forwarding configuration for a given property.')

export type ForwardingConfig = typeof ForwardingConfigSchema.infer

export const MeasurementProcessingConfigSchema = type({
  forwardingConfig: type(ForwardingConfigSchema).and(
    type('unknown').describe('The forwarding configuration for the given measurement property. '),
  ),
}).describe(
  'The processing configuration for the given measurement property. You can configure measurements to be kept at the edge or forwarded to the Amazon Web Services Cloud. By default, measurements are forwarded to the cloud.',
)

export type MeasurementProcessingConfig = typeof MeasurementProcessingConfigSchema.infer

export const MeasurementSchema = type({
  'processingConfig?': type(MeasurementProcessingConfigSchema).and(
    type('unknown').describe(
      'The processing configuration for the given measurement property. You can configure measurements to be kept at the edge or forwarded to the Amazon Web Services Cloud. By default, measurements are forwarded to the cloud.',
    ),
  ),
}).describe(
  'Contains an asset measurement property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#measurements">Measurements</a> in the <i>IoT SiteWise User Guide</i>.',
)

export type Measurement = typeof MeasurementSchema.infer

export const ExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Expression = typeof ExpressionSchema.infer

export const VariableNameSchema = type('string')
  .and(/^[a-z][a-z0-9_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type VariableName = typeof VariableNameSchema.infer

export const MacroSchema = type('string')
  .and(/[^\u0000-\u001F\u007F]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Macro = typeof MacroSchema.infer

export const VariableValueSchema = type({
  propertyId: type(MacroSchema).and(
    type('unknown').describe(
      "The ID of the property to use as the variable. You can use the property <code>name</code> if it's from the same asset model.",
    ),
  ),
  'hierarchyId?': type(MacroSchema).and(
    type('unknown').describe(
      '<p>The ID of the hierarchy to query for the property ID. You can use the hierarchy\'s name instead of the hierarchy\'s ID.</p> <p>You use a hierarchy ID instead of a model ID because you can have several hierarchies using the same model and therefore the same <code>propertyId</code>. For example, you might have separately grouped assets that come from the same asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p>',
    ),
  ),
}).describe('Identifies a property value used in an expression.')

export type VariableValue = typeof VariableValueSchema.infer

export const ExpressionVariableSchema = type({
  name: type(VariableNameSchema).and(
    type('unknown').describe('The friendly name of the variable to be used in the expression.'),
  ),
  value: type(VariableValueSchema).and(
    type('unknown').describe(
      'The variable that identifies an asset property from which to use values.',
    ),
  ),
}).describe('Contains expression variable information.')

export type ExpressionVariable = typeof ExpressionVariableSchema.infer

export const ExpressionVariablesSchema = type(ExpressionVariableSchema).array()

export type ExpressionVariables = typeof ExpressionVariablesSchema.infer

export const ComputeLocationSchema = type("'EDGE' | 'CLOUD'")

export type ComputeLocation = typeof ComputeLocationSchema.infer

export const TransformProcessingConfigSchema = type({
  computeLocation: type(ComputeLocationSchema).and(
    type('unknown').describe('The compute location for the given transform property. '),
  ),
  'forwardingConfig?': ForwardingConfigSchema,
}).describe(
  'The processing configuration for the given transform property. You can configure transforms to be kept at the edge or forwarded to the Amazon Web Services Cloud. You can also configure transforms to be computed at the edge or in the cloud.',
)

export type TransformProcessingConfig = typeof TransformProcessingConfigSchema.infer

export const TransformSchema = type({
  expression: type(ExpressionSchema).and(
    type('unknown').describe(
      '<p>The mathematical expression that defines the transformation function. You can specify up to 10 variables per expression. You can specify up to 10 functions per expression. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
    ),
  ),
  variables: type(ExpressionVariablesSchema).and(
    type('unknown').describe('The list of variables used in the expression.'),
  ),
  'processingConfig?': type(TransformProcessingConfigSchema).and(
    type('unknown').describe(
      'The processing configuration for the given transform property. You can configure transforms to be kept at the edge or forwarded to the Amazon Web Services Cloud. You can also configure transforms to be computed at the edge or in the cloud.',
    ),
  ),
}).describe(
  '<p>Contains an asset transform property. A transform is a one-to-one mapping of a property\'s data points from one form to another. For example, you can use a transform to convert a Celsius data stream to Fahrenheit by applying the transformation expression to each data point of the Celsius stream. A transform can only have a data type of <code>DOUBLE</code> and consume properties with data types of <code>INTEGER</code> or <code>DOUBLE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#transforms">Transforms</a> in the <i>IoT SiteWise User Guide</i>.</p>',
)

export type Transform = typeof TransformSchema.infer

export const IntervalSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 23 || ctx.mustBe('at most 23 characters'))

export type Interval = typeof IntervalSchema.infer

export const OffsetSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))

export type Offset = typeof OffsetSchema.infer

export const TumblingWindowSchema = type({
  interval: type(IntervalSchema).and(
    type('unknown').describe(
      '<p>The time interval for the tumbling window. The interval time must be between 1 minute and 1 week.</p> <p>IoT SiteWise computes the <code>1w</code> interval the end of Sunday at midnight each week (UTC), the <code>1d</code> interval at the end of each day at midnight (UTC), the <code>1h</code> interval at the end of each hour, and so on. </p> <p>When IoT SiteWise aggregates data points for metric computations, the start of each interval is exclusive and the end of each interval is inclusive. IoT SiteWise places the computed data point at the end of the interval.</p>',
    ),
  ),
  'offset?': type(OffsetSchema).and(
    type('unknown').describe(
      '<p>The offset for the tumbling window. The <code>offset</code> parameter accepts the following:</p> <ul> <li> <p>The offset time.</p> <p>For example, if you specify <code>18h</code> for <code>offset</code> and <code>1d</code> for <code>interval</code>, IoT SiteWise aggregates data in one of the following ways:</p> <ul> <li> <p>If you create the metric before or at 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) on the day when you create the metric.</p> </li> <li> <p>If you create the metric after 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) the next day.</p> </li> </ul> </li> <li> <p>The ISO 8601 format.</p> <p>For example, if you specify <code>PT18H</code> for <code>offset</code> and <code>1d</code> for <code>interval</code>, IoT SiteWise aggregates data in one of the following ways:</p> <ul> <li> <p>If you create the metric before or at 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) on the day when you create the metric.</p> </li> <li> <p>If you create the metric after 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) the next day.</p> </li> </ul> </li> <li> <p>The 24-hour clock.</p> <p>For example, if you specify <code>00:03:00</code> for <code>offset</code>, <code>5m</code> for <code>interval</code>, and you create the metric at 2 PM (UTC), you get the first aggregation result at 2:03 PM (UTC). You get the second aggregation result at 2:08 PM (UTC). </p> </li> <li> <p>The offset time zone.</p> <p>For example, if you specify <code>2021-07-23T18:00-08</code> for <code>offset</code> and <code>1d</code> for <code>interval</code>, IoT SiteWise aggregates data in one of the following ways:</p> <ul> <li> <p>If you create the metric before or at 6 PM (PST), you get the first aggregation result at 6 PM (PST) on the day when you create the metric.</p> </li> <li> <p>If you create the metric after 6 PM (PST), you get the first aggregation result at 6 PM (PST) the next day.</p> </li> </ul> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Contains a tumbling window, which is a repeating fixed-sized, non-overlapping, and contiguous time window. You can use this window in metrics to aggregate data from properties and other assets.</p> <p>You can use <code>m</code>, <code>h</code>, <code>d</code>, and <code>w</code> when you specify an interval or offset. Note that <code>m</code> represents minutes, <code>h</code> represents hours, <code>d</code> represents days, and <code>w</code> represents weeks. You can also use <code>s</code> to represent seconds in <code>offset</code>.</p> <p>The <code>interval</code> and <code>offset</code> parameters support the <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 format</a>. For example, <code>PT5S</code> represents 5 seconds, <code>PT5M</code> represents 5 minutes, and <code>PT5H</code> represents 5 hours.</p>',
)

export type TumblingWindow = typeof TumblingWindowSchema.infer

export const MetricWindowSchema = type({
  'tumbling?': type(TumblingWindowSchema).and(
    type('unknown').describe('The tumbling time interval window.'),
  ),
}).describe(
  'Contains a time interval window used for data aggregate computations (for example, average, sum, count, and so on).',
)

export type MetricWindow = typeof MetricWindowSchema.infer

export const MetricProcessingConfigSchema = type({
  computeLocation: type(ComputeLocationSchema).and(
    type('unknown').describe('The compute location for the given metric property. '),
  ),
}).describe(
  'The processing configuration for the given metric property. You can configure metrics to be computed at the edge or in the Amazon Web Services Cloud. By default, metrics are forwarded to the cloud.',
)

export type MetricProcessingConfig = typeof MetricProcessingConfigSchema.infer

export const MetricSchema = type({
  expression: type(ExpressionSchema).and(
    type('unknown').describe(
      '<p>The mathematical expression that defines the metric aggregation function. You can specify up to 10 variables per expression. You can specify up to 10 functions per expression. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
    ),
  ),
  variables: type(ExpressionVariablesSchema).and(
    type('unknown').describe('The list of variables used in the expression.'),
  ),
  window: type(MetricWindowSchema).and(
    type('unknown').describe(
      "The window (time interval) over which IoT SiteWise computes the metric's aggregation expression. IoT SiteWise computes one data point per <code>window</code>.",
    ),
  ),
  'processingConfig?': type(MetricProcessingConfigSchema).and(
    type('unknown').describe(
      'The processing configuration for the given metric property. You can configure metrics to be computed at the edge or in the Amazon Web Services Cloud. By default, metrics are forwarded to the cloud.',
    ),
  ),
}).describe(
  '<p>Contains an asset metric property. With metrics, you can calculate aggregate functions, such as an average, maximum, or minimum, as specified through an expression. A metric maps several values to a single value (such as a sum).</p> <p>The maximum number of dependent/cascading variables used in any one metric calculation is 10. Therefore, a <i>root</i> metric can have up to 10 cascading metrics in its computational dependency tree. Additionally, a metric can only have a data type of <code>DOUBLE</code> and consume properties with data types of <code>INTEGER</code> or <code>DOUBLE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#metrics">Metrics</a> in the <i>IoT SiteWise User Guide</i>.</p>',
)

export type Metric = typeof MetricSchema.infer

export const PropertyTypeSchema = type({
  'attribute?': type(AttributeSchema).and(
    type('unknown').describe(
      'Specifies an asset attribute property. An attribute generally contains static information, such as the serial number of an <a href="https://en.wikipedia.org/wiki/Internet_of_things#Industrial_applications">IIoT</a> wind turbine.',
    ),
  ),
  'measurement?': type(MeasurementSchema).and(
    type('unknown').describe(
      "Specifies an asset measurement property. A measurement represents a device's raw sensor data stream, such as timestamped temperature values or timestamped power values.",
    ),
  ),
  'transform?': type(TransformSchema).and(
    type('unknown').describe(
      "Specifies an asset transform property. A transform contains a mathematical expression that maps a property's data points from one form to another, such as a unit conversion from Celsius to Fahrenheit.",
    ),
  ),
  'metric?': type(MetricSchema).and(
    type('unknown').describe(
      'Specifies an asset metric property. A metric contains a mathematical expression that uses aggregate functions to process all input data points over a time interval and output a single data point, such as to calculate the average hourly temperature.',
    ),
  ),
}).describe(
  'Contains a property type, which can be one of <code>attribute</code>, <code>measurement</code>, <code>metric</code>, or <code>transform</code>.',
)

export type PropertyType = typeof PropertyTypeSchema.infer

export const AssetModelPropertyDefinitionSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the property definition.')),
  dataType: type(PropertyDataTypeSchema).and(
    type('unknown').describe(
      '<p>The data type of the property definition.</p> <p>If you specify <code>STRUCT</code>, you must also specify <code>dataTypeSpec</code> to identify the type of the structure for this property.</p>',
    ),
  ),
  'dataTypeSpec?': type(NameSchema).and(
    type('unknown').describe(
      '<p>The data type of the structure for this property. This parameter is required on properties that have the <code>STRUCT</code> data type.</p> <p>The options for this parameter depend on the type of the composite model in which you define this property. Use <code>AWS/ALARM_STATE</code> for alarm state in alarm composite models.</p>',
    ),
  ),
  'unit?': type(PropertyUnitSchema).and(
    type('unknown').describe(
      'The unit of the property definition, such as <code>Newtons</code> or <code>RPM</code>.',
    ),
  ),
  type: type(PropertyTypeSchema).and(
    type('unknown').describe(
      'The property definition type (see <code>PropertyType</code>). You can only specify one type in a property definition.',
    ),
  ),
}).describe(
  'Contains an asset model property definition. This property definition is applied to all assets created from the asset model.',
)

export type AssetModelPropertyDefinition = typeof AssetModelPropertyDefinitionSchema.infer

export const AssetModelHierarchyDefinitionSchema = type({
  name: type(NameSchema).and(
    type('unknown').describe(
      'The name of the asset model hierarchy definition (as specified in the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_CreateAssetModel.html">CreateAssetModel</a> or <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetModel.html">UpdateAssetModel</a> API operation).',
    ),
  ),
  childAssetModelId: type(IDSchema).and(
    type('unknown').describe('The ID of an asset model for this hierarchy.'),
  ),
}).describe(
  'Contains an asset model hierarchy used in asset model creation. An asset model hierarchy determines the kind (or type) of asset that can belong to a hierarchy.',
)

export type AssetModelHierarchyDefinition = typeof AssetModelHierarchyDefinitionSchema.infer

export const DescriptionSchema = type('string')
  .and(/[^\u0000-\u001F\u007F]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Description = typeof DescriptionSchema.infer

export const AssetModelCompositeModelDefinitionSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the composite model.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the composite model.'),
  ),
  type: type(NameSchema).and(
    type('unknown').describe(
      'The type of the composite model. For alarm composite models, this type is <code>AWS/ALARM</code>.',
    ),
  ),
  'properties?': type('unknown').describe(
    'The asset property definitions for this composite model.',
  ),
}).describe(
  'Contains a composite model definition in an asset model. This composite model definition is applied to all assets created from the asset model.',
)

export type AssetModelCompositeModelDefinition =
  typeof AssetModelCompositeModelDefinitionSchema.infer

export const JobStatusSchema = type(
  "'PENDING' | 'CANCELLED' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'COMPLETED_WITH_FAILURES'",
)

export type JobStatus = typeof JobStatusSchema.infer

export const CreateBulkImportJobResponseSchema = type({
  jobId: type(IDSchema).and(type('unknown').describe('The ID of the job.')),
  jobName: type(NameSchema).and(
    type('unknown').describe('The unique name that helps identify the job request.'),
  ),
  jobStatus: type(JobStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the bulk import job can be one of following values.</p> <ul> <li> <p> <code>PENDING</code> – IoT SiteWise is waiting for the current bulk import job to finish.</p> </li> <li> <p> <code>CANCELLED</code> – The bulk import job has been canceled.</p> </li> <li> <p> <code>RUNNING</code> – IoT SiteWise is processing your request to import your data from Amazon S3.</p> </li> <li> <p> <code>COMPLETED</code> – IoT SiteWise successfully completed your request to import data from Amazon S3.</p> </li> <li> <p> <code>FAILED</code> – IoT SiteWise couldn't process your request to import data from Amazon S3. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> <li> <p> <code>COMPLETED_WITH_FAILURES</code> – IoT SiteWise completed your request to import data from Amazon S3 with errors. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> </ul>",
    ),
  ),
})

export type CreateBulkImportJobResponse = typeof CreateBulkImportJobResponseSchema.infer

export const BucketSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type Bucket = typeof BucketSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const FileSchema = type({
  bucket: type(BucketSchema).and(
    type('unknown').describe('The name of the Amazon S3 bucket from which data is imported.'),
  ),
  key: type(StringSchema).and(
    type('unknown').describe(
      'The key of the Amazon S3 object that contains your data. Each object has a key that is a unique identifier. Each object has exactly one key.',
    ),
  ),
  'versionId?': type(StringSchema).and(
    type('unknown').describe(
      'The version ID to identify a specific version of the Amazon S3 object that contains your data.',
    ),
  ),
}).describe('The file in Amazon S3 where your data is saved. ')

export type File = typeof FileSchema.infer

export const ColumnNameSchema = type(
  "'ALIAS' | 'ASSET_ID' | 'PROPERTY_ID' | 'DATA_TYPE' | 'TIMESTAMP_SECONDS' | 'TIMESTAMP_NANO_OFFSET' | 'QUALITY' | 'VALUE'",
)

export type ColumnName = typeof ColumnNameSchema.infer

export const ColumnNamesSchema = type(ColumnNameSchema).array()

export type ColumnNames = typeof ColumnNamesSchema.infer

export const CsvSchema = type({
  'columnNames?': type(ColumnNamesSchema).and(
    type('unknown').describe('The column names specified in the .csv file.'),
  ),
}).describe('A .csv file.')

export type Csv = typeof CsvSchema.infer

export const FileFormatSchema = type({
  'csv?': type(CsvSchema).and(type('unknown').describe('The .csv file format.')),
}).describe('The file format of the data.')

export type FileFormat = typeof FileFormatSchema.infer

export const CreateDashboardResponseSchema = type({
  dashboardId: type(IDSchema).and(type('unknown').describe('The ID of the dashboard.')),
  dashboardArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the dashboard, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:dashboard/${DashboardId}</code> </p>',
    ),
  ),
})

export type CreateDashboardResponse = typeof CreateDashboardResponseSchema.infer

export const CreateGatewayResponseSchema = type({
  gatewayId: type(IDSchema).and(
    type('unknown').describe(
      'The ID of the gateway device. You can use this ID when you call other IoT SiteWise APIs.',
    ),
  ),
  gatewayArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the gateway, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:gateway/${GatewayId}</code> </p>',
    ),
  ),
})

export type CreateGatewayResponse = typeof CreateGatewayResponseSchema.infer

export const GreengrassSchema = type({
  groupArn: type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Greengrass group. For more information about how to find a group\'s ARN, see <a href="https://docs.aws.amazon.com/greengrass/latest/apireference/listgroups-get.html">ListGroups</a> and <a href="https://docs.aws.amazon.com/greengrass/latest/apireference/getgroup-get.html">GetGroup</a> in the <i>IoT Greengrass API Reference</i>.',
    ),
  ),
}).describe(
  'Contains details for a gateway that runs on IoT Greengrass. To create a gateway that runs on IoT Greengrass, you must add the IoT SiteWise connector to a Greengrass group and deploy it. Your Greengrass group must also have permissions to upload data to IoT SiteWise. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/gateway-connector.html">Ingesting data using a gateway</a> in the <i>IoT SiteWise User Guide</i>.',
)

export type Greengrass = typeof GreengrassSchema.infer

export const CoreDeviceThingNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CoreDeviceThingName = typeof CoreDeviceThingNameSchema.infer

export const GreengrassV2Schema = type({
  coreDeviceThingName: type(CoreDeviceThingNameSchema).and(
    type('unknown').describe('The name of the IoT thing for your IoT Greengrass V2 core device.'),
  ),
}).describe(
  'Contains details for a gateway that runs on IoT Greengrass V2. To create a gateway that runs on IoT Greengrass V2, you must deploy the IoT SiteWise Edge component to your gateway device. Your <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/device-service-role.html">Greengrass device role</a> must use the <code>AWSIoTSiteWiseEdgeAccess</code> policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/sw-gateways.html">Using IoT SiteWise at the edge</a> in the <i>IoT SiteWise User Guide</i>.',
)

export type GreengrassV2 = typeof GreengrassV2Schema.infer

export const UrlSchema = type('string')
  .and(/^(http|https)\:\/\/\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Url = typeof UrlSchema.infer

export const PortalStateSchema = type("'CREATING' | 'UPDATING' | 'DELETING' | 'ACTIVE' | 'FAILED'")

export type PortalState = typeof PortalStateSchema.infer

export const MonitorErrorCodeSchema = type(
  "'INTERNAL_FAILURE' | 'VALIDATION_ERROR' | 'LIMIT_EXCEEDED'",
)

export type MonitorErrorCode = typeof MonitorErrorCodeSchema.infer

export const MonitorErrorMessageSchema = type('string')

export type MonitorErrorMessage = typeof MonitorErrorMessageSchema.infer

export const MonitorErrorDetailsSchema = type({
  'code?': type(MonitorErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'message?': type(MonitorErrorMessageSchema).and(type('unknown').describe('The error message.')),
}).describe('Contains IoT SiteWise Monitor error details.')

export type MonitorErrorDetails = typeof MonitorErrorDetailsSchema.infer

export const PortalStatusSchema = type({
  state: type(PortalStateSchema).and(type('unknown').describe('The current state of the portal.')),
  'error?': type(MonitorErrorDetailsSchema).and(
    type('unknown').describe('Contains associated error information, if any.'),
  ),
}).describe('Contains information about the current status of a portal.')

export type PortalStatus = typeof PortalStatusSchema.infer

export const SSOApplicationIdSchema = type('string')
  .and(/^[!-~]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type SSOApplicationId = typeof SSOApplicationIdSchema.infer

export const CreatePortalResponseSchema = type({
  portalId: type(IDSchema).and(type('unknown').describe('The ID of the created portal.')),
  portalArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the portal, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:portal/${PortalId}</code> </p>',
    ),
  ),
  portalStartUrl: type(UrlSchema).and(
    type('unknown').describe(
      'The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use IAM Identity Center for authentication. For portals that use IAM for authentication, you must use the IoT SiteWise console to get a URL that you can use to access the portal.',
    ),
  ),
  portalStatus: type(PortalStatusSchema).and(
    type('unknown').describe(
      'The status of the portal, which contains a state (<code>CREATING</code> after successfully calling this operation) and any error message.',
    ),
  ),
  ssoApplicationId: type(SSOApplicationIdSchema).and(
    type('unknown').describe(
      'The associated IAM Identity Center application ID, if the portal uses IAM Identity Center.',
    ),
  ),
})

export type CreatePortalResponse = typeof CreatePortalResponseSchema.infer

export const ImageFileDataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1500000 || ctx.mustBe('at most 1500000 characters'))

export type ImageFileData = typeof ImageFileDataSchema.infer

export const ImageFileTypeSchema = type("'PNG'")

export type ImageFileType = typeof ImageFileTypeSchema.infer

export const CreateProjectResponseSchema = type({
  projectId: type(IDSchema).and(type('unknown').describe('The ID of the project.')),
  projectArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the project, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:project/${ProjectId}</code> </p>',
    ),
  ),
})

export type CreateProjectResponse = typeof CreateProjectResponseSchema.infer

export const DeleteAccessPolicyResponseSchema = type({})

export type DeleteAccessPolicyResponse = typeof DeleteAccessPolicyResponseSchema.infer

export const DeleteAssetResponseSchema = type({
  assetStatus: type(AssetStatusSchema).and(
    type('unknown').describe(
      'The status of the asset, which contains a state (<code>DELETING</code> after successfully calling this operation) and any error message.',
    ),
  ),
})

export type DeleteAssetResponse = typeof DeleteAssetResponseSchema.infer

export const DeleteAssetModelResponseSchema = type({
  assetModelStatus: type(AssetModelStatusSchema).and(
    type('unknown').describe(
      'The status of the asset model, which contains a state (<code>DELETING</code> after successfully calling this operation) and any error message.',
    ),
  ),
})

export type DeleteAssetModelResponse = typeof DeleteAssetModelResponseSchema.infer

export const DeleteDashboardResponseSchema = type({})

export type DeleteDashboardResponse = typeof DeleteDashboardResponseSchema.infer

export const DeletePortalResponseSchema = type({
  portalStatus: type(PortalStatusSchema).and(
    type('unknown').describe(
      'The status of the portal, which contains a state (<code>DELETING</code> after successfully calling this operation) and any error message.',
    ),
  ),
})

export type DeletePortalResponse = typeof DeletePortalResponseSchema.infer

export const DeleteProjectResponseSchema = type({})

export type DeleteProjectResponse = typeof DeleteProjectResponseSchema.infer

export const IdentitySchema = type({
  'user?': type(UserIdentitySchema).and(
    type('unknown').describe('An IAM Identity Center user identity.'),
  ),
  'group?': type(GroupIdentitySchema).and(
    type('unknown').describe('An IAM Identity Center group identity.'),
  ),
  'iamUser?': type(IAMUserIdentitySchema).and(type('unknown').describe('An IAM user identity.')),
  'iamRole?': type(IAMRoleIdentitySchema).and(type('unknown').describe('An IAM role identity.')),
}).describe(
  '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
)

export type Identity = typeof IdentitySchema.infer

export const ResourceSchema = type({
  'portal?': type(PortalResourceSchema).and(type('unknown').describe('A portal resource.')),
  'project?': type(ProjectResourceSchema).and(type('unknown').describe('A project resource.')),
}).describe('Contains an IoT SiteWise Monitor resource ID for a portal or project.')

export type Resource = typeof ResourceSchema.infer

export const PermissionSchema = type("'ADMINISTRATOR' | 'VIEWER'")

export type Permission = typeof PermissionSchema.infer

export const DescribeAccessPolicyResponseSchema = type({
  accessPolicyId: type(IDSchema).and(type('unknown').describe('The ID of the access policy.')),
  accessPolicyArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the access policy, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:access-policy/${AccessPolicyId}</code> </p>',
    ),
  ),
  accessPolicyIdentity: type(IdentitySchema).and(
    type('unknown').describe(
      'The identity (IAM Identity Center user, IAM Identity Center group, or IAM user) to which this access policy applies.',
    ),
  ),
  accessPolicyResource: type(ResourceSchema).and(
    type('unknown').describe(
      'The IoT SiteWise Monitor resource (portal or project) to which this access policy provides access.',
    ),
  ),
  accessPolicyPermission: type(PermissionSchema).and(
    type('unknown').describe(
      'The access policy permission. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
    ),
  ),
  accessPolicyCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the access policy was created, in Unix epoch time.'),
  ),
  accessPolicyLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the access policy was last updated, in Unix epoch time.'),
  ),
})

export type DescribeAccessPolicyResponse = typeof DescribeAccessPolicyResponseSchema.infer

export const PropertyAliasSchema = type('string')
  .and(/[^\u0000-\u001F\u007F]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type PropertyAlias = typeof PropertyAliasSchema.infer

export const PropertyNotificationTopicSchema = type('string')

export type PropertyNotificationTopic = typeof PropertyNotificationTopicSchema.infer

export const PropertyNotificationStateSchema = type("'ENABLED' | 'DISABLED'")

export type PropertyNotificationState = typeof PropertyNotificationStateSchema.infer

export const PropertyNotificationSchema = type({
  topic: type(PropertyNotificationTopicSchema).and(
    type('unknown').describe(
      'The MQTT topic to which IoT SiteWise publishes property value update notifications.',
    ),
  ),
  state: type(PropertyNotificationStateSchema).and(
    type('unknown').describe('The current notification state.'),
  ),
}).describe(
  'Contains asset property value notification information. When the notification state is enabled, IoT SiteWise publishes property value updates to a unique MQTT topic. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/interact-with-other-services.html">Interacting with other services</a> in the <i>IoT SiteWise User Guide</i>.',
)

export type PropertyNotification = typeof PropertyNotificationSchema.infer

export const AssetPropertySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the asset property.')),
  name: type(NameSchema).and(type('unknown').describe('The name of the property.')),
  'alias?': type(PropertyAliasSchema).and(
    type('unknown').describe(
      'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'notification?': type(PropertyNotificationSchema).and(
    type('unknown').describe(
      'The asset property\'s notification topic and state. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.',
    ),
  ),
  dataType: type(PropertyDataTypeSchema).and(
    type('unknown').describe('The data type of the asset property.'),
  ),
  'dataTypeSpec?': type(NameSchema).and(
    type('unknown').describe(
      'The data type of the structure for this property. This parameter exists on properties that have the <code>STRUCT</code> data type.',
    ),
  ),
  'unit?': type(PropertyUnitSchema).and(
    type('unknown').describe(
      'The unit (such as <code>Newtons</code> or <code>RPM</code>) of the asset property.',
    ),
  ),
}).describe('Contains asset property information.')

export type AssetProperty = typeof AssetPropertySchema.infer

export const AssetPropertiesSchema = type(AssetPropertySchema).array()

export type AssetProperties = typeof AssetPropertiesSchema.infer

export const AssetHierarchySchema = type({
  'id?': type(IDSchema).and(
    type('unknown').describe('The ID of the hierarchy. This ID is a <code>hierarchyId</code>.'),
  ),
  name: type(NameSchema).and(
    type('unknown').describe(
      'The hierarchy name provided in the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_CreateAssetModel.html">CreateAssetModel</a> or <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetModel.html">UpdateAssetModel</a> API operation.',
    ),
  ),
}).describe("Describes an asset hierarchy that contains a hierarchy's name and ID.")

export type AssetHierarchy = typeof AssetHierarchySchema.infer

export const AssetHierarchiesSchema = type(AssetHierarchySchema).array()

export type AssetHierarchies = typeof AssetHierarchiesSchema.infer

export const AssetCompositeModelSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the composite model.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the composite model.'),
  ),
  type: type(NameSchema).and(
    type('unknown').describe(
      'The type of the composite model. For alarm composite models, this type is <code>AWS/ALARM</code>.',
    ),
  ),
  properties: type('unknown').describe('The asset properties that this composite model defines.'),
  'id?': type(IDSchema).and(type('unknown').describe(' The ID of the asset composite model. ')),
}).describe(
  "Contains information about a composite model in an asset. This object contains the asset's properties that you define in the composite model.",
)

export type AssetCompositeModel = typeof AssetCompositeModelSchema.infer

export const AssetCompositeModelsSchema = type(AssetCompositeModelSchema).array()

export type AssetCompositeModels = typeof AssetCompositeModelsSchema.infer

export const DescribeAssetResponseSchema = type({
  assetId: type(IDSchema).and(type('unknown').describe('The ID of the asset.')),
  assetArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
    ),
  ),
  assetName: type(NameSchema).and(type('unknown').describe('The name of the asset.')),
  assetModelId: type(IDSchema).and(
    type('unknown').describe('The ID of the asset model that was used to create the asset.'),
  ),
  assetProperties: type(AssetPropertiesSchema).and(
    type('unknown').describe(
      "<p>The list of asset properties for the asset.</p> <p>This object doesn't include properties that you define in composite models. You can find composite model properties in the <code>assetCompositeModels</code> object.</p>",
    ),
  ),
  assetHierarchies: type(AssetHierarchiesSchema).and(
    type('unknown').describe(
      'A list of asset hierarchies that each contain a <code>hierarchyId</code>. A hierarchy specifies allowed parent/child asset relationships.',
    ),
  ),
  'assetCompositeModels?': type(AssetCompositeModelsSchema).and(
    type('unknown').describe('The composite models for the asset.'),
  ),
  assetCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset was created, in Unix epoch time.'),
  ),
  assetLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset was last updated, in Unix epoch time.'),
  ),
  assetStatus: type(AssetStatusSchema).and(
    type('unknown').describe(
      'The current status of the asset, which contains a state and any error message.',
    ),
  ),
  'assetDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the asset.'),
  ),
})

export type DescribeAssetResponse = typeof DescribeAssetResponseSchema.infer

export const AssetModelPropertySchema = type({
  'id?': type(IDSchema).and(type('unknown').describe('The ID of the asset model property.')),
  name: type(NameSchema).and(type('unknown').describe('The name of the asset model property.')),
  dataType: type(PropertyDataTypeSchema).and(
    type('unknown').describe('The data type of the asset model property.'),
  ),
  'dataTypeSpec?': type(NameSchema).and(
    type('unknown').describe(
      'The data type of the structure for this property. This parameter exists on properties that have the <code>STRUCT</code> data type.',
    ),
  ),
  'unit?': type(PropertyUnitSchema).and(
    type('unknown').describe(
      'The unit of the asset model property, such as <code>Newtons</code> or <code>RPM</code>.',
    ),
  ),
  type: type(PropertyTypeSchema).and(
    type('unknown').describe('The property type (see <code>PropertyType</code>).'),
  ),
}).describe('Contains information about an asset model property.')

export type AssetModelProperty = typeof AssetModelPropertySchema.infer

export const AssetModelPropertiesSchema = type(AssetModelPropertySchema).array()

export type AssetModelProperties = typeof AssetModelPropertiesSchema.infer

export const AssetModelHierarchySchema = type({
  'id?': type(IDSchema).and(
    type('unknown').describe(
      'The ID of the asset model hierarchy. This ID is a <code>hierarchyId</code>.',
    ),
  ),
  name: type(NameSchema).and(
    type('unknown').describe(
      'The name of the asset model hierarchy that you specify by using the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_CreateAssetModel.html">CreateAssetModel</a> or <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetModel.html">UpdateAssetModel</a> API operation.',
    ),
  ),
  childAssetModelId: type(IDSchema).and(
    type('unknown').describe(
      'The ID of the asset model. All assets in this hierarchy must be instances of the <code>childAssetModelId</code> asset model.',
    ),
  ),
}).describe(
  "Describes an asset hierarchy that contains a hierarchy's name, ID, and child asset model ID that specifies the type of asset that can be in this hierarchy.",
)

export type AssetModelHierarchy = typeof AssetModelHierarchySchema.infer

export const AssetModelHierarchiesSchema = type(AssetModelHierarchySchema).array()

export type AssetModelHierarchies = typeof AssetModelHierarchiesSchema.infer

export const AssetModelCompositeModelSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the composite model.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the composite model.'),
  ),
  type: type(NameSchema).and(
    type('unknown').describe(
      'The type of the composite model. For alarm composite models, this type is <code>AWS/ALARM</code>.',
    ),
  ),
  'properties?': type('unknown').describe(
    'The asset property definitions for this composite model.',
  ),
  'id?': type(IDSchema).and(
    type('unknown').describe(' The ID of the asset model composite model. '),
  ),
}).describe(
  'Contains information about a composite model in an asset model. This object contains the asset property definitions that you define in the composite model.',
)

export type AssetModelCompositeModel = typeof AssetModelCompositeModelSchema.infer

export const AssetModelCompositeModelsSchema = type(AssetModelCompositeModelSchema).array()

export type AssetModelCompositeModels = typeof AssetModelCompositeModelsSchema.infer

export const DescribeAssetModelResponseSchema = type({
  assetModelId: type(IDSchema).and(type('unknown').describe('The ID of the asset model.')),
  assetModelArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset model, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}</code> </p>',
    ),
  ),
  assetModelName: type(NameSchema).and(type('unknown').describe('The name of the asset model.')),
  assetModelDescription: type(DescriptionSchema).and(
    type('unknown').describe("The asset model's description."),
  ),
  assetModelProperties: type(AssetModelPropertiesSchema).and(
    type('unknown').describe(
      "<p>The list of asset properties for the asset model.</p> <p>This object doesn't include properties that you define in composite models. You can find composite model properties in the <code>assetModelCompositeModels</code> object.</p>",
    ),
  ),
  assetModelHierarchies: type(AssetModelHierarchiesSchema).and(
    type('unknown').describe(
      'A list of asset model hierarchies that each contain a <code>childAssetModelId</code> and a <code>hierarchyId</code> (named <code>id</code>). A hierarchy specifies allowed parent/child asset relationships for an asset model.',
    ),
  ),
  'assetModelCompositeModels?': type(AssetModelCompositeModelsSchema).and(
    type('unknown').describe('The list of composite asset models for the asset model.'),
  ),
  assetModelCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset model was created, in Unix epoch time.'),
  ),
  assetModelLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset model was last updated, in Unix epoch time.'),
  ),
  assetModelStatus: type(AssetModelStatusSchema).and(
    type('unknown').describe(
      'The current status of the asset model, which contains a state and any error message.',
    ),
  ),
})

export type DescribeAssetModelResponse = typeof DescribeAssetModelResponseSchema.infer

export const PropertySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the asset property.')),
  name: type(NameSchema).and(type('unknown').describe('The name of the property.')),
  'alias?': type(PropertyAliasSchema).and(
    type('unknown').describe(
      'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'notification?': type(PropertyNotificationSchema).and(
    type('unknown').describe(
      'The asset property\'s notification topic and state. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.',
    ),
  ),
  dataType: type(PropertyDataTypeSchema).and(type('unknown').describe('The property data type.')),
  'unit?': type(PropertyUnitSchema).and(
    type('unknown').describe(
      'The unit (such as <code>Newtons</code> or <code>RPM</code>) of the asset property.',
    ),
  ),
  'type?': type(PropertyTypeSchema).and(
    type('unknown').describe(
      'The property type (see <code>PropertyType</code>). A property contains one type.',
    ),
  ),
}).describe('Contains asset property information.')

export type Property = typeof PropertySchema.infer

export const CompositeModelPropertySchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the property.')),
  type: type(NameSchema).and(
    type('unknown').describe('The type of the composite model that defines this property.'),
  ),
  assetProperty: PropertySchema,
  'id?': type(IDSchema).and(
    type('unknown').describe(' The ID of the composite model that contains the property. '),
  ),
}).describe('Contains information about a composite model property on an asset.')

export type CompositeModelProperty = typeof CompositeModelPropertySchema.infer

export const DescribeAssetPropertyResponseSchema = type({
  assetId: type(IDSchema).and(type('unknown').describe('The ID of the asset.')),
  assetName: type(NameSchema).and(type('unknown').describe('The name of the asset.')),
  assetModelId: type(IDSchema).and(type('unknown').describe('The ID of the asset model.')),
  'assetProperty?': type(PropertySchema).and(
    type('unknown').describe(
      "<p>The asset property's definition, alias, and notification state.</p> <p>This response includes this object for normal asset properties. If you describe an asset property in a composite model, this response includes the asset property information in <code>compositeModel</code>.</p>",
    ),
  ),
  'compositeModel?': type(CompositeModelPropertySchema).and(
    type('unknown').describe(
      'The composite asset model that declares this asset property, if this asset property exists in a composite model.',
    ),
  ),
})

export type DescribeAssetPropertyResponse = typeof DescribeAssetPropertyResponseSchema.infer

export const FilesSchema = type(FileSchema).array()

export type Files = typeof FilesSchema.infer

export const ErrorReportLocationSchema = type({
  bucket: type(BucketSchema).and(
    type('unknown').describe(
      'The name of the Amazon S3 bucket to which errors associated with the bulk import job are sent.',
    ),
  ),
  prefix: type(StringSchema).and(
    type('unknown').describe(
      'Amazon S3 uses the prefix as a folder name to organize data in the bucket. Each Amazon S3 object has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Organizing objects using prefixes</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
    ),
  ),
}).describe(
  'The Amazon S3 destination where errors associated with the job creation request are saved.',
)

export type ErrorReportLocation = typeof ErrorReportLocationSchema.infer

export const JobConfigurationSchema = type({
  fileFormat: type(FileFormatSchema).and(
    type('unknown').describe('The file format of the data in Amazon S3.'),
  ),
}).describe(
  'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
)

export type JobConfiguration = typeof JobConfigurationSchema.infer

export const DescribeBulkImportJobResponseSchema = type({
  jobId: type(IDSchema).and(type('unknown').describe('The ID of the job.')),
  jobName: type(NameSchema).and(
    type('unknown').describe('The unique name that helps identify the job request.'),
  ),
  jobStatus: type(JobStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the bulk import job can be one of following values.</p> <ul> <li> <p> <code>PENDING</code> – IoT SiteWise is waiting for the current bulk import job to finish.</p> </li> <li> <p> <code>CANCELLED</code> – The bulk import job has been canceled.</p> </li> <li> <p> <code>RUNNING</code> – IoT SiteWise is processing your request to import your data from Amazon S3.</p> </li> <li> <p> <code>COMPLETED</code> – IoT SiteWise successfully completed your request to import data from Amazon S3.</p> </li> <li> <p> <code>FAILED</code> – IoT SiteWise couldn't process your request to import data from Amazon S3. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> <li> <p> <code>COMPLETED_WITH_FAILURES</code> – IoT SiteWise completed your request to import data from Amazon S3 with errors. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> </ul>",
    ),
  ),
  jobRoleArn: type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
    ),
  ),
  files: type(FilesSchema).and(
    type('unknown').describe('The files in the specified Amazon S3 bucket that contain your data.'),
  ),
  errorReportLocation: type(ErrorReportLocationSchema).and(
    type('unknown').describe(
      'The Amazon S3 destination where errors associated with the job creation request are saved.',
    ),
  ),
  jobConfiguration: type(JobConfigurationSchema).and(
    type('unknown').describe(
      'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
    ),
  ),
  jobCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the job was created, in Unix epoch TIME.'),
  ),
  jobLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the job was last updated, in Unix epoch time.'),
  ),
})

export type DescribeBulkImportJobResponse = typeof DescribeBulkImportJobResponseSchema.infer

export const DashboardDefinitionSchema = type('string')
  .and(/.+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'))

export type DashboardDefinition = typeof DashboardDefinitionSchema.infer

export const DescribeDashboardResponseSchema = type({
  dashboardId: type(IDSchema).and(type('unknown').describe('The ID of the dashboard.')),
  dashboardArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the dashboard, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:dashboard/${DashboardId}</code> </p>',
    ),
  ),
  dashboardName: type(NameSchema).and(type('unknown').describe('The name of the dashboard.')),
  projectId: type(IDSchema).and(
    type('unknown').describe('The ID of the project that the dashboard is in.'),
  ),
  'dashboardDescription?': type(DescriptionSchema).and(
    type('unknown').describe("The dashboard's description."),
  ),
  dashboardDefinition: type(DashboardDefinitionSchema).and(
    type('unknown').describe(
      'The dashboard\'s definition JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  dashboardCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the dashboard was created, in Unix epoch time.'),
  ),
  dashboardLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the dashboard was last updated, in Unix epoch time.'),
  ),
})

export type DescribeDashboardResponse = typeof DescribeDashboardResponseSchema.infer

export const EncryptionTypeSchema = type("'SITEWISE_DEFAULT_ENCRYPTION' | 'KMS_BASED_ENCRYPTION'")

export type EncryptionType = typeof EncryptionTypeSchema.infer

export const ConfigurationStateSchema = type("'ACTIVE' | 'UPDATE_IN_PROGRESS' | 'UPDATE_FAILED'")

export type ConfigurationState = typeof ConfigurationStateSchema.infer

export const ConfigurationErrorDetailsSchema = type({
  code: type(ErrorCodeSchema).and(type('unknown').describe('The error code.')),
  message: type(ErrorMessageSchema).and(type('unknown').describe('The error message.')),
}).describe('Contains the details of an IoT SiteWise configuration error.')

export type ConfigurationErrorDetails = typeof ConfigurationErrorDetailsSchema.infer

export const ConfigurationStatusSchema = type({
  state: type(ConfigurationStateSchema).and(
    type('unknown').describe('The current state of the configuration.'),
  ),
  'error?': type(ConfigurationErrorDetailsSchema).and(
    type('unknown').describe('Contains associated error information, if any.'),
  ),
}).describe('Contains current status information for the configuration.')

export type ConfigurationStatus = typeof ConfigurationStatusSchema.infer

export const DescribeDefaultEncryptionConfigurationResponseSchema = type({
  encryptionType: type(EncryptionTypeSchema).and(
    type('unknown').describe('The type of encryption used for the encryption configuration.'),
  ),
  'kmsKeyArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The key ARN of the customer managed key used for KMS encryption if you use <code>KMS_BASED_ENCRYPTION</code>.',
    ),
  ),
  configurationStatus: type(ConfigurationStatusSchema).and(
    type('unknown').describe(
      "The status of the account configuration. This contains the <code>ConfigurationState</code>. If there's an error, it also contains the <code>ErrorDetails</code>.",
    ),
  ),
})

export type DescribeDefaultEncryptionConfigurationResponse =
  typeof DescribeDefaultEncryptionConfigurationResponseSchema.infer

export const GatewayPlatformSchema = type({
  'greengrass?': type(GreengrassSchema).and(
    type('unknown').describe('A gateway that runs on IoT Greengrass.'),
  ),
  'greengrassV2?': type(GreengrassV2Schema).and(
    type('unknown').describe('A gateway that runs on IoT Greengrass V2.'),
  ),
}).describe("Contains a gateway's platform information.")

export type GatewayPlatform = typeof GatewayPlatformSchema.infer

export const CapabilityNamespaceSchema = type('string')
  .and(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type CapabilityNamespace = typeof CapabilityNamespaceSchema.infer

export const CapabilitySyncStatusSchema = type(
  "'IN_SYNC' | 'OUT_OF_SYNC' | 'SYNC_FAILED' | 'UNKNOWN'",
)

export type CapabilitySyncStatus = typeof CapabilitySyncStatusSchema.infer

export const GatewayCapabilitySummarySchema = type({
  capabilityNamespace: type(CapabilityNamespaceSchema).and(
    type('unknown').describe(
      'The namespace of the capability configuration. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
    ),
  ),
  capabilitySyncStatus: type(CapabilitySyncStatusSchema).and(
    type('unknown').describe(
      "<p>The synchronization status of the capability configuration. The sync status can be one of the following:</p> <ul> <li> <p> <code>IN_SYNC</code> – The gateway is running the capability configuration.</p> </li> <li> <p> <code>OUT_OF_SYNC</code> – The gateway hasn't received the capability configuration.</p> </li> <li> <p> <code>SYNC_FAILED</code> – The gateway rejected the capability configuration.</p> </li> </ul>",
    ),
  ),
}).describe('Contains a summary of a gateway capability configuration.')

export type GatewayCapabilitySummary = typeof GatewayCapabilitySummarySchema.infer

export const GatewayCapabilitySummariesSchema = type(GatewayCapabilitySummarySchema).array()

export type GatewayCapabilitySummaries = typeof GatewayCapabilitySummariesSchema.infer

export const DescribeGatewayResponseSchema = type({
  gatewayId: type(IDSchema).and(type('unknown').describe('The ID of the gateway device.')),
  gatewayName: type(NameSchema).and(type('unknown').describe('The name of the gateway.')),
  gatewayArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the gateway, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:gateway/${GatewayId}</code> </p>',
    ),
  ),
  'gatewayPlatform?': type(GatewayPlatformSchema).and(
    type('unknown').describe("The gateway's platform."),
  ),
  gatewayCapabilitySummaries: type(GatewayCapabilitySummariesSchema).and(
    type('unknown').describe(
      'A list of gateway capability summaries that each contain a namespace and status. Each gateway capability defines data sources for the gateway. To retrieve a capability configuration\'s definition, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeGatewayCapabilityConfiguration.html">DescribeGatewayCapabilityConfiguration</a>.',
    ),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the gateway was created, in Unix epoch time.'),
  ),
  lastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the gateway was last updated, in Unix epoch time.'),
  ),
})

export type DescribeGatewayResponse = typeof DescribeGatewayResponseSchema.infer

export const CapabilityConfigurationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow(
    (data, ctx) => [...data].length <= 104857600 || ctx.mustBe('at most 104857600 characters'),
  )

export type CapabilityConfiguration = typeof CapabilityConfigurationSchema.infer

export const DescribeGatewayCapabilityConfigurationResponseSchema = type({
  gatewayId: type(IDSchema).and(
    type('unknown').describe('The ID of the gateway that defines the capability configuration.'),
  ),
  capabilityNamespace: type(CapabilityNamespaceSchema).and(
    type('unknown').describe('The namespace of the gateway capability.'),
  ),
  capabilityConfiguration: type(CapabilityConfigurationSchema).and(
    type('unknown').describe(
      'The JSON document that defines the gateway capability\'s configuration. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  capabilitySyncStatus: type(CapabilitySyncStatusSchema).and(
    type('unknown').describe(
      "<p>The synchronization status of the capability configuration. The sync status can be one of the following:</p> <ul> <li> <p> <code>IN_SYNC</code> – The gateway is running the capability configuration.</p> </li> <li> <p> <code>OUT_OF_SYNC</code> – The gateway hasn't received the capability configuration.</p> </li> <li> <p> <code>SYNC_FAILED</code> – The gateway rejected the capability configuration.</p> </li> </ul>",
    ),
  ),
})

export type DescribeGatewayCapabilityConfigurationResponse =
  typeof DescribeGatewayCapabilityConfigurationResponseSchema.infer

export const LoggingLevelSchema = type("'ERROR' | 'INFO' | 'OFF'")

export type LoggingLevel = typeof LoggingLevelSchema.infer

export const LoggingOptionsSchema = type({
  level: type(LoggingLevelSchema).and(
    type('unknown').describe('The IoT SiteWise logging verbosity level.'),
  ),
}).describe('Contains logging options.')

export type LoggingOptions = typeof LoggingOptionsSchema.infer

export const DescribeLoggingOptionsResponseSchema = type({
  loggingOptions: type(LoggingOptionsSchema).and(
    type('unknown').describe('The current logging options.'),
  ),
})

export type DescribeLoggingOptionsResponse = typeof DescribeLoggingOptionsResponseSchema.infer

export const PortalClientIdSchema = type('string')
  .and(/^[!-~]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PortalClientId = typeof PortalClientIdSchema.infer

export const EmailSchema = type('string')
  .and(/[^@]+@[^@]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Email = typeof EmailSchema.infer

export const ImageLocationSchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the image.')),
  url: type(UrlSchema).and(
    type('unknown').describe(
      'The URL where the image is available. The URL is valid for 15 minutes so that you can view and download the image',
    ),
  ),
}).describe('Contains an image that is uploaded to IoT SiteWise and available at a URL.')

export type ImageLocation = typeof ImageLocationSchema.infer

export const AuthModeSchema = type("'IAM' | 'SSO'")

export type AuthMode = typeof AuthModeSchema.infer

export const AlarmsSchema = type({
  alarmRoleArn: type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows the alarm to perform actions and access Amazon Web Services resources and services, such as IoT Events.',
    ),
  ),
  'notificationLambdaArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function that manages alarm notifications. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">Managing alarm notifications</a> in the <i>IoT Events Developer Guide</i>.',
    ),
  ),
}).describe(
  'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
)

export type Alarms = typeof AlarmsSchema.infer

export const DescribePortalResponseSchema = type({
  portalId: type(IDSchema).and(type('unknown').describe('The ID of the portal.')),
  portalArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the portal, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:portal/${PortalId}</code> </p>',
    ),
  ),
  portalName: type(NameSchema).and(type('unknown').describe('The name of the portal.')),
  'portalDescription?': type(DescriptionSchema).and(
    type('unknown').describe("The portal's description."),
  ),
  portalClientId: type(PortalClientIdSchema).and(
    type('unknown').describe(
      'The IAM Identity Center application generated client ID (used with IAM Identity Center APIs). IoT SiteWise includes <code>portalClientId</code> for only portals that use IAM Identity Center to authenticate users.',
    ),
  ),
  portalStartUrl: type(UrlSchema).and(
    type('unknown').describe(
      'The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use IAM Identity Center for authentication. For portals that use IAM for authentication, you must use the IoT SiteWise console to get a URL that you can use to access the portal.',
    ),
  ),
  portalContactEmail: type(EmailSchema).and(
    type('unknown').describe("The Amazon Web Services administrator's contact email address."),
  ),
  portalStatus: type(PortalStatusSchema).and(
    type('unknown').describe(
      'The current status of the portal, which contains a state and any error message.',
    ),
  ),
  portalCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the portal was created, in Unix epoch time.'),
  ),
  portalLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the portal was last updated, in Unix epoch time.'),
  ),
  'portalLogoImageLocation?': type(ImageLocationSchema).and(
    type('unknown').describe("The portal's logo image, which is available at a URL."),
  ),
  'roleArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'portalAuthMode?': type(AuthModeSchema).and(
    type('unknown').describe('The service to use to authenticate users to the portal.'),
  ),
  'notificationSenderEmail?': type(EmailSchema).and(
    type('unknown').describe('The email address that sends alarm notifications.'),
  ),
  'alarms?': type(AlarmsSchema).and(
    type('unknown').describe(
      'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal.',
    ),
  ),
})

export type DescribePortalResponse = typeof DescribePortalResponseSchema.infer

export const DescribeProjectResponseSchema = type({
  projectId: type(IDSchema).and(type('unknown').describe('The ID of the project.')),
  projectArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the project, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:project/${ProjectId}</code> </p>',
    ),
  ),
  projectName: type(NameSchema).and(type('unknown').describe('The name of the project.')),
  portalId: type(IDSchema).and(
    type('unknown').describe('The ID of the portal that the project is in.'),
  ),
  'projectDescription?': type(DescriptionSchema).and(
    type('unknown').describe("The project's description."),
  ),
  projectCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the project was created, in Unix epoch time.'),
  ),
  projectLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the project was last updated, in Unix epoch time.'),
  ),
})

export type DescribeProjectResponse = typeof DescribeProjectResponseSchema.infer

export const StorageTypeSchema = type("'SITEWISE_DEFAULT_STORAGE' | 'MULTI_LAYER_STORAGE'")

export type StorageType = typeof StorageTypeSchema.infer

export const CustomerManagedS3StorageSchema = type({
  s3ResourceArn: type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Amazon S3 object. For more information about how to find the ARN for an Amazon S3 object, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-arn-format.html">Amazon S3 resources</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
    ),
  ),
  roleArn: type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Identity and Access Management role that allows IoT SiteWise to send data to Amazon S3.',
    ),
  ),
}).describe('Contains information about a customer managed Amazon S3 bucket.')

export type CustomerManagedS3Storage = typeof CustomerManagedS3StorageSchema.infer

export const MultiLayerStorageSchema = type({
  customerManagedS3Storage: type(CustomerManagedS3StorageSchema).and(
    type('unknown').describe('Contains information about a customer managed Amazon S3 bucket.'),
  ),
}).describe('Contains information about the storage destination.')

export type MultiLayerStorage = typeof MultiLayerStorageSchema.infer

export const DisassociatedDataStorageStateSchema = type("'ENABLED' | 'DISABLED'")

export type DisassociatedDataStorageState = typeof DisassociatedDataStorageStateSchema.infer

export const NumberOfDaysSchema = type('number.integer >= 30')

export type NumberOfDays = typeof NumberOfDaysSchema.infer

export const UnlimitedSchema = type('boolean')

export type Unlimited = typeof UnlimitedSchema.infer

export const RetentionPeriodSchema = type({
  'numberOfDays?': type(NumberOfDaysSchema).and(
    type('unknown').describe(
      '<p>The number of days that your data is kept.</p> <note> <p>If you specified a value for this parameter, the <code>unlimited</code> parameter must be <code>false</code>.</p> </note>',
    ),
  ),
  'unlimited?': type(UnlimitedSchema).and(
    type('unknown').describe(
      '<p>If true, your data is kept indefinitely.</p> <note> <p>If configured to <code>true</code>, you must not specify a value for the <code>numberOfDays</code> parameter.</p> </note>',
    ),
  ),
}).describe(
  'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
)

export type RetentionPeriod = typeof RetentionPeriodSchema.infer

export const DescribeStorageConfigurationResponseSchema = type({
  storageType: type(StorageTypeSchema).and(
    type('unknown').describe(
      '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
    ),
  ),
  'multiLayerStorage?': type(MultiLayerStorageSchema).and(
    type('unknown').describe('Contains information about the storage destination.'),
  ),
  'disassociatedDataStorage?': type(DisassociatedDataStorageStateSchema).and(
    type('unknown').describe(
      "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
    ),
  ),
  'retentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe(
      'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
    ),
  ),
  configurationStatus: ConfigurationStatusSchema,
  'lastUpdateDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date the storage configuration was last updated, in Unix epoch time.',
    ),
  ),
})

export type DescribeStorageConfigurationResponse =
  typeof DescribeStorageConfigurationResponseSchema.infer

export const TimeSeriesIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
  .narrow((data, ctx) => [...data].length <= 73 || ctx.mustBe('at most 73 characters'))

export type TimeSeriesId = typeof TimeSeriesIdSchema.infer

export const DescribeTimeSeriesResponseSchema = type({
  'assetId?': type(IDSchema).and(
    type('unknown').describe('The ID of the asset in which the asset property was created.'),
  ),
  'propertyId?': type(IDSchema).and(type('unknown').describe('The ID of the asset property.')),
  'alias?': type(PropertyAliasSchema).and(
    type('unknown').describe('The alias that identifies the time series.'),
  ),
  timeSeriesId: type(TimeSeriesIdSchema).and(
    type('unknown').describe('The ID of the time series.'),
  ),
  dataType: type(PropertyDataTypeSchema).and(
    type('unknown').describe(
      '<p>The data type of the time series.</p> <p>If you specify <code>STRUCT</code>, you must also specify <code>dataTypeSpec</code> to identify the type of the structure for this time series.</p>',
    ),
  ),
  'dataTypeSpec?': type(NameSchema).and(
    type('unknown').describe(
      '<p>The data type of the structure for this time series. This parameter is required for time series that have the <code>STRUCT</code> data type.</p> <p>The options for this parameter depend on the type of the composite model in which you created the asset property that is associated with your time series. Use <code>AWS/ALARM_STATE</code> for alarm state in alarm composite models.</p>',
    ),
  ),
  timeSeriesCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date that the time series was created, in Unix epoch time.'),
  ),
  timeSeriesLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date that the time series was last updated, in Unix epoch time.'),
  ),
  timeSeriesArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the time series, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:time-series/${TimeSeriesId}</code> </p>',
    ),
  ),
})

export type DescribeTimeSeriesResponse = typeof DescribeTimeSeriesResponseSchema.infer

export const GetAssetPropertyAggregatesResponseSchema = type({
  aggregatedValues: type(AggregatedValuesSchema).and(
    type('unknown').describe('The requested aggregated values.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type GetAssetPropertyAggregatesResponse =
  typeof GetAssetPropertyAggregatesResponseSchema.infer

export const GetAssetPropertyValueResponseSchema = type({
  'propertyValue?': type(AssetPropertyValueSchema).and(
    type('unknown').describe('The current asset property value.'),
  ),
})

export type GetAssetPropertyValueResponse = typeof GetAssetPropertyValueResponseSchema.infer

export const GetAssetPropertyValueHistoryResponseSchema = type({
  assetPropertyValueHistory: type(AssetPropertyValueHistorySchema).and(
    type('unknown').describe("The asset property's value history."),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type GetAssetPropertyValueHistoryResponse =
  typeof GetAssetPropertyValueHistoryResponseSchema.infer

export const InterpolatedAssetPropertyValueSchema = type({
  timestamp: TimeInNanosSchema,
  value: VariantSchema,
}).describe('Contains information about an interpolated asset property value.')

export type InterpolatedAssetPropertyValue = typeof InterpolatedAssetPropertyValueSchema.infer

export const InterpolatedAssetPropertyValuesSchema = type(
  InterpolatedAssetPropertyValueSchema,
).array()

export type InterpolatedAssetPropertyValues = typeof InterpolatedAssetPropertyValuesSchema.infer

export const GetInterpolatedAssetPropertyValuesResponseSchema = type({
  interpolatedAssetPropertyValues: type(InterpolatedAssetPropertyValuesSchema).and(
    type('unknown').describe('The requested interpolated values.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type GetInterpolatedAssetPropertyValuesResponse =
  typeof GetInterpolatedAssetPropertyValuesResponseSchema.infer

export const AccessPolicySummarySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the access policy.')),
  identity: type(IdentitySchema).and(
    type('unknown').describe(
      'The identity (an IAM Identity Center user, an IAM Identity Center group, or an IAM user).',
    ),
  ),
  resource: type(ResourceSchema).and(
    type('unknown').describe('The IoT SiteWise Monitor resource (a portal or project).'),
  ),
  permission: type(PermissionSchema).and(
    type('unknown').describe(
      'The permissions for the access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
    ),
  ),
  'creationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the access policy was created, in Unix epoch time.'),
  ),
  'lastUpdateDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the access policy was last updated, in Unix epoch time.'),
  ),
}).describe(
  "Contains an access policy that defines an identity's access to an IoT SiteWise Monitor resource.",
)

export type AccessPolicySummary = typeof AccessPolicySummarySchema.infer

export const AccessPolicySummariesSchema = type(AccessPolicySummarySchema).array()

export type AccessPolicySummaries = typeof AccessPolicySummariesSchema.infer

export const ListAccessPoliciesResponseSchema = type({
  accessPolicySummaries: type(AccessPolicySummariesSchema).and(
    type('unknown').describe('A list that summarizes each access policy.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListAccessPoliciesResponse = typeof ListAccessPoliciesResponseSchema.infer

export const AssetModelPropertySummarySchema = type({
  'id?': type(IDSchema).and(type('unknown').describe('The ID of the property.')),
  name: type(NameSchema).and(type('unknown').describe('The name of the property.')),
  dataType: type(PropertyDataTypeSchema).and(
    type('unknown').describe('The data type of the property.'),
  ),
  'dataTypeSpec?': type(NameSchema).and(
    type('unknown').describe(
      'The data type of the structure for this property. This parameter exists on properties that have the <code>STRUCT</code> data type.',
    ),
  ),
  'unit?': type(PropertyUnitSchema).and(
    type('unknown').describe(
      'The unit (such as <code>Newtons</code> or <code>RPM</code>) of the property.',
    ),
  ),
  type: PropertyTypeSchema,
  'assetModelCompositeModelId?': type(IDSchema).and(
    type('unknown').describe(
      ' The ID of the composite model that contains the asset model property. ',
    ),
  ),
}).describe('Contains a summary of a property associated with a model.')

export type AssetModelPropertySummary = typeof AssetModelPropertySummarySchema.infer

export const AssetModelPropertySummariesSchema = type(AssetModelPropertySummarySchema).array()

export type AssetModelPropertySummaries = typeof AssetModelPropertySummariesSchema.infer

export const ListAssetModelPropertiesResponseSchema = type({
  assetModelPropertySummaries: type(AssetModelPropertySummariesSchema).and(
    type('unknown').describe(
      'A list that summarizes the properties associated with the specified asset model.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListAssetModelPropertiesResponse = typeof ListAssetModelPropertiesResponseSchema.infer

export const AssetModelSummarySchema = type({
  id: type(IDSchema).and(
    type('unknown').describe('The ID of the asset model (used with IoT SiteWise APIs).'),
  ),
  arn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset model, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}</code> </p>',
    ),
  ),
  name: type(NameSchema).and(type('unknown').describe('The name of the asset model.')),
  description: type(DescriptionSchema).and(
    type('unknown').describe('The asset model description.'),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset model was created, in Unix epoch time.'),
  ),
  lastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset model was last updated, in Unix epoch time.'),
  ),
  status: type(AssetModelStatusSchema).and(
    type('unknown').describe('The current status of the asset model.'),
  ),
}).describe('Contains a summary of an asset model.')

export type AssetModelSummary = typeof AssetModelSummarySchema.infer

export const AssetModelSummariesSchema = type(AssetModelSummarySchema).array()

export type AssetModelSummaries = typeof AssetModelSummariesSchema.infer

export const ListAssetModelsResponseSchema = type({
  assetModelSummaries: type(AssetModelSummariesSchema).and(
    type('unknown').describe('A list that summarizes each asset model.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListAssetModelsResponse = typeof ListAssetModelsResponseSchema.infer

export const AssetPropertySummarySchema = type({
  'id?': type(IDSchema).and(type('unknown').describe('The ID of the property.')),
  'alias?': type(PropertyAliasSchema).and(
    type('unknown').describe(
      'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'unit?': type(PropertyUnitSchema).and(
    type('unknown').describe(
      ' The unit of measure (such as Newtons or RPM) of the asset property. ',
    ),
  ),
  'notification?': PropertyNotificationSchema,
  'assetCompositeModelId?': type(IDSchema).and(
    type('unknown').describe(' The ID of the composite model that contains the asset property. '),
  ),
}).describe('Contains a summary of a property associated with an asset.')

export type AssetPropertySummary = typeof AssetPropertySummarySchema.infer

export const AssetPropertySummariesSchema = type(AssetPropertySummarySchema).array()

export type AssetPropertySummaries = typeof AssetPropertySummariesSchema.infer

export const ListAssetPropertiesResponseSchema = type({
  assetPropertySummaries: type(AssetPropertySummariesSchema).and(
    type('unknown').describe(
      'A list that summarizes the properties associated with the specified asset.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListAssetPropertiesResponse = typeof ListAssetPropertiesResponseSchema.infer

export const AssetHierarchyInfoSchema = type({
  'parentAssetId?': type(IDSchema).and(
    type('unknown').describe('The ID of the parent asset in this asset relationship.'),
  ),
  'childAssetId?': type(IDSchema).and(
    type('unknown').describe('The ID of the child asset in this asset relationship.'),
  ),
}).describe(
  'Contains information about a parent asset and a child asset that are related through an asset hierarchy.',
)

export type AssetHierarchyInfo = typeof AssetHierarchyInfoSchema.infer

export const AssetRelationshipTypeSchema = type("'HIERARCHY'")

export type AssetRelationshipType = typeof AssetRelationshipTypeSchema.infer

export const AssetRelationshipSummarySchema = type({
  'hierarchyInfo?': type(AssetHierarchyInfoSchema).and(
    type('unknown').describe(
      '<p>The assets that are related through an asset hierarchy.</p> <p>This object is present if the <code>relationshipType</code> is <code>HIERARCHY</code>.</p>',
    ),
  ),
  relationshipType: type(AssetRelationshipTypeSchema).and(
    type('unknown').describe(
      '<p>The relationship type of the assets in this relationship. This value is one of the following:</p> <ul> <li> <p> <code>HIERARCHY</code> – The assets are related through an asset hierarchy. If you specify this relationship type, this asset relationship includes the <code>hierarchyInfo</code> object.</p> </li> </ul>',
    ),
  ),
}).describe('Contains information about assets that are related to one another.')

export type AssetRelationshipSummary = typeof AssetRelationshipSummarySchema.infer

export const AssetRelationshipSummariesSchema = type(AssetRelationshipSummarySchema).array()

export type AssetRelationshipSummaries = typeof AssetRelationshipSummariesSchema.infer

export const ListAssetRelationshipsResponseSchema = type({
  assetRelationshipSummaries: type(AssetRelationshipSummariesSchema).and(
    type('unknown').describe('A list that summarizes each asset relationship.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListAssetRelationshipsResponse = typeof ListAssetRelationshipsResponseSchema.infer

export const AssetSummarySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the asset.')),
  arn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
    ),
  ),
  name: type(NameSchema).and(type('unknown').describe('The name of the asset.')),
  assetModelId: type(IDSchema).and(
    type('unknown').describe('The ID of the asset model used to create this asset.'),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset was created, in Unix epoch time.'),
  ),
  lastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset was last updated, in Unix epoch time.'),
  ),
  status: type(AssetStatusSchema).and(type('unknown').describe('The current status of the asset.')),
  hierarchies: type(AssetHierarchiesSchema).and(
    type('unknown').describe(
      'A list of asset hierarchies that each contain a <code>hierarchyId</code>. A hierarchy specifies allowed parent/child asset relationships.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the asset.'),
  ),
}).describe('Contains a summary of an asset.')

export type AssetSummary = typeof AssetSummarySchema.infer

export const AssetSummariesSchema = type(AssetSummarySchema).array()

export type AssetSummaries = typeof AssetSummariesSchema.infer

export const ListAssetsResponseSchema = type({
  assetSummaries: type(AssetSummariesSchema).and(
    type('unknown').describe('A list that summarizes each asset.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListAssetsResponse = typeof ListAssetsResponseSchema.infer

export const AssociatedAssetsSummarySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the asset.')),
  arn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
    ),
  ),
  name: type(NameSchema).and(type('unknown').describe('The name of the asset.')),
  assetModelId: type(IDSchema).and(
    type('unknown').describe('The ID of the asset model used to create the asset.'),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset was created, in Unix epoch time.'),
  ),
  lastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset was last updated, in Unix epoch time.'),
  ),
  status: type(AssetStatusSchema).and(type('unknown').describe('The current status of the asset.')),
  hierarchies: type(AssetHierarchiesSchema).and(
    type('unknown').describe(
      'A list of asset hierarchies that each contain a <code>hierarchyId</code>. A hierarchy specifies allowed parent/child asset relationships.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the asset.'),
  ),
}).describe('Contains a summary of an associated asset.')

export type AssociatedAssetsSummary = typeof AssociatedAssetsSummarySchema.infer

export const AssociatedAssetsSummariesSchema = type(AssociatedAssetsSummarySchema).array()

export type AssociatedAssetsSummaries = typeof AssociatedAssetsSummariesSchema.infer

export const ListAssociatedAssetsResponseSchema = type({
  assetSummaries: type(AssociatedAssetsSummariesSchema).and(
    type('unknown').describe('A list that summarizes the associated assets.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListAssociatedAssetsResponse = typeof ListAssociatedAssetsResponseSchema.infer

export const JobSummarySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the job.')),
  name: type(NameSchema).and(
    type('unknown').describe('The unique name that helps identify the job request.'),
  ),
  status: type(JobStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the bulk import job can be one of following values.</p> <ul> <li> <p> <code>PENDING</code> – IoT SiteWise is waiting for the current bulk import job to finish.</p> </li> <li> <p> <code>CANCELLED</code> – The bulk import job has been canceled.</p> </li> <li> <p> <code>RUNNING</code> – IoT SiteWise is processing your request to import your data from Amazon S3.</p> </li> <li> <p> <code>COMPLETED</code> – IoT SiteWise successfully completed your request to import data from Amazon S3.</p> </li> <li> <p> <code>FAILED</code> – IoT SiteWise couldn't process your request to import data from Amazon S3. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> <li> <p> <code>COMPLETED_WITH_FAILURES</code> – IoT SiteWise completed your request to import data from Amazon S3 with errors. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> </ul>",
    ),
  ),
}).describe('Contains a job summary information.')

export type JobSummary = typeof JobSummarySchema.infer

export const JobSummariesSchema = type(JobSummarySchema).array()

export type JobSummaries = typeof JobSummariesSchema.infer

export const ListBulkImportJobsResponseSchema = type({
  jobSummaries: type(JobSummariesSchema).and(
    type('unknown').describe('One or more job summaries to list.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListBulkImportJobsResponse = typeof ListBulkImportJobsResponseSchema.infer

export const DashboardSummarySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the dashboard.')),
  name: type(NameSchema).and(type('unknown').describe('The name of the dashboard')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe("The dashboard's description."),
  ),
  'creationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the dashboard was created, in Unix epoch time.'),
  ),
  'lastUpdateDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the dashboard was last updated, in Unix epoch time.'),
  ),
}).describe('Contains a dashboard summary.')

export type DashboardSummary = typeof DashboardSummarySchema.infer

export const DashboardSummariesSchema = type(DashboardSummarySchema).array()

export type DashboardSummaries = typeof DashboardSummariesSchema.infer

export const ListDashboardsResponseSchema = type({
  dashboardSummaries: type(DashboardSummariesSchema).and(
    type('unknown').describe('A list that summarizes each dashboard in the project.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListDashboardsResponse = typeof ListDashboardsResponseSchema.infer

export const GatewaySummarySchema = type({
  gatewayId: type(IDSchema).and(type('unknown').describe('The ID of the gateway device.')),
  gatewayName: type(NameSchema).and(type('unknown').describe('The name of the asset.')),
  'gatewayPlatform?': GatewayPlatformSchema,
  'gatewayCapabilitySummaries?': type(GatewayCapabilitySummariesSchema).and(
    type('unknown').describe(
      'A list of gateway capability summaries that each contain a namespace and status. Each gateway capability defines data sources for the gateway. To retrieve a capability configuration\'s definition, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeGatewayCapabilityConfiguration.html">DescribeGatewayCapabilityConfiguration</a>.',
    ),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the gateway was created, in Unix epoch time.'),
  ),
  lastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the gateway was last updated, in Unix epoch time.'),
  ),
}).describe('Contains a summary of a gateway.')

export type GatewaySummary = typeof GatewaySummarySchema.infer

export const GatewaySummariesSchema = type(GatewaySummarySchema).array()

export type GatewaySummaries = typeof GatewaySummariesSchema.infer

export const ListGatewaysResponseSchema = type({
  gatewaySummaries: type(GatewaySummariesSchema).and(
    type('unknown').describe('A list that summarizes each gateway.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListGatewaysResponse = typeof ListGatewaysResponseSchema.infer

export const PortalSummarySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the portal.')),
  name: type(NameSchema).and(type('unknown').describe('The name of the portal.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe("The portal's description."),
  ),
  startUrl: type(UrlSchema).and(
    type('unknown').describe(
      'The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use IAM Identity Center for authentication. For portals that use IAM for authentication, you must use the IoT SiteWise console to get a URL that you can use to access the portal.',
    ),
  ),
  'creationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the portal was created, in Unix epoch time.'),
  ),
  'lastUpdateDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the portal was last updated, in Unix epoch time.'),
  ),
  'roleArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  status: PortalStatusSchema,
}).describe('Contains a portal summary.')

export type PortalSummary = typeof PortalSummarySchema.infer

export const PortalSummariesSchema = type(PortalSummarySchema).array()

export type PortalSummaries = typeof PortalSummariesSchema.infer

export const ListPortalsResponseSchema = type({
  'portalSummaries?': type(PortalSummariesSchema).and(
    type('unknown').describe('A list that summarizes each portal.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListPortalsResponse = typeof ListPortalsResponseSchema.infer

export const AssetIDsSchema = type(IDSchema).array()

export type AssetIDs = typeof AssetIDsSchema.infer

export const ListProjectAssetsResponseSchema = type({
  assetIds: type(AssetIDsSchema).and(
    type('unknown').describe(
      'A list that contains the IDs of each asset associated with the project.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListProjectAssetsResponse = typeof ListProjectAssetsResponseSchema.infer

export const ProjectSummarySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the project.')),
  name: type(NameSchema).and(type('unknown').describe('The name of the project.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe("The project's description."),
  ),
  'creationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the project was created, in Unix epoch time.'),
  ),
  'lastUpdateDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the project was last updated, in Unix epoch time.'),
  ),
}).describe('Contains project summary information.')

export type ProjectSummary = typeof ProjectSummarySchema.infer

export const ProjectSummariesSchema = type(ProjectSummarySchema).array()

export type ProjectSummaries = typeof ProjectSummariesSchema.infer

export const ListProjectsResponseSchema = type({
  projectSummaries: type(ProjectSummariesSchema).and(
    type('unknown').describe('A list that summarizes each project in the portal.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListProjectsResponse = typeof ListProjectsResponseSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const UnauthorizedExceptionSchema = type('unknown')

export type UnauthorizedException = typeof UnauthorizedExceptionSchema.infer

export const TimeSeriesSummarySchema = type({
  'assetId?': type(IDSchema).and(
    type('unknown').describe('The ID of the asset in which the asset property was created.'),
  ),
  'propertyId?': type(IDSchema).and(type('unknown').describe('The ID of the asset property.')),
  'alias?': type(PropertyAliasSchema).and(
    type('unknown').describe('The alias that identifies the time series.'),
  ),
  timeSeriesId: type(TimeSeriesIdSchema).and(
    type('unknown').describe('The ID of the time series.'),
  ),
  dataType: type(PropertyDataTypeSchema).and(
    type('unknown').describe(
      '<p>The data type of the time series.</p> <p>If you specify <code>STRUCT</code>, you must also specify <code>dataTypeSpec</code> to identify the type of the structure for this time series.</p>',
    ),
  ),
  'dataTypeSpec?': type(NameSchema).and(
    type('unknown').describe(
      '<p>The data type of the structure for this time series. This parameter is required for time series that have the <code>STRUCT</code> data type.</p> <p>The options for this parameter depend on the type of the composite model in which you created the asset property that is associated with your time series. Use <code>AWS/ALARM_STATE</code> for alarm state in alarm composite models.</p>',
    ),
  ),
  timeSeriesCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date that the time series was created, in Unix epoch time.'),
  ),
  timeSeriesLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date that the time series was last updated, in Unix epoch time.'),
  ),
  timeSeriesArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the time series, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:time-series/${TimeSeriesId}</code> </p>',
    ),
  ),
}).describe('Contains a summary of a time series (data stream).')

export type TimeSeriesSummary = typeof TimeSeriesSummarySchema.infer

export const TimeSeriesSummariesSchema = type(TimeSeriesSummarySchema).array()

export type TimeSeriesSummaries = typeof TimeSeriesSummariesSchema.infer

export const ListTimeSeriesResponseSchema = type({
  TimeSeriesSummaries: type(TimeSeriesSummariesSchema).and(
    type('unknown').describe('One or more time series summaries to list.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListTimeSeriesResponse = typeof ListTimeSeriesResponseSchema.infer

export const PutDefaultEncryptionConfigurationResponseSchema = type({
  encryptionType: type(EncryptionTypeSchema).and(
    type('unknown').describe('The type of encryption used for the encryption configuration.'),
  ),
  'kmsKeyArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The Key ARN of the KMS key used for KMS encryption if you use <code>KMS_BASED_ENCRYPTION</code>.',
    ),
  ),
  configurationStatus: type(ConfigurationStatusSchema).and(
    type('unknown').describe(
      'The status of the account configuration. This contains the <code>ConfigurationState</code>. If there is an error, it also contains the <code>ErrorDetails</code>.',
    ),
  ),
})

export type PutDefaultEncryptionConfigurationResponse =
  typeof PutDefaultEncryptionConfigurationResponseSchema.infer

export const PutLoggingOptionsResponseSchema = type({})

export type PutLoggingOptionsResponse = typeof PutLoggingOptionsResponseSchema.infer

export const PutStorageConfigurationResponseSchema = type({
  storageType: type(StorageTypeSchema).and(
    type('unknown').describe(
      '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
    ),
  ),
  'multiLayerStorage?': type(MultiLayerStorageSchema).and(
    type('unknown').describe('Contains information about the storage destination.'),
  ),
  'disassociatedDataStorage?': type(DisassociatedDataStorageStateSchema).and(
    type('unknown').describe(
      "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
    ),
  ),
  'retentionPeriod?': RetentionPeriodSchema,
  configurationStatus: ConfigurationStatusSchema,
})

export type PutStorageConfigurationResponse = typeof PutStorageConfigurationResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateAccessPolicyResponseSchema = type({})

export type UpdateAccessPolicyResponse = typeof UpdateAccessPolicyResponseSchema.infer

export const UpdateAssetResponseSchema = type({
  assetStatus: type(AssetStatusSchema).and(
    type('unknown').describe(
      'The status of the asset, which contains a state (<code>UPDATING</code> after successfully calling this operation) and any error message.',
    ),
  ),
})

export type UpdateAssetResponse = typeof UpdateAssetResponseSchema.infer

export const UpdateAssetModelResponseSchema = type({
  assetModelStatus: type(AssetModelStatusSchema).and(
    type('unknown').describe(
      'The status of the asset model, which contains a state (<code>UPDATING</code> after successfully calling this operation) and any error message.',
    ),
  ),
})

export type UpdateAssetModelResponse = typeof UpdateAssetModelResponseSchema.infer

export const UpdateDashboardResponseSchema = type({})

export type UpdateDashboardResponse = typeof UpdateDashboardResponseSchema.infer

export const UpdateGatewayCapabilityConfigurationResponseSchema = type({
  capabilityNamespace: type(CapabilityNamespaceSchema).and(
    type('unknown').describe('The namespace of the gateway capability.'),
  ),
  capabilitySyncStatus: type(CapabilitySyncStatusSchema).and(
    type('unknown').describe(
      "<p>The synchronization status of the capability configuration. The sync status can be one of the following:</p> <ul> <li> <p> <code>IN_SYNC</code> – The gateway is running the capability configuration.</p> </li> <li> <p> <code>OUT_OF_SYNC</code> – The gateway hasn't received the capability configuration.</p> </li> <li> <p> <code>SYNC_FAILED</code> – The gateway rejected the capability configuration.</p> </li> </ul> <p>After you update a capability configuration, its sync status is <code>OUT_OF_SYNC</code> until the gateway receives and applies or rejects the updated configuration.</p>",
    ),
  ),
})

export type UpdateGatewayCapabilityConfigurationResponse =
  typeof UpdateGatewayCapabilityConfigurationResponseSchema.infer

export const UpdatePortalResponseSchema = type({
  portalStatus: type(PortalStatusSchema).and(
    type('unknown').describe(
      'The status of the portal, which contains a state (<code>UPDATING</code> after successfully calling this operation) and any error message.',
    ),
  ),
})

export type UpdatePortalResponse = typeof UpdatePortalResponseSchema.infer

export const ImageFileSchema = type({
  data: type(ImageFileDataSchema).and(
    type('unknown').describe(
      'The image file contents, represented as a base64-encoded string. The file size must be less than 1 MB.',
    ),
  ),
  type: type(ImageFileTypeSchema).and(type('unknown').describe('The file type of the image.')),
}).describe('Contains an image file.')

export type ImageFile = typeof ImageFileSchema.infer

export const UpdateProjectResponseSchema = type({})

export type UpdateProjectResponse = typeof UpdateProjectResponseSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const AssetModelCompositeModelDefinitionsSchema = type(
  AssetModelCompositeModelDefinitionSchema,
).array()

export type AssetModelCompositeModelDefinitions =
  typeof AssetModelCompositeModelDefinitionsSchema.infer

export const AssetModelHierarchyDefinitionsSchema = type(
  AssetModelHierarchyDefinitionSchema,
).array()

export type AssetModelHierarchyDefinitions = typeof AssetModelHierarchyDefinitionsSchema.infer

export const AssetModelPropertyDefinitionsSchema = type(AssetModelPropertyDefinitionSchema).array()

export type AssetModelPropertyDefinitions = typeof AssetModelPropertyDefinitionsSchema.infer

export const ClientTokenSchema = type('string')
  .and(/\S{36,64}/)
  .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientToken = typeof ClientTokenSchema.infer

export const AssociateAssetsRequestSchema = type({
  hierarchyId: type(IDSchema).and(
    type('unknown').describe(
      'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  childAssetId: type(IDSchema).and(
    type('unknown').describe('The ID of the child asset to be associated.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type AssociateAssetsRequest = typeof AssociateAssetsRequestSchema.infer

export const AssociateTimeSeriesToAssetPropertyRequestSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type AssociateTimeSeriesToAssetPropertyRequest =
  typeof AssociateTimeSeriesToAssetPropertyRequestSchema.infer

export const IDsSchema = type(type(IDSchema).array()).and(type('1 <= unknown[] <= 100'))

export type IDs = typeof IDsSchema.infer

export const BatchAssociateProjectAssetsRequestSchema = type({
  assetIds: type(IDsSchema).and(
    type('unknown').describe('The IDs of the assets to be associated to the project.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type BatchAssociateProjectAssetsRequest =
  typeof BatchAssociateProjectAssetsRequestSchema.infer

export const BatchDisassociateProjectAssetsRequestSchema = type({
  assetIds: type(IDsSchema).and(
    type('unknown').describe('The IDs of the assets to be disassociated from the project.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type BatchDisassociateProjectAssetsRequest =
  typeof BatchDisassociateProjectAssetsRequestSchema.infer

export const BatchGetAssetPropertyAggregatesEntriesSchema = type(
  BatchGetAssetPropertyAggregatesEntrySchema,
).array()

export type BatchGetAssetPropertyAggregatesEntries =
  typeof BatchGetAssetPropertyAggregatesEntriesSchema.infer

export const BatchGetAssetPropertyAggregatesMaxResultsSchema = type('number.integer >= 1')

export type BatchGetAssetPropertyAggregatesMaxResults =
  typeof BatchGetAssetPropertyAggregatesMaxResultsSchema.infer

export const BatchGetAssetPropertyAggregatesRequestSchema = type({
  entries: type(BatchGetAssetPropertyAggregatesEntriesSchema).and(
    type('unknown').describe(
      'The list of asset property aggregate entries for the batch get request. You can specify up to 16 entries per request.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to be used for the next set of paginated results.'),
  ),
  'maxResults?': type(BatchGetAssetPropertyAggregatesMaxResultsSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first.</p> <ul> <li> <p>The size of the result set is less than 1 MB.</p> </li> <li> <p>The number of data points in the result set is less than the value of <code>maxResults</code>. The maximum value of <code>maxResults</code> is 4000.</p> </li> </ul>',
    ),
  ),
})

export type BatchGetAssetPropertyAggregatesRequest =
  typeof BatchGetAssetPropertyAggregatesRequestSchema.infer

export const BatchGetAssetPropertyValueEntriesSchema = type(
  BatchGetAssetPropertyValueEntrySchema,
).array()

export type BatchGetAssetPropertyValueEntries = typeof BatchGetAssetPropertyValueEntriesSchema.infer

export const BatchGetAssetPropertyValueHistoryEntriesSchema = type(
  BatchGetAssetPropertyValueHistoryEntrySchema,
).array()

export type BatchGetAssetPropertyValueHistoryEntries =
  typeof BatchGetAssetPropertyValueHistoryEntriesSchema.infer

export const BatchGetAssetPropertyValueHistoryMaxResultsSchema = type('number.integer >= 1')

export type BatchGetAssetPropertyValueHistoryMaxResults =
  typeof BatchGetAssetPropertyValueHistoryMaxResultsSchema.infer

export const BatchGetAssetPropertyValueHistoryRequestSchema = type({
  entries: type(BatchGetAssetPropertyValueHistoryEntriesSchema).and(
    type('unknown').describe(
      'The list of asset property historical value entries for the batch get request. You can specify up to 16 entries per request.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to be used for the next set of paginated results.'),
  ),
  'maxResults?': type(BatchGetAssetPropertyValueHistoryMaxResultsSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first.</p> <ul> <li> <p>The size of the result set is less than 1 MB.</p> </li> <li> <p>The number of data points in the result set is less than the value of <code>maxResults</code>. The maximum value of <code>maxResults</code> is 4000.</p> </li> </ul>',
    ),
  ),
})

export type BatchGetAssetPropertyValueHistoryRequest =
  typeof BatchGetAssetPropertyValueHistoryRequestSchema.infer

export const BatchGetAssetPropertyValueRequestSchema = type({
  entries: type(BatchGetAssetPropertyValueEntriesSchema).and(
    type('unknown').describe(
      'The list of asset property value entries for the batch get request. You can specify up to 128 entries per request.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to be used for the next set of paginated results.'),
  ),
})

export type BatchGetAssetPropertyValueRequest = typeof BatchGetAssetPropertyValueRequestSchema.infer

export const PutAssetPropertyValueEntriesSchema = type(PutAssetPropertyValueEntrySchema).array()

export type PutAssetPropertyValueEntries = typeof PutAssetPropertyValueEntriesSchema.infer

export const BatchPutAssetPropertyValueRequestSchema = type({
  entries: type(PutAssetPropertyValueEntriesSchema).and(
    type('unknown').describe(
      'The list of asset property value entries for the batch put request. You can specify up to 10 entries per request.',
    ),
  ),
})

export type BatchPutAssetPropertyValueRequest = typeof BatchPutAssetPropertyValueRequestSchema.infer

export const CreateAccessPolicyRequestSchema = type({
  accessPolicyIdentity: type(IdentitySchema).and(
    type('unknown').describe(
      'The identity for this access policy. Choose an IAM Identity Center user, an IAM Identity Center group, or an IAM user.',
    ),
  ),
  accessPolicyResource: type(ResourceSchema).and(
    type('unknown').describe(
      'The IoT SiteWise Monitor resource for this access policy. Choose either a portal or a project.',
    ),
  ),
  accessPolicyPermission: type(PermissionSchema).and(
    type('unknown').describe(
      'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the access policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
})

export type CreateAccessPolicyRequest = typeof CreateAccessPolicyRequestSchema.infer

export const CreateAssetModelRequestSchema = type({
  assetModelName: type(NameSchema).and(
    type('unknown').describe('A unique, friendly name for the asset model.'),
  ),
  'assetModelDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the asset model.'),
  ),
  'assetModelProperties?': type(AssetModelPropertyDefinitionsSchema).and(
    type('unknown').describe(
      '<p>The property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
    ),
  ),
  'assetModelHierarchies?': type(AssetModelHierarchyDefinitionsSchema).and(
    type('unknown').describe(
      '<p>The hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
    ),
  ),
  'assetModelCompositeModels?': type(AssetModelCompositeModelDefinitionsSchema).and(
    type('unknown').describe(
      'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
})

export type CreateAssetModelRequest = typeof CreateAssetModelRequestSchema.infer

export const CreateAssetRequestSchema = type({
  assetName: type(NameSchema).and(type('unknown').describe('A friendly name for the asset.')),
  assetModelId: type(IDSchema).and(
    type('unknown').describe('The ID of the asset model from which to create the asset.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'assetDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the asset.'),
  ),
})

export type CreateAssetRequest = typeof CreateAssetRequestSchema.infer

export const CreateBulkImportJobRequestSchema = type({
  jobName: type(NameSchema).and(
    type('unknown').describe('The unique name that helps identify the job request.'),
  ),
  jobRoleArn: type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
    ),
  ),
  files: type(FilesSchema).and(
    type('unknown').describe('The files in the specified Amazon S3 bucket that contain your data.'),
  ),
  errorReportLocation: type(ErrorReportLocationSchema).and(
    type('unknown').describe(
      'The Amazon S3 destination where errors associated with the job creation request are saved.',
    ),
  ),
  jobConfiguration: type(JobConfigurationSchema).and(
    type('unknown').describe(
      'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
    ),
  ),
})

export type CreateBulkImportJobRequest = typeof CreateBulkImportJobRequestSchema.infer

export const CreateDashboardRequestSchema = type({
  projectId: type(IDSchema).and(
    type('unknown').describe('The ID of the project in which to create the dashboard.'),
  ),
  dashboardName: type(NameSchema).and(
    type('unknown').describe('A friendly name for the dashboard.'),
  ),
  'dashboardDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the dashboard.'),
  ),
  dashboardDefinition: type(DashboardDefinitionSchema).and(
    type('unknown').describe(
      'The dashboard definition specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the dashboard. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
})

export type CreateDashboardRequest = typeof CreateDashboardRequestSchema.infer

export const CreateGatewayRequestSchema = type({
  gatewayName: type(NameSchema).and(
    type('unknown').describe('A unique, friendly name for the gateway.'),
  ),
  gatewayPlatform: type(GatewayPlatformSchema).and(
    type('unknown').describe(
      "The gateway's platform. You can only specify one platform in a gateway.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the gateway. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
})

export type CreateGatewayRequest = typeof CreateGatewayRequestSchema.infer

export const CreatePortalRequestSchema = type({
  portalName: type(NameSchema).and(type('unknown').describe('A friendly name for the portal.')),
  'portalDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the portal.'),
  ),
  portalContactEmail: type(EmailSchema).and(
    type('unknown').describe("The Amazon Web Services administrator's contact email address."),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'portalLogoImageFile?': type(ImageFileSchema).and(
    type('unknown').describe(
      'A logo image to display in the portal. Upload a square, high-resolution image. The image is displayed on a dark background.',
    ),
  ),
  roleArn: type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the portal. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'portalAuthMode?': type(AuthModeSchema).and(
    type('unknown').describe(
      '<p>The service to use to authenticate users to the portal. Choose from the following options:</p> <ul> <li> <p> <code>SSO</code> – The portal uses IAM Identity Center (successor to Single Sign-On) to authenticate users and manage user permissions. Before you can create a portal that uses IAM Identity Center, you must enable IAM Identity Center. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-get-started.html#mon-gs-sso">Enabling IAM Identity Center</a> in the <i>IoT SiteWise User Guide</i>. This option is only available in Amazon Web Services Regions other than the China Regions.</p> </li> <li> <p> <code>IAM</code> – The portal uses Identity and Access Management to authenticate users and manage user permissions.</p> </li> </ul> <p>You can\'t change this value after you create a portal.</p> <p>Default: <code>SSO</code> </p>',
    ),
  ),
  'notificationSenderEmail?': type(EmailSchema).and(
    type('unknown').describe(
      '<p>The email address that sends alarm notifications.</p> <important> <p>If you use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">IoT Events managed Lambda function</a> to manage your emails, you must <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">verify the sender email address in Amazon SES</a>.</p> </important>',
    ),
  ),
  'alarms?': type(AlarmsSchema).and(
    type('unknown').describe(
      'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
    ),
  ),
})

export type CreatePortalRequest = typeof CreatePortalRequestSchema.infer

export const CreateProjectRequestSchema = type({
  portalId: type(IDSchema).and(
    type('unknown').describe('The ID of the portal in which to create the project.'),
  ),
  projectName: type(NameSchema).and(type('unknown').describe('A friendly name for the project.')),
  'projectDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the project.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the project. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
})

export type CreateProjectRequest = typeof CreateProjectRequestSchema.infer

export const DeleteAccessPolicyRequestSchema = type({})

export type DeleteAccessPolicyRequest = typeof DeleteAccessPolicyRequestSchema.infer

export const DeleteAssetModelRequestSchema = type({})

export type DeleteAssetModelRequest = typeof DeleteAssetModelRequestSchema.infer

export const DeleteAssetRequestSchema = type({})

export type DeleteAssetRequest = typeof DeleteAssetRequestSchema.infer

export const DeleteDashboardRequestSchema = type({})

export type DeleteDashboardRequest = typeof DeleteDashboardRequestSchema.infer

export const DeleteGatewayRequestSchema = type({})

export type DeleteGatewayRequest = typeof DeleteGatewayRequestSchema.infer

export const DeletePortalRequestSchema = type({})

export type DeletePortalRequest = typeof DeletePortalRequestSchema.infer

export const DeleteProjectRequestSchema = type({})

export type DeleteProjectRequest = typeof DeleteProjectRequestSchema.infer

export const DeleteTimeSeriesRequestSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type DeleteTimeSeriesRequest = typeof DeleteTimeSeriesRequestSchema.infer

export const DescribeAccessPolicyRequestSchema = type({})

export type DescribeAccessPolicyRequest = typeof DescribeAccessPolicyRequestSchema.infer

export const ExcludePropertiesSchema = type('boolean')

export type ExcludeProperties = typeof ExcludePropertiesSchema.infer

export const DescribeAssetModelRequestSchema = type({})

export type DescribeAssetModelRequest = typeof DescribeAssetModelRequestSchema.infer

export const DescribeAssetPropertyRequestSchema = type({})

export type DescribeAssetPropertyRequest = typeof DescribeAssetPropertyRequestSchema.infer

export const DescribeAssetRequestSchema = type({})

export type DescribeAssetRequest = typeof DescribeAssetRequestSchema.infer

export const DescribeBulkImportJobRequestSchema = type({})

export type DescribeBulkImportJobRequest = typeof DescribeBulkImportJobRequestSchema.infer

export const DescribeDashboardRequestSchema = type({})

export type DescribeDashboardRequest = typeof DescribeDashboardRequestSchema.infer

export const DescribeDefaultEncryptionConfigurationRequestSchema = type({})

export type DescribeDefaultEncryptionConfigurationRequest =
  typeof DescribeDefaultEncryptionConfigurationRequestSchema.infer

export const DescribeGatewayCapabilityConfigurationRequestSchema = type({})

export type DescribeGatewayCapabilityConfigurationRequest =
  typeof DescribeGatewayCapabilityConfigurationRequestSchema.infer

export const DescribeGatewayRequestSchema = type({})

export type DescribeGatewayRequest = typeof DescribeGatewayRequestSchema.infer

export const DescribeLoggingOptionsRequestSchema = type({})

export type DescribeLoggingOptionsRequest = typeof DescribeLoggingOptionsRequestSchema.infer

export const DescribePortalRequestSchema = type({})

export type DescribePortalRequest = typeof DescribePortalRequestSchema.infer

export const DescribeProjectRequestSchema = type({})

export type DescribeProjectRequest = typeof DescribeProjectRequestSchema.infer

export const DescribeStorageConfigurationRequestSchema = type({})

export type DescribeStorageConfigurationRequest =
  typeof DescribeStorageConfigurationRequestSchema.infer

export const DescribeTimeSeriesRequestSchema = type({})

export type DescribeTimeSeriesRequest = typeof DescribeTimeSeriesRequestSchema.infer

export const DisassociateAssetsRequestSchema = type({
  hierarchyId: type(IDSchema).and(
    type('unknown').describe(
      'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. You can use the hierarchy ID to identify the correct asset to disassociate. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  childAssetId: type(IDSchema).and(
    type('unknown').describe('The ID of the child asset to disassociate.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type DisassociateAssetsRequest = typeof DisassociateAssetsRequestSchema.infer

export const DisassociateTimeSeriesFromAssetPropertyRequestSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type DisassociateTimeSeriesFromAssetPropertyRequest =
  typeof DisassociateTimeSeriesFromAssetPropertyRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 250')

export type MaxResults = typeof MaxResultsSchema.infer

export const GetAssetPropertyAggregatesRequestSchema = type({})

export type GetAssetPropertyAggregatesRequest = typeof GetAssetPropertyAggregatesRequestSchema.infer

export const GetAssetPropertyValueHistoryRequestSchema = type({})

export type GetAssetPropertyValueHistoryRequest =
  typeof GetAssetPropertyValueHistoryRequestSchema.infer

export const GetAssetPropertyValueRequestSchema = type({})

export type GetAssetPropertyValueRequest = typeof GetAssetPropertyValueRequestSchema.infer

export const IntervalInSecondsSchema = type('number.integer >= 1 & number.integer <= 320000000')

export type IntervalInSeconds = typeof IntervalInSecondsSchema.infer

export const MaxInterpolatedResultsSchema = type('number.integer >= 1')

export type MaxInterpolatedResults = typeof MaxInterpolatedResultsSchema.infer

export const InterpolationTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type InterpolationType = typeof InterpolationTypeSchema.infer

export const IntervalWindowInSecondsSchema = type(
  'number.integer >= 1 & number.integer <= 320000000',
)

export type IntervalWindowInSeconds = typeof IntervalWindowInSecondsSchema.infer

export const GetInterpolatedAssetPropertyValuesRequestSchema = type({})

export type GetInterpolatedAssetPropertyValuesRequest =
  typeof GetInterpolatedAssetPropertyValuesRequestSchema.infer

export const IdentityTypeSchema = type("'USER' | 'GROUP' | 'IAM'")

export type IdentityType = typeof IdentityTypeSchema.infer

export const ImageSchema = type({
  'id?': type(IDSchema).and(
    type('unknown').describe(
      'The ID of an existing image. Specify this parameter to keep an existing image.',
    ),
  ),
  'file?': ImageFileSchema,
}).describe(
  '<p>Contains an image that is one of the following:</p> <ul> <li> <p>An image file. Choose this option to upload a new image.</p> </li> <li> <p>The ID of an existing image. Choose this option to keep an existing image.</p> </li> </ul>',
)

export type Image = typeof ImageSchema.infer

export const KmsKeyIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KmsKeyId = typeof KmsKeyIdSchema.infer

export const ResourceTypeSchema = type("'PORTAL' | 'PROJECT'")

export type ResourceType = typeof ResourceTypeSchema.infer

export const ListAccessPoliciesRequestSchema = type({})

export type ListAccessPoliciesRequest = typeof ListAccessPoliciesRequestSchema.infer

export const ListAssetModelPropertiesFilterSchema = type("'ALL' | 'BASE'")

export type ListAssetModelPropertiesFilter = typeof ListAssetModelPropertiesFilterSchema.infer

export const ListAssetModelPropertiesRequestSchema = type({})

export type ListAssetModelPropertiesRequest = typeof ListAssetModelPropertiesRequestSchema.infer

export const ListAssetModelsRequestSchema = type({})

export type ListAssetModelsRequest = typeof ListAssetModelsRequestSchema.infer

export const ListAssetPropertiesFilterSchema = type("'ALL' | 'BASE'")

export type ListAssetPropertiesFilter = typeof ListAssetPropertiesFilterSchema.infer

export const ListAssetPropertiesRequestSchema = type({})

export type ListAssetPropertiesRequest = typeof ListAssetPropertiesRequestSchema.infer

export const TraversalTypeSchema = type("'PATH_TO_ROOT'")

export type TraversalType = typeof TraversalTypeSchema.infer

export const ListAssetRelationshipsRequestSchema = type({})

export type ListAssetRelationshipsRequest = typeof ListAssetRelationshipsRequestSchema.infer

export const ListAssetsFilterSchema = type("'ALL' | 'TOP_LEVEL'")

export type ListAssetsFilter = typeof ListAssetsFilterSchema.infer

export const ListAssetsRequestSchema = type({})

export type ListAssetsRequest = typeof ListAssetsRequestSchema.infer

export const TraversalDirectionSchema = type("'PARENT' | 'CHILD'")

export type TraversalDirection = typeof TraversalDirectionSchema.infer

export const ListAssociatedAssetsRequestSchema = type({})

export type ListAssociatedAssetsRequest = typeof ListAssociatedAssetsRequestSchema.infer

export const ListBulkImportJobsFilterSchema = type(
  "'ALL' | 'PENDING' | 'RUNNING' | 'CANCELLED' | 'FAILED' | 'COMPLETED_WITH_FAILURES' | 'COMPLETED'",
)

export type ListBulkImportJobsFilter = typeof ListBulkImportJobsFilterSchema.infer

export const ListBulkImportJobsRequestSchema = type({})

export type ListBulkImportJobsRequest = typeof ListBulkImportJobsRequestSchema.infer

export const ListDashboardsRequestSchema = type({})

export type ListDashboardsRequest = typeof ListDashboardsRequestSchema.infer

export const ListGatewaysRequestSchema = type({})

export type ListGatewaysRequest = typeof ListGatewaysRequestSchema.infer

export const ListPortalsRequestSchema = type({})

export type ListPortalsRequest = typeof ListPortalsRequestSchema.infer

export const ListProjectAssetsRequestSchema = type({})

export type ListProjectAssetsRequest = typeof ListProjectAssetsRequestSchema.infer

export const ListProjectsRequestSchema = type({})

export type ListProjectsRequest = typeof ListProjectsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListTimeSeriesTypeSchema = type("'ASSOCIATED' | 'DISASSOCIATED'")

export type ListTimeSeriesType = typeof ListTimeSeriesTypeSchema.infer

export const ListTimeSeriesRequestSchema = type({})

export type ListTimeSeriesRequest = typeof ListTimeSeriesRequestSchema.infer

export const PutDefaultEncryptionConfigurationRequestSchema = type({
  encryptionType: type(EncryptionTypeSchema).and(
    type('unknown').describe('The type of encryption used for the encryption configuration.'),
  ),
  'kmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'The Key ID of the customer managed key used for KMS encryption. This is required if you use <code>KMS_BASED_ENCRYPTION</code>.',
    ),
  ),
})

export type PutDefaultEncryptionConfigurationRequest =
  typeof PutDefaultEncryptionConfigurationRequestSchema.infer

export const PutLoggingOptionsRequestSchema = type({
  loggingOptions: type(LoggingOptionsSchema).and(
    type('unknown').describe('The logging options to set.'),
  ),
})

export type PutLoggingOptionsRequest = typeof PutLoggingOptionsRequestSchema.infer

export const PutStorageConfigurationRequestSchema = type({
  storageType: type(StorageTypeSchema).and(
    type('unknown').describe(
      '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
    ),
  ),
  'multiLayerStorage?': type(MultiLayerStorageSchema).and(
    type('unknown').describe(
      'Identifies a storage destination. If you specified <code>MULTI_LAYER_STORAGE</code> for the storage type, you must specify a <code>MultiLayerStorage</code> object.',
    ),
  ),
  'disassociatedDataStorage?': type(DisassociatedDataStorageStateSchema).and(
    type('unknown').describe(
      "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
    ),
  ),
  'retentionPeriod?': RetentionPeriodSchema,
})

export type PutStorageConfigurationRequest = typeof PutStorageConfigurationRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAccessPolicyRequestSchema = type({
  accessPolicyIdentity: type(IdentitySchema).and(
    type('unknown').describe(
      'The identity for this access policy. Choose an IAM Identity Center user, an IAM Identity Center group, or an IAM user.',
    ),
  ),
  accessPolicyResource: type(ResourceSchema).and(
    type('unknown').describe(
      'The IoT SiteWise Monitor resource for this access policy. Choose either a portal or a project.',
    ),
  ),
  accessPolicyPermission: type(PermissionSchema).and(
    type('unknown').describe(
      'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type UpdateAccessPolicyRequest = typeof UpdateAccessPolicyRequestSchema.infer

export const UpdateAssetModelRequestSchema = type({
  assetModelName: type(NameSchema).and(
    type('unknown').describe('A unique, friendly name for the asset model.'),
  ),
  'assetModelDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the asset model.'),
  ),
  'assetModelProperties?': type(AssetModelPropertiesSchema).and(
    type('unknown').describe(
      '<p>The updated property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
    ),
  ),
  'assetModelHierarchies?': type(AssetModelHierarchiesSchema).and(
    type('unknown').describe(
      '<p>The updated hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
    ),
  ),
  'assetModelCompositeModels?': type(AssetModelCompositeModelsSchema).and(
    type('unknown').describe(
      'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type UpdateAssetModelRequest = typeof UpdateAssetModelRequestSchema.infer

export const UpdateAssetPropertyRequestSchema = type({
  'propertyAlias?': type(PropertyAliasSchema).and(
    type('unknown').describe(
      '<p>The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the alias is removed from the property.</p>',
    ),
  ),
  'propertyNotificationState?': type(PropertyNotificationStateSchema).and(
    type('unknown').describe(
      '<p>The MQTT notification state (enabled or disabled) for this asset property. When the notification state is enabled, IoT SiteWise publishes property value updates to a unique MQTT topic. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/interact-with-other-services.html">Interacting with other services</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the notification state is set to <code>DISABLED</code>.</p>',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'propertyUnit?': type(PropertyUnitSchema).and(
    type('unknown').describe(
      "The unit of measure (such as Newtons or RPM) of the asset property. If you don't specify a value for this parameter, the service uses the value of the <code>assetModelProperty</code> in the asset model.",
    ),
  ),
})

export type UpdateAssetPropertyRequest = typeof UpdateAssetPropertyRequestSchema.infer

export const UpdateAssetRequestSchema = type({
  assetName: type(NameSchema).and(type('unknown').describe('A friendly name for the asset.')),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'assetDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the asset.'),
  ),
})

export type UpdateAssetRequest = typeof UpdateAssetRequestSchema.infer

export const UpdateDashboardRequestSchema = type({
  dashboardName: type(NameSchema).and(
    type('unknown').describe('A new friendly name for the dashboard.'),
  ),
  'dashboardDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A new description for the dashboard.'),
  ),
  dashboardDefinition: type(DashboardDefinitionSchema).and(
    type('unknown').describe(
      'The new dashboard definition, as specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type UpdateDashboardRequest = typeof UpdateDashboardRequestSchema.infer

export const UpdateGatewayCapabilityConfigurationRequestSchema = type({
  capabilityNamespace: type(CapabilityNamespaceSchema).and(
    type('unknown').describe(
      'The namespace of the gateway capability configuration to be updated. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
    ),
  ),
  capabilityConfiguration: type(CapabilityConfigurationSchema).and(
    type('unknown').describe(
      'The JSON document that defines the configuration for the gateway capability. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
})

export type UpdateGatewayCapabilityConfigurationRequest =
  typeof UpdateGatewayCapabilityConfigurationRequestSchema.infer

export const UpdateGatewayRequestSchema = type({
  gatewayName: type(NameSchema).and(
    type('unknown').describe('A unique, friendly name for the gateway.'),
  ),
})

export type UpdateGatewayRequest = typeof UpdateGatewayRequestSchema.infer

export const UpdatePortalRequestSchema = type({
  portalName: type(NameSchema).and(type('unknown').describe('A new friendly name for the portal.')),
  'portalDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A new description for the portal.'),
  ),
  portalContactEmail: type(EmailSchema).and(
    type('unknown').describe("The Amazon Web Services administrator's contact email address."),
  ),
  'portalLogoImage?': ImageSchema,
  roleArn: type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'notificationSenderEmail?': type(EmailSchema).and(
    type('unknown').describe('The email address that sends alarm notifications.'),
  ),
  'alarms?': type(AlarmsSchema).and(
    type('unknown').describe(
      'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
    ),
  ),
})

export type UpdatePortalRequest = typeof UpdatePortalRequestSchema.infer

export const UpdateProjectRequestSchema = type({
  projectName: type(NameSchema).and(
    type('unknown').describe('A new friendly name for the project.'),
  ),
  'projectDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A new description for the project.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type UpdateProjectRequest = typeof UpdateProjectRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postAssetsAssetIdAssociateHandler = defineHandler({
  param: {
    '~standard': type({
      assetId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      hierarchyId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe(
          'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      childAssetId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the child asset to be associated.'),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
    })['~standard'],
  },
})

export const getAssetsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'assetModelId?': type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'filter?': "'ALL' | 'TOP_LEVEL'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAssetsResponseSchema['~standard'] },
})

export const postAssetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      assetName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A friendly name for the asset.'),
      assetModelId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the asset model from which to create the asset.'),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of key-value pairs that contain metadata for the asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
      'assetDescription?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('A description for the asset.'),
    })['~standard'],
  },
  response: { '~standard': CreateAssetResponseSchema['~standard'] },
})

export const getAssetsAssetIdHandler = defineHandler({
  param: {
    '~standard': type({
      assetId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'excludeProperties?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeAssetResponseSchema['~standard'] },
})

export const putAssetsAssetIdHandler = defineHandler({
  param: {
    '~standard': type({
      assetId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      assetName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A friendly name for the asset.'),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      'assetDescription?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('A description for the asset.'),
    })['~standard'],
  },
  response: { '~standard': UpdateAssetResponseSchema['~standard'] },
})

export const deleteAssetsAssetIdHandler = defineHandler({
  param: {
    '~standard': type({
      assetId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteAssetResponseSchema['~standard'] },
})

export const getAssetsAssetIdPropertiesPropertyIdHandler = defineHandler({
  param: {
    '~standard': type({
      assetId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      propertyId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeAssetPropertyResponseSchema['~standard'] },
})

export const putAssetsAssetIdPropertiesPropertyIdHandler = defineHandler({
  param: {
    '~standard': type({
      assetId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      propertyId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'propertyAlias?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          '<p>The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the alias is removed from the property.</p>',
        ),
      'propertyNotificationState?': type("'ENABLED' | 'DISABLED'").describe(
        '<p>The MQTT notification state (enabled or disabled) for this asset property. When the notification state is enabled, IoT SiteWise publishes property value updates to a unique MQTT topic. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/interact-with-other-services.html">Interacting with other services</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the notification state is set to <code>DISABLED</code>.</p>',
      ),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      'propertyUnit?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          "The unit of measure (such as Newtons or RPM) of the asset property. If you don't specify a value for this parameter, the service uses the value of the <code>assetModelProperty</code> in the asset model.",
        ),
    })['~standard'],
  },
})

export const postAssetsAssetIdDisassociateHandler = defineHandler({
  param: {
    '~standard': type({
      assetId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      hierarchyId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe(
          'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. You can use the hierarchy ID to identify the correct asset to disassociate. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      childAssetId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the child asset to disassociate.'),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
    })['~standard'],
  },
})

export const getAssetsAssetIdPropertiesHandler = defineHandler({
  param: {
    '~standard': type({
      assetId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'filter?': "'ALL' | 'BASE'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAssetPropertiesResponseSchema['~standard'] },
})

export const getAssetsAssetIdAssetRelationshipsTraversalTypeHandler = defineHandler({
  param: {
    '~standard': type({
      assetId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      traversalType: "'PATH_TO_ROOT'",
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAssetRelationshipsResponseSchema['~standard'] },
})

export const getAssetsAssetIdHierarchiesHandler = defineHandler({
  param: {
    '~standard': type({
      assetId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'hierarchyId?': type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'traversalDirection?': "'PARENT' | 'CHILD'",
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAssociatedAssetsResponseSchema['~standard'] },
})

export const postTimeseriesAssociateAliasAssetIdPropertyIdHandler = defineHandler({
  query: {
    '~standard': type({
      alias: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      assetId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      propertyId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
    })['~standard'],
  },
})

export const postTimeseriesDeleteIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'alias?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'assetId?': type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'propertyId?': type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
    })['~standard'],
  },
})

export const getTimeseriesDescribeIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'alias?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'assetId?': type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'propertyId?': type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeTimeSeriesResponseSchema['~standard'] },
})

export const postTimeseriesDisassociateAliasAssetIdPropertyIdHandler = defineHandler({
  query: {
    '~standard': type({
      alias: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      assetId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      propertyId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
    })['~standard'],
  },
})

export const getTimeseriesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'assetId?': type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'aliasPrefix?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'timeSeriesType?': "'ASSOCIATED' | 'DISASSOCIATED'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTimeSeriesResponseSchema['~standard'] },
})

export const postProjectsProjectIdAssetsAssociateHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      assetIds: type(type(IDSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe('The IDs of the assets to be associated to the project.'),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
    })['~standard'],
  },
  response: { '~standard': BatchAssociateProjectAssetsResponseSchema['~standard'] },
})

export const postProjectsProjectIdAssetsDisassociateHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      assetIds: type(type(IDSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe('The IDs of the assets to be disassociated from the project.'),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
    })['~standard'],
  },
  response: { '~standard': BatchDisassociateProjectAssetsResponseSchema['~standard'] },
})

export const postProjectsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      portalId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the portal in which to create the project.'),
      projectName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A friendly name for the project.'),
      'projectDescription?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('A description for the project.'),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of key-value pairs that contain metadata for the project. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateProjectResponseSchema['~standard'] },
})

export const getProjectsProjectIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeProjectResponseSchema['~standard'] },
})

export const putProjectsProjectIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      projectName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A new friendly name for the project.'),
      'projectDescription?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('A new description for the project.'),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateProjectResponseSchema['~standard'] },
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteProjectResponseSchema['~standard'] },
})

export const getProjectsProjectIdAssetsHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListProjectAssetsResponseSchema['~standard'] },
})

export const postPropertiesBatchAggregatesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      entries: type(BatchGetAssetPropertyAggregatesEntrySchema)
        .array()
        .describe(
          'The list of asset property aggregate entries for the batch get request. You can specify up to 16 entries per request.',
        ),
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('The token to be used for the next set of paginated results.'),
      'maxResults?': type('number.integer >= 1').describe(
        '<p>The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first.</p> <ul> <li> <p>The size of the result set is less than 1 MB.</p> </li> <li> <p>The number of data points in the result set is less than the value of <code>maxResults</code>. The maximum value of <code>maxResults</code> is 4000.</p> </li> </ul>',
      ),
    })['~standard'],
  },
  response: { '~standard': BatchGetAssetPropertyAggregatesResponseSchema['~standard'] },
})

export const postPropertiesBatchLatestHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      entries: type(BatchGetAssetPropertyValueEntrySchema)
        .array()
        .describe(
          'The list of asset property value entries for the batch get request. You can specify up to 128 entries per request.',
        ),
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('The token to be used for the next set of paginated results.'),
    })['~standard'],
  },
  response: { '~standard': BatchGetAssetPropertyValueResponseSchema['~standard'] },
})

export const postPropertiesBatchHistoryHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      entries: type(BatchGetAssetPropertyValueHistoryEntrySchema)
        .array()
        .describe(
          'The list of asset property historical value entries for the batch get request. You can specify up to 16 entries per request.',
        ),
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('The token to be used for the next set of paginated results.'),
      'maxResults?': type('number.integer >= 1').describe(
        '<p>The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first.</p> <ul> <li> <p>The size of the result set is less than 1 MB.</p> </li> <li> <p>The number of data points in the result set is less than the value of <code>maxResults</code>. The maximum value of <code>maxResults</code> is 4000.</p> </li> </ul>',
      ),
    })['~standard'],
  },
  response: { '~standard': BatchGetAssetPropertyValueHistoryResponseSchema['~standard'] },
})

export const postPropertiesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      entries: type(PutAssetPropertyValueEntrySchema)
        .array()
        .describe(
          'The list of asset property value entries for the batch put request. You can specify up to 10 entries per request.',
        ),
    })['~standard'],
  },
  response: { '~standard': BatchPutAssetPropertyValueResponseSchema['~standard'] },
})

export const getPropertiesAggregatesAggregateTypesResolutionStartDateEndDateHandler = defineHandler(
  {
    query: {
      '~standard': type({
        'assetId?': type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'propertyId?': type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'propertyAlias?': type('string')
          .and(/[^\u0000-\u001F\u007F]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        aggregateTypes: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AggregateTypeSchema).array()).and(type('unknown[] >= 1')),
        ),
        resolution: type('string')
          .and(/1m|1h|1d/)
          .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters')),
        'qualities?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(QualitySchema).array()).and(type('unknown[] == 1')),
        ),
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'timeOrdering?': "'ASCENDING' | 'DESCENDING'",
        'nextToken?': type('string')
          .and(/[A-Za-z0-9+\/=]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetAssetPropertyAggregatesResponseSchema['~standard'] },
  },
)

export const getPropertiesLatestHandler = defineHandler({
  query: {
    '~standard': type({
      'assetId?': type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'propertyId?': type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'propertyAlias?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAssetPropertyValueResponseSchema['~standard'] },
})

export const getPropertiesHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      'assetId?': type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'propertyId?': type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'propertyAlias?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'qualities?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(QualitySchema).array()).and(type('unknown[] == 1')),
      ),
      'timeOrdering?': "'ASCENDING' | 'DESCENDING'",
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAssetPropertyValueHistoryResponseSchema['~standard'] },
})

export const getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsTypeHandler =
  defineHandler({
    query: {
      '~standard': type({
        'assetId?': type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'propertyId?': type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'propertyAlias?': type('string')
          .and(/[^\u0000-\u001F\u007F]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        startTimeInSeconds: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 9223372036854774'),
        'startTimeOffsetInNanos?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 999999999'),
        endTimeInSeconds: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 9223372036854774'),
        'endTimeOffsetInNanos?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 999999999'),
        quality: "'GOOD' | 'BAD' | 'UNCERTAIN'",
        intervalInSeconds: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 320000000'),
        'nextToken?': type('string')
          .and(/[A-Za-z0-9+\/=]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        type: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'intervalWindowInSeconds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 320000000'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetInterpolatedAssetPropertyValuesResponseSchema['~standard'] },
  })

export const getAccessPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'identityType?': "'USER' | 'GROUP' | 'IAM'",
      'identityId?': type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'resourceType?': "'PORTAL' | 'PROJECT'",
      'resourceId?': type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'iamArn?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAccessPoliciesResponseSchema['~standard'] },
})

export const postAccessPoliciesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      accessPolicyIdentity: type({
        'user?': type(UserIdentitySchema).and(
          type('unknown').describe('An IAM Identity Center user identity.'),
        ),
        'group?': type(GroupIdentitySchema).and(
          type('unknown').describe('An IAM Identity Center group identity.'),
        ),
        'iamUser?': type(IAMUserIdentitySchema).and(
          type('unknown').describe('An IAM user identity.'),
        ),
        'iamRole?': type(IAMRoleIdentitySchema).and(
          type('unknown').describe('An IAM role identity.'),
        ),
      }).describe(
        '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
      ),
      accessPolicyResource: type({
        'portal?': type(PortalResourceSchema).and(type('unknown').describe('A portal resource.')),
        'project?': type(ProjectResourceSchema).and(
          type('unknown').describe('A project resource.'),
        ),
      }).describe('Contains an IoT SiteWise Monitor resource ID for a portal or project.'),
      accessPolicyPermission: type("'ADMINISTRATOR' | 'VIEWER'").describe(
        'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      ),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of key-value pairs that contain metadata for the access policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateAccessPolicyResponseSchema['~standard'] },
})

export const getAccessPoliciesAccessPolicyIdHandler = defineHandler({
  param: {
    '~standard': type({
      accessPolicyId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeAccessPolicyResponseSchema['~standard'] },
})

export const putAccessPoliciesAccessPolicyIdHandler = defineHandler({
  param: {
    '~standard': type({
      accessPolicyId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      accessPolicyIdentity: type({
        'user?': type(UserIdentitySchema).and(
          type('unknown').describe('An IAM Identity Center user identity.'),
        ),
        'group?': type(GroupIdentitySchema).and(
          type('unknown').describe('An IAM Identity Center group identity.'),
        ),
        'iamUser?': type(IAMUserIdentitySchema).and(
          type('unknown').describe('An IAM user identity.'),
        ),
        'iamRole?': type(IAMRoleIdentitySchema).and(
          type('unknown').describe('An IAM role identity.'),
        ),
      }).describe(
        '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
      ),
      accessPolicyResource: type({
        'portal?': type(PortalResourceSchema).and(type('unknown').describe('A portal resource.')),
        'project?': type(ProjectResourceSchema).and(
          type('unknown').describe('A project resource.'),
        ),
      }).describe('Contains an IoT SiteWise Monitor resource ID for a portal or project.'),
      accessPolicyPermission: type("'ADMINISTRATOR' | 'VIEWER'").describe(
        'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      ),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateAccessPolicyResponseSchema['~standard'] },
})

export const deleteAccessPoliciesAccessPolicyIdHandler = defineHandler({
  param: {
    '~standard': type({
      accessPolicyId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteAccessPolicyResponseSchema['~standard'] },
})

export const getAssetModelsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAssetModelsResponseSchema['~standard'] },
})

export const postAssetModelsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      assetModelName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A unique, friendly name for the asset model.'),
      'assetModelDescription?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('A description for the asset model.'),
      'assetModelProperties?': type(AssetModelPropertyDefinitionSchema)
        .array()
        .describe(
          '<p>The property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        ),
      'assetModelHierarchies?': type(AssetModelHierarchyDefinitionSchema)
        .array()
        .describe(
          '<p>The hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        ),
      'assetModelCompositeModels?': type(AssetModelCompositeModelDefinitionSchema)
        .array()
        .describe(
          'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
        ),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of key-value pairs that contain metadata for the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateAssetModelResponseSchema['~standard'] },
})

export const getAssetModelsAssetModelIdHandler = defineHandler({
  param: {
    '~standard': type({
      assetModelId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'excludeProperties?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeAssetModelResponseSchema['~standard'] },
})

export const putAssetModelsAssetModelIdHandler = defineHandler({
  param: {
    '~standard': type({
      assetModelId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      assetModelName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A unique, friendly name for the asset model.'),
      'assetModelDescription?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('A description for the asset model.'),
      'assetModelProperties?': type(AssetModelPropertySchema)
        .array()
        .describe(
          '<p>The updated property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        ),
      'assetModelHierarchies?': type(AssetModelHierarchySchema)
        .array()
        .describe(
          '<p>The updated hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        ),
      'assetModelCompositeModels?': type(AssetModelCompositeModelSchema)
        .array()
        .describe(
          'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
        ),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateAssetModelResponseSchema['~standard'] },
})

export const deleteAssetModelsAssetModelIdHandler = defineHandler({
  param: {
    '~standard': type({
      assetModelId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteAssetModelResponseSchema['~standard'] },
})

export const getAssetModelsAssetModelIdPropertiesHandler = defineHandler({
  param: {
    '~standard': type({
      assetModelId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'filter?': "'ALL' | 'BASE'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAssetModelPropertiesResponseSchema['~standard'] },
})

export const getJobsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'filter?':
        "'ALL' | 'PENDING' | 'RUNNING' | 'CANCELLED' | 'FAILED' | 'COMPLETED_WITH_FAILURES' | 'COMPLETED'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListBulkImportJobsResponseSchema['~standard'] },
})

export const postJobsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      jobName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The unique name that helps identify the job request.'),
      jobRoleArn: type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
        ),
      files: type(FileSchema)
        .array()
        .describe('The files in the specified Amazon S3 bucket that contain your data.'),
      errorReportLocation: type({
        'bucket?': type(BucketSchema).and(
          type('unknown').describe(
            'The name of the Amazon S3 bucket to which errors associated with the bulk import job are sent.',
          ),
        ),
        'prefix?': type(StringSchema).and(
          type('unknown').describe(
            'Amazon S3 uses the prefix as a folder name to organize data in the bucket. Each Amazon S3 object has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Organizing objects using prefixes</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
          ),
        ),
      }).describe(
        'The Amazon S3 destination where errors associated with the job creation request are saved.',
      ),
      jobConfiguration: type({
        'fileFormat?': type(FileFormatSchema).and(
          type('unknown').describe('The file format of the data in Amazon S3.'),
        ),
      }).describe(
        'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateBulkImportJobResponseSchema['~standard'] },
})

export const getJobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({
      jobId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeBulkImportJobResponseSchema['~standard'] },
})

export const postDashboardsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      projectId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the project in which to create the dashboard.'),
      dashboardName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A friendly name for the dashboard.'),
      'dashboardDescription?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('A description for the dashboard.'),
      dashboardDefinition: type('string')
        .and(/.+/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'),
        )
        .describe(
          'The dashboard definition specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of key-value pairs that contain metadata for the dashboard. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateDashboardResponseSchema['~standard'] },
})

export const getDashboardsDashboardIdHandler = defineHandler({
  param: {
    '~standard': type({
      dashboardId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeDashboardResponseSchema['~standard'] },
})

export const putDashboardsDashboardIdHandler = defineHandler({
  param: {
    '~standard': type({
      dashboardId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      dashboardName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A new friendly name for the dashboard.'),
      'dashboardDescription?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('A new description for the dashboard.'),
      dashboardDefinition: type('string')
        .and(/.+/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'),
        )
        .describe(
          'The new dashboard definition, as specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateDashboardResponseSchema['~standard'] },
})

export const deleteDashboardsDashboardIdHandler = defineHandler({
  param: {
    '~standard': type({
      dashboardId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteDashboardResponseSchema['~standard'] },
})

export const get20200301GatewaysHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListGatewaysResponseSchema['~standard'] },
})

export const post20200301GatewaysHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      gatewayName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A unique, friendly name for the gateway.'),
      gatewayPlatform: type({
        'greengrass?': type(GreengrassSchema).and(
          type('unknown').describe('A gateway that runs on IoT Greengrass.'),
        ),
        'greengrassV2?': type(GreengrassV2Schema).and(
          type('unknown').describe('A gateway that runs on IoT Greengrass V2.'),
        ),
      }).describe("Contains a gateway's platform information."),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of key-value pairs that contain metadata for the gateway. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateGatewayResponseSchema['~standard'] },
})

export const get20200301GatewaysGatewayIdHandler = defineHandler({
  param: {
    '~standard': type({
      gatewayId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeGatewayResponseSchema['~standard'] },
})

export const put20200301GatewaysGatewayIdHandler = defineHandler({
  param: {
    '~standard': type({
      gatewayId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      gatewayName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A unique, friendly name for the gateway.'),
    })['~standard'],
  },
})

export const delete20200301GatewaysGatewayIdHandler = defineHandler({
  param: {
    '~standard': type({
      gatewayId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20200301GatewaysGatewayIdCapabilityCapabilityNamespaceHandler = defineHandler({
  param: {
    '~standard': type({
      gatewayId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      capabilityNamespace: type('string')
        .and(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeGatewayCapabilityConfigurationResponseSchema['~standard'] },
})

export const post20200301GatewaysGatewayIdCapabilityHandler = defineHandler({
  param: {
    '~standard': type({
      gatewayId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      capabilityNamespace: type('string')
        .and(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'The namespace of the gateway capability configuration to be updated. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
        ),
      capabilityConfiguration: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 104857600 || ctx.mustBe('at most 104857600 characters'),
        )
        .describe(
          'The JSON document that defines the configuration for the gateway capability. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateGatewayCapabilityConfigurationResponseSchema['~standard'] },
})

export const getPortalsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPortalsResponseSchema['~standard'] },
})

export const postPortalsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      portalName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A friendly name for the portal.'),
      'portalDescription?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('A description for the portal.'),
      portalContactEmail: type('string')
        .and(/[^@]+@[^@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe("The Amazon Web Services administrator's contact email address."),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      'portalLogoImageFile?': type({
        'data?': type(ImageFileDataSchema).and(
          type('unknown').describe(
            'The image file contents, represented as a base64-encoded string. The file size must be less than 1 MB.',
          ),
        ),
        'type?': type(ImageFileTypeSchema).and(
          type('unknown').describe('The file type of the image.'),
        ),
      }).describe('Contains an image file.'),
      roleArn: type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of key-value pairs that contain metadata for the portal. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
      'portalAuthMode?': type("'IAM' | 'SSO'").describe(
        '<p>The service to use to authenticate users to the portal. Choose from the following options:</p> <ul> <li> <p> <code>SSO</code> – The portal uses IAM Identity Center (successor to Single Sign-On) to authenticate users and manage user permissions. Before you can create a portal that uses IAM Identity Center, you must enable IAM Identity Center. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-get-started.html#mon-gs-sso">Enabling IAM Identity Center</a> in the <i>IoT SiteWise User Guide</i>. This option is only available in Amazon Web Services Regions other than the China Regions.</p> </li> <li> <p> <code>IAM</code> – The portal uses Identity and Access Management to authenticate users and manage user permissions.</p> </li> </ul> <p>You can\'t change this value after you create a portal.</p> <p>Default: <code>SSO</code> </p>',
      ),
      'notificationSenderEmail?': type('string')
        .and(/[^@]+@[^@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          '<p>The email address that sends alarm notifications.</p> <important> <p>If you use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">IoT Events managed Lambda function</a> to manage your emails, you must <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">verify the sender email address in Amazon SES</a>.</p> </important>',
        ),
      'alarms?': type({
        'alarmRoleArn?': type(ARNSchema).and(
          type('unknown').describe(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows the alarm to perform actions and access Amazon Web Services resources and services, such as IoT Events.',
          ),
        ),
        'notificationLambdaArn?': type(ARNSchema).and(
          type('unknown').describe(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function that manages alarm notifications. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">Managing alarm notifications</a> in the <i>IoT Events Developer Guide</i>.',
          ),
        ),
      }).describe(
        'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreatePortalResponseSchema['~standard'] },
})

export const getPortalsPortalIdHandler = defineHandler({
  param: {
    '~standard': type({
      portalId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribePortalResponseSchema['~standard'] },
})

export const putPortalsPortalIdHandler = defineHandler({
  param: {
    '~standard': type({
      portalId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      portalName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A new friendly name for the portal.'),
      'portalDescription?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('A new description for the portal.'),
      portalContactEmail: type('string')
        .and(/[^@]+@[^@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe("The Amazon Web Services administrator's contact email address."),
      'portalLogoImage?': type({
        'id?': type(IDSchema).and(
          type('unknown').describe(
            'The ID of an existing image. Specify this parameter to keep an existing image.',
          ),
        ),
        'file?': ImageFileSchema,
      }).describe(
        '<p>Contains an image that is one of the following:</p> <ul> <li> <p>An image file. Choose this option to upload a new image.</p> </li> <li> <p>The ID of an existing image. Choose this option to keep an existing image.</p> </li> </ul>',
      ),
      roleArn: type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      'notificationSenderEmail?': type('string')
        .and(/[^@]+@[^@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The email address that sends alarm notifications.'),
      'alarms?': type({
        'alarmRoleArn?': type(ARNSchema).and(
          type('unknown').describe(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows the alarm to perform actions and access Amazon Web Services resources and services, such as IoT Events.',
          ),
        ),
        'notificationLambdaArn?': type(ARNSchema).and(
          type('unknown').describe(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function that manages alarm notifications. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">Managing alarm notifications</a> in the <i>IoT Events Developer Guide</i>.',
          ),
        ),
      }).describe(
        'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdatePortalResponseSchema['~standard'] },
})

export const deletePortalsPortalIdHandler = defineHandler({
  param: {
    '~standard': type({
      portalId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeletePortalResponseSchema['~standard'] },
})

export const getConfigurationAccountEncryptionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeDefaultEncryptionConfigurationResponseSchema['~standard'] },
})

export const postConfigurationAccountEncryptionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      encryptionType: type("'SITEWISE_DEFAULT_ENCRYPTION' | 'KMS_BASED_ENCRYPTION'").describe(
        'The type of encryption used for the encryption configuration.',
      ),
      'kmsKeyId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The Key ID of the customer managed key used for KMS encryption. This is required if you use <code>KMS_BASED_ENCRYPTION</code>.',
        ),
    })['~standard'],
  },
  response: { '~standard': PutDefaultEncryptionConfigurationResponseSchema['~standard'] },
})

export const getConfigurationAccountStorageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeStorageConfigurationResponseSchema['~standard'] },
})

export const postConfigurationAccountStorageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      storageType: type("'SITEWISE_DEFAULT_STORAGE' | 'MULTI_LAYER_STORAGE'").describe(
        '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
      ),
      'multiLayerStorage?': type({
        'customerManagedS3Storage?': type(CustomerManagedS3StorageSchema).and(
          type('unknown').describe(
            'Contains information about a customer managed Amazon S3 bucket.',
          ),
        ),
      }).describe('Contains information about the storage destination.'),
      'disassociatedDataStorage?': type("'ENABLED' | 'DISABLED'").describe(
        "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
      ),
      'retentionPeriod?': type({
        'numberOfDays?': type(NumberOfDaysSchema).and(
          type('unknown').describe(
            '<p>The number of days that your data is kept.</p> <note> <p>If you specified a value for this parameter, the <code>unlimited</code> parameter must be <code>false</code>.</p> </note>',
          ),
        ),
        'unlimited?': type(UnlimitedSchema).and(
          type('unknown').describe(
            '<p>If true, your data is kept indefinitely.</p> <note> <p>If configured to <code>true</code>, you must not specify a value for the <code>numberOfDays</code> parameter.</p> </note>',
          ),
        ),
      }).describe(
        'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutStorageConfigurationResponseSchema['~standard'] },
})

export const getLoggingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeLoggingOptionsResponseSchema['~standard'] },
})

export const putLoggingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      loggingOptions: type({
        'level?': type(LoggingLevelSchema).and(
          type('unknown').describe('The IoT SiteWise logging verbosity level.'),
        ),
      }).describe('Contains logging options.'),
    })['~standard'],
  },
  response: { '~standard': PutLoggingOptionsResponseSchema['~standard'] },
})

export const getDashboardsProjectIdHandler = defineHandler({
  query: {
    '~standard': type({
      projectId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDashboardsResponseSchema['~standard'] },
})

export const getProjectsPortalIdHandler = defineHandler({
  query: {
    '~standard': type({
      portalId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListProjectsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  query: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  query: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe(
        'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  query: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
