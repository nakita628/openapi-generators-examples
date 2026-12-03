import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const IdentityPoolIdSchema = v.pipe(
  v.string(),
  v.regex(/[\w-]+:[0-9a-f-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(55),
)

export type IdentityPoolId = v.InferOutput<typeof IdentityPoolIdSchema>

export const BulkPublishResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityPoolId: v.intersect([
        IdentityPoolIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output for the BulkPublish operation.'),
)

export type BulkPublishResponse = v.InferOutput<typeof BulkPublishResponseSchema>

export const NotAuthorizedExceptionSchema = v.any()

export type NotAuthorizedException = v.InferOutput<typeof NotAuthorizedExceptionSchema>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InternalErrorExceptionSchema = v.any()

export type InternalErrorException = v.InferOutput<typeof InternalErrorExceptionSchema>

export const DuplicateRequestExceptionSchema = v.any()

export type DuplicateRequestException = v.InferOutput<typeof DuplicateRequestExceptionSchema>

export const AlreadyStreamedExceptionSchema = v.any()

export type AlreadyStreamedException = v.InferOutput<typeof AlreadyStreamedExceptionSchema>

export const IdentityIdSchema = v.pipe(
  v.string(),
  v.regex(/[\w-]+:[0-9a-f-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(55),
)

export type IdentityId = v.InferOutput<typeof IdentityIdSchema>

export const DatasetNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_.:-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DatasetName = v.InferOutput<typeof DatasetNameSchema>

export const DateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const DatasetSchema = v.pipe(
  v.partial(
    v.object({
      IdentityId: v.intersect([
        IdentityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
          ),
        ),
      ]),
      DatasetName: v.intersect([
        DatasetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "A string of up to 128 characters. Allowed characters are a-z, A-Z, 0-9, '_' (underscore), '-' (dash), and '.' (dot).",
          ),
        ),
      ]),
      CreationDate: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('Date on which the dataset was created.')),
      ]),
      LastModifiedDate: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('Date when the dataset was last modified.')),
      ]),
      LastModifiedBy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The device that made the last change to this dataset.')),
      ]),
      DataStorage: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('Total size in bytes of the records in this dataset.')),
      ]),
      NumRecords: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('Number of records in this dataset.')),
      ]),
    }),
  ),
  v.description(
    "A collection of data for an identity pool. An identity pool can have multiple datasets. A dataset is per identity and can be general or associated with a particular entity in an application (like a saved game). Datasets are automatically created if they don't exist. Data is synced by dataset, and a dataset can hold up to 1MB of key-value pairs.",
  ),
)

export type Dataset = v.InferOutput<typeof DatasetSchema>

export const DeleteDatasetResponseSchema = v.pipe(
  v.partial(
    v.object({
      Dataset: v.intersect([
        DatasetSchema,
        v.pipe(
          v.any(),
          v.description(
            "A collection of data for an identity pool. An identity pool can have multiple datasets. A dataset is per identity and can be general or associated with a particular entity in an application (like a saved game). Datasets are automatically created if they don't exist. Data is synced by dataset, and a dataset can hold up to 1MB of key-value pairs.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Response to a successful DeleteDataset request.'),
)

export type DeleteDatasetResponse = v.InferOutput<typeof DeleteDatasetResponseSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const ResourceConflictExceptionSchema = v.any()

export type ResourceConflictException = v.InferOutput<typeof ResourceConflictExceptionSchema>

export const DescribeDatasetResponseSchema = v.pipe(
  v.partial(
    v.object({
      Dataset: v.intersect([
        DatasetSchema,
        v.pipe(
          v.any(),
          v.description(
            "Meta data for a collection of data for an identity. An identity can have multiple datasets. A dataset can be general or associated with a particular entity in an application (like a saved game). Datasets are automatically created if they don't exist. Data is synced by dataset, and a dataset can hold up to 1MB of key-value pairs.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Response to a successful DescribeDataset request.'),
)

export type DescribeDatasetResponse = v.InferOutput<typeof DescribeDatasetResponseSchema>

export const IdentityPoolUsageSchema = v.pipe(
  v.partial(
    v.object({
      IdentityPoolId: v.intersect([
        IdentityPoolIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
          ),
        ),
      ]),
      SyncSessionsCount: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('Number of sync sessions for the identity pool.')),
      ]),
      DataStorage: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('Data storage information for the identity pool.')),
      ]),
      LastModifiedDate: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('Date on which the identity pool was last modified.')),
      ]),
    }),
  ),
  v.description('Usage information for the identity pool.'),
)

export type IdentityPoolUsage = v.InferOutput<typeof IdentityPoolUsageSchema>

export const DescribeIdentityPoolUsageResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityPoolUsage: v.intersect([
        IdentityPoolUsageSchema,
        v.pipe(v.any(), v.description('Information about the usage of the identity pool.')),
      ]),
    }),
  ),
  v.description('Response to a successful DescribeIdentityPoolUsage request.'),
)

