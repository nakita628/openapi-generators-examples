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

export const IdentityPoolIdSchema = Type.String({
  ref: 'IdentityPoolId',
  pattern: '[\\w-]+:[0-9a-f-]+',
  minLength: 1,
  maxLength: 55,
})

export type IdentityPoolId = Static<typeof IdentityPoolIdSchema>

export const BulkPublishResponseSchema = Type.Object(
  {
    IdentityPoolId: Type.Optional(
      Type.Intersect([
        IdentityPoolIdSchema,
        Type.Any({
          description:
            'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
        }),
      ]),
    ),
  },
  { ref: 'BulkPublishResponse', description: 'The output for the BulkPublish operation.' },
)

export type BulkPublishResponse = Static<typeof BulkPublishResponseSchema>

export const NotAuthorizedExceptionSchema = Type.Any({ ref: 'NotAuthorizedException' })

export type NotAuthorizedException = Static<typeof NotAuthorizedExceptionSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InternalErrorExceptionSchema = Type.Any({ ref: 'InternalErrorException' })

export type InternalErrorException = Static<typeof InternalErrorExceptionSchema>

export const DuplicateRequestExceptionSchema = Type.Any({ ref: 'DuplicateRequestException' })

export type DuplicateRequestException = Static<typeof DuplicateRequestExceptionSchema>

export const AlreadyStreamedExceptionSchema = Type.Any({ ref: 'AlreadyStreamedException' })

export type AlreadyStreamedException = Static<typeof AlreadyStreamedExceptionSchema>

export const IdentityIdSchema = Type.String({
  ref: 'IdentityId',
  pattern: '[\\w-]+:[0-9a-f-]+',
  minLength: 1,
  maxLength: 55,
})

export type IdentityId = Static<typeof IdentityIdSchema>

export const DatasetNameSchema = Type.String({
  ref: 'DatasetName',
  pattern: '[a-zA-Z0-9_.:-]+',
  minLength: 1,
  maxLength: 128,
})

export type DatasetName = Static<typeof DatasetNameSchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const DatasetSchema = Type.Object(
  {
    IdentityId: Type.Optional(
      Type.Intersect([
        IdentityIdSchema,
        Type.Any({
          description:
            'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
        }),
      ]),
    ),
    DatasetName: Type.Optional(
      Type.Intersect([
        DatasetNameSchema,
        Type.Any({
          description:
            "A string of up to 128 characters. Allowed characters are a-z, A-Z, 0-9, '_' (underscore), '-' (dash), and '.' (dot).",
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'Date on which the dataset was created.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'Date when the dataset was last modified.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The device that made the last change to this dataset.' }),
      ]),
    ),
    DataStorage: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'Total size in bytes of the records in this dataset.' }),
      ]),
    ),
    NumRecords: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'Number of records in this dataset.' })]),
    ),
  },
  {
    ref: 'Dataset',
    description:
      "A collection of data for an identity pool. An identity pool can have multiple datasets. A dataset is per identity and can be general or associated with a particular entity in an application (like a saved game). Datasets are automatically created if they don't exist. Data is synced by dataset, and a dataset can hold up to 1MB of key-value pairs.",
  },
)

export type Dataset = Static<typeof DatasetSchema>

export const DeleteDatasetResponseSchema = Type.Object(
  {
    Dataset: Type.Optional(
      Type.Intersect([
        DatasetSchema,
        Type.Any({
          description:
            "A collection of data for an identity pool. An identity pool can have multiple datasets. A dataset is per identity and can be general or associated with a particular entity in an application (like a saved game). Datasets are automatically created if they don't exist. Data is synced by dataset, and a dataset can hold up to 1MB of key-value pairs.",
        }),
      ]),
    ),
  },
  { ref: 'DeleteDatasetResponse', description: 'Response to a successful DeleteDataset request.' },
)

export type DeleteDatasetResponse = Static<typeof DeleteDatasetResponseSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const ResourceConflictExceptionSchema = Type.Any({ ref: 'ResourceConflictException' })

export type ResourceConflictException = Static<typeof ResourceConflictExceptionSchema>

