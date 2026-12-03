import { t } from 'elysia'

export const InvalidRequestExceptionSchema = t.Unknown()

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InternalFailureExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ConflictingOperationExceptionSchema = t.Unknown()

export const IDSchema = t.String({
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
  minLength: 36,
  maxLength: 36,
})

export const AssetErrorCodeSchema = t.Literal('INTERNAL_FAILURE')

export const AssetErrorMessageSchema = t.String()

export const AssetErrorDetailsSchema = t.Object(
  {
    assetId: t.Intersect([IDSchema, t.Unknown()]),
    code: t.Intersect([AssetErrorCodeSchema, t.Unknown()]),
    message: t.Intersect([AssetErrorMessageSchema, t.Unknown()]),
  },
  { description: 'Contains error details for the requested associate project asset action.' },
)

export const BatchAssociateProjectAssetsErrorsSchema = t.Array(AssetErrorDetailsSchema)

export const BatchAssociateProjectAssetsResponseSchema = t.Object({
  errors: t.Optional(t.Intersect([BatchAssociateProjectAssetsErrorsSchema, t.Unknown()])),
})

export const BatchDisassociateProjectAssetsErrorsSchema = t.Array(AssetErrorDetailsSchema)

export const BatchDisassociateProjectAssetsResponseSchema = t.Object({
  errors: t.Optional(t.Intersect([BatchDisassociateProjectAssetsErrorsSchema, t.Unknown()])),
})

export const BatchGetAssetPropertyAggregatesErrorCodeSchema = t.UnionEnum(
  ['ResourceNotFoundException', 'InvalidRequestException', 'AccessDeniedException'],
  { default: undefined },
)

export const ErrorMessageSchema = t.String()

export const EntryIdSchema = t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 })

export const BatchGetAssetPropertyAggregatesErrorEntrySchema = t.Object(
  {
    errorCode: t.Intersect([BatchGetAssetPropertyAggregatesErrorCodeSchema, t.Unknown()]),
    errorMessage: t.Intersect([ErrorMessageSchema, t.Unknown()]),
    entryId: t.Intersect([EntryIdSchema, t.Unknown()]),
  },
  {
    description:
      'Contains error information for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
  },
)

export const BatchGetAssetPropertyAggregatesErrorEntriesSchema = t.Array(
  BatchGetAssetPropertyAggregatesErrorEntrySchema,
)

export const TimestampSchema = t.Date()

export const QualitySchema = t.UnionEnum(['GOOD', 'BAD', 'UNCERTAIN'], { default: undefined })

export const AggregatedDoubleValueSchema = t.Number({ format: 'double' })

export const AggregatesSchema = t.Object(
  {
    average: t.Optional(t.Intersect([AggregatedDoubleValueSchema, t.Unknown()])),
    count: t.Optional(t.Intersect([AggregatedDoubleValueSchema, t.Unknown()])),
    maximum: t.Optional(t.Intersect([AggregatedDoubleValueSchema, t.Unknown()])),
    minimum: t.Optional(t.Intersect([AggregatedDoubleValueSchema, t.Unknown()])),
    sum: t.Optional(t.Intersect([AggregatedDoubleValueSchema, t.Unknown()])),
    standardDeviation: t.Optional(t.Intersect([AggregatedDoubleValueSchema, t.Unknown()])),
  },
  { description: 'Contains the (pre-calculated) aggregate values for an asset property.' },
)

export const AggregatedValueSchema = t.Object(
  {
    timestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    quality: t.Optional(t.Intersect([QualitySchema, t.Unknown()])),
    value: t.Intersect([AggregatesSchema, t.Unknown()]),
  },
  {
    description:
      'Contains aggregated asset property values (for example, average, minimum, and maximum).',
  },
)

export const AggregatedValuesSchema = t.Array(AggregatedValueSchema)

export const BatchGetAssetPropertyAggregatesSuccessEntrySchema = t.Object(
  {
    entryId: t.Intersect([EntryIdSchema, t.Unknown()]),
    aggregatedValues: t.Intersect([AggregatedValuesSchema, t.Unknown()]),
  },
  {
    description:
      'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
  },
)

export const BatchGetAssetPropertyAggregatesSuccessEntriesSchema = t.Array(
  BatchGetAssetPropertyAggregatesSuccessEntrySchema,
)

export const BatchEntryCompletionStatusSchema = t.UnionEnum(['SUCCESS', 'ERROR'], {
  default: undefined,
})

export const BatchGetAssetPropertyAggregatesErrorInfoSchema = t.Object(
  {
    errorCode: t.Intersect([BatchGetAssetPropertyAggregatesErrorCodeSchema, t.Unknown()]),
    errorTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'Contains the error code and the timestamp for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
  },
)