export type DescribeIdentityPoolUsageResponse = v.InferOutput<
  typeof DescribeIdentityPoolUsageResponseSchema
>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const IdentityUsageSchema = v.pipe(
  v.partial(
    v.object({
      IdentityId: v.intersect([
        IdentityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
          ),
        ),
      ]),
      IdentityPoolId: v.intersect([
        IdentityPoolIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
          ),
        ),
      ]),
      LastModifiedDate: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('Date on which the identity was last modified.')),
      ]),
      DatasetCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Number of datasets for the identity.')),
      ]),
      DataStorage: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('Total data storage for this identity.')),
      ]),
    }),
  ),
  v.description('Usage information for the identity.'),
)

export type IdentityUsage = v.InferOutput<typeof IdentityUsageSchema>

export const DescribeIdentityUsageResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityUsage: v.intersect([
        IdentityUsageSchema,
        v.pipe(v.any(), v.description('Usage information for the identity.')),
      ]),
    }),
  ),
  v.description('The response to a successful DescribeIdentityUsage request.'),
)

export type DescribeIdentityUsageResponse = v.InferOutput<
  typeof DescribeIdentityUsageResponseSchema
>

export const BulkPublishStatusSchema = v.picklist([
  'NOT_STARTED',
  'IN_PROGRESS',
  'FAILED',
  'SUCCEEDED',
])

export type BulkPublishStatus = v.InferOutput<typeof BulkPublishStatusSchema>

export const GetBulkPublishDetailsResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityPoolId: v.intersect([
        IdentityPoolIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
          ),
        ),
      ]),
      BulkPublishStartTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The date/time at which the last bulk publish was initiated.'),
        ),
      ]),
      BulkPublishCompleteTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'If BulkPublishStatus is SUCCEEDED, the time the last bulk publish operation completed.',
          ),
        ),
      ]),
      BulkPublishStatus: v.intersect([
        BulkPublishStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Status of the last bulk publish operation, valid values are: <p>NOT_STARTED - No bulk publish has been requested for this identity pool</p> <p>IN_PROGRESS - Data is being published to the configured stream</p> <p>SUCCEEDED - All data for the identity pool has been published to the configured stream</p> <p>FAILED - Some portion of the data has failed to publish, check FailureMessage for the cause.</p>',
          ),
        ),
      ]),
      FailureMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If BulkPublishStatus is FAILED this field will contain the error message that caused the bulk publish to fail.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output for the GetBulkPublishDetails operation.'),
)

export type GetBulkPublishDetailsResponse = v.InferOutput<
  typeof GetBulkPublishDetailsResponseSchema
>

export const LambdaFunctionArnSchema = v.string()

export type LambdaFunctionArn = v.InferOutput<typeof LambdaFunctionArnSchema>

export const EventsSchema = v.record(v.string(), LambdaFunctionArnSchema)

export type Events = v.InferOutput<typeof EventsSchema>

export const GetCognitoEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Events: v.intersect([
        EventsSchema,
        v.pipe(
          v.any(),
          v.description('The Cognito Events returned from the GetCognitoEvents request'),
        ),
      ]),
    }),
  ),
  v.description('The response from the GetCognitoEvents request'),
)