export const DescribeDatasetResponseSchema = Type.Object(
  {
    Dataset: Type.Optional(
      Type.Intersect([
        DatasetSchema,
        Type.Any({
          description:
            "Meta data for a collection of data for an identity. An identity can have multiple datasets. A dataset can be general or associated with a particular entity in an application (like a saved game). Datasets are automatically created if they don't exist. Data is synced by dataset, and a dataset can hold up to 1MB of key-value pairs.",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDatasetResponse',
    description: 'Response to a successful DescribeDataset request.',
  },
)

export type DescribeDatasetResponse = Static<typeof DescribeDatasetResponseSchema>

export const IdentityPoolUsageSchema = Type.Object(
  {
    IdentityPoolId: Type.Optional(
      Type.Intersect([
        IdentityPoolIdSchema,
        Type.Any({
          description:
            'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
        }),
      ]),
    ),
    SyncSessionsCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'Number of sync sessions for the identity pool.' }),
      ]),
    ),
    DataStorage: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'Data storage information for the identity pool.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'Date on which the identity pool was last modified.' }),
      ]),
    ),
  },
  { ref: 'IdentityPoolUsage', description: 'Usage information for the identity pool.' },
)

export type IdentityPoolUsage = Static<typeof IdentityPoolUsageSchema>

export const DescribeIdentityPoolUsageResponseSchema = Type.Object(
  {
    IdentityPoolUsage: Type.Optional(
      Type.Intersect([
        IdentityPoolUsageSchema,
        Type.Any({ description: 'Information about the usage of the identity pool.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeIdentityPoolUsageResponse',
    description: 'Response to a successful DescribeIdentityPoolUsage request.',
  },
)

export type DescribeIdentityPoolUsageResponse = Static<
  typeof DescribeIdentityPoolUsageResponseSchema
>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const IdentityUsageSchema = Type.Object(
  {
    IdentityId: Type.Optional(
      Type.Intersect([
        IdentityIdSchema,
        Type.Any({
          description:
            'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
        }),
      ]),
    ),
    IdentityPoolId: Type.Optional(
      Type.Intersect([
        IdentityPoolIdSchema,
        Type.Any({
          description:
            'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
        }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'Date on which the identity was last modified.' }),
      ]),
    ),
    DatasetCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Number of datasets for the identity.' }),
      ]),
    ),
    DataStorage: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'Total data storage for this identity.' }),
      ]),
    ),
  },
  { ref: 'IdentityUsage', description: 'Usage information for the identity.' },
)

export type IdentityUsage = Static<typeof IdentityUsageSchema>

export const DescribeIdentityUsageResponseSchema = Type.Object(
  {
    IdentityUsage: Type.Optional(
      Type.Intersect([
        IdentityUsageSchema,
        Type.Any({ description: 'Usage information for the identity.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeIdentityUsageResponse',
    description: 'The response to a successful DescribeIdentityUsage request.',
  },
)

export type DescribeIdentityUsageResponse = Static<typeof DescribeIdentityUsageResponseSchema>

export const BulkPublishStatusSchema = Type.Union(
  [
    Type.Literal('NOT_STARTED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('FAILED'),
    Type.Literal('SUCCEEDED'),
  ],
  { ref: 'BulkPublishStatus' },
)

export type BulkPublishStatus = Static<typeof BulkPublishStatusSchema>

export const GetBulkPublishDetailsResponseSchema = Type.Object(
  {
    IdentityPoolId: Type.Optional(
      Type.Intersect([
        IdentityPoolIdSchema,
        Type.Any({
          description:
            'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
        }),
      ]),
    ),
    BulkPublishStartTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date/time at which the last bulk publish was initiated.' }),
      ]),
    ),
    BulkPublishCompleteTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'If BulkPublishStatus is SUCCEEDED, the time the last bulk publish operation completed.',
        }),
      ]),
    ),
    BulkPublishStatus: Type.Optional(
      Type.Intersect([
        BulkPublishStatusSchema,
        Type.Any({
          description:
            'Status of the last bulk publish operation, valid values are: <p>NOT_STARTED - No bulk publish has been requested for this identity pool</p> <p>IN_PROGRESS - Data is being published to the configured stream</p> <p>SUCCEEDED - All data for the identity pool has been published to the configured stream</p> <p>FAILED - Some portion of the data has failed to publish, check FailureMessage for the cause.</p>',
        }),
      ]),
    ),
    FailureMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If BulkPublishStatus is FAILED this field will contain the error message that caused the bulk publish to fail.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetBulkPublishDetailsResponse',
    description: 'The output for the GetBulkPublishDetails operation.',
  },
)

