import { t } from 'elysia'

export const IdentityPoolIdSchema = t.String({
  pattern: '[\\w-]+:[0-9a-f-]+',
  minLength: 1,
  maxLength: 55,
})

export const BulkPublishResponseSchema = t.Object(
  { IdentityPoolId: t.Optional(t.Intersect([IdentityPoolIdSchema, t.Unknown()])) },
  { description: 'The output for the BulkPublish operation.' },
)

export const NotAuthorizedExceptionSchema = t.Unknown()

export const InvalidParameterExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InternalErrorExceptionSchema = t.Unknown()

export const DuplicateRequestExceptionSchema = t.Unknown()

export const AlreadyStreamedExceptionSchema = t.Unknown()

export const IdentityIdSchema = t.String({
  pattern: '[\\w-]+:[0-9a-f-]+',
  minLength: 1,
  maxLength: 55,
})

export const DatasetNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.:-]+',
  minLength: 1,
  maxLength: 128,
})

export const DateSchema = t.Date()

export const StringSchema = t.String()

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const DatasetSchema = t.Object(
  {
    IdentityId: t.Optional(t.Intersect([IdentityIdSchema, t.Unknown()])),
    DatasetName: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DataStorage: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    NumRecords: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      "A collection of data for an identity pool. An identity pool can have multiple datasets. A dataset is per identity and can be general or associated with a particular entity in an application (like a saved game). Datasets are automatically created if they don't exist. Data is synced by dataset, and a dataset can hold up to 1MB of key-value pairs.",
  },
)

export const DeleteDatasetResponseSchema = t.Object(
  { Dataset: t.Optional(t.Intersect([DatasetSchema, t.Unknown()])) },
  { description: 'Response to a successful DeleteDataset request.' },
)

export const TooManyRequestsExceptionSchema = t.Unknown()

export const ResourceConflictExceptionSchema = t.Unknown()

export const DescribeDatasetResponseSchema = t.Object(
  { Dataset: t.Optional(t.Intersect([DatasetSchema, t.Unknown()])) },
  { description: 'Response to a successful DescribeDataset request.' },
)