export type GetCognitoEventsResponse = v.InferOutput<typeof GetCognitoEventsResponseSchema>

export const ApplicationArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:sns:[-0-9a-z]+:\d+:app\/[A-Z_]+\/[a-zA-Z0-9_.-]+/),
)

export type ApplicationArn = v.InferOutput<typeof ApplicationArnSchema>

export const ApplicationArnListSchema = v.array(ApplicationArnSchema)

export type ApplicationArnList = v.InferOutput<typeof ApplicationArnListSchema>

export const AssumeRoleArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:iam::\d+:role\/.*/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type AssumeRoleArn = v.InferOutput<typeof AssumeRoleArnSchema>

export const PushSyncSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationArns: v.intersect([
        ApplicationArnListSchema,
        v.pipe(
          v.any(),
          v.description('List of SNS platform application ARNs that could be used by clients.'),
        ),
      ]),
      RoleArn: v.intersect([
        AssumeRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'A role configured to allow Cognito to call SNS on behalf of the developer.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Configuration options to be applied to the identity pool.'),
)

export type PushSync = v.InferOutput<typeof PushSyncSchema>

export const StreamNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type StreamName = v.InferOutput<typeof StreamNameSchema>

export const StreamingStatusSchema = v.picklist(['ENABLED', 'DISABLED'])

export type StreamingStatus = v.InferOutput<typeof StreamingStatusSchema>

export const CognitoStreamsSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Cognito stream to receive updates. This stream must be in the developers account and in the same region as the identity pool.',
          ),
        ),
      ]),
      RoleArn: v.intersect([
        AssumeRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the role Amazon Cognito can assume in order to publish to the stream. This role must grant access to Amazon Cognito (cognito-sync) to invoke PutRecord on your Cognito stream.',
          ),
        ),
      ]),
      StreamingStatus: v.intersect([
        StreamingStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Status of the Cognito streams. Valid values are: <p>ENABLED - Streaming of updates to identity pool is enabled.</p> <p>DISABLED - Streaming of updates to identity pool is disabled. Bulk publish will also fail if StreamingStatus is DISABLED.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Configuration options for configure Cognito streams.'),
)

export type CognitoStreams = v.InferOutput<typeof CognitoStreamsSchema>

export const GetIdentityPoolConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityPoolId: v.intersect([
        IdentityPoolIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito.',
          ),
        ),
      ]),
      PushSync: v.intersect([
        PushSyncSchema,
        v.pipe(
          v.any(),
          v.description('Options to apply to this identity pool for push synchronization.'),
        ),
      ]),
      CognitoStreams: v.intersect([
        CognitoStreamsSchema,
        v.pipe(
          v.any(),
          v.description('Options to apply to this identity pool for Amazon Cognito streams.'),
        ),
      ]),
    }),
  ),
  v.description('The output for the GetIdentityPoolConfiguration operation.'),
)

export type GetIdentityPoolConfigurationResponse = v.InferOutput<
  typeof GetIdentityPoolConfigurationResponseSchema
>

export const DatasetListSchema = v.array(DatasetSchema)

export type DatasetList = v.InferOutput<typeof DatasetListSchema>

export const ListDatasetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Datasets: v.intersect([
        DatasetListSchema,
        v.pipe(v.any(), v.description('A set of datasets.')),
      ]),
      Count: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Number of datasets returned.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A pagination token for obtaining the next page of results.'),
        ),
      ]),
    }),
  ),
  v.description('Returned for a successful ListDatasets request.'),
)

export type ListDatasetsResponse = v.InferOutput<typeof ListDatasetsResponseSchema>

export const IdentityPoolUsageListSchema = v.array(IdentityPoolUsageSchema)

export type IdentityPoolUsageList = v.InferOutput<typeof IdentityPoolUsageListSchema>

export const ListIdentityPoolUsageResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityPoolUsages: v.intersect([
        IdentityPoolUsageListSchema,
        v.pipe(v.any(), v.description('Usage information for the identity pools.')),
      ]),
      MaxResults: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum number of results to be returned.')),
      ]),
      Count: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Total number of identities for the identity pool.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A pagination token for obtaining the next page of results.'),
        ),
      ]),
    }),
  ),
  v.description('Returned for a successful ListIdentityPoolUsage request.'),
)