export type GetBulkPublishDetailsResponse = Static<typeof GetBulkPublishDetailsResponseSchema>

export const LambdaFunctionArnSchema = Type.String({ ref: 'LambdaFunctionArn' })

export type LambdaFunctionArn = Static<typeof LambdaFunctionArnSchema>

export const EventsSchema = Type.Record(Type.String(), LambdaFunctionArnSchema, {
  ref: 'Events',
  maxProperties: 1,
})

export type Events = Static<typeof EventsSchema>

export const GetCognitoEventsResponseSchema = Type.Object(
  {
    Events: Type.Optional(
      Type.Intersect([
        EventsSchema,
        Type.Any({ description: 'The Cognito Events returned from the GetCognitoEvents request' }),
      ]),
    ),
  },
  {
    ref: 'GetCognitoEventsResponse',
    description: 'The response from the GetCognitoEvents request',
  },
)

export type GetCognitoEventsResponse = Static<typeof GetCognitoEventsResponseSchema>

export const ApplicationArnSchema = Type.String({
  ref: 'ApplicationArn',
  pattern: 'arn:aws:sns:[-0-9a-z]+:\\d+:app/[A-Z_]+/[a-zA-Z0-9_.-]+',
})

export type ApplicationArn = Static<typeof ApplicationArnSchema>

export const ApplicationArnListSchema = Type.Array(ApplicationArnSchema, {
  ref: 'ApplicationArnList',
})

export type ApplicationArnList = Static<typeof ApplicationArnListSchema>

export const AssumeRoleArnSchema = Type.String({
  ref: 'AssumeRoleArn',
  pattern: 'arn:aws:iam::\\d+:role/.*',
  minLength: 20,
  maxLength: 2048,
})

export type AssumeRoleArn = Static<typeof AssumeRoleArnSchema>

export const PushSyncSchema = Type.Object(
  {
    ApplicationArns: Type.Optional(
      Type.Intersect([
        ApplicationArnListSchema,
        Type.Any({
          description: 'List of SNS platform application ARNs that could be used by clients.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        AssumeRoleArnSchema,
        Type.Any({
          description: 'A role configured to allow Cognito to call SNS on behalf of the developer.',
        }),
      ]),
    ),
  },
  { ref: 'PushSync', description: 'Configuration options to be applied to the identity pool.' },
)

export type PushSync = Static<typeof PushSyncSchema>

export const StreamNameSchema = Type.String({ ref: 'StreamName', minLength: 1, maxLength: 128 })

export type StreamName = Static<typeof StreamNameSchema>

export const StreamingStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'StreamingStatus' },
)

export type StreamingStatus = Static<typeof StreamingStatusSchema>