export const IdentityPoolUsageSchema = t.Object(
  {
    IdentityPoolId: t.Optional(t.Intersect([IdentityPoolIdSchema, t.Unknown()])),
    SyncSessionsCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    DataStorage: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Usage information for the identity pool.' },
)

export const DescribeIdentityPoolUsageResponseSchema = t.Object(
  { IdentityPoolUsage: t.Optional(t.Intersect([IdentityPoolUsageSchema, t.Unknown()])) },
  { description: 'Response to a successful DescribeIdentityPoolUsage request.' },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const IdentityUsageSchema = t.Object(
  {
    IdentityId: t.Optional(t.Intersect([IdentityIdSchema, t.Unknown()])),
    IdentityPoolId: t.Optional(t.Intersect([IdentityPoolIdSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    DatasetCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DataStorage: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Usage information for the identity.' },
)

export const DescribeIdentityUsageResponseSchema = t.Object(
  { IdentityUsage: t.Optional(t.Intersect([IdentityUsageSchema, t.Unknown()])) },
  { description: 'The response to a successful DescribeIdentityUsage request.' },
)

export const BulkPublishStatusSchema = t.UnionEnum(
  ['NOT_STARTED', 'IN_PROGRESS', 'FAILED', 'SUCCEEDED'],
  { default: undefined },
)

export const GetBulkPublishDetailsResponseSchema = t.Object(
  {
    IdentityPoolId: t.Optional(t.Intersect([IdentityPoolIdSchema, t.Unknown()])),
    BulkPublishStartTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    BulkPublishCompleteTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    BulkPublishStatus: t.Optional(t.Intersect([BulkPublishStatusSchema, t.Unknown()])),
    FailureMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The output for the GetBulkPublishDetails operation.' },
)

export const LambdaFunctionArnSchema = t.String()

export const EventsSchema = t.Record(t.String(), LambdaFunctionArnSchema, { maxProperties: 1 })

export const GetCognitoEventsResponseSchema = t.Object(
  { Events: t.Optional(t.Intersect([EventsSchema, t.Unknown()])) },
  { description: 'The response from the GetCognitoEvents request' },
)

export const ApplicationArnSchema = t.String({
  pattern: 'arn:aws:sns:[-0-9a-z]+:\\d+:app/[A-Z_]+/[a-zA-Z0-9_.-]+',
})

export const ApplicationArnListSchema = t.Array(ApplicationArnSchema)

export const AssumeRoleArnSchema = t.String({
  pattern: 'arn:aws:iam::\\d+:role/.*',
  minLength: 20,
  maxLength: 2048,
})

export const PushSyncSchema = t.Object(
  {
    ApplicationArns: t.Optional(t.Intersect([ApplicationArnListSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([AssumeRoleArnSchema, t.Unknown()])),
  },
  { description: 'Configuration options to be applied to the identity pool.' },
)

export const StreamNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const StreamingStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const CognitoStreamsSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([AssumeRoleArnSchema, t.Unknown()])),
    StreamingStatus: t.Optional(t.Intersect([StreamingStatusSchema, t.Unknown()])),
  },
  { description: 'Configuration options for configure Cognito streams.' },
)

export const GetIdentityPoolConfigurationResponseSchema = t.Object(
  {
    IdentityPoolId: t.Optional(t.Intersect([IdentityPoolIdSchema, t.Unknown()])),
    PushSync: t.Optional(t.Intersect([PushSyncSchema, t.Unknown()])),
    CognitoStreams: t.Optional(t.Intersect([CognitoStreamsSchema, t.Unknown()])),
  },
  { description: 'The output for the GetIdentityPoolConfiguration operation.' },
)

export const DatasetListSchema = t.Array(DatasetSchema)

export const ListDatasetsResponseSchema = t.Object(
  {
    Datasets: t.Optional(t.Intersect([DatasetListSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Returned for a successful ListDatasets request.' },
)

export const IdentityPoolUsageListSchema = t.Array(IdentityPoolUsageSchema)

export const ListIdentityPoolUsageResponseSchema = t.Object(
  {
    IdentityPoolUsages: t.Optional(t.Intersect([IdentityPoolUsageListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Returned for a successful ListIdentityPoolUsage request.' },
)

export const RecordKeySchema = t.String({ minLength: 1, maxLength: 1024 })

export const RecordValueSchema = t.String({ maxLength: 1048575 })

export const RecordSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([RecordKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([RecordValueSchema, t.Unknown()])),
    SyncCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeviceLastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'The basic data structure of a dataset.' },
)

export const RecordListSchema = t.Array(RecordSchema)

export const MergedDatasetNameListSchema = t.Array(StringSchema)

export const BooleanSchema = t.Boolean()

export const ListRecordsResponseSchema = t.Object(
  {
    Records: t.Optional(t.Intersect([RecordListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DatasetSyncCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MergedDatasetNames: t.Optional(t.Intersect([MergedDatasetNameListSchema, t.Unknown()])),
    DatasetExists: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DatasetDeletedAfterRequestedSyncCount: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SyncSessionToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Returned for a successful ListRecordsRequest.' },
)

export const DeviceIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const RegisterDeviceResponseSchema = t.Object(
  { DeviceId: t.Optional(t.Intersect([DeviceIdSchema, t.Unknown()])) },
  { description: 'Response to a RegisterDevice request.' },
)

export const InvalidConfigurationExceptionSchema = t.Unknown()

export const SetIdentityPoolConfigurationResponseSchema = t.Object(
  {
    IdentityPoolId: t.Optional(t.Intersect([IdentityPoolIdSchema, t.Unknown()])),
    PushSync: t.Optional(t.Intersect([PushSyncSchema, t.Unknown()])),
    CognitoStreams: t.Optional(t.Intersect([CognitoStreamsSchema, t.Unknown()])),
  },
  { description: 'The output for the SetIdentityPoolConfiguration operation' },
)

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const SubscribeToDatasetResponseSchema = t.Object(
  {},
  { description: 'Response to a SubscribeToDataset request.' },
)

export const UnsubscribeFromDatasetResponseSchema = t.Object(
  {},
  { description: 'Response to an UnsubscribeFromDataset request.' },
)

export const UpdateRecordsResponseSchema = t.Object(
  { Records: t.Optional(t.Intersect([RecordListSchema, t.Unknown()])) },
  { description: 'Returned for a successful UpdateRecordsRequest.' },
)

export const OperationSchema = t.UnionEnum(['replace', 'remove'], { default: undefined })

export const RecordPatchSchema = t.Object(
  {
    Op: t.Intersect([OperationSchema, t.Unknown()]),
    Key: t.Intersect([RecordKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([RecordValueSchema, t.Unknown()])),
    SyncCount: t.Intersect([LongSchema, t.Unknown()]),
    DeviceLastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'An update operation for a record.' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const InvalidLambdaFunctionOutputExceptionSchema = t.Unknown()

export const LambdaThrottledExceptionSchema = t.Unknown()

export const BulkPublishRequestSchema = t.Object(
  {},
  { title: 'BulkPublishRequest', description: 'The input for the BulkPublish operation.' },
)

export const ClientContextSchema = t.String()

export const CognitoEventTypeSchema = t.String()

export const DeleteDatasetRequestSchema = t.Object(
  {},
  { title: 'DeleteDatasetRequest', description: 'A request to delete the specific dataset.' },
)

export const DescribeDatasetRequestSchema = t.Object(
  {},
  {
    title: 'DescribeDatasetRequest',
    description:
      'A request for meta data about a dataset (creation date, number of records, size) by owner and dataset name.',
  },
)

export const DescribeIdentityPoolUsageRequestSchema = t.Object(
  {},
  {
    title: 'DescribeIdentityPoolUsageRequest',
    description: 'A request for usage information about the identity pool.',
  },
)

export const DescribeIdentityUsageRequestSchema = t.Object(
  {},
  {
    title: 'DescribeIdentityUsageRequest',
    description: 'A request for information about the usage of an identity pool.',
  },
)

export const GetBulkPublishDetailsRequestSchema = t.Object(
  {},
  {
    title: 'GetBulkPublishDetailsRequest',
    description: 'The input for the GetBulkPublishDetails operation.',
  },
)

export const GetCognitoEventsRequestSchema = t.Object(
  {},
  {
    title: 'GetCognitoEventsRequest',
    description: 'A request for a list of the configured Cognito Events',
  },
)

export const GetIdentityPoolConfigurationRequestSchema = t.Object(
  {},
  {
    title: 'GetIdentityPoolConfigurationRequest',
    description: 'The input for the GetIdentityPoolConfiguration operation.',
  },
)

export const IntegerStringSchema = t.Integer({ maximum: 9007199254740991 })

export const ListDatasetsRequestSchema = t.Object(
  {},
  { title: 'ListDatasetsRequest', description: 'Request for a list of datasets for an identity.' },
)

export const ListIdentityPoolUsageRequestSchema = t.Object(
  {},
  {
    title: 'ListIdentityPoolUsageRequest',
    description: 'A request for usage information on an identity pool.',
  },
)

export const SyncSessionTokenSchema = t.String()

export const ListRecordsRequestSchema = t.Object(
  {},
  { title: 'ListRecordsRequest', description: 'A request for a list of records.' },
)

export const PlatformSchema = t.UnionEnum(['APNS', 'APNS_SANDBOX', 'GCM', 'ADM'], {
  default: undefined,
})

export const PushTokenSchema = t.String()

export const RecordPatchListSchema = t.Array(RecordPatchSchema)

export const RegisterDeviceRequestSchema = t.Object(
  {
    Platform: t.Intersect([PlatformSchema, t.Unknown()]),
    Token: t.Intersect([PushTokenSchema, t.Unknown()]),
  },
  { title: 'RegisterDeviceRequest', description: 'A request to RegisterDevice.' },
)

export const SetCognitoEventsRequestSchema = t.Object(
  { Events: t.Intersect([EventsSchema, t.Unknown()]) },
  {
    title: 'SetCognitoEventsRequest',
    description: '<p>A request to configure Cognito Events"</p>"',
  },
)

export const SetIdentityPoolConfigurationRequestSchema = t.Object(
  {
    PushSync: t.Optional(t.Intersect([PushSyncSchema, t.Unknown()])),
    CognitoStreams: t.Optional(t.Intersect([CognitoStreamsSchema, t.Unknown()])),
  },
  {
    title: 'SetIdentityPoolConfigurationRequest',
    description: 'The input for the SetIdentityPoolConfiguration operation.',
  },
)

export const SubscribeToDatasetRequestSchema = t.Object(
  {},
  { title: 'SubscribeToDatasetRequest', description: 'A request to SubscribeToDatasetRequest.' },
)

export const UnsubscribeFromDatasetRequestSchema = t.Object(
  {},
  { title: 'UnsubscribeFromDatasetRequest', description: 'A request to UnsubscribeFromDataset.' },
)

export const UpdateRecordsRequestSchema = t.Object(
  {
    DeviceId: t.Optional(t.Intersect([DeviceIdSchema, t.Unknown()])),
    RecordPatches: t.Optional(t.Intersect([RecordPatchListSchema, t.Unknown()])),
    SyncSessionToken: t.Intersect([SyncSessionTokenSchema, t.Unknown()]),
  },
  {
    title: 'UpdateRecordsRequest',
    description:
      'A request to post updates to records or add and delete records for a dataset and user.',
  },
)