export type ListIdentityPoolUsageResponse = v.InferOutput<
  typeof ListIdentityPoolUsageResponseSchema
>

export const RecordKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type RecordKey = v.InferOutput<typeof RecordKeySchema>

export const RecordValueSchema = v.pipe(v.string(), v.maxCodePoints(1048575))

export type RecordValue = v.InferOutput<typeof RecordValueSchema>

export const RecordSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        RecordKeySchema,
        v.pipe(v.any(), v.description('The key for the record.')),
      ]),
      Value: v.intersect([
        RecordValueSchema,
        v.pipe(v.any(), v.description('The value for the record.')),
      ]),
      SyncCount: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The server sync count for this record.')),
      ]),
      LastModifiedDate: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date on which the record was last modified.')),
      ]),
      LastModifiedBy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user/device that made the last change to this record.')),
      ]),
      DeviceLastModifiedDate: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The last modified date of the client device.')),
      ]),
    }),
  ),
  v.description('The basic data structure of a dataset.'),
)

export type Record = v.InferOutput<typeof RecordSchema>

export const RecordListSchema = v.array(RecordSchema)

export type RecordList = v.InferOutput<typeof RecordListSchema>

export const MergedDatasetNameListSchema = v.array(StringSchema)

export type MergedDatasetNameList = v.InferOutput<typeof MergedDatasetNameListSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ListRecordsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Records: v.intersect([
        RecordListSchema,
        v.pipe(v.any(), v.description('A list of all records.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A pagination token for obtaining the next page of results.'),
        ),
      ]),
      Count: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Total number of records.')),
      ]),
      DatasetSyncCount: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('Server sync count for this dataset.')),
      ]),
      LastModifiedBy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user/device that made the last change to this record.')),
      ]),
      MergedDatasetNames: v.intersect([
        MergedDatasetNameListSchema,
        v.pipe(v.any(), v.description('Names of merged datasets.')),
      ]),
      DatasetExists: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether the dataset exists.')),
      ]),
      DatasetDeletedAfterRequestedSyncCount: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A boolean value specifying whether to delete the dataset locally.'),
        ),
      ]),
      SyncSessionToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A token containing a session ID, identity ID, and expiration.'),
        ),
      ]),
    }),
  ),
  v.description('Returned for a successful ListRecordsRequest.'),
)

export type ListRecordsResponse = v.InferOutput<typeof ListRecordsResponseSchema>

export const DeviceIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type DeviceId = v.InferOutput<typeof DeviceIdSchema>

export const RegisterDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      DeviceId: v.intersect([
        DeviceIdSchema,
        v.pipe(v.any(), v.description('The unique ID generated for this device by Cognito.')),
      ]),
    }),
  ),
  v.description('Response to a RegisterDevice request.'),
)

export type RegisterDeviceResponse = v.InferOutput<typeof RegisterDeviceResponseSchema>

export const InvalidConfigurationExceptionSchema = v.any()

export type InvalidConfigurationException = v.InferOutput<
  typeof InvalidConfigurationExceptionSchema
>

export const SetIdentityPoolConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      IdentityPoolId: v.intersect([
        IdentityPoolIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito.',
          ),
        ),
      ]),
      PushSync: v.intersect([
        PushSyncSchema,
        v.pipe(
          v.any(),
          v.description('Options to apply to this identity pool for push synchronization.'),
        ),
      ]),
      CognitoStreams: v.intersect([
        CognitoStreamsSchema,
        v.pipe(
          v.any(),
          v.description('Options to apply to this identity pool for Amazon Cognito streams.'),
        ),
      ]),
    }),
  ),
  v.description('The output for the SetIdentityPoolConfiguration operation'),
)

export type SetIdentityPoolConfigurationResponse = v.InferOutput<
  typeof SetIdentityPoolConfigurationResponseSchema
>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const SubscribeToDatasetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response to a SubscribeToDataset request.'),
)