export const CognitoStreamsSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({
          description:
            'The name of the Cognito stream to receive updates. This stream must be in the developers account and in the same region as the identity pool.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        AssumeRoleArnSchema,
        Type.Any({
          description:
            'The ARN of the role Amazon Cognito can assume in order to publish to the stream. This role must grant access to Amazon Cognito (cognito-sync) to invoke PutRecord on your Cognito stream.',
        }),
      ]),
    ),
    StreamingStatus: Type.Optional(
      Type.Intersect([
        StreamingStatusSchema,
        Type.Any({
          description:
            'Status of the Cognito streams. Valid values are: <p>ENABLED - Streaming of updates to identity pool is enabled.</p> <p>DISABLED - Streaming of updates to identity pool is disabled. Bulk publish will also fail if StreamingStatus is DISABLED.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CognitoStreams', description: 'Configuration options for configure Cognito streams.' },
)

export type CognitoStreams = Static<typeof CognitoStreamsSchema>

export const GetIdentityPoolConfigurationResponseSchema = Type.Object(
  {
    IdentityPoolId: Type.Optional(
      Type.Intersect([
        IdentityPoolIdSchema,
        Type.Any({
          description:
            'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito.',
        }),
      ]),
    ),
    PushSync: Type.Optional(
      Type.Intersect([
        PushSyncSchema,
        Type.Any({
          description: 'Options to apply to this identity pool for push synchronization.',
        }),
      ]),
    ),
    CognitoStreams: Type.Optional(
      Type.Intersect([
        CognitoStreamsSchema,
        Type.Any({
          description: 'Options to apply to this identity pool for Amazon Cognito streams.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetIdentityPoolConfigurationResponse',
    description: 'The output for the GetIdentityPoolConfiguration operation.',
  },
)

export type GetIdentityPoolConfigurationResponse = Static<
  typeof GetIdentityPoolConfigurationResponseSchema
>

export const DatasetListSchema = Type.Array(DatasetSchema, { ref: 'DatasetList' })

export type DatasetList = Static<typeof DatasetListSchema>

export const ListDatasetsResponseSchema = Type.Object(
  {
    Datasets: Type.Optional(
      Type.Intersect([DatasetListSchema, Type.Any({ description: 'A set of datasets.' })]),
    ),
    Count: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'Number of datasets returned.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A pagination token for obtaining the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListDatasetsResponse', description: 'Returned for a successful ListDatasets request.' },
)

export type ListDatasetsResponse = Static<typeof ListDatasetsResponseSchema>

export const IdentityPoolUsageListSchema = Type.Array(IdentityPoolUsageSchema, {
  ref: 'IdentityPoolUsageList',
})

export type IdentityPoolUsageList = Static<typeof IdentityPoolUsageListSchema>

export const ListIdentityPoolUsageResponseSchema = Type.Object(
  {
    IdentityPoolUsages: Type.Optional(
      Type.Intersect([
        IdentityPoolUsageListSchema,
        Type.Any({ description: 'Usage information for the identity pools.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The maximum number of results to be returned.' }),
      ]),
    ),
    Count: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Total number of identities for the identity pool.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A pagination token for obtaining the next page of results.' }),
      ]),
    ),
  },
  {
    ref: 'ListIdentityPoolUsageResponse',
    description: 'Returned for a successful ListIdentityPoolUsage request.',
  },
)

export type ListIdentityPoolUsageResponse = Static<typeof ListIdentityPoolUsageResponseSchema>

export const RecordKeySchema = Type.String({ ref: 'RecordKey', minLength: 1, maxLength: 1024 })

export type RecordKey = Static<typeof RecordKeySchema>

export const RecordValueSchema = Type.String({ ref: 'RecordValue', maxLength: 1048575 })

export type RecordValue = Static<typeof RecordValueSchema>

export const RecordSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([RecordKeySchema, Type.Any({ description: 'The key for the record.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([RecordValueSchema, Type.Any({ description: 'The value for the record.' })]),
    ),
    SyncCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The server sync count for this record.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date on which the record was last modified.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user/device that made the last change to this record.' }),
      ]),
    ),
    DeviceLastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The last modified date of the client device.' }),
      ]),
    ),
  },
  { ref: 'Record', description: 'The basic data structure of a dataset.' },
)

export type Record = Static<typeof RecordSchema>

export const RecordListSchema = Type.Array(RecordSchema, { ref: 'RecordList' })

export type RecordList = Static<typeof RecordListSchema>

export const MergedDatasetNameListSchema = Type.Array(StringSchema, {
  ref: 'MergedDatasetNameList',
})