export const BatchGetAssetPropertyAggregatesSkippedEntrySchema = t.Object(
  {
    entryId: t.Intersect([EntryIdSchema, t.Unknown()]),
    completionStatus: t.Intersect([BatchEntryCompletionStatusSchema, t.Unknown()]),
    errorInfo: t.Optional(
      t.Intersect([BatchGetAssetPropertyAggregatesErrorInfoSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> request.',
  },
)

export const BatchGetAssetPropertyAggregatesSkippedEntriesSchema = t.Array(
  BatchGetAssetPropertyAggregatesSkippedEntrySchema,
)

export const NextTokenSchema = t.String({
  pattern: '[A-Za-z0-9+/=]+',
  minLength: 1,
  maxLength: 4096,
})

export const BatchGetAssetPropertyAggregatesResponseSchema = t.Object({
  errorEntries: t.Intersect([BatchGetAssetPropertyAggregatesErrorEntriesSchema, t.Unknown()]),
  successEntries: t.Intersect([BatchGetAssetPropertyAggregatesSuccessEntriesSchema, t.Unknown()]),
  skippedEntries: t.Intersect([BatchGetAssetPropertyAggregatesSkippedEntriesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AssetPropertyAliasSchema = t.String({
  pattern: '[^\\u0000-\\u001F\\u007F]+',
  minLength: 1,
  maxLength: 2048,
})

export const AggregateTypeSchema = t.UnionEnum(
  ['AVERAGE', 'COUNT', 'MAXIMUM', 'MINIMUM', 'SUM', 'STANDARD_DEVIATION'],
  { default: undefined },
)

export const AggregateTypesSchema = t.Array(AggregateTypeSchema, { minItems: 1 })

export const ResolutionSchema = t.String({ pattern: '1m|1h|1d', minLength: 2, maxLength: 2 })

export const QualitiesSchema = t.Array(QualitySchema, { minItems: 1, maxItems: 1 })

export const TimeOrderingSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })

export const BatchGetAssetPropertyAggregatesEntrySchema = t.Object(
  {
    entryId: t.Intersect([EntryIdSchema, t.Unknown()]),
    assetId: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    propertyId: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    propertyAlias: t.Optional(t.Intersect([AssetPropertyAliasSchema, t.Unknown()])),
    aggregateTypes: t.Intersect([AggregateTypesSchema, t.Unknown()]),
    resolution: t.Intersect([ResolutionSchema, t.Unknown()]),
    startDate: t.Intersect([TimestampSchema, t.Unknown()]),
    endDate: t.Intersect([TimestampSchema, t.Unknown()]),
    qualities: t.Optional(t.Intersect([QualitiesSchema, t.Unknown()])),
    timeOrdering: t.Optional(t.Intersect([TimeOrderingSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
  },
)

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const BatchGetAssetPropertyValueErrorCodeSchema = t.UnionEnum(
  ['ResourceNotFoundException', 'InvalidRequestException', 'AccessDeniedException'],
  { default: undefined },
)

export const BatchGetAssetPropertyValueErrorEntrySchema = t.Object(
  {
    errorCode: t.Intersect([BatchGetAssetPropertyValueErrorCodeSchema, t.Unknown()]),
    errorMessage: t.Intersect([ErrorMessageSchema, t.Unknown()]),
    entryId: t.Intersect([EntryIdSchema, t.Unknown()]),
  },
  {
    description:
      'Contains error information for an asset property value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.',
  },
)

export const BatchGetAssetPropertyValueErrorEntriesSchema = t.Array(
  BatchGetAssetPropertyValueErrorEntrySchema,
)

export const PropertyValueStringValueSchema = t.String()

export const PropertyValueIntegerValueSchema = t.Integer({ maximum: 9007199254740991 })

export const PropertyValueDoubleValueSchema = t.Number({ format: 'double' })

export const PropertyValueBooleanValueSchema = t.Boolean()

export const VariantSchema = t.Object(
  {
    stringValue: t.Optional(t.Intersect([PropertyValueStringValueSchema, t.Unknown()])),
    integerValue: t.Optional(t.Intersect([PropertyValueIntegerValueSchema, t.Unknown()])),
    doubleValue: t.Optional(t.Intersect([PropertyValueDoubleValueSchema, t.Unknown()])),
    booleanValue: t.Optional(t.Intersect([PropertyValueBooleanValueSchema, t.Unknown()])),
  },
  { description: 'Contains an asset property value (of a single type only).' },
)

export const TimeInSecondsSchema = t.Integer({ minimum: 1, maximum: 9223372036854774 })

export const OffsetInNanosSchema = t.Integer({ minimum: 0, maximum: 999999999 })

export const TimeInNanosSchema = t.Object(
  {
    timeInSeconds: t.Intersect([TimeInSecondsSchema, t.Unknown()]),
    offsetInNanos: t.Optional(t.Intersect([OffsetInNanosSchema, t.Unknown()])),
  },
  { description: 'Contains a timestamp with optional nanosecond granularity.' },
)

export const AssetPropertyValueSchema = t.Object(
  {
    value: t.Intersect([VariantSchema, t.Unknown()]),
    timestamp: t.Intersect([TimeInNanosSchema, t.Unknown()]),
    quality: t.Optional(t.Intersect([QualitySchema, t.Unknown()])),
  },
  { description: 'Contains asset property value information.' },
)

export const BatchGetAssetPropertyValueSuccessEntrySchema = t.Object(
  {
    entryId: t.Intersect([EntryIdSchema, t.Unknown()]),
    assetPropertyValue: t.Optional(AssetPropertyValueSchema),
  },
  {
    description:
      'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.',
  },
)

export const BatchGetAssetPropertyValueSuccessEntriesSchema = t.Array(
  BatchGetAssetPropertyValueSuccessEntrySchema,
)

export const BatchGetAssetPropertyValueErrorInfoSchema = t.Object(
  {
    errorCode: t.Intersect([BatchGetAssetPropertyValueErrorCodeSchema, t.Unknown()]),
    errorTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'The error information, such as the error code and the timestamp.' },
)

export const BatchGetAssetPropertyValueSkippedEntrySchema = t.Object(
  {
    entryId: t.Intersect([EntryIdSchema, t.Unknown()]),
    completionStatus: t.Intersect([BatchEntryCompletionStatusSchema, t.Unknown()]),
    errorInfo: t.Optional(t.Intersect([BatchGetAssetPropertyValueErrorInfoSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> request.',
  },
)

export const BatchGetAssetPropertyValueSkippedEntriesSchema = t.Array(
  BatchGetAssetPropertyValueSkippedEntrySchema,
)

export const BatchGetAssetPropertyValueResponseSchema = t.Object({
  errorEntries: t.Intersect([BatchGetAssetPropertyValueErrorEntriesSchema, t.Unknown()]),
  successEntries: t.Intersect([BatchGetAssetPropertyValueSuccessEntriesSchema, t.Unknown()]),
  skippedEntries: t.Intersect([BatchGetAssetPropertyValueSkippedEntriesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const BatchGetAssetPropertyValueEntrySchema = t.Object(
  {
    entryId: t.Intersect([EntryIdSchema, t.Unknown()]),
    assetId: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    propertyId: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    propertyAlias: t.Optional(t.Intersect([AssetPropertyAliasSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information for an asset property value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
  },
)

export const BatchGetAssetPropertyValueHistoryErrorCodeSchema = t.UnionEnum(
  ['ResourceNotFoundException', 'InvalidRequestException', 'AccessDeniedException'],
  { default: undefined },
)

export const BatchGetAssetPropertyValueHistoryErrorEntrySchema = t.Object(
  {
    errorCode: t.Intersect([BatchGetAssetPropertyValueHistoryErrorCodeSchema, t.Unknown()]),
    errorMessage: t.Intersect([ErrorMessageSchema, t.Unknown()]),
    entryId: t.Intersect([EntryIdSchema, t.Unknown()]),
  },
  {
    description:
      'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
  },
)

export const BatchGetAssetPropertyValueHistoryErrorEntriesSchema = t.Array(
  BatchGetAssetPropertyValueHistoryErrorEntrySchema,
)

export const AssetPropertyValueHistorySchema = t.Array(AssetPropertyValueSchema)

export const BatchGetAssetPropertyValueHistorySuccessEntrySchema = t.Object(
  {
    entryId: t.Intersect([EntryIdSchema, t.Unknown()]),
    assetPropertyValueHistory: t.Intersect([AssetPropertyValueHistorySchema, t.Unknown()]),
  },
  {
    description:
      'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> API.',
  },
)

export const BatchGetAssetPropertyValueHistorySuccessEntriesSchema = t.Array(
  BatchGetAssetPropertyValueHistorySuccessEntrySchema,
)

export const BatchGetAssetPropertyValueHistoryErrorInfoSchema = t.Object(
  {
    errorCode: t.Intersect([BatchGetAssetPropertyValueHistoryErrorCodeSchema, t.Unknown()]),
    errorTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'The error information, such as the error code and the timestamp.' },
)

export const BatchGetAssetPropertyValueHistorySkippedEntrySchema = t.Object(
  {
    entryId: t.Intersect([EntryIdSchema, t.Unknown()]),
    completionStatus: t.Intersect([BatchEntryCompletionStatusSchema, t.Unknown()]),
    errorInfo: t.Optional(
      t.Intersect([BatchGetAssetPropertyValueHistoryErrorInfoSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> request.',
  },
)

export const BatchGetAssetPropertyValueHistorySkippedEntriesSchema = t.Array(
  BatchGetAssetPropertyValueHistorySkippedEntrySchema,
)

export const BatchGetAssetPropertyValueHistoryResponseSchema = t.Object({
  errorEntries: t.Intersect([BatchGetAssetPropertyValueHistoryErrorEntriesSchema, t.Unknown()]),
  successEntries: t.Intersect([BatchGetAssetPropertyValueHistorySuccessEntriesSchema, t.Unknown()]),
  skippedEntries: t.Intersect([BatchGetAssetPropertyValueHistorySkippedEntriesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const BatchGetAssetPropertyValueHistoryEntrySchema = t.Object(
  {
    entryId: t.Intersect([EntryIdSchema, t.Unknown()]),
    assetId: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    propertyId: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    propertyAlias: t.Optional(t.Intersect([AssetPropertyAliasSchema, t.Unknown()])),
    startDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    endDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    qualities: t.Optional(t.Intersect([QualitiesSchema, t.Unknown()])),
    timeOrdering: t.Optional(t.Intersect([TimeOrderingSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information for an asset property historical value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
  },
)

export const BatchPutAssetPropertyValueErrorCodeSchema = t.UnionEnum(
  [
    'ResourceNotFoundException',
    'InvalidRequestException',
    'InternalFailureException',
    'ServiceUnavailableException',
    'ThrottlingException',
    'LimitExceededException',
    'ConflictingOperationException',
    'TimestampOutOfRangeException',
    'AccessDeniedException',
  ],
  { default: undefined },
)

export const TimestampsSchema = t.Array(TimeInNanosSchema)

export const BatchPutAssetPropertyErrorSchema = t.Object(
  {
    errorCode: t.Intersect([BatchPutAssetPropertyValueErrorCodeSchema, t.Unknown()]),
    errorMessage: t.Intersect([ErrorMessageSchema, t.Unknown()]),
    timestamps: t.Intersect([TimestampsSchema, t.Unknown()]),
  },
  { description: 'Contains error information from updating a batch of asset property values.' },
)

export const BatchPutAssetPropertyErrorsSchema = t.Array(BatchPutAssetPropertyErrorSchema)

export const BatchPutAssetPropertyErrorEntrySchema = t.Object(
  {
    entryId: t.Intersect([EntryIdSchema, t.Unknown()]),
    errors: t.Intersect([BatchPutAssetPropertyErrorsSchema, t.Unknown()]),
  },
  {
    description:
      'Contains error information for asset property value entries that are associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchPutAssetPropertyValue.html">BatchPutAssetPropertyValue</a> API.',
  },
)

export const BatchPutAssetPropertyErrorEntriesSchema = t.Array(
  BatchPutAssetPropertyErrorEntrySchema,
)

export const BatchPutAssetPropertyValueResponseSchema = t.Object({
  errorEntries: t.Intersect([BatchPutAssetPropertyErrorEntriesSchema, t.Unknown()]),
})

export const AssetPropertyValuesSchema = t.Array(AssetPropertyValueSchema)

export const PutAssetPropertyValueEntrySchema = t.Object(
  {
    entryId: t.Intersect([EntryIdSchema, t.Unknown()]),
    assetId: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    propertyId: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    propertyAlias: t.Optional(t.Intersect([AssetPropertyAliasSchema, t.Unknown()])),
    propertyValues: t.Intersect([AssetPropertyValuesSchema, t.Unknown()]),
  },
  {
    description:
      'Contains a list of value updates for an asset property in the list of asset entries consumed by the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchPutAssetPropertyValue.html">BatchPutAssetPropertyValue</a> API operation.',
  },
)

export const ARNSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 1600 })

export const CreateAccessPolicyResponseSchema = t.Object({
  accessPolicyId: t.Intersect([IDSchema, t.Unknown()]),
  accessPolicyArn: t.Intersect([ARNSchema, t.Unknown()]),
})

export const IdentityIdSchema = t.String({ pattern: '\\S+', minLength: 1, maxLength: 256 })

export const UserIdentitySchema = t.Object(
  { id: t.Intersect([IdentityIdSchema, t.Unknown()]) },
  { description: 'Contains information for a user identity in an access policy.' },
)

export const GroupIdentitySchema = t.Object(
  { id: t.Intersect([IdentityIdSchema, t.Unknown()]) },
  { description: 'Contains information for a group identity in an access policy.' },
)

export const IAMUserIdentitySchema = t.Object(
  { arn: t.Intersect([ARNSchema, t.Unknown()]) },
  { description: 'Contains information about an Identity and Access Management user.' },
)

export const IAMRoleIdentitySchema = t.Object(
  { arn: t.Intersect([ARNSchema, t.Unknown()]) },
  {
    description:
      'Contains information about an Identity and Access Management role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM roles</a> in the <i>IAM User Guide</i>.',
  },
)

export const PortalResourceSchema = t.Object(
  { id: t.Intersect([IDSchema, t.Unknown()]) },
  { description: 'Identifies an IoT SiteWise Monitor portal.' },
)

export const ProjectResourceSchema = t.Object(
  { id: t.Intersect([IDSchema, t.Unknown()]) },
  { description: 'Identifies a specific IoT SiteWise Monitor project.' },
)

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const AssetStateSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'FAILED'],
  { default: undefined },
)

export const ErrorCodeSchema = t.UnionEnum(['VALIDATION_ERROR', 'INTERNAL_FAILURE'], {
  default: undefined,
})

export const DetailedErrorCodeSchema = t.UnionEnum(
  ['INCOMPATIBLE_COMPUTE_LOCATION', 'INCOMPATIBLE_FORWARDING_CONFIGURATION'],
  { default: undefined },
)

export const DetailedErrorMessageSchema = t.String()

export const DetailedErrorSchema = t.Object(
  {
    code: t.Intersect([DetailedErrorCodeSchema, t.Unknown()]),
    message: t.Intersect([DetailedErrorMessageSchema, t.Unknown()]),
  },
  { description: 'Contains detailed error information. ' },
)

export const DetailedErrorsSchema = t.Array(DetailedErrorSchema)

export const ErrorDetailsSchema = t.Object(
  {
    code: t.Intersect([ErrorCodeSchema, t.Unknown()]),
    message: t.Intersect([ErrorMessageSchema, t.Unknown()]),
    details: t.Optional(t.Intersect([DetailedErrorsSchema, t.Unknown()])),
  },
  { description: 'Contains the details of an IoT SiteWise error.' },
)

export const AssetStatusSchema = t.Object(
  {
    state: t.Intersect([AssetStateSchema, t.Unknown()]),
    error: t.Optional(t.Intersect([ErrorDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the current status of an asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-and-model-states.html">Asset and model states</a> in the <i>IoT SiteWise User Guide</i>.',
  },
)

export const CreateAssetResponseSchema = t.Object({
  assetId: t.Intersect([IDSchema, t.Unknown()]),
  assetArn: t.Intersect([ARNSchema, t.Unknown()]),
  assetStatus: t.Intersect([AssetStatusSchema, t.Unknown()]),
})

export const AssetModelStateSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'UPDATING', 'PROPAGATING', 'DELETING', 'FAILED'],
  { default: undefined },
)

export const AssetModelStatusSchema = t.Object(
  {
    state: t.Intersect([AssetModelStateSchema, t.Unknown()]),
    error: t.Optional(t.Intersect([ErrorDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains current status information for an asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-and-model-states.html">Asset and model states</a> in the <i>IoT SiteWise User Guide</i>.',
  },
)

export const CreateAssetModelResponseSchema = t.Object({
  assetModelId: t.Intersect([IDSchema, t.Unknown()]),
  assetModelArn: t.Intersect([ARNSchema, t.Unknown()]),
  assetModelStatus: t.Intersect([AssetModelStatusSchema, t.Unknown()]),
})

export const NameSchema = t.String({
  pattern: '[^\\u0000-\\u001F\\u007F]+',
  minLength: 1,
  maxLength: 256,
})

export const PropertyDataTypeSchema = t.UnionEnum(
  ['STRING', 'INTEGER', 'DOUBLE', 'BOOLEAN', 'STRUCT'],
  { default: undefined },
)

export const PropertyUnitSchema = t.String({
  pattern: '[^\\u0000-\\u001F\\u007F]+',
  minLength: 1,
  maxLength: 256,
})

export const DefaultValueSchema = t.String({
  pattern: '[^\\u0000-\\u001F\\u007F]+',
  minLength: 1,
  maxLength: 1024,
})

export const AttributeSchema = t.Object(
  { defaultValue: t.Optional(t.Intersect([DefaultValueSchema, t.Unknown()])) },
  {
    description:
      'Contains an asset attribute property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#attributes">Attributes</a> in the <i>IoT SiteWise User Guide</i>.',
  },
)

export const ForwardingConfigStateSchema = t.UnionEnum(['DISABLED', 'ENABLED'], {
  default: undefined,
})

export const ForwardingConfigSchema = t.Object(
  { state: t.Intersect([ForwardingConfigStateSchema, t.Unknown()]) },
  { description: 'The forwarding configuration for a given property.' },
)

export const MeasurementProcessingConfigSchema = t.Object(
  { forwardingConfig: t.Intersect([ForwardingConfigSchema, t.Unknown()]) },
  {
    description:
      'The processing configuration for the given measurement property. You can configure measurements to be kept at the edge or forwarded to the Amazon Web Services Cloud. By default, measurements are forwarded to the cloud.',
  },
)

export const MeasurementSchema = t.Object(
  { processingConfig: t.Optional(t.Intersect([MeasurementProcessingConfigSchema, t.Unknown()])) },
  {
    description:
      'Contains an asset measurement property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#measurements">Measurements</a> in the <i>IoT SiteWise User Guide</i>.',
  },
)

export const ExpressionSchema = t.String({ minLength: 1, maxLength: 1024 })

export const VariableNameSchema = t.String({
  pattern: '^[a-z][a-z0-9_]*$',
  minLength: 1,
  maxLength: 64,
})

export const MacroSchema = t.String({
  pattern: '[^\\u0000-\\u001F\\u007F]+',
  minLength: 1,
  maxLength: 256,
})

export const VariableValueSchema = t.Object(
  {
    propertyId: t.Intersect([MacroSchema, t.Unknown()]),
    hierarchyId: t.Optional(t.Intersect([MacroSchema, t.Unknown()])),
  },
  { description: 'Identifies a property value used in an expression.' },
)

export const ExpressionVariableSchema = t.Object(
  {
    name: t.Intersect([VariableNameSchema, t.Unknown()]),
    value: t.Intersect([VariableValueSchema, t.Unknown()]),
  },
  { description: 'Contains expression variable information.' },
)

export const ExpressionVariablesSchema = t.Array(ExpressionVariableSchema)

export const ComputeLocationSchema = t.UnionEnum(['EDGE', 'CLOUD'], { default: undefined })

export const TransformProcessingConfigSchema = t.Object(
  {
    computeLocation: t.Intersect([ComputeLocationSchema, t.Unknown()]),
    forwardingConfig: t.Optional(ForwardingConfigSchema),
  },
  {
    description:
      'The processing configuration for the given transform property. You can configure transforms to be kept at the edge or forwarded to the Amazon Web Services Cloud. You can also configure transforms to be computed at the edge or in the cloud.',
  },
)

export const TransformSchema = t.Object(
  {
    expression: t.Intersect([ExpressionSchema, t.Unknown()]),
    variables: t.Intersect([ExpressionVariablesSchema, t.Unknown()]),
    processingConfig: t.Optional(t.Intersect([TransformProcessingConfigSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains an asset transform property. A transform is a one-to-one mapping of a property\'s data points from one form to another. For example, you can use a transform to convert a Celsius data stream to Fahrenheit by applying the transformation expression to each data point of the Celsius stream. A transform can only have a data type of <code>DOUBLE</code> and consume properties with data types of <code>INTEGER</code> or <code>DOUBLE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#transforms">Transforms</a> in the <i>IoT SiteWise User Guide</i>.</p>',
  },
)

export const IntervalSchema = t.String({ minLength: 2, maxLength: 23 })

export const OffsetSchema = t.String({ minLength: 2, maxLength: 25 })

export const TumblingWindowSchema = t.Object(
  {
    interval: t.Intersect([IntervalSchema, t.Unknown()]),
    offset: t.Optional(t.Intersect([OffsetSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains a tumbling window, which is a repeating fixed-sized, non-overlapping, and contiguous time window. You can use this window in metrics to aggregate data from properties and other assets.</p> <p>You can use <code>m</code>, <code>h</code>, <code>d</code>, and <code>w</code> when you specify an interval or offset. Note that <code>m</code> represents minutes, <code>h</code> represents hours, <code>d</code> represents days, and <code>w</code> represents weeks. You can also use <code>s</code> to represent seconds in <code>offset</code>.</p> <p>The <code>interval</code> and <code>offset</code> parameters support the <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 format</a>. For example, <code>PT5S</code> represents 5 seconds, <code>PT5M</code> represents 5 minutes, and <code>PT5H</code> represents 5 hours.</p>',
  },
)

export const MetricWindowSchema = t.Object(
  { tumbling: t.Optional(t.Intersect([TumblingWindowSchema, t.Unknown()])) },
  {
    description:
      'Contains a time interval window used for data aggregate computations (for example, average, sum, count, and so on).',
  },
)

export const MetricProcessingConfigSchema = t.Object(
  { computeLocation: t.Intersect([ComputeLocationSchema, t.Unknown()]) },
  {
    description:
      'The processing configuration for the given metric property. You can configure metrics to be computed at the edge or in the Amazon Web Services Cloud. By default, metrics are forwarded to the cloud.',
  },
)

export const MetricSchema = t.Object(
  {
    expression: t.Intersect([ExpressionSchema, t.Unknown()]),
    variables: t.Intersect([ExpressionVariablesSchema, t.Unknown()]),
    window: t.Intersect([MetricWindowSchema, t.Unknown()]),
    processingConfig: t.Optional(t.Intersect([MetricProcessingConfigSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains an asset metric property. With metrics, you can calculate aggregate functions, such as an average, maximum, or minimum, as specified through an expression. A metric maps several values to a single value (such as a sum).</p> <p>The maximum number of dependent/cascading variables used in any one metric calculation is 10. Therefore, a <i>root</i> metric can have up to 10 cascading metrics in its computational dependency tree. Additionally, a metric can only have a data type of <code>DOUBLE</code> and consume properties with data types of <code>INTEGER</code> or <code>DOUBLE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#metrics">Metrics</a> in the <i>IoT SiteWise User Guide</i>.</p>',
  },
)

export const PropertyTypeSchema = t.Object(
  {
    attribute: t.Optional(t.Intersect([AttributeSchema, t.Unknown()])),
    measurement: t.Optional(t.Intersect([MeasurementSchema, t.Unknown()])),
    transform: t.Optional(t.Intersect([TransformSchema, t.Unknown()])),
    metric: t.Optional(t.Intersect([MetricSchema, t.Unknown()])),
  },
  {
    description:
      'Contains a property type, which can be one of <code>attribute</code>, <code>measurement</code>, <code>metric</code>, or <code>transform</code>.',
  },
)

export const AssetModelPropertyDefinitionSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    dataType: t.Intersect([PropertyDataTypeSchema, t.Unknown()]),
    dataTypeSpec: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    unit: t.Optional(t.Intersect([PropertyUnitSchema, t.Unknown()])),
    type: t.Intersect([PropertyTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Contains an asset model property definition. This property definition is applied to all assets created from the asset model.',
  },
)

export const AssetModelHierarchyDefinitionSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    childAssetModelId: t.Intersect([IDSchema, t.Unknown()]),
  },
  {
    description:
      'Contains an asset model hierarchy used in asset model creation. An asset model hierarchy determines the kind (or type) of asset that can belong to a hierarchy.',
  },
)

export const DescriptionSchema = t.String({
  pattern: '[^\\u0000-\\u001F\\u007F]+',
  minLength: 1,
  maxLength: 2048,
})

export const AssetModelCompositeModelDefinitionSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    type: t.Intersect([NameSchema, t.Unknown()]),
    properties: t.Optional(t.Unknown()),
  },
  {
    description:
      'Contains a composite model definition in an asset model. This composite model definition is applied to all assets created from the asset model.',
  },
)

export const JobStatusSchema = t.UnionEnum(
  ['PENDING', 'CANCELLED', 'RUNNING', 'COMPLETED', 'FAILED', 'COMPLETED_WITH_FAILURES'],
  { default: undefined },
)

export const CreateBulkImportJobResponseSchema = t.Object({
  jobId: t.Intersect([IDSchema, t.Unknown()]),
  jobName: t.Intersect([NameSchema, t.Unknown()]),
  jobStatus: t.Intersect([JobStatusSchema, t.Unknown()]),
})

export const BucketSchema = t.String({ minLength: 3, maxLength: 63 })

export const StringSchema = t.String()

export const FileSchema = t.Object(
  {
    bucket: t.Intersect([BucketSchema, t.Unknown()]),
    key: t.Intersect([StringSchema, t.Unknown()]),
    versionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The file in Amazon S3 where your data is saved. ' },
)

export const ColumnNameSchema = t.UnionEnum(
  [
    'ALIAS',
    'ASSET_ID',
    'PROPERTY_ID',
    'DATA_TYPE',
    'TIMESTAMP_SECONDS',
    'TIMESTAMP_NANO_OFFSET',
    'QUALITY',
    'VALUE',
  ],
  { default: undefined },
)

export const ColumnNamesSchema = t.Array(ColumnNameSchema)

export const CsvSchema = t.Object(
  { columnNames: t.Optional(t.Intersect([ColumnNamesSchema, t.Unknown()])) },
  { description: 'A .csv file.' },
)

export const FileFormatSchema = t.Object(
  { csv: t.Optional(t.Intersect([CsvSchema, t.Unknown()])) },
  { description: 'The file format of the data.' },
)

export const CreateDashboardResponseSchema = t.Object({
  dashboardId: t.Intersect([IDSchema, t.Unknown()]),
  dashboardArn: t.Intersect([ARNSchema, t.Unknown()]),
})

export const CreateGatewayResponseSchema = t.Object({
  gatewayId: t.Intersect([IDSchema, t.Unknown()]),
  gatewayArn: t.Intersect([ARNSchema, t.Unknown()]),
})

export const GreengrassSchema = t.Object(
  { groupArn: t.Intersect([ARNSchema, t.Unknown()]) },
  {
    description:
      'Contains details for a gateway that runs on IoT Greengrass. To create a gateway that runs on IoT Greengrass, you must add the IoT SiteWise connector to a Greengrass group and deploy it. Your Greengrass group must also have permissions to upload data to IoT SiteWise. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/gateway-connector.html">Ingesting data using a gateway</a> in the <i>IoT SiteWise User Guide</i>.',
  },
)

export const CoreDeviceThingNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const GreengrassV2Schema = t.Object(
  { coreDeviceThingName: t.Intersect([CoreDeviceThingNameSchema, t.Unknown()]) },
  {
    description:
      'Contains details for a gateway that runs on IoT Greengrass V2. To create a gateway that runs on IoT Greengrass V2, you must deploy the IoT SiteWise Edge component to your gateway device. Your <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/device-service-role.html">Greengrass device role</a> must use the <code>AWSIoTSiteWiseEdgeAccess</code> policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/sw-gateways.html">Using IoT SiteWise at the edge</a> in the <i>IoT SiteWise User Guide</i>.',
  },
)

export const UrlSchema = t.String({
  pattern: '^(http|https)\\://\\S+',
  minLength: 1,
  maxLength: 256,
})

export const PortalStateSchema = t.UnionEnum(
  ['CREATING', 'UPDATING', 'DELETING', 'ACTIVE', 'FAILED'],
  { default: undefined },
)

export const MonitorErrorCodeSchema = t.UnionEnum(
  ['INTERNAL_FAILURE', 'VALIDATION_ERROR', 'LIMIT_EXCEEDED'],
  { default: undefined },
)

export const MonitorErrorMessageSchema = t.String()

export const MonitorErrorDetailsSchema = t.Object(
  {
    code: t.Optional(t.Intersect([MonitorErrorCodeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([MonitorErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Contains IoT SiteWise Monitor error details.' },
)

export const PortalStatusSchema = t.Object(
  {
    state: t.Intersect([PortalStateSchema, t.Unknown()]),
    error: t.Optional(t.Intersect([MonitorErrorDetailsSchema, t.Unknown()])),
  },
  { description: 'Contains information about the current status of a portal.' },
)

export const SSOApplicationIdSchema = t.String({ pattern: '^[!-~]*', minLength: 1, maxLength: 64 })

export const CreatePortalResponseSchema = t.Object({
  portalId: t.Intersect([IDSchema, t.Unknown()]),
  portalArn: t.Intersect([ARNSchema, t.Unknown()]),
  portalStartUrl: t.Intersect([UrlSchema, t.Unknown()]),
  portalStatus: t.Intersect([PortalStatusSchema, t.Unknown()]),
  ssoApplicationId: t.Intersect([SSOApplicationIdSchema, t.Unknown()]),
})

export const ImageFileDataSchema = t.String({ minLength: 1, maxLength: 1500000 })

export const ImageFileTypeSchema = t.Literal('PNG')

export const CreateProjectResponseSchema = t.Object({
  projectId: t.Intersect([IDSchema, t.Unknown()]),
  projectArn: t.Intersect([ARNSchema, t.Unknown()]),
})

export const DeleteAccessPolicyResponseSchema = t.Object({})

export const DeleteAssetResponseSchema = t.Object({
  assetStatus: t.Intersect([AssetStatusSchema, t.Unknown()]),
})

export const DeleteAssetModelResponseSchema = t.Object({
  assetModelStatus: t.Intersect([AssetModelStatusSchema, t.Unknown()]),
})

export const DeleteDashboardResponseSchema = t.Object({})

export const DeletePortalResponseSchema = t.Object({
  portalStatus: t.Intersect([PortalStatusSchema, t.Unknown()]),
})

export const DeleteProjectResponseSchema = t.Object({})

export const IdentitySchema = t.Object(
  {
    user: t.Optional(t.Intersect([UserIdentitySchema, t.Unknown()])),
    group: t.Optional(t.Intersect([GroupIdentitySchema, t.Unknown()])),
    iamUser: t.Optional(t.Intersect([IAMUserIdentitySchema, t.Unknown()])),
    iamRole: t.Optional(t.Intersect([IAMRoleIdentitySchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
  },
)

export const ResourceSchema = t.Object(
  {
    portal: t.Optional(t.Intersect([PortalResourceSchema, t.Unknown()])),
    project: t.Optional(t.Intersect([ProjectResourceSchema, t.Unknown()])),
  },
  { description: 'Contains an IoT SiteWise Monitor resource ID for a portal or project.' },
)

export const PermissionSchema = t.UnionEnum(['ADMINISTRATOR', 'VIEWER'], { default: undefined })

export const DescribeAccessPolicyResponseSchema = t.Object({
  accessPolicyId: t.Intersect([IDSchema, t.Unknown()]),
  accessPolicyArn: t.Intersect([ARNSchema, t.Unknown()]),
  accessPolicyIdentity: t.Intersect([IdentitySchema, t.Unknown()]),
  accessPolicyResource: t.Intersect([ResourceSchema, t.Unknown()]),
  accessPolicyPermission: t.Intersect([PermissionSchema, t.Unknown()]),
  accessPolicyCreationDate: t.Intersect([TimestampSchema, t.Unknown()]),
  accessPolicyLastUpdateDate: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const PropertyAliasSchema = t.String({ pattern: '[^\\u0000-\\u001F\\u007F]+', minLength: 1 })

export const PropertyNotificationTopicSchema = t.String()

export const PropertyNotificationStateSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const PropertyNotificationSchema = t.Object(
  {
    topic: t.Intersect([PropertyNotificationTopicSchema, t.Unknown()]),
    state: t.Intersect([PropertyNotificationStateSchema, t.Unknown()]),
  },
  {
    description:
      'Contains asset property value notification information. When the notification state is enabled, IoT SiteWise publishes property value updates to a unique MQTT topic. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/interact-with-other-services.html">Interacting with other services</a> in the <i>IoT SiteWise User Guide</i>.',
  },
)

export const AssetPropertySchema = t.Object(
  {
    id: t.Intersect([IDSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    alias: t.Optional(t.Intersect([PropertyAliasSchema, t.Unknown()])),
    notification: t.Optional(t.Intersect([PropertyNotificationSchema, t.Unknown()])),
    dataType: t.Intersect([PropertyDataTypeSchema, t.Unknown()]),
    dataTypeSpec: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    unit: t.Optional(t.Intersect([PropertyUnitSchema, t.Unknown()])),
  },
  { description: 'Contains asset property information.' },
)

export const AssetPropertiesSchema = t.Array(AssetPropertySchema)

export const AssetHierarchySchema = t.Object(
  {
    id: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    name: t.Intersect([NameSchema, t.Unknown()]),
  },
  { description: "Describes an asset hierarchy that contains a hierarchy's name and ID." },
)

export const AssetHierarchiesSchema = t.Array(AssetHierarchySchema)

export const AssetCompositeModelSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    type: t.Intersect([NameSchema, t.Unknown()]),
    properties: t.Unknown(),
    id: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
  },
  {
    description:
      "Contains information about a composite model in an asset. This object contains the asset's properties that you define in the composite model.",
  },
)

export const AssetCompositeModelsSchema = t.Array(AssetCompositeModelSchema)

export const DescribeAssetResponseSchema = t.Object({
  assetId: t.Intersect([IDSchema, t.Unknown()]),
  assetArn: t.Intersect([ARNSchema, t.Unknown()]),
  assetName: t.Intersect([NameSchema, t.Unknown()]),
  assetModelId: t.Intersect([IDSchema, t.Unknown()]),
  assetProperties: t.Intersect([AssetPropertiesSchema, t.Unknown()]),
  assetHierarchies: t.Intersect([AssetHierarchiesSchema, t.Unknown()]),
  assetCompositeModels: t.Optional(t.Intersect([AssetCompositeModelsSchema, t.Unknown()])),
  assetCreationDate: t.Intersect([TimestampSchema, t.Unknown()]),
  assetLastUpdateDate: t.Intersect([TimestampSchema, t.Unknown()]),
  assetStatus: t.Intersect([AssetStatusSchema, t.Unknown()]),
  assetDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
})

export const AssetModelPropertySchema = t.Object(
  {
    id: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    name: t.Intersect([NameSchema, t.Unknown()]),
    dataType: t.Intersect([PropertyDataTypeSchema, t.Unknown()]),
    dataTypeSpec: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    unit: t.Optional(t.Intersect([PropertyUnitSchema, t.Unknown()])),
    type: t.Intersect([PropertyTypeSchema, t.Unknown()]),
  },
  { description: 'Contains information about an asset model property.' },
)

export const AssetModelPropertiesSchema = t.Array(AssetModelPropertySchema)

export const AssetModelHierarchySchema = t.Object(
  {
    id: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    name: t.Intersect([NameSchema, t.Unknown()]),
    childAssetModelId: t.Intersect([IDSchema, t.Unknown()]),
  },
  {
    description:
      "Describes an asset hierarchy that contains a hierarchy's name, ID, and child asset model ID that specifies the type of asset that can be in this hierarchy.",
  },
)

export const AssetModelHierarchiesSchema = t.Array(AssetModelHierarchySchema)

export const AssetModelCompositeModelSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    type: t.Intersect([NameSchema, t.Unknown()]),
    properties: t.Optional(t.Unknown()),
    id: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a composite model in an asset model. This object contains the asset property definitions that you define in the composite model.',
  },
)

export const AssetModelCompositeModelsSchema = t.Array(AssetModelCompositeModelSchema)

export const DescribeAssetModelResponseSchema = t.Object({
  assetModelId: t.Intersect([IDSchema, t.Unknown()]),
  assetModelArn: t.Intersect([ARNSchema, t.Unknown()]),
  assetModelName: t.Intersect([NameSchema, t.Unknown()]),
  assetModelDescription: t.Intersect([DescriptionSchema, t.Unknown()]),
  assetModelProperties: t.Intersect([AssetModelPropertiesSchema, t.Unknown()]),
  assetModelHierarchies: t.Intersect([AssetModelHierarchiesSchema, t.Unknown()]),
  assetModelCompositeModels: t.Optional(
    t.Intersect([AssetModelCompositeModelsSchema, t.Unknown()]),
  ),
  assetModelCreationDate: t.Intersect([TimestampSchema, t.Unknown()]),
  assetModelLastUpdateDate: t.Intersect([TimestampSchema, t.Unknown()]),
  assetModelStatus: t.Intersect([AssetModelStatusSchema, t.Unknown()]),
})

export const PropertySchema = t.Object(
  {
    id: t.Intersect([IDSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    alias: t.Optional(t.Intersect([PropertyAliasSchema, t.Unknown()])),
    notification: t.Optional(t.Intersect([PropertyNotificationSchema, t.Unknown()])),
    dataType: t.Intersect([PropertyDataTypeSchema, t.Unknown()]),
    unit: t.Optional(t.Intersect([PropertyUnitSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([PropertyTypeSchema, t.Unknown()])),
  },
  { description: 'Contains asset property information.' },
)

export const CompositeModelPropertySchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    type: t.Intersect([NameSchema, t.Unknown()]),
    assetProperty: PropertySchema,
    id: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
  },
  { description: 'Contains information about a composite model property on an asset.' },
)

export const DescribeAssetPropertyResponseSchema = t.Object({
  assetId: t.Intersect([IDSchema, t.Unknown()]),
  assetName: t.Intersect([NameSchema, t.Unknown()]),
  assetModelId: t.Intersect([IDSchema, t.Unknown()]),
  assetProperty: t.Optional(t.Intersect([PropertySchema, t.Unknown()])),
  compositeModel: t.Optional(t.Intersect([CompositeModelPropertySchema, t.Unknown()])),
})

export const FilesSchema = t.Array(FileSchema)

export const ErrorReportLocationSchema = t.Object(
  {
    bucket: t.Intersect([BucketSchema, t.Unknown()]),
    prefix: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'The Amazon S3 destination where errors associated with the job creation request are saved.',
  },
)

export const JobConfigurationSchema = t.Object(
  { fileFormat: t.Intersect([FileFormatSchema, t.Unknown()]) },
  {
    description:
      'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
  },
)

export const DescribeBulkImportJobResponseSchema = t.Object({
  jobId: t.Intersect([IDSchema, t.Unknown()]),
  jobName: t.Intersect([NameSchema, t.Unknown()]),
  jobStatus: t.Intersect([JobStatusSchema, t.Unknown()]),
  jobRoleArn: t.Intersect([ARNSchema, t.Unknown()]),
  files: t.Intersect([FilesSchema, t.Unknown()]),
  errorReportLocation: t.Intersect([ErrorReportLocationSchema, t.Unknown()]),
  jobConfiguration: t.Intersect([JobConfigurationSchema, t.Unknown()]),
  jobCreationDate: t.Intersect([TimestampSchema, t.Unknown()]),
  jobLastUpdateDate: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const DashboardDefinitionSchema = t.String({
  pattern: '.+',
  minLength: 0,
  maxLength: 204800,
})

export const DescribeDashboardResponseSchema = t.Object({
  dashboardId: t.Intersect([IDSchema, t.Unknown()]),
  dashboardArn: t.Intersect([ARNSchema, t.Unknown()]),
  dashboardName: t.Intersect([NameSchema, t.Unknown()]),
  projectId: t.Intersect([IDSchema, t.Unknown()]),
  dashboardDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  dashboardDefinition: t.Intersect([DashboardDefinitionSchema, t.Unknown()]),
  dashboardCreationDate: t.Intersect([TimestampSchema, t.Unknown()]),
  dashboardLastUpdateDate: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const EncryptionTypeSchema = t.UnionEnum(
  ['SITEWISE_DEFAULT_ENCRYPTION', 'KMS_BASED_ENCRYPTION'],
  { default: undefined },
)

export const ConfigurationStateSchema = t.UnionEnum(
  ['ACTIVE', 'UPDATE_IN_PROGRESS', 'UPDATE_FAILED'],
  { default: undefined },
)

export const ConfigurationErrorDetailsSchema = t.Object(
  {
    code: t.Intersect([ErrorCodeSchema, t.Unknown()]),
    message: t.Intersect([ErrorMessageSchema, t.Unknown()]),
  },
  { description: 'Contains the details of an IoT SiteWise configuration error.' },
)

export const ConfigurationStatusSchema = t.Object(
  {
    state: t.Intersect([ConfigurationStateSchema, t.Unknown()]),
    error: t.Optional(t.Intersect([ConfigurationErrorDetailsSchema, t.Unknown()])),
  },
  { description: 'Contains current status information for the configuration.' },
)

export const DescribeDefaultEncryptionConfigurationResponseSchema = t.Object({
  encryptionType: t.Intersect([EncryptionTypeSchema, t.Unknown()]),
  kmsKeyArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  configurationStatus: t.Intersect([ConfigurationStatusSchema, t.Unknown()]),
})

export const GatewayPlatformSchema = t.Object(
  {
    greengrass: t.Optional(t.Intersect([GreengrassSchema, t.Unknown()])),
    greengrassV2: t.Optional(t.Intersect([GreengrassV2Schema, t.Unknown()])),
  },
  { description: "Contains a gateway's platform information." },
)

export const CapabilityNamespaceSchema = t.String({
  pattern: '^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$',
  minLength: 1,
  maxLength: 512,
})

export const CapabilitySyncStatusSchema = t.UnionEnum(
  ['IN_SYNC', 'OUT_OF_SYNC', 'SYNC_FAILED', 'UNKNOWN'],
  { default: undefined },
)

export const GatewayCapabilitySummarySchema = t.Object(
  {
    capabilityNamespace: t.Intersect([CapabilityNamespaceSchema, t.Unknown()]),
    capabilitySyncStatus: t.Intersect([CapabilitySyncStatusSchema, t.Unknown()]),
  },
  { description: 'Contains a summary of a gateway capability configuration.' },
)

export const GatewayCapabilitySummariesSchema = t.Array(GatewayCapabilitySummarySchema)

export const DescribeGatewayResponseSchema = t.Object({
  gatewayId: t.Intersect([IDSchema, t.Unknown()]),
  gatewayName: t.Intersect([NameSchema, t.Unknown()]),
  gatewayArn: t.Intersect([ARNSchema, t.Unknown()]),
  gatewayPlatform: t.Optional(t.Intersect([GatewayPlatformSchema, t.Unknown()])),
  gatewayCapabilitySummaries: t.Intersect([GatewayCapabilitySummariesSchema, t.Unknown()]),
  creationDate: t.Intersect([TimestampSchema, t.Unknown()]),
  lastUpdateDate: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const CapabilityConfigurationSchema = t.String({ minLength: 1, maxLength: 104857600 })

export const DescribeGatewayCapabilityConfigurationResponseSchema = t.Object({
  gatewayId: t.Intersect([IDSchema, t.Unknown()]),
  capabilityNamespace: t.Intersect([CapabilityNamespaceSchema, t.Unknown()]),
  capabilityConfiguration: t.Intersect([CapabilityConfigurationSchema, t.Unknown()]),
  capabilitySyncStatus: t.Intersect([CapabilitySyncStatusSchema, t.Unknown()]),
})

export const LoggingLevelSchema = t.UnionEnum(['ERROR', 'INFO', 'OFF'], { default: undefined })

export const LoggingOptionsSchema = t.Object(
  { level: t.Intersect([LoggingLevelSchema, t.Unknown()]) },
  { description: 'Contains logging options.' },
)

export const DescribeLoggingOptionsResponseSchema = t.Object({
  loggingOptions: t.Intersect([LoggingOptionsSchema, t.Unknown()]),
})

export const PortalClientIdSchema = t.String({ pattern: '^[!-~]*', minLength: 1, maxLength: 256 })

export const EmailSchema = t.String({ pattern: '[^@]+@[^@]+', minLength: 1, maxLength: 255 })

export const ImageLocationSchema = t.Object(
  { id: t.Intersect([IDSchema, t.Unknown()]), url: t.Intersect([UrlSchema, t.Unknown()]) },
  { description: 'Contains an image that is uploaded to IoT SiteWise and available at a URL.' },
)

export const AuthModeSchema = t.UnionEnum(['IAM', 'SSO'], { default: undefined })

export const AlarmsSchema = t.Object(
  {
    alarmRoleArn: t.Intersect([ARNSchema, t.Unknown()]),
    notificationLambdaArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
  },
)

export const DescribePortalResponseSchema = t.Object({
  portalId: t.Intersect([IDSchema, t.Unknown()]),
  portalArn: t.Intersect([ARNSchema, t.Unknown()]),
  portalName: t.Intersect([NameSchema, t.Unknown()]),
  portalDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  portalClientId: t.Intersect([PortalClientIdSchema, t.Unknown()]),
  portalStartUrl: t.Intersect([UrlSchema, t.Unknown()]),
  portalContactEmail: t.Intersect([EmailSchema, t.Unknown()]),
  portalStatus: t.Intersect([PortalStatusSchema, t.Unknown()]),
  portalCreationDate: t.Intersect([TimestampSchema, t.Unknown()]),
  portalLastUpdateDate: t.Intersect([TimestampSchema, t.Unknown()]),
  portalLogoImageLocation: t.Optional(t.Intersect([ImageLocationSchema, t.Unknown()])),
  roleArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  portalAuthMode: t.Optional(t.Intersect([AuthModeSchema, t.Unknown()])),
  notificationSenderEmail: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
  alarms: t.Optional(t.Intersect([AlarmsSchema, t.Unknown()])),
})

export const DescribeProjectResponseSchema = t.Object({
  projectId: t.Intersect([IDSchema, t.Unknown()]),
  projectArn: t.Intersect([ARNSchema, t.Unknown()]),
  projectName: t.Intersect([NameSchema, t.Unknown()]),
  portalId: t.Intersect([IDSchema, t.Unknown()]),
  projectDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  projectCreationDate: t.Intersect([TimestampSchema, t.Unknown()]),
  projectLastUpdateDate: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const StorageTypeSchema = t.UnionEnum(['SITEWISE_DEFAULT_STORAGE', 'MULTI_LAYER_STORAGE'], {
  default: undefined,
})

export const CustomerManagedS3StorageSchema = t.Object(
  {
    s3ResourceArn: t.Intersect([ARNSchema, t.Unknown()]),
    roleArn: t.Intersect([ARNSchema, t.Unknown()]),
  },
  { description: 'Contains information about a customer managed Amazon S3 bucket.' },
)

export const MultiLayerStorageSchema = t.Object(
  { customerManagedS3Storage: t.Intersect([CustomerManagedS3StorageSchema, t.Unknown()]) },
  { description: 'Contains information about the storage destination.' },
)

export const DisassociatedDataStorageStateSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const NumberOfDaysSchema = t.Integer({ minimum: 30, maximum: 9007199254740991 })

export const UnlimitedSchema = t.Boolean()

export const RetentionPeriodSchema = t.Object(
  {
    numberOfDays: t.Optional(t.Intersect([NumberOfDaysSchema, t.Unknown()])),
    unlimited: t.Optional(t.Intersect([UnlimitedSchema, t.Unknown()])),
  },
  {
    description:
      'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
  },
)

export const DescribeStorageConfigurationResponseSchema = t.Object({
  storageType: t.Intersect([StorageTypeSchema, t.Unknown()]),
  multiLayerStorage: t.Optional(t.Intersect([MultiLayerStorageSchema, t.Unknown()])),
  disassociatedDataStorage: t.Optional(
    t.Intersect([DisassociatedDataStorageStateSchema, t.Unknown()]),
  ),
  retentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
  configurationStatus: ConfigurationStatusSchema,
  lastUpdateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const TimeSeriesIdSchema = t.String({ minLength: 36, maxLength: 73 })

export const DescribeTimeSeriesResponseSchema = t.Object({
  assetId: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
  propertyId: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
  alias: t.Optional(t.Intersect([PropertyAliasSchema, t.Unknown()])),
  timeSeriesId: t.Intersect([TimeSeriesIdSchema, t.Unknown()]),
  dataType: t.Intersect([PropertyDataTypeSchema, t.Unknown()]),
  dataTypeSpec: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  timeSeriesCreationDate: t.Intersect([TimestampSchema, t.Unknown()]),
  timeSeriesLastUpdateDate: t.Intersect([TimestampSchema, t.Unknown()]),
  timeSeriesArn: t.Intersect([ARNSchema, t.Unknown()]),
})

export const GetAssetPropertyAggregatesResponseSchema = t.Object({
  aggregatedValues: t.Intersect([AggregatedValuesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetAssetPropertyValueResponseSchema = t.Object({
  propertyValue: t.Optional(t.Intersect([AssetPropertyValueSchema, t.Unknown()])),
})

export const GetAssetPropertyValueHistoryResponseSchema = t.Object({
  assetPropertyValueHistory: t.Intersect([AssetPropertyValueHistorySchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const InterpolatedAssetPropertyValueSchema = t.Object(
  { timestamp: TimeInNanosSchema, value: VariantSchema },
  { description: 'Contains information about an interpolated asset property value.' },
)

export const InterpolatedAssetPropertyValuesSchema = t.Array(InterpolatedAssetPropertyValueSchema)

export const GetInterpolatedAssetPropertyValuesResponseSchema = t.Object({
  interpolatedAssetPropertyValues: t.Intersect([
    InterpolatedAssetPropertyValuesSchema,
    t.Unknown(),
  ]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AccessPolicySummarySchema = t.Object(
  {
    id: t.Intersect([IDSchema, t.Unknown()]),
    identity: t.Intersect([IdentitySchema, t.Unknown()]),
    resource: t.Intersect([ResourceSchema, t.Unknown()]),
    permission: t.Intersect([PermissionSchema, t.Unknown()]),
    creationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      "Contains an access policy that defines an identity's access to an IoT SiteWise Monitor resource.",
  },
)

export const AccessPolicySummariesSchema = t.Array(AccessPolicySummarySchema)

export const ListAccessPoliciesResponseSchema = t.Object({
  accessPolicySummaries: t.Intersect([AccessPolicySummariesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AssetModelPropertySummarySchema = t.Object(
  {
    id: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    name: t.Intersect([NameSchema, t.Unknown()]),
    dataType: t.Intersect([PropertyDataTypeSchema, t.Unknown()]),
    dataTypeSpec: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    unit: t.Optional(t.Intersect([PropertyUnitSchema, t.Unknown()])),
    type: PropertyTypeSchema,
    assetModelCompositeModelId: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
  },
  { description: 'Contains a summary of a property associated with a model.' },
)

export const AssetModelPropertySummariesSchema = t.Array(AssetModelPropertySummarySchema)

export const ListAssetModelPropertiesResponseSchema = t.Object({
  assetModelPropertySummaries: t.Intersect([AssetModelPropertySummariesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AssetModelSummarySchema = t.Object(
  {
    id: t.Intersect([IDSchema, t.Unknown()]),
    arn: t.Intersect([ARNSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Intersect([DescriptionSchema, t.Unknown()]),
    creationDate: t.Intersect([TimestampSchema, t.Unknown()]),
    lastUpdateDate: t.Intersect([TimestampSchema, t.Unknown()]),
    status: t.Intersect([AssetModelStatusSchema, t.Unknown()]),
  },
  { description: 'Contains a summary of an asset model.' },
)

export const AssetModelSummariesSchema = t.Array(AssetModelSummarySchema)

export const ListAssetModelsResponseSchema = t.Object({
  assetModelSummaries: t.Intersect([AssetModelSummariesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AssetPropertySummarySchema = t.Object(
  {
    id: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    alias: t.Optional(t.Intersect([PropertyAliasSchema, t.Unknown()])),
    unit: t.Optional(t.Intersect([PropertyUnitSchema, t.Unknown()])),
    notification: t.Optional(PropertyNotificationSchema),
    assetCompositeModelId: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
  },
  { description: 'Contains a summary of a property associated with an asset.' },
)

export const AssetPropertySummariesSchema = t.Array(AssetPropertySummarySchema)

export const ListAssetPropertiesResponseSchema = t.Object({
  assetPropertySummaries: t.Intersect([AssetPropertySummariesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AssetHierarchyInfoSchema = t.Object(
  {
    parentAssetId: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    childAssetId: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a parent asset and a child asset that are related through an asset hierarchy.',
  },
)

export const AssetRelationshipTypeSchema = t.Literal('HIERARCHY')

export const AssetRelationshipSummarySchema = t.Object(
  {
    hierarchyInfo: t.Optional(t.Intersect([AssetHierarchyInfoSchema, t.Unknown()])),
    relationshipType: t.Intersect([AssetRelationshipTypeSchema, t.Unknown()]),
  },
  { description: 'Contains information about assets that are related to one another.' },
)

export const AssetRelationshipSummariesSchema = t.Array(AssetRelationshipSummarySchema)

export const ListAssetRelationshipsResponseSchema = t.Object({
  assetRelationshipSummaries: t.Intersect([AssetRelationshipSummariesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AssetSummarySchema = t.Object(
  {
    id: t.Intersect([IDSchema, t.Unknown()]),
    arn: t.Intersect([ARNSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    assetModelId: t.Intersect([IDSchema, t.Unknown()]),
    creationDate: t.Intersect([TimestampSchema, t.Unknown()]),
    lastUpdateDate: t.Intersect([TimestampSchema, t.Unknown()]),
    status: t.Intersect([AssetStatusSchema, t.Unknown()]),
    hierarchies: t.Intersect([AssetHierarchiesSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { description: 'Contains a summary of an asset.' },
)

export const AssetSummariesSchema = t.Array(AssetSummarySchema)

export const ListAssetsResponseSchema = t.Object({
  assetSummaries: t.Intersect([AssetSummariesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AssociatedAssetsSummarySchema = t.Object(
  {
    id: t.Intersect([IDSchema, t.Unknown()]),
    arn: t.Intersect([ARNSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    assetModelId: t.Intersect([IDSchema, t.Unknown()]),
    creationDate: t.Intersect([TimestampSchema, t.Unknown()]),
    lastUpdateDate: t.Intersect([TimestampSchema, t.Unknown()]),
    status: t.Intersect([AssetStatusSchema, t.Unknown()]),
    hierarchies: t.Intersect([AssetHierarchiesSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { description: 'Contains a summary of an associated asset.' },
)

export const AssociatedAssetsSummariesSchema = t.Array(AssociatedAssetsSummarySchema)

export const ListAssociatedAssetsResponseSchema = t.Object({
  assetSummaries: t.Intersect([AssociatedAssetsSummariesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const JobSummarySchema = t.Object(
  {
    id: t.Intersect([IDSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    status: t.Intersect([JobStatusSchema, t.Unknown()]),
  },
  { description: 'Contains a job summary information.' },
)

export const JobSummariesSchema = t.Array(JobSummarySchema)

export const ListBulkImportJobsResponseSchema = t.Object({
  jobSummaries: t.Intersect([JobSummariesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DashboardSummarySchema = t.Object(
  {
    id: t.Intersect([IDSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains a dashboard summary.' },
)

export const DashboardSummariesSchema = t.Array(DashboardSummarySchema)

export const ListDashboardsResponseSchema = t.Object({
  dashboardSummaries: t.Intersect([DashboardSummariesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GatewaySummarySchema = t.Object(
  {
    gatewayId: t.Intersect([IDSchema, t.Unknown()]),
    gatewayName: t.Intersect([NameSchema, t.Unknown()]),
    gatewayPlatform: t.Optional(GatewayPlatformSchema),
    gatewayCapabilitySummaries: t.Optional(
      t.Intersect([GatewayCapabilitySummariesSchema, t.Unknown()]),
    ),
    creationDate: t.Intersect([TimestampSchema, t.Unknown()]),
    lastUpdateDate: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Contains a summary of a gateway.' },
)

export const GatewaySummariesSchema = t.Array(GatewaySummarySchema)

export const ListGatewaysResponseSchema = t.Object({
  gatewaySummaries: t.Intersect([GatewaySummariesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PortalSummarySchema = t.Object(
  {
    id: t.Intersect([IDSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    startUrl: t.Intersect([UrlSchema, t.Unknown()]),
    creationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    status: PortalStatusSchema,
  },
  { description: 'Contains a portal summary.' },
)

export const PortalSummariesSchema = t.Array(PortalSummarySchema)

export const ListPortalsResponseSchema = t.Object({
  portalSummaries: t.Optional(t.Intersect([PortalSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AssetIDsSchema = t.Array(IDSchema)

export const ListProjectAssetsResponseSchema = t.Object({
  assetIds: t.Intersect([AssetIDsSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ProjectSummarySchema = t.Object(
  {
    id: t.Intersect([IDSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains project summary information.' },
)

export const ProjectSummariesSchema = t.Array(ProjectSummarySchema)

export const ListProjectsResponseSchema = t.Object({
  projectSummaries: t.Intersect([ProjectSummariesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const UnauthorizedExceptionSchema = t.Unknown()

export const TimeSeriesSummarySchema = t.Object(
  {
    assetId: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    propertyId: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    alias: t.Optional(t.Intersect([PropertyAliasSchema, t.Unknown()])),
    timeSeriesId: t.Intersect([TimeSeriesIdSchema, t.Unknown()]),
    dataType: t.Intersect([PropertyDataTypeSchema, t.Unknown()]),
    dataTypeSpec: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    timeSeriesCreationDate: t.Intersect([TimestampSchema, t.Unknown()]),
    timeSeriesLastUpdateDate: t.Intersect([TimestampSchema, t.Unknown()]),
    timeSeriesArn: t.Intersect([ARNSchema, t.Unknown()]),
  },
  { description: 'Contains a summary of a time series (data stream).' },
)

export const TimeSeriesSummariesSchema = t.Array(TimeSeriesSummarySchema)

export const ListTimeSeriesResponseSchema = t.Object({
  TimeSeriesSummaries: t.Intersect([TimeSeriesSummariesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PutDefaultEncryptionConfigurationResponseSchema = t.Object({
  encryptionType: t.Intersect([EncryptionTypeSchema, t.Unknown()]),
  kmsKeyArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  configurationStatus: t.Intersect([ConfigurationStatusSchema, t.Unknown()]),
})

export const PutLoggingOptionsResponseSchema = t.Object({})

export const PutStorageConfigurationResponseSchema = t.Object({
  storageType: t.Intersect([StorageTypeSchema, t.Unknown()]),
  multiLayerStorage: t.Optional(t.Intersect([MultiLayerStorageSchema, t.Unknown()])),
  disassociatedDataStorage: t.Optional(
    t.Intersect([DisassociatedDataStorageStateSchema, t.Unknown()]),
  ),
  retentionPeriod: t.Optional(RetentionPeriodSchema),
  configurationStatus: ConfigurationStatusSchema,
})

export const TagResourceResponseSchema = t.Object({})

export const TooManyTagsExceptionSchema = t.Unknown()

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const UpdateAccessPolicyResponseSchema = t.Object({})

export const UpdateAssetResponseSchema = t.Object({
  assetStatus: t.Intersect([AssetStatusSchema, t.Unknown()]),
})

export const UpdateAssetModelResponseSchema = t.Object({
  assetModelStatus: t.Intersect([AssetModelStatusSchema, t.Unknown()]),
})

export const UpdateDashboardResponseSchema = t.Object({})

export const UpdateGatewayCapabilityConfigurationResponseSchema = t.Object({
  capabilityNamespace: t.Intersect([CapabilityNamespaceSchema, t.Unknown()]),
  capabilitySyncStatus: t.Intersect([CapabilitySyncStatusSchema, t.Unknown()]),
})

export const UpdatePortalResponseSchema = t.Object({
  portalStatus: t.Intersect([PortalStatusSchema, t.Unknown()]),
})

export const ImageFileSchema = t.Object(
  {
    data: t.Intersect([ImageFileDataSchema, t.Unknown()]),
    type: t.Intersect([ImageFileTypeSchema, t.Unknown()]),
  },
  { description: 'Contains an image file.' },
)

export const UpdateProjectResponseSchema = t.Object({})

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 1011 })

export const AssetModelCompositeModelDefinitionsSchema = t.Array(
  AssetModelCompositeModelDefinitionSchema,
)

export const AssetModelHierarchyDefinitionsSchema = t.Array(AssetModelHierarchyDefinitionSchema)

export const AssetModelPropertyDefinitionsSchema = t.Array(AssetModelPropertyDefinitionSchema)

export const ClientTokenSchema = t.String({ pattern: '\\S{36,64}', minLength: 36, maxLength: 64 })

export const AssociateAssetsRequestSchema = t.Object(
  {
    hierarchyId: t.Intersect([IDSchema, t.Unknown()]),
    childAssetId: t.Intersect([IDSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'AssociateAssetsRequest' },
)

export const AssociateTimeSeriesToAssetPropertyRequestSchema = t.Object(
  { clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])) },
  { title: 'AssociateTimeSeriesToAssetPropertyRequest' },
)

export const IDsSchema = t.Array(IDSchema, { minItems: 1, maxItems: 100 })

export const BatchAssociateProjectAssetsRequestSchema = t.Object(
  {
    assetIds: t.Intersect([IDsSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'BatchAssociateProjectAssetsRequest' },
)

export const BatchDisassociateProjectAssetsRequestSchema = t.Object(
  {
    assetIds: t.Intersect([IDsSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'BatchDisassociateProjectAssetsRequest' },
)

export const BatchGetAssetPropertyAggregatesEntriesSchema = t.Array(
  BatchGetAssetPropertyAggregatesEntrySchema,
)

export const BatchGetAssetPropertyAggregatesMaxResultsSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const BatchGetAssetPropertyAggregatesRequestSchema = t.Object(
  {
    entries: t.Intersect([BatchGetAssetPropertyAggregatesEntriesSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(
      t.Intersect([BatchGetAssetPropertyAggregatesMaxResultsSchema, t.Unknown()]),
    ),
  },
  { title: 'BatchGetAssetPropertyAggregatesRequest' },
)

export const BatchGetAssetPropertyValueEntriesSchema = t.Array(
  BatchGetAssetPropertyValueEntrySchema,
)

export const BatchGetAssetPropertyValueHistoryEntriesSchema = t.Array(
  BatchGetAssetPropertyValueHistoryEntrySchema,
)

export const BatchGetAssetPropertyValueHistoryMaxResultsSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const BatchGetAssetPropertyValueHistoryRequestSchema = t.Object(
  {
    entries: t.Intersect([BatchGetAssetPropertyValueHistoryEntriesSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(
      t.Intersect([BatchGetAssetPropertyValueHistoryMaxResultsSchema, t.Unknown()]),
    ),
  },
  { title: 'BatchGetAssetPropertyValueHistoryRequest' },
)

export const BatchGetAssetPropertyValueRequestSchema = t.Object(
  {
    entries: t.Intersect([BatchGetAssetPropertyValueEntriesSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'BatchGetAssetPropertyValueRequest' },
)

export const PutAssetPropertyValueEntriesSchema = t.Array(PutAssetPropertyValueEntrySchema)

export const BatchPutAssetPropertyValueRequestSchema = t.Object(
  { entries: t.Intersect([PutAssetPropertyValueEntriesSchema, t.Unknown()]) },
  { title: 'BatchPutAssetPropertyValueRequest' },
)

export const CreateAccessPolicyRequestSchema = t.Object(
  {
    accessPolicyIdentity: t.Intersect([IdentitySchema, t.Unknown()]),
    accessPolicyResource: t.Intersect([ResourceSchema, t.Unknown()]),
    accessPolicyPermission: t.Intersect([PermissionSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateAccessPolicyRequest' },
)

export const CreateAssetModelRequestSchema = t.Object(
  {
    assetModelName: t.Intersect([NameSchema, t.Unknown()]),
    assetModelDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    assetModelProperties: t.Optional(
      t.Intersect([AssetModelPropertyDefinitionsSchema, t.Unknown()]),
    ),
    assetModelHierarchies: t.Optional(
      t.Intersect([AssetModelHierarchyDefinitionsSchema, t.Unknown()]),
    ),
    assetModelCompositeModels: t.Optional(
      t.Intersect([AssetModelCompositeModelDefinitionsSchema, t.Unknown()]),
    ),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateAssetModelRequest' },
)

export const CreateAssetRequestSchema = t.Object(
  {
    assetName: t.Intersect([NameSchema, t.Unknown()]),
    assetModelId: t.Intersect([IDSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    assetDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { title: 'CreateAssetRequest' },
)

export const CreateBulkImportJobRequestSchema = t.Object(
  {
    jobName: t.Intersect([NameSchema, t.Unknown()]),
    jobRoleArn: t.Intersect([ARNSchema, t.Unknown()]),
    files: t.Intersect([FilesSchema, t.Unknown()]),
    errorReportLocation: t.Intersect([ErrorReportLocationSchema, t.Unknown()]),
    jobConfiguration: t.Intersect([JobConfigurationSchema, t.Unknown()]),
  },
  { title: 'CreateBulkImportJobRequest' },
)

export const CreateDashboardRequestSchema = t.Object(
  {
    projectId: t.Intersect([IDSchema, t.Unknown()]),
    dashboardName: t.Intersect([NameSchema, t.Unknown()]),
    dashboardDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    dashboardDefinition: t.Intersect([DashboardDefinitionSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateDashboardRequest' },
)

export const CreateGatewayRequestSchema = t.Object(
  {
    gatewayName: t.Intersect([NameSchema, t.Unknown()]),
    gatewayPlatform: t.Intersect([GatewayPlatformSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateGatewayRequest' },
)

export const CreatePortalRequestSchema = t.Object(
  {
    portalName: t.Intersect([NameSchema, t.Unknown()]),
    portalDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    portalContactEmail: t.Intersect([EmailSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    portalLogoImageFile: t.Optional(t.Intersect([ImageFileSchema, t.Unknown()])),
    roleArn: t.Intersect([ARNSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    portalAuthMode: t.Optional(t.Intersect([AuthModeSchema, t.Unknown()])),
    notificationSenderEmail: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    alarms: t.Optional(t.Intersect([AlarmsSchema, t.Unknown()])),
  },
  { title: 'CreatePortalRequest' },
)

export const CreateProjectRequestSchema = t.Object(
  {
    portalId: t.Intersect([IDSchema, t.Unknown()]),
    projectName: t.Intersect([NameSchema, t.Unknown()]),
    projectDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateProjectRequest' },
)

export const DeleteAccessPolicyRequestSchema = t.Object({}, { title: 'DeleteAccessPolicyRequest' })

export const DeleteAssetModelRequestSchema = t.Object({}, { title: 'DeleteAssetModelRequest' })

export const DeleteAssetRequestSchema = t.Object({}, { title: 'DeleteAssetRequest' })

export const DeleteDashboardRequestSchema = t.Object({}, { title: 'DeleteDashboardRequest' })

export const DeleteGatewayRequestSchema = t.Object({}, { title: 'DeleteGatewayRequest' })

export const DeletePortalRequestSchema = t.Object({}, { title: 'DeletePortalRequest' })

export const DeleteProjectRequestSchema = t.Object({}, { title: 'DeleteProjectRequest' })

export const DeleteTimeSeriesRequestSchema = t.Object(
  { clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])) },
  { title: 'DeleteTimeSeriesRequest' },
)

export const DescribeAccessPolicyRequestSchema = t.Object(
  {},
  { title: 'DescribeAccessPolicyRequest' },
)

export const ExcludePropertiesSchema = t.Boolean()

export const DescribeAssetModelRequestSchema = t.Object({}, { title: 'DescribeAssetModelRequest' })

export const DescribeAssetPropertyRequestSchema = t.Object(
  {},
  { title: 'DescribeAssetPropertyRequest' },
)

export const DescribeAssetRequestSchema = t.Object({}, { title: 'DescribeAssetRequest' })

export const DescribeBulkImportJobRequestSchema = t.Object(
  {},
  { title: 'DescribeBulkImportJobRequest' },
)

export const DescribeDashboardRequestSchema = t.Object({}, { title: 'DescribeDashboardRequest' })

export const DescribeDefaultEncryptionConfigurationRequestSchema = t.Object(
  {},
  { title: 'DescribeDefaultEncryptionConfigurationRequest' },
)

export const DescribeGatewayCapabilityConfigurationRequestSchema = t.Object(
  {},
  { title: 'DescribeGatewayCapabilityConfigurationRequest' },
)

export const DescribeGatewayRequestSchema = t.Object({}, { title: 'DescribeGatewayRequest' })

export const DescribeLoggingOptionsRequestSchema = t.Object(
  {},
  { title: 'DescribeLoggingOptionsRequest' },
)

export const DescribePortalRequestSchema = t.Object({}, { title: 'DescribePortalRequest' })

export const DescribeProjectRequestSchema = t.Object({}, { title: 'DescribeProjectRequest' })

export const DescribeStorageConfigurationRequestSchema = t.Object(
  {},
  { title: 'DescribeStorageConfigurationRequest' },
)

export const DescribeTimeSeriesRequestSchema = t.Object({}, { title: 'DescribeTimeSeriesRequest' })

export const DisassociateAssetsRequestSchema = t.Object(
  {
    hierarchyId: t.Intersect([IDSchema, t.Unknown()]),
    childAssetId: t.Intersect([IDSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'DisassociateAssetsRequest' },
)

export const DisassociateTimeSeriesFromAssetPropertyRequestSchema = t.Object(
  { clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])) },
  { title: 'DisassociateTimeSeriesFromAssetPropertyRequest' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 250 })

export const GetAssetPropertyAggregatesRequestSchema = t.Object(
  {},
  { title: 'GetAssetPropertyAggregatesRequest' },
)

export const GetAssetPropertyValueHistoryRequestSchema = t.Object(
  {},
  { title: 'GetAssetPropertyValueHistoryRequest' },
)

export const GetAssetPropertyValueRequestSchema = t.Object(
  {},
  { title: 'GetAssetPropertyValueRequest' },
)

export const IntervalInSecondsSchema = t.Integer({ minimum: 1, maximum: 320000000 })

export const MaxInterpolatedResultsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const InterpolationTypeSchema = t.String({ minLength: 1, maxLength: 256 })

export const IntervalWindowInSecondsSchema = t.Integer({ minimum: 1, maximum: 320000000 })

export const GetInterpolatedAssetPropertyValuesRequestSchema = t.Object(
  {},
  { title: 'GetInterpolatedAssetPropertyValuesRequest' },
)

export const IdentityTypeSchema = t.UnionEnum(['USER', 'GROUP', 'IAM'], { default: undefined })

export const ImageSchema = t.Object(
  { id: t.Optional(t.Intersect([IDSchema, t.Unknown()])), file: t.Optional(ImageFileSchema) },
  {
    description:
      '<p>Contains an image that is one of the following:</p> <ul> <li> <p>An image file. Choose this option to upload a new image.</p> </li> <li> <p>The ID of an existing image. Choose this option to keep an existing image.</p> </li> </ul>',
  },
)

export const KmsKeyIdSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ResourceTypeSchema = t.UnionEnum(['PORTAL', 'PROJECT'], { default: undefined })

export const ListAccessPoliciesRequestSchema = t.Object({}, { title: 'ListAccessPoliciesRequest' })

export const ListAssetModelPropertiesFilterSchema = t.UnionEnum(['ALL', 'BASE'], {
  default: undefined,
})

export const ListAssetModelPropertiesRequestSchema = t.Object(
  {},
  { title: 'ListAssetModelPropertiesRequest' },
)

export const ListAssetModelsRequestSchema = t.Object({}, { title: 'ListAssetModelsRequest' })

export const ListAssetPropertiesFilterSchema = t.UnionEnum(['ALL', 'BASE'], { default: undefined })

export const ListAssetPropertiesRequestSchema = t.Object(
  {},
  { title: 'ListAssetPropertiesRequest' },
)

export const TraversalTypeSchema = t.Literal('PATH_TO_ROOT')

export const ListAssetRelationshipsRequestSchema = t.Object(
  {},
  { title: 'ListAssetRelationshipsRequest' },
)

export const ListAssetsFilterSchema = t.UnionEnum(['ALL', 'TOP_LEVEL'], { default: undefined })

export const ListAssetsRequestSchema = t.Object({}, { title: 'ListAssetsRequest' })

export const TraversalDirectionSchema = t.UnionEnum(['PARENT', 'CHILD'], { default: undefined })

export const ListAssociatedAssetsRequestSchema = t.Object(
  {},
  { title: 'ListAssociatedAssetsRequest' },
)

export const ListBulkImportJobsFilterSchema = t.UnionEnum(
  ['ALL', 'PENDING', 'RUNNING', 'CANCELLED', 'FAILED', 'COMPLETED_WITH_FAILURES', 'COMPLETED'],
  { default: undefined },
)

export const ListBulkImportJobsRequestSchema = t.Object({}, { title: 'ListBulkImportJobsRequest' })

export const ListDashboardsRequestSchema = t.Object({}, { title: 'ListDashboardsRequest' })

export const ListGatewaysRequestSchema = t.Object({}, { title: 'ListGatewaysRequest' })

export const ListPortalsRequestSchema = t.Object({}, { title: 'ListPortalsRequest' })

export const ListProjectAssetsRequestSchema = t.Object({}, { title: 'ListProjectAssetsRequest' })

export const ListProjectsRequestSchema = t.Object({}, { title: 'ListProjectsRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListTimeSeriesTypeSchema = t.UnionEnum(['ASSOCIATED', 'DISASSOCIATED'], {
  default: undefined,
})

export const ListTimeSeriesRequestSchema = t.Object({}, { title: 'ListTimeSeriesRequest' })

export const PutDefaultEncryptionConfigurationRequestSchema = t.Object(
  {
    encryptionType: t.Intersect([EncryptionTypeSchema, t.Unknown()]),
    kmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  { title: 'PutDefaultEncryptionConfigurationRequest' },
)

export const PutLoggingOptionsRequestSchema = t.Object(
  { loggingOptions: t.Intersect([LoggingOptionsSchema, t.Unknown()]) },
  { title: 'PutLoggingOptionsRequest' },
)

export const PutStorageConfigurationRequestSchema = t.Object(
  {
    storageType: t.Intersect([StorageTypeSchema, t.Unknown()]),
    multiLayerStorage: t.Optional(t.Intersect([MultiLayerStorageSchema, t.Unknown()])),
    disassociatedDataStorage: t.Optional(
      t.Intersect([DisassociatedDataStorageStateSchema, t.Unknown()]),
    ),
    retentionPeriod: t.Optional(RetentionPeriodSchema),
  },
  { title: 'PutStorageConfigurationRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateAccessPolicyRequestSchema = t.Object(
  {
    accessPolicyIdentity: t.Intersect([IdentitySchema, t.Unknown()]),
    accessPolicyResource: t.Intersect([ResourceSchema, t.Unknown()]),
    accessPolicyPermission: t.Intersect([PermissionSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'UpdateAccessPolicyRequest' },
)

export const UpdateAssetModelRequestSchema = t.Object(
  {
    assetModelName: t.Intersect([NameSchema, t.Unknown()]),
    assetModelDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    assetModelProperties: t.Optional(t.Intersect([AssetModelPropertiesSchema, t.Unknown()])),
    assetModelHierarchies: t.Optional(t.Intersect([AssetModelHierarchiesSchema, t.Unknown()])),
    assetModelCompositeModels: t.Optional(
      t.Intersect([AssetModelCompositeModelsSchema, t.Unknown()]),
    ),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'UpdateAssetModelRequest' },
)

export const UpdateAssetPropertyRequestSchema = t.Object(
  {
    propertyAlias: t.Optional(t.Intersect([PropertyAliasSchema, t.Unknown()])),
    propertyNotificationState: t.Optional(
      t.Intersect([PropertyNotificationStateSchema, t.Unknown()]),
    ),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    propertyUnit: t.Optional(t.Intersect([PropertyUnitSchema, t.Unknown()])),
  },
  { title: 'UpdateAssetPropertyRequest' },
)

export const UpdateAssetRequestSchema = t.Object(
  {
    assetName: t.Intersect([NameSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    assetDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateAssetRequest' },
)

export const UpdateDashboardRequestSchema = t.Object(
  {
    dashboardName: t.Intersect([NameSchema, t.Unknown()]),
    dashboardDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    dashboardDefinition: t.Intersect([DashboardDefinitionSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'UpdateDashboardRequest' },
)

export const UpdateGatewayCapabilityConfigurationRequestSchema = t.Object(
  {
    capabilityNamespace: t.Intersect([CapabilityNamespaceSchema, t.Unknown()]),
    capabilityConfiguration: t.Intersect([CapabilityConfigurationSchema, t.Unknown()]),
  },
  { title: 'UpdateGatewayCapabilityConfigurationRequest' },
)

export const UpdateGatewayRequestSchema = t.Object(
  { gatewayName: t.Intersect([NameSchema, t.Unknown()]) },
  { title: 'UpdateGatewayRequest' },
)

export const UpdatePortalRequestSchema = t.Object(
  {
    portalName: t.Intersect([NameSchema, t.Unknown()]),
    portalDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    portalContactEmail: t.Intersect([EmailSchema, t.Unknown()]),
    portalLogoImage: t.Optional(ImageSchema),
    roleArn: t.Intersect([ARNSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    notificationSenderEmail: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    alarms: t.Optional(t.Intersect([AlarmsSchema, t.Unknown()])),
  },
  { title: 'UpdatePortalRequest' },
)

export const UpdateProjectRequestSchema = t.Object(
  {
    projectName: t.Intersect([NameSchema, t.Unknown()]),
    projectDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'UpdateProjectRequest' },
)