export type SubscribeToDatasetResponse = v.InferOutput<typeof SubscribeToDatasetResponseSchema>

export const UnsubscribeFromDatasetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response to an UnsubscribeFromDataset request.'),
)

export type UnsubscribeFromDatasetResponse = v.InferOutput<
  typeof UnsubscribeFromDatasetResponseSchema
>

export const UpdateRecordsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Records: v.intersect([
        RecordListSchema,
        v.pipe(v.any(), v.description('A list of records that have been updated.')),
      ]),
    }),
  ),
  v.description('Returned for a successful UpdateRecordsRequest.'),
)

export type UpdateRecordsResponse = v.InferOutput<typeof UpdateRecordsResponseSchema>

export const OperationSchema = v.picklist(['replace', 'remove'])

export type Operation = v.InferOutput<typeof OperationSchema>

export const RecordPatchSchema = v.pipe(
  v.object({
    Op: v.intersect([
      OperationSchema,
      v.pipe(v.any(), v.description('An operation, either replace or remove.')),
    ]),
    Key: v.intersect([
      RecordKeySchema,
      v.pipe(v.any(), v.description('The key associated with the record patch.')),
    ]),
    Value: v.optional(
      v.intersect([
        RecordValueSchema,
        v.pipe(v.any(), v.description('The value associated with the record patch.')),
      ]),
    ),
    SyncCount: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description('Last known server sync count for this record. Set to 0 if unknown.'),
      ),
    ]),
    DeviceLastModifiedDate: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The last modified date of the client device.')),
      ]),
    ),
  }),
  v.description('An update operation for a record.'),
)

export type RecordPatch = v.InferOutput<typeof RecordPatchSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const InvalidLambdaFunctionOutputExceptionSchema = v.any()

export type InvalidLambdaFunctionOutputException = v.InferOutput<
  typeof InvalidLambdaFunctionOutputExceptionSchema
>

export const LambdaThrottledExceptionSchema = v.any()

export type LambdaThrottledException = v.InferOutput<typeof LambdaThrottledExceptionSchema>

export const BulkPublishRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the BulkPublish operation.'),
)

export type BulkPublishRequest = v.InferOutput<typeof BulkPublishRequestSchema>

export const ClientContextSchema = v.string()

export type ClientContext = v.InferOutput<typeof ClientContextSchema>

export const CognitoEventTypeSchema = v.string()

export type CognitoEventType = v.InferOutput<typeof CognitoEventTypeSchema>

export const DeleteDatasetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to delete the specific dataset.'),
)

export type DeleteDatasetRequest = v.InferOutput<typeof DeleteDatasetRequestSchema>

export const DescribeDatasetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request for meta data about a dataset (creation date, number of records, size) by owner and dataset name.',
  ),
)

export type DescribeDatasetRequest = v.InferOutput<typeof DescribeDatasetRequestSchema>

export const DescribeIdentityPoolUsageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request for usage information about the identity pool.'),
)

export type DescribeIdentityPoolUsageRequest = v.InferOutput<
  typeof DescribeIdentityPoolUsageRequestSchema
>

export const DescribeIdentityUsageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request for information about the usage of an identity pool.'),
)

export type DescribeIdentityUsageRequest = v.InferOutput<typeof DescribeIdentityUsageRequestSchema>

export const GetBulkPublishDetailsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the GetBulkPublishDetails operation.'),
)

export type GetBulkPublishDetailsRequest = v.InferOutput<typeof GetBulkPublishDetailsRequestSchema>

export const GetCognitoEventsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request for a list of the configured Cognito Events'),
)

export type GetCognitoEventsRequest = v.InferOutput<typeof GetCognitoEventsRequestSchema>

export const GetIdentityPoolConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the GetIdentityPoolConfiguration operation.'),
)

export type GetIdentityPoolConfigurationRequest = v.InferOutput<
  typeof GetIdentityPoolConfigurationRequestSchema
>

export const IntegerStringSchema = v.pipe(v.number(), v.integer())

export type IntegerString = v.InferOutput<typeof IntegerStringSchema>