export type MergedDatasetNameList = Static<typeof MergedDatasetNameListSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ListRecordsResponseSchema = Type.Object(
  {
    Records: Type.Optional(
      Type.Intersect([RecordListSchema, Type.Any({ description: 'A list of all records.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A pagination token for obtaining the next page of results.' }),
      ]),
    ),
    Count: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'Total number of records.' })]),
    ),
    DatasetSyncCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'Server sync count for this dataset.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user/device that made the last change to this record.' }),
      ]),
    ),
    MergedDatasetNames: Type.Optional(
      Type.Intersect([
        MergedDatasetNameListSchema,
        Type.Any({ description: 'Names of merged datasets.' }),
      ]),
    ),
    DatasetExists: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether the dataset exists.' }),
      ]),
    ),
    DatasetDeletedAfterRequestedSyncCount: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A boolean value specifying whether to delete the dataset locally.',
        }),
      ]),
    ),
    SyncSessionToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A token containing a session ID, identity ID, and expiration.' }),
      ]),
    ),
  },
  { ref: 'ListRecordsResponse', description: 'Returned for a successful ListRecordsRequest.' },
)

export type ListRecordsResponse = Static<typeof ListRecordsResponseSchema>

export const DeviceIdSchema = Type.String({ ref: 'DeviceId', minLength: 1, maxLength: 256 })

export type DeviceId = Static<typeof DeviceIdSchema>

export const RegisterDeviceResponseSchema = Type.Object(
  {
    DeviceId: Type.Optional(
      Type.Intersect([
        DeviceIdSchema,
        Type.Any({ description: 'The unique ID generated for this device by Cognito.' }),
      ]),
    ),
  },
  { ref: 'RegisterDeviceResponse', description: 'Response to a RegisterDevice request.' },
)

export type RegisterDeviceResponse = Static<typeof RegisterDeviceResponseSchema>

export const InvalidConfigurationExceptionSchema = Type.Any({
  ref: 'InvalidConfigurationException',
})

export type InvalidConfigurationException = Static<typeof InvalidConfigurationExceptionSchema>

export const SetIdentityPoolConfigurationResponseSchema = Type.Object(
  {
    IdentityPoolId: Type.Optional(
      Type.Intersect([
        IdentityPoolIdSchema,
        Type.Any({
          description:
            'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito.',
        }),
      ]),
    ),
    PushSync: Type.Optional(
      Type.Intersect([
        PushSyncSchema,
        Type.Any({
          description: 'Options to apply to this identity pool for push synchronization.',
        }),
      ]),
    ),
    CognitoStreams: Type.Optional(
      Type.Intersect([
        CognitoStreamsSchema,
        Type.Any({
          description: 'Options to apply to this identity pool for Amazon Cognito streams.',
        }),
      ]),
    ),
  },
  {
    ref: 'SetIdentityPoolConfigurationResponse',
    description: 'The output for the SetIdentityPoolConfiguration operation',
  },
)

export type SetIdentityPoolConfigurationResponse = Static<
  typeof SetIdentityPoolConfigurationResponseSchema
>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const SubscribeToDatasetResponseSchema = Type.Object(
  {},
  { ref: 'SubscribeToDatasetResponse', description: 'Response to a SubscribeToDataset request.' },
)

export type SubscribeToDatasetResponse = Static<typeof SubscribeToDatasetResponseSchema>

export const UnsubscribeFromDatasetResponseSchema = Type.Object(
  {},
  {
    ref: 'UnsubscribeFromDatasetResponse',
    description: 'Response to an UnsubscribeFromDataset request.',
  },
)

export type UnsubscribeFromDatasetResponse = Static<typeof UnsubscribeFromDatasetResponseSchema>

export const UpdateRecordsResponseSchema = Type.Object(
  {
    Records: Type.Optional(
      Type.Intersect([
        RecordListSchema,
        Type.Any({ description: 'A list of records that have been updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateRecordsResponse', description: 'Returned for a successful UpdateRecordsRequest.' },
)

export type UpdateRecordsResponse = Static<typeof UpdateRecordsResponseSchema>

export const OperationSchema = Type.Union([Type.Literal('replace'), Type.Literal('remove')], {
  ref: 'Operation',
})

export type Operation = Static<typeof OperationSchema>

export const RecordPatchSchema = Type.Object(
  {
    Op: Type.Intersect([
      OperationSchema,
      Type.Any({ description: 'An operation, either replace or remove.' }),
    ]),
    Key: Type.Intersect([
      RecordKeySchema,
      Type.Any({ description: 'The key associated with the record patch.' }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        RecordValueSchema,
        Type.Any({ description: 'The value associated with the record patch.' }),
      ]),
    ),
    SyncCount: Type.Intersect([
      LongSchema,
      Type.Any({
        description: 'Last known server sync count for this record. Set to 0 if unknown.',
      }),
    ]),
    DeviceLastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The last modified date of the client device.' }),
      ]),
    ),
  },
  { ref: 'RecordPatch', description: 'An update operation for a record.' },
)

export type RecordPatch = Static<typeof RecordPatchSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const InvalidLambdaFunctionOutputExceptionSchema = Type.Any({
  ref: 'InvalidLambdaFunctionOutputException',
})

export type InvalidLambdaFunctionOutputException = Static<
  typeof InvalidLambdaFunctionOutputExceptionSchema
>

export const LambdaThrottledExceptionSchema = Type.Any({ ref: 'LambdaThrottledException' })

export type LambdaThrottledException = Static<typeof LambdaThrottledExceptionSchema>

export const BulkPublishRequestSchema = Type.Object(
  {},
  { ref: 'BulkPublishRequest', description: 'The input for the BulkPublish operation.' },
)

export type BulkPublishRequest = Static<typeof BulkPublishRequestSchema>

export const ClientContextSchema = Type.String({ ref: 'ClientContext' })

export type ClientContext = Static<typeof ClientContextSchema>

export const CognitoEventTypeSchema = Type.String({ ref: 'CognitoEventType' })

export type CognitoEventType = Static<typeof CognitoEventTypeSchema>

export const DeleteDatasetRequestSchema = Type.Object(
  {},
  { ref: 'DeleteDatasetRequest', description: 'A request to delete the specific dataset.' },
)

export type DeleteDatasetRequest = Static<typeof DeleteDatasetRequestSchema>

export const DescribeDatasetRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeDatasetRequest',
    description:
      'A request for meta data about a dataset (creation date, number of records, size) by owner and dataset name.',
  },
)

export type DescribeDatasetRequest = Static<typeof DescribeDatasetRequestSchema>

export const DescribeIdentityPoolUsageRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeIdentityPoolUsageRequest',
    description: 'A request for usage information about the identity pool.',
  },
)

export type DescribeIdentityPoolUsageRequest = Static<typeof DescribeIdentityPoolUsageRequestSchema>

export const DescribeIdentityUsageRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeIdentityUsageRequest',
    description: 'A request for information about the usage of an identity pool.',
  },
)

export type DescribeIdentityUsageRequest = Static<typeof DescribeIdentityUsageRequestSchema>

export const GetBulkPublishDetailsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetBulkPublishDetailsRequest',
    description: 'The input for the GetBulkPublishDetails operation.',
  },
)

export type GetBulkPublishDetailsRequest = Static<typeof GetBulkPublishDetailsRequestSchema>

export const GetCognitoEventsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetCognitoEventsRequest',
    description: 'A request for a list of the configured Cognito Events',
  },
)

export type GetCognitoEventsRequest = Static<typeof GetCognitoEventsRequestSchema>

export const GetIdentityPoolConfigurationRequestSchema = Type.Object(
  {},
  {
    ref: 'GetIdentityPoolConfigurationRequest',
    description: 'The input for the GetIdentityPoolConfiguration operation.',
  },
)

export type GetIdentityPoolConfigurationRequest = Static<
  typeof GetIdentityPoolConfigurationRequestSchema
>

export const IntegerStringSchema = Type.Integer({ ref: 'IntegerString' })

export type IntegerString = Static<typeof IntegerStringSchema>

export const ListDatasetsRequestSchema = Type.Object(
  {},
  { ref: 'ListDatasetsRequest', description: 'Request for a list of datasets for an identity.' },
)

export type ListDatasetsRequest = Static<typeof ListDatasetsRequestSchema>

export const ListIdentityPoolUsageRequestSchema = Type.Object(
  {},
  {
    ref: 'ListIdentityPoolUsageRequest',
    description: 'A request for usage information on an identity pool.',
  },
)

export type ListIdentityPoolUsageRequest = Static<typeof ListIdentityPoolUsageRequestSchema>

export const SyncSessionTokenSchema = Type.String({ ref: 'SyncSessionToken' })