export const ListDatasetsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for a list of datasets for an identity.'),
)

export type ListDatasetsRequest = v.InferOutput<typeof ListDatasetsRequestSchema>

export const ListIdentityPoolUsageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request for usage information on an identity pool.'),
)

export type ListIdentityPoolUsageRequest = v.InferOutput<typeof ListIdentityPoolUsageRequestSchema>

export const SyncSessionTokenSchema = v.string()

export type SyncSessionToken = v.InferOutput<typeof SyncSessionTokenSchema>

export const ListRecordsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request for a list of records.'),
)

export type ListRecordsRequest = v.InferOutput<typeof ListRecordsRequestSchema>

export const PlatformSchema = v.picklist(['APNS', 'APNS_SANDBOX', 'GCM', 'ADM'])

export type Platform = v.InferOutput<typeof PlatformSchema>

export const PushTokenSchema = v.string()

export type PushToken = v.InferOutput<typeof PushTokenSchema>

export const RecordPatchListSchema = v.array(RecordPatchSchema)

export type RecordPatchList = v.InferOutput<typeof RecordPatchListSchema>

export const RegisterDeviceRequestSchema = v.pipe(
  v.object({
    Platform: v.intersect([
      PlatformSchema,
      v.pipe(v.any(), v.description('The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX).')),
    ]),
    Token: v.intersect([PushTokenSchema, v.pipe(v.any(), v.description('The push token.'))]),
  }),
  v.description('A request to RegisterDevice.'),
)

export type RegisterDeviceRequest = v.InferOutput<typeof RegisterDeviceRequestSchema>

export const SetCognitoEventsRequestSchema = v.pipe(
  v.object({
    Events: v.intersect([EventsSchema, v.pipe(v.any(), v.description('The events to configure'))]),
  }),
  v.description('<p>A request to configure Cognito Events"</p>"'),
)

export type SetCognitoEventsRequest = v.InferOutput<typeof SetCognitoEventsRequestSchema>

export const SetIdentityPoolConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      PushSync: v.intersect([
        PushSyncSchema,
        v.pipe(
          v.any(),
          v.description('Options to apply to this identity pool for push synchronization.'),
        ),
      ]),
      CognitoStreams: v.intersect([
        CognitoStreamsSchema,
        v.pipe(
          v.any(),
          v.description('Options to apply to this identity pool for Amazon Cognito streams.'),
        ),
      ]),
    }),
  ),
  v.description('The input for the SetIdentityPoolConfiguration operation.'),
)

export type SetIdentityPoolConfigurationRequest = v.InferOutput<
  typeof SetIdentityPoolConfigurationRequestSchema
>

export const SubscribeToDatasetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to SubscribeToDatasetRequest.'),
)

export type SubscribeToDatasetRequest = v.InferOutput<typeof SubscribeToDatasetRequestSchema>

export const UnsubscribeFromDatasetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to UnsubscribeFromDataset.'),
)

export type UnsubscribeFromDatasetRequest = v.InferOutput<
  typeof UnsubscribeFromDatasetRequestSchema
>

export const UpdateRecordsRequestSchema = v.pipe(
  v.object({
    DeviceId: v.optional(
      v.intersect([
        DeviceIdSchema,
        v.pipe(v.any(), v.description('The unique ID generated for this device by Cognito.')),
      ]),
    ),
    RecordPatches: v.optional(
      v.intersect([
        RecordPatchListSchema,
        v.pipe(v.any(), v.description('A list of patch operations.')),
      ]),
    ),
    SyncSessionToken: v.intersect([
      SyncSessionTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The SyncSessionToken returned by a previous call to ListRecords for this dataset and identity.',
        ),
      ),
    ]),
  }),
  v.description(
    'A request to post updates to records or add and delete records for a dataset and user.',
  ),
)

export type UpdateRecordsRequest = v.InferOutput<typeof UpdateRecordsRequestSchema>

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

export const postIdentitypoolsIdentityPoolIdBulkpublishHandler = defineHandler({
  param: v.object({
    IdentityPoolId: v.pipe(
      v.string(),
      v.regex(/[\w-]+:[0-9a-f-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(55),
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
  response: BulkPublishResponseSchema,
})

export const getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameHandler =
  defineHandler({
    param: v.object({
      IdentityPoolId: v.pipe(
        v.string(),
        v.regex(/[\w-]+:[0-9a-f-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(55),
      ),
      IdentityId: v.pipe(
        v.string(),
        v.regex(/[\w-]+:[0-9a-f-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(55),
      ),
      DatasetName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9_.:-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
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
    response: DescribeDatasetResponseSchema,
  })

export const postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameHandler =
  defineHandler({
    param: v.object({
      IdentityPoolId: v.pipe(
        v.string(),
        v.regex(/[\w-]+:[0-9a-f-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(55),
      ),
      IdentityId: v.pipe(
        v.string(),
        v.regex(/[\w-]+:[0-9a-f-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(55),
      ),
      DatasetName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9_.:-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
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
        'x-amz-client-context': v.string(),
      }),
    ),
    json: v.object({
      DeviceId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The unique ID generated for this device by Cognito.'),
        ),
      ),
      RecordPatches: v.optional(
        v.pipe(v.array(RecordPatchSchema), v.description('A list of patch operations.')),
      ),
      SyncSessionToken: v.pipe(
        v.string(),
        v.description(
          'The SyncSessionToken returned by a previous call to ListRecords for this dataset and identity.',
        ),
      ),
    }),
    response: UpdateRecordsResponseSchema,
  })

export const deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameHandler =
  defineHandler({
    param: v.object({
      IdentityPoolId: v.pipe(
        v.string(),
        v.regex(/[\w-]+:[0-9a-f-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(55),
      ),
      IdentityId: v.pipe(
        v.string(),
        v.regex(/[\w-]+:[0-9a-f-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(55),
      ),
      DatasetName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9_.:-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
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
    response: DeleteDatasetResponseSchema,
  })

export const getIdentitypoolsIdentityPoolIdHandler = defineHandler({
  param: v.object({
    IdentityPoolId: v.pipe(
      v.string(),
      v.regex(/[\w-]+:[0-9a-f-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(55),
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
  response: DescribeIdentityPoolUsageResponseSchema,
})

export const getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdHandler = defineHandler({
  param: v.object({
    IdentityPoolId: v.pipe(
      v.string(),
      v.regex(/[\w-]+:[0-9a-f-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(55),
    ),
    IdentityId: v.pipe(
      v.string(),
      v.regex(/[\w-]+:[0-9a-f-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(55),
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
  response: DescribeIdentityUsageResponseSchema,
})

export const postIdentitypoolsIdentityPoolIdGetBulkPublishDetailsHandler = defineHandler({
  param: v.object({
    IdentityPoolId: v.pipe(
      v.string(),
      v.regex(/[\w-]+:[0-9a-f-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(55),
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
  response: GetBulkPublishDetailsResponseSchema,
})

export const getIdentitypoolsIdentityPoolIdEventsHandler = defineHandler({
  param: v.object({
    IdentityPoolId: v.pipe(
      v.string(),
      v.regex(/[\w-]+:[0-9a-f-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(55),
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
  response: GetCognitoEventsResponseSchema,
})

export const postIdentitypoolsIdentityPoolIdEventsHandler = defineHandler({
  param: v.object({
    IdentityPoolId: v.pipe(
      v.string(),
      v.regex(/[\w-]+:[0-9a-f-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(55),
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
    Events: v.pipe(
      v.record(v.string(), LambdaFunctionArnSchema),
      v.description('The events to configure'),
    ),
  }),
})

export const getIdentitypoolsIdentityPoolIdConfigurationHandler = defineHandler({
  param: v.object({
    IdentityPoolId: v.pipe(
      v.string(),
      v.regex(/[\w-]+:[0-9a-f-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(55),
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
  response: GetIdentityPoolConfigurationResponseSchema,
})

export const postIdentitypoolsIdentityPoolIdConfigurationHandler = defineHandler({
  param: v.object({
    IdentityPoolId: v.pipe(
      v.string(),
      v.regex(/[\w-]+:[0-9a-f-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(55),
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
      PushSync: v.pipe(
        v.partial(
          v.object({
            ApplicationArns: v.intersect([
              ApplicationArnListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'List of SNS platform application ARNs that could be used by clients.',
                ),
              ),
            ]),
            RoleArn: v.intersect([
              AssumeRoleArnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A role configured to allow Cognito to call SNS on behalf of the developer.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Configuration options to be applied to the identity pool.'),
      ),
      CognitoStreams: v.pipe(
        v.partial(
          v.object({
            StreamName: v.intersect([
              StreamNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the Cognito stream to receive updates. This stream must be in the developers account and in the same region as the identity pool.',
                ),
              ),
            ]),
            RoleArn: v.intersect([
              AssumeRoleArnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The ARN of the role Amazon Cognito can assume in order to publish to the stream. This role must grant access to Amazon Cognito (cognito-sync) to invoke PutRecord on your Cognito stream.',
                ),
              ),
            ]),
            StreamingStatus: v.intersect([
              StreamingStatusSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Status of the Cognito streams. Valid values are: <p>ENABLED - Streaming of updates to identity pool is enabled.</p> <p>DISABLED - Streaming of updates to identity pool is disabled. Bulk publish will also fail if StreamingStatus is DISABLED.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description('Configuration options for configure Cognito streams.'),
      ),
    }),
  ),
  response: SetIdentityPoolConfigurationResponseSchema,
})

export const getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsHandler = defineHandler({
  param: v.object({
    IdentityPoolId: v.pipe(
      v.string(),
      v.regex(/[\w-]+:[0-9a-f-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(55),
    ),
    IdentityId: v.pipe(
      v.string(),
      v.regex(/[\w-]+:[0-9a-f-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(55),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  response: ListDatasetsResponseSchema,
})

export const getIdentitypoolsHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  response: ListIdentityPoolUsageResponseSchema,
})

export const getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsHandler =
  defineHandler({
    param: v.object({
      IdentityPoolId: v.pipe(
        v.string(),
        v.regex(/[\w-]+:[0-9a-f-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(55),
      ),
      IdentityId: v.pipe(
        v.string(),
        v.regex(/[\w-]+:[0-9a-f-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(55),
      ),
      DatasetName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9_.:-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
    query: v.partial(
      v.object({
        lastSyncCount: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        nextToken: v.string(),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        syncSessionToken: v.string(),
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
    response: ListRecordsResponseSchema,
  })

export const postIdentitypoolsIdentityPoolIdIdentityIdentityIdDeviceHandler = defineHandler({
  param: v.object({
    IdentityPoolId: v.pipe(
      v.string(),
      v.regex(/[\w-]+:[0-9a-f-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(55),
    ),
    IdentityId: v.pipe(
      v.string(),
      v.regex(/[\w-]+:[0-9a-f-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(55),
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
    Platform: v.pipe(
      v.picklist(['APNS', 'APNS_SANDBOX', 'GCM', 'ADM']),
      v.description('The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX).'),
    ),
    Token: v.pipe(v.string(), v.description('The push token.')),
  }),
  response: RegisterDeviceResponseSchema,
})

export const postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdHandler =
  defineHandler({
    param: v.object({
      IdentityPoolId: v.pipe(
        v.string(),
        v.regex(/[\w-]+:[0-9a-f-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(55),
      ),
      IdentityId: v.pipe(
        v.string(),
        v.regex(/[\w-]+:[0-9a-f-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(55),
      ),
      DatasetName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9_.:-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      DeviceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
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
    response: SubscribeToDatasetResponseSchema,
  })

export const deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdHandler =
  defineHandler({
    param: v.object({
      IdentityPoolId: v.pipe(
        v.string(),
        v.regex(/[\w-]+:[0-9a-f-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(55),
      ),
      IdentityId: v.pipe(
        v.string(),
        v.regex(/[\w-]+:[0-9a-f-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(55),
      ),
      DatasetName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9_.:-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      DeviceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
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
    response: UnsubscribeFromDatasetResponseSchema,
  })