export type SyncSessionToken = Static<typeof SyncSessionTokenSchema>

export const ListRecordsRequestSchema = Type.Object(
  {},
  { ref: 'ListRecordsRequest', description: 'A request for a list of records.' },
)

export type ListRecordsRequest = Static<typeof ListRecordsRequestSchema>

export const PlatformSchema = Type.Union(
  [Type.Literal('APNS'), Type.Literal('APNS_SANDBOX'), Type.Literal('GCM'), Type.Literal('ADM')],
  { ref: 'Platform' },
)

export type Platform = Static<typeof PlatformSchema>

export const PushTokenSchema = Type.String({ ref: 'PushToken' })

export type PushToken = Static<typeof PushTokenSchema>

export const RecordPatchListSchema = Type.Array(RecordPatchSchema, { ref: 'RecordPatchList' })

export type RecordPatchList = Static<typeof RecordPatchListSchema>

export const RegisterDeviceRequestSchema = Type.Object(
  {
    Platform: Type.Intersect([
      PlatformSchema,
      Type.Any({ description: 'The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX).' }),
    ]),
    Token: Type.Intersect([PushTokenSchema, Type.Any({ description: 'The push token.' })]),
  },
  { ref: 'RegisterDeviceRequest', description: 'A request to RegisterDevice.' },
)

export type RegisterDeviceRequest = Static<typeof RegisterDeviceRequestSchema>

export const SetCognitoEventsRequestSchema = Type.Object(
  { Events: Type.Intersect([EventsSchema, Type.Any({ description: 'The events to configure' })]) },
  { ref: 'SetCognitoEventsRequest', description: '<p>A request to configure Cognito Events"</p>"' },
)

export type SetCognitoEventsRequest = Static<typeof SetCognitoEventsRequestSchema>

export const SetIdentityPoolConfigurationRequestSchema = Type.Object(
  {
    PushSync: Type.Optional(
      Type.Intersect([
        PushSyncSchema,
        Type.Any({
          description: 'Options to apply to this identity pool for push synchronization.',
        }),
      ]),
    ),
    CognitoStreams: Type.Optional(
      Type.Intersect([
        CognitoStreamsSchema,
        Type.Any({
          description: 'Options to apply to this identity pool for Amazon Cognito streams.',
        }),
      ]),
    ),
  },
  {
    ref: 'SetIdentityPoolConfigurationRequest',
    description: 'The input for the SetIdentityPoolConfiguration operation.',
  },
)

export type SetIdentityPoolConfigurationRequest = Static<
  typeof SetIdentityPoolConfigurationRequestSchema
>

export const SubscribeToDatasetRequestSchema = Type.Object(
  {},
  { ref: 'SubscribeToDatasetRequest', description: 'A request to SubscribeToDatasetRequest.' },
)

export type SubscribeToDatasetRequest = Static<typeof SubscribeToDatasetRequestSchema>

export const UnsubscribeFromDatasetRequestSchema = Type.Object(
  {},
  { ref: 'UnsubscribeFromDatasetRequest', description: 'A request to UnsubscribeFromDataset.' },
)

export type UnsubscribeFromDatasetRequest = Static<typeof UnsubscribeFromDatasetRequestSchema>

export const UpdateRecordsRequestSchema = Type.Object(
  {
    DeviceId: Type.Optional(
      Type.Intersect([
        DeviceIdSchema,
        Type.Any({ description: 'The unique ID generated for this device by Cognito.' }),
      ]),
    ),
    RecordPatches: Type.Optional(
      Type.Intersect([
        RecordPatchListSchema,
        Type.Any({ description: 'A list of patch operations.' }),
      ]),
    ),
    SyncSessionToken: Type.Intersect([
      SyncSessionTokenSchema,
      Type.Any({
        description:
          'The SyncSessionToken returned by a previous call to ListRecords for this dataset and identity.',
      }),
    ]),
  },
  {
    ref: 'UpdateRecordsRequest',
    description:
      'A request to post updates to records or add and delete records for a dataset and user.',
  },
)

export type UpdateRecordsRequest = Static<typeof UpdateRecordsRequestSchema>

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
