import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const IdentityPoolIdSchema = z
  .string()
  .regex(/[\w-]+:[0-9a-f-]+/)
  .min(1)
  .max(55)

export type IdentityPoolId = z.infer<typeof IdentityPoolIdSchema>

export const BulkPublishResponseSchema = z
  .object({
    IdentityPoolId: z
      .intersection(
        IdentityPoolIdSchema,
        z
          .any()
          .meta({
            description:
              'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for the BulkPublish operation.' })

export type BulkPublishResponse = z.infer<typeof BulkPublishResponseSchema>

export const NotAuthorizedExceptionSchema = z.any()

export type NotAuthorizedException = z.infer<typeof NotAuthorizedExceptionSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InternalErrorExceptionSchema = z.any()

export type InternalErrorException = z.infer<typeof InternalErrorExceptionSchema>

export const DuplicateRequestExceptionSchema = z.any()

export type DuplicateRequestException = z.infer<typeof DuplicateRequestExceptionSchema>

export const AlreadyStreamedExceptionSchema = z.any()

export type AlreadyStreamedException = z.infer<typeof AlreadyStreamedExceptionSchema>

export const IdentityIdSchema = z
  .string()
  .regex(/[\w-]+:[0-9a-f-]+/)
  .min(1)
  .max(55)

export type IdentityId = z.infer<typeof IdentityIdSchema>

export const DatasetNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.:-]+/)
  .min(1)
  .max(128)

export type DatasetName = z.infer<typeof DatasetNameSchema>

export const DateSchema = z.iso.datetime({ offset: true })

export type Date = z.infer<typeof DateSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const DatasetSchema = z
  .object({
    IdentityId: z
      .intersection(
        IdentityIdSchema,
        z
          .any()
          .meta({
            description:
              'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
          }),
      )
      .exactOptional(),
    DatasetName: z
      .intersection(
        DatasetNameSchema,
        z
          .any()
          .meta({
            description:
              "A string of up to 128 characters. Allowed characters are a-z, A-Z, 0-9, '_' (underscore), '-' (dash), and '.' (dot).",
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'Date on which the dataset was created.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'Date when the dataset was last modified.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The device that made the last change to this dataset.' }),
      )
      .exactOptional(),
    DataStorage: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'Total size in bytes of the records in this dataset.' }),
      )
      .exactOptional(),
    NumRecords: z
      .intersection(LongSchema, z.any().meta({ description: 'Number of records in this dataset.' }))
      .exactOptional(),
  })
  .meta({
    description:
      "A collection of data for an identity pool. An identity pool can have multiple datasets. A dataset is per identity and can be general or associated with a particular entity in an application (like a saved game). Datasets are automatically created if they don't exist. Data is synced by dataset, and a dataset can hold up to 1MB of key-value pairs.",
  })

export type Dataset = z.infer<typeof DatasetSchema>

export const DeleteDatasetResponseSchema = z
  .object({
    Dataset: z
      .intersection(
        DatasetSchema,
        z
          .any()
          .meta({
            description:
              "A collection of data for an identity pool. An identity pool can have multiple datasets. A dataset is per identity and can be general or associated with a particular entity in an application (like a saved game). Datasets are automatically created if they don't exist. Data is synced by dataset, and a dataset can hold up to 1MB of key-value pairs.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response to a successful DeleteDataset request.' })

export type DeleteDatasetResponse = z.infer<typeof DeleteDatasetResponseSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const ResourceConflictExceptionSchema = z.any()

export type ResourceConflictException = z.infer<typeof ResourceConflictExceptionSchema>

export const DescribeDatasetResponseSchema = z
  .object({
    Dataset: z
      .intersection(
        DatasetSchema,
        z
          .any()
          .meta({
            description:
              "Meta data for a collection of data for an identity. An identity can have multiple datasets. A dataset can be general or associated with a particular entity in an application (like a saved game). Datasets are automatically created if they don't exist. Data is synced by dataset, and a dataset can hold up to 1MB of key-value pairs.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response to a successful DescribeDataset request.' })

export type DescribeDatasetResponse = z.infer<typeof DescribeDatasetResponseSchema>

export const IdentityPoolUsageSchema = z
  .object({
    IdentityPoolId: z
      .intersection(
        IdentityPoolIdSchema,
        z
          .any()
          .meta({
            description:
              'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
          }),
      )
      .exactOptional(),
    SyncSessionsCount: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'Number of sync sessions for the identity pool.' }),
      )
      .exactOptional(),
    DataStorage: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'Data storage information for the identity pool.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'Date on which the identity pool was last modified.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Usage information for the identity pool.' })

export type IdentityPoolUsage = z.infer<typeof IdentityPoolUsageSchema>

export const DescribeIdentityPoolUsageResponseSchema = z
  .object({
    IdentityPoolUsage: z
      .intersection(
        IdentityPoolUsageSchema,
        z.any().meta({ description: 'Information about the usage of the identity pool.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response to a successful DescribeIdentityPoolUsage request.' })

export type DescribeIdentityPoolUsageResponse = z.infer<
  typeof DescribeIdentityPoolUsageResponseSchema
>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const IdentityUsageSchema = z
  .object({
    IdentityId: z
      .intersection(
        IdentityIdSchema,
        z
          .any()
          .meta({
            description:
              'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
          }),
      )
      .exactOptional(),
    IdentityPoolId: z
      .intersection(
        IdentityPoolIdSchema,
        z
          .any()
          .meta({
            description:
              'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
          }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'Date on which the identity was last modified.' }),
      )
      .exactOptional(),
    DatasetCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Number of datasets for the identity.' }),
      )
      .exactOptional(),
    DataStorage: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'Total data storage for this identity.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Usage information for the identity.' })

export type IdentityUsage = z.infer<typeof IdentityUsageSchema>

export const DescribeIdentityUsageResponseSchema = z
  .object({
    IdentityUsage: z
      .intersection(
        IdentityUsageSchema,
        z.any().meta({ description: 'Usage information for the identity.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response to a successful DescribeIdentityUsage request.' })

export type DescribeIdentityUsageResponse = z.infer<typeof DescribeIdentityUsageResponseSchema>

export const BulkPublishStatusSchema = z.enum(['NOT_STARTED', 'IN_PROGRESS', 'FAILED', 'SUCCEEDED'])

export type BulkPublishStatus = z.infer<typeof BulkPublishStatusSchema>

export const GetBulkPublishDetailsResponseSchema = z
  .object({
    IdentityPoolId: z
      .intersection(
        IdentityPoolIdSchema,
        z
          .any()
          .meta({
            description:
              'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
          }),
      )
      .exactOptional(),
    BulkPublishStartTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The date/time at which the last bulk publish was initiated.' }),
      )
      .exactOptional(),
    BulkPublishCompleteTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'If BulkPublishStatus is SUCCEEDED, the time the last bulk publish operation completed.',
          }),
      )
      .exactOptional(),
    BulkPublishStatus: z
      .intersection(
        BulkPublishStatusSchema,
        z
          .any()
          .meta({
            description:
              'Status of the last bulk publish operation, valid values are: <p>NOT_STARTED - No bulk publish has been requested for this identity pool</p> <p>IN_PROGRESS - Data is being published to the configured stream</p> <p>SUCCEEDED - All data for the identity pool has been published to the configured stream</p> <p>FAILED - Some portion of the data has failed to publish, check FailureMessage for the cause.</p>',
          }),
      )
      .exactOptional(),
    FailureMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If BulkPublishStatus is FAILED this field will contain the error message that caused the bulk publish to fail.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for the GetBulkPublishDetails operation.' })

export type GetBulkPublishDetailsResponse = z.infer<typeof GetBulkPublishDetailsResponseSchema>

export const LambdaFunctionArnSchema = z.string()

export type LambdaFunctionArn = z.infer<typeof LambdaFunctionArnSchema>

export const EventsSchema = z.record(z.string(), LambdaFunctionArnSchema)

export type Events = z.infer<typeof EventsSchema>

export const GetCognitoEventsResponseSchema = z
  .object({
    Events: z
      .intersection(
        EventsSchema,
        z
          .any()
          .meta({ description: 'The Cognito Events returned from the GetCognitoEvents request' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response from the GetCognitoEvents request' })

export type GetCognitoEventsResponse = z.infer<typeof GetCognitoEventsResponseSchema>

export const ApplicationArnSchema = z
  .string()
  .regex(/arn:aws:sns:[-0-9a-z]+:\d+:app\/[A-Z_]+\/[a-zA-Z0-9_.-]+/)

export type ApplicationArn = z.infer<typeof ApplicationArnSchema>

export const ApplicationArnListSchema = z.array(ApplicationArnSchema)

export type ApplicationArnList = z.infer<typeof ApplicationArnListSchema>

export const AssumeRoleArnSchema = z
  .string()
  .regex(/arn:aws:iam::\d+:role\/.*/)
  .min(20)
  .max(2048)

export type AssumeRoleArn = z.infer<typeof AssumeRoleArnSchema>

export const PushSyncSchema = z
  .object({
    ApplicationArns: z
      .intersection(
        ApplicationArnListSchema,
        z
          .any()
          .meta({
            description: 'List of SNS platform application ARNs that could be used by clients.',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        AssumeRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'A role configured to allow Cognito to call SNS on behalf of the developer.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration options to be applied to the identity pool.' })

export type PushSync = z.infer<typeof PushSyncSchema>

export const StreamNameSchema = z.string().min(1).max(128)

export type StreamName = z.infer<typeof StreamNameSchema>

export const StreamingStatusSchema = z.enum(['ENABLED', 'DISABLED'])

export type StreamingStatus = z.infer<typeof StreamingStatusSchema>

export const CognitoStreamsSchema = z
  .object({
    StreamName: z
      .intersection(
        StreamNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Cognito stream to receive updates. This stream must be in the developers account and in the same region as the identity pool.',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        AssumeRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the role Amazon Cognito can assume in order to publish to the stream. This role must grant access to Amazon Cognito (cognito-sync) to invoke PutRecord on your Cognito stream.',
          }),
      )
      .exactOptional(),
    StreamingStatus: z
      .intersection(
        StreamingStatusSchema,
        z
          .any()
          .meta({
            description:
              'Status of the Cognito streams. Valid values are: <p>ENABLED - Streaming of updates to identity pool is enabled.</p> <p>DISABLED - Streaming of updates to identity pool is disabled. Bulk publish will also fail if StreamingStatus is DISABLED.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration options for configure Cognito streams.' })

export type CognitoStreams = z.infer<typeof CognitoStreamsSchema>

export const GetIdentityPoolConfigurationResponseSchema = z
  .object({
    IdentityPoolId: z
      .intersection(
        IdentityPoolIdSchema,
        z
          .any()
          .meta({
            description:
              'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito.',
          }),
      )
      .exactOptional(),
    PushSync: z
      .intersection(
        PushSyncSchema,
        z
          .any()
          .meta({
            description: 'Options to apply to this identity pool for push synchronization.',
          }),
      )
      .exactOptional(),
    CognitoStreams: z
      .intersection(
        CognitoStreamsSchema,
        z
          .any()
          .meta({
            description: 'Options to apply to this identity pool for Amazon Cognito streams.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for the GetIdentityPoolConfiguration operation.' })

export type GetIdentityPoolConfigurationResponse = z.infer<
  typeof GetIdentityPoolConfigurationResponseSchema
>

export const DatasetListSchema = z.array(DatasetSchema)

export type DatasetList = z.infer<typeof DatasetListSchema>

export const ListDatasetsResponseSchema = z
  .object({
    Datasets: z
      .intersection(DatasetListSchema, z.any().meta({ description: 'A set of datasets.' }))
      .exactOptional(),
    Count: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Number of datasets returned.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A pagination token for obtaining the next page of results.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returned for a successful ListDatasets request.' })

export type ListDatasetsResponse = z.infer<typeof ListDatasetsResponseSchema>

export const IdentityPoolUsageListSchema = z.array(IdentityPoolUsageSchema)

export type IdentityPoolUsageList = z.infer<typeof IdentityPoolUsageListSchema>

export const ListIdentityPoolUsageResponseSchema = z
  .object({
    IdentityPoolUsages: z
      .intersection(
        IdentityPoolUsageListSchema,
        z.any().meta({ description: 'Usage information for the identity pools.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The maximum number of results to be returned.' }),
      )
      .exactOptional(),
    Count: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Total number of identities for the identity pool.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A pagination token for obtaining the next page of results.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returned for a successful ListIdentityPoolUsage request.' })

export type ListIdentityPoolUsageResponse = z.infer<typeof ListIdentityPoolUsageResponseSchema>

export const RecordKeySchema = z.string().min(1).max(1024)

export type RecordKey = z.infer<typeof RecordKeySchema>

export const RecordValueSchema = z.string().max(1048575)

export type RecordValue = z.infer<typeof RecordValueSchema>

export const RecordSchema = z
  .object({
    Key: z
      .intersection(RecordKeySchema, z.any().meta({ description: 'The key for the record.' }))
      .exactOptional(),
    Value: z
      .intersection(RecordValueSchema, z.any().meta({ description: 'The value for the record.' }))
      .exactOptional(),
    SyncCount: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The server sync count for this record.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date on which the record was last modified.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user/device that made the last change to this record.' }),
      )
      .exactOptional(),
    DeviceLastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The last modified date of the client device.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The basic data structure of a dataset.' })

export type Record = z.infer<typeof RecordSchema>

export const RecordListSchema = z.array(RecordSchema)

export type RecordList = z.infer<typeof RecordListSchema>

export const MergedDatasetNameListSchema = z.array(StringSchema)

export type MergedDatasetNameList = z.infer<typeof MergedDatasetNameListSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const ListRecordsResponseSchema = z
  .object({
    Records: z
      .intersection(RecordListSchema, z.any().meta({ description: 'A list of all records.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A pagination token for obtaining the next page of results.' }),
      )
      .exactOptional(),
    Count: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Total number of records.' }))
      .exactOptional(),
    DatasetSyncCount: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'Server sync count for this dataset.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user/device that made the last change to this record.' }),
      )
      .exactOptional(),
    MergedDatasetNames: z
      .intersection(
        MergedDatasetNameListSchema,
        z.any().meta({ description: 'Names of merged datasets.' }),
      )
      .exactOptional(),
    DatasetExists: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether the dataset exists.' }),
      )
      .exactOptional(),
    DatasetDeletedAfterRequestedSyncCount: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'A boolean value specifying whether to delete the dataset locally.',
          }),
      )
      .exactOptional(),
    SyncSessionToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'A token containing a session ID, identity ID, and expiration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returned for a successful ListRecordsRequest.' })

export type ListRecordsResponse = z.infer<typeof ListRecordsResponseSchema>

export const DeviceIdSchema = z.string().min(1).max(256)

export type DeviceId = z.infer<typeof DeviceIdSchema>

export const RegisterDeviceResponseSchema = z
  .object({
    DeviceId: z
      .intersection(
        DeviceIdSchema,
        z.any().meta({ description: 'The unique ID generated for this device by Cognito.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response to a RegisterDevice request.' })

export type RegisterDeviceResponse = z.infer<typeof RegisterDeviceResponseSchema>

export const InvalidConfigurationExceptionSchema = z.any()

export type InvalidConfigurationException = z.infer<typeof InvalidConfigurationExceptionSchema>

export const SetIdentityPoolConfigurationResponseSchema = z
  .object({
    IdentityPoolId: z
      .intersection(
        IdentityPoolIdSchema,
        z
          .any()
          .meta({
            description:
              'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito.',
          }),
      )
      .exactOptional(),
    PushSync: z
      .intersection(
        PushSyncSchema,
        z
          .any()
          .meta({
            description: 'Options to apply to this identity pool for push synchronization.',
          }),
      )
      .exactOptional(),
    CognitoStreams: z
      .intersection(
        CognitoStreamsSchema,
        z
          .any()
          .meta({
            description: 'Options to apply to this identity pool for Amazon Cognito streams.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for the SetIdentityPoolConfiguration operation' })

export type SetIdentityPoolConfigurationResponse = z.infer<
  typeof SetIdentityPoolConfigurationResponseSchema
>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const SubscribeToDatasetResponseSchema = z
  .object({})
  .meta({ description: 'Response to a SubscribeToDataset request.' })

export type SubscribeToDatasetResponse = z.infer<typeof SubscribeToDatasetResponseSchema>

export const UnsubscribeFromDatasetResponseSchema = z
  .object({})
  .meta({ description: 'Response to an UnsubscribeFromDataset request.' })

export type UnsubscribeFromDatasetResponse = z.infer<typeof UnsubscribeFromDatasetResponseSchema>

export const UpdateRecordsResponseSchema = z
  .object({
    Records: z
      .intersection(
        RecordListSchema,
        z.any().meta({ description: 'A list of records that have been updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returned for a successful UpdateRecordsRequest.' })

export type UpdateRecordsResponse = z.infer<typeof UpdateRecordsResponseSchema>

export const OperationSchema = z.enum(['replace', 'remove'])

export type Operation = z.infer<typeof OperationSchema>

export const RecordPatchSchema = z
  .object({
    Op: z.intersection(
      OperationSchema,
      z.any().meta({ description: 'An operation, either replace or remove.' }),
    ),
    Key: z.intersection(
      RecordKeySchema,
      z.any().meta({ description: 'The key associated with the record patch.' }),
    ),
    Value: z
      .intersection(
        RecordValueSchema,
        z.any().meta({ description: 'The value associated with the record patch.' }),
      )
      .exactOptional(),
    SyncCount: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description: 'Last known server sync count for this record. Set to 0 if unknown.',
        }),
    ),
    DeviceLastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The last modified date of the client device.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An update operation for a record.' })

export type RecordPatch = z.infer<typeof RecordPatchSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const InvalidLambdaFunctionOutputExceptionSchema = z.any()

export type InvalidLambdaFunctionOutputException = z.infer<
  typeof InvalidLambdaFunctionOutputExceptionSchema
>

export const LambdaThrottledExceptionSchema = z.any()

export type LambdaThrottledException = z.infer<typeof LambdaThrottledExceptionSchema>

export const BulkPublishRequestSchema = z
  .object({})
  .meta({ description: 'The input for the BulkPublish operation.' })

export type BulkPublishRequest = z.infer<typeof BulkPublishRequestSchema>

export const ClientContextSchema = z.string()

export type ClientContext = z.infer<typeof ClientContextSchema>

export const CognitoEventTypeSchema = z.string()

export type CognitoEventType = z.infer<typeof CognitoEventTypeSchema>

export const DeleteDatasetRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete the specific dataset.' })

export type DeleteDatasetRequest = z.infer<typeof DeleteDatasetRequestSchema>

export const DescribeDatasetRequestSchema = z
  .object({})
  .meta({
    description:
      'A request for meta data about a dataset (creation date, number of records, size) by owner and dataset name.',
  })

export type DescribeDatasetRequest = z.infer<typeof DescribeDatasetRequestSchema>

export const DescribeIdentityPoolUsageRequestSchema = z
  .object({})
  .meta({ description: 'A request for usage information about the identity pool.' })

export type DescribeIdentityPoolUsageRequest = z.infer<
  typeof DescribeIdentityPoolUsageRequestSchema
>

export const DescribeIdentityUsageRequestSchema = z
  .object({})
  .meta({ description: 'A request for information about the usage of an identity pool.' })

export type DescribeIdentityUsageRequest = z.infer<typeof DescribeIdentityUsageRequestSchema>

export const GetBulkPublishDetailsRequestSchema = z
  .object({})
  .meta({ description: 'The input for the GetBulkPublishDetails operation.' })

export type GetBulkPublishDetailsRequest = z.infer<typeof GetBulkPublishDetailsRequestSchema>

export const GetCognitoEventsRequestSchema = z
  .object({})
  .meta({ description: 'A request for a list of the configured Cognito Events' })

export type GetCognitoEventsRequest = z.infer<typeof GetCognitoEventsRequestSchema>

export const GetIdentityPoolConfigurationRequestSchema = z
  .object({})
  .meta({ description: 'The input for the GetIdentityPoolConfiguration operation.' })

export type GetIdentityPoolConfigurationRequest = z.infer<
  typeof GetIdentityPoolConfigurationRequestSchema
>

export const IntegerStringSchema = z.int()

export type IntegerString = z.infer<typeof IntegerStringSchema>

export const ListDatasetsRequestSchema = z
  .object({})
  .meta({ description: 'Request for a list of datasets for an identity.' })

export type ListDatasetsRequest = z.infer<typeof ListDatasetsRequestSchema>

export const ListIdentityPoolUsageRequestSchema = z
  .object({})
  .meta({ description: 'A request for usage information on an identity pool.' })

export type ListIdentityPoolUsageRequest = z.infer<typeof ListIdentityPoolUsageRequestSchema>

export const SyncSessionTokenSchema = z.string()

export type SyncSessionToken = z.infer<typeof SyncSessionTokenSchema>

export const ListRecordsRequestSchema = z
  .object({})
  .meta({ description: 'A request for a list of records.' })

export type ListRecordsRequest = z.infer<typeof ListRecordsRequestSchema>

export const PlatformSchema = z.enum(['APNS', 'APNS_SANDBOX', 'GCM', 'ADM'])

export type Platform = z.infer<typeof PlatformSchema>

export const PushTokenSchema = z.string()

export type PushToken = z.infer<typeof PushTokenSchema>

export const RecordPatchListSchema = z.array(RecordPatchSchema)

export type RecordPatchList = z.infer<typeof RecordPatchListSchema>

export const RegisterDeviceRequestSchema = z
  .object({
    Platform: z.intersection(
      PlatformSchema,
      z.any().meta({ description: 'The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX).' }),
    ),
    Token: z.intersection(PushTokenSchema, z.any().meta({ description: 'The push token.' })),
  })
  .meta({ description: 'A request to RegisterDevice.' })

export type RegisterDeviceRequest = z.infer<typeof RegisterDeviceRequestSchema>

export const SetCognitoEventsRequestSchema = z
  .object({
    Events: z.intersection(EventsSchema, z.any().meta({ description: 'The events to configure' })),
  })
  .meta({ description: '<p>A request to configure Cognito Events"</p>"' })

export type SetCognitoEventsRequest = z.infer<typeof SetCognitoEventsRequestSchema>

export const SetIdentityPoolConfigurationRequestSchema = z
  .object({
    PushSync: z
      .intersection(
        PushSyncSchema,
        z
          .any()
          .meta({
            description: 'Options to apply to this identity pool for push synchronization.',
          }),
      )
      .exactOptional(),
    CognitoStreams: z
      .intersection(
        CognitoStreamsSchema,
        z
          .any()
          .meta({
            description: 'Options to apply to this identity pool for Amazon Cognito streams.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the SetIdentityPoolConfiguration operation.' })

export type SetIdentityPoolConfigurationRequest = z.infer<
  typeof SetIdentityPoolConfigurationRequestSchema
>

export const SubscribeToDatasetRequestSchema = z
  .object({})
  .meta({ description: 'A request to SubscribeToDatasetRequest.' })

export type SubscribeToDatasetRequest = z.infer<typeof SubscribeToDatasetRequestSchema>

export const UnsubscribeFromDatasetRequestSchema = z
  .object({})
  .meta({ description: 'A request to UnsubscribeFromDataset.' })

export type UnsubscribeFromDatasetRequest = z.infer<typeof UnsubscribeFromDatasetRequestSchema>

export const UpdateRecordsRequestSchema = z
  .object({
    DeviceId: z
      .intersection(
        DeviceIdSchema,
        z.any().meta({ description: 'The unique ID generated for this device by Cognito.' }),
      )
      .exactOptional(),
    RecordPatches: z
      .intersection(
        RecordPatchListSchema,
        z.any().meta({ description: 'A list of patch operations.' }),
      )
      .exactOptional(),
    SyncSessionToken: z.intersection(
      SyncSessionTokenSchema,
      z
        .any()
        .meta({
          description:
            'The SyncSessionToken returned by a previous call to ListRecords for this dataset and identity.',
        }),
    ),
  })
  .meta({
    description:
      'A request to post updates to records or add and delete records for a dataset and user.',
  })

export type UpdateRecordsRequest = z.infer<typeof UpdateRecordsRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postIdentitypoolsIdentityPoolIdBulkpublishHandler = defineHandler({
  param: z.object({
    IdentityPoolId: z
      .string()
      .regex(/[\w-]+:[0-9a-f-]+/)
      .min(1)
      .max(55),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: BulkPublishResponseSchema,
})

export const getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameHandler =
  defineHandler({
    param: z.object({
      IdentityPoolId: z
        .string()
        .regex(/[\w-]+:[0-9a-f-]+/)
        .min(1)
        .max(55),
      IdentityId: z
        .string()
        .regex(/[\w-]+:[0-9a-f-]+/)
        .min(1)
        .max(55),
      DatasetName: z
        .string()
        .regex(/[a-zA-Z0-9_.:-]+/)
        .min(1)
        .max(128),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DescribeDatasetResponseSchema,
  })

export const postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameHandler =
  defineHandler({
    param: z.object({
      IdentityPoolId: z
        .string()
        .regex(/[\w-]+:[0-9a-f-]+/)
        .min(1)
        .max(55),
      IdentityId: z
        .string()
        .regex(/[\w-]+:[0-9a-f-]+/)
        .min(1)
        .max(55),
      DatasetName: z
        .string()
        .regex(/[a-zA-Z0-9_.:-]+/)
        .min(1)
        .max(128),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-client-context': z.string().exactOptional(),
    }),
    json: z.object({
      DeviceId: z
        .string()
        .min(1)
        .max(256)
        .meta({ description: 'The unique ID generated for this device by Cognito.' })
        .exactOptional(),
      RecordPatches: z
        .array(RecordPatchSchema)
        .meta({ description: 'A list of patch operations.' })
        .exactOptional(),
      SyncSessionToken: z
        .string()
        .meta({
          description:
            'The SyncSessionToken returned by a previous call to ListRecords for this dataset and identity.',
        }),
    }),
    response: UpdateRecordsResponseSchema,
  })

export const deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameHandler =
  defineHandler({
    param: z.object({
      IdentityPoolId: z
        .string()
        .regex(/[\w-]+:[0-9a-f-]+/)
        .min(1)
        .max(55),
      IdentityId: z
        .string()
        .regex(/[\w-]+:[0-9a-f-]+/)
        .min(1)
        .max(55),
      DatasetName: z
        .string()
        .regex(/[a-zA-Z0-9_.:-]+/)
        .min(1)
        .max(128),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DeleteDatasetResponseSchema,
  })

export const getIdentitypoolsIdentityPoolIdHandler = defineHandler({
  param: z.object({
    IdentityPoolId: z
      .string()
      .regex(/[\w-]+:[0-9a-f-]+/)
      .min(1)
      .max(55),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeIdentityPoolUsageResponseSchema,
})

export const getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdHandler = defineHandler({
  param: z.object({
    IdentityPoolId: z
      .string()
      .regex(/[\w-]+:[0-9a-f-]+/)
      .min(1)
      .max(55),
    IdentityId: z
      .string()
      .regex(/[\w-]+:[0-9a-f-]+/)
      .min(1)
      .max(55),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeIdentityUsageResponseSchema,
})

export const postIdentitypoolsIdentityPoolIdGetBulkPublishDetailsHandler = defineHandler({
  param: z.object({
    IdentityPoolId: z
      .string()
      .regex(/[\w-]+:[0-9a-f-]+/)
      .min(1)
      .max(55),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetBulkPublishDetailsResponseSchema,
})

export const getIdentitypoolsIdentityPoolIdEventsHandler = defineHandler({
  param: z.object({
    IdentityPoolId: z
      .string()
      .regex(/[\w-]+:[0-9a-f-]+/)
      .min(1)
      .max(55),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetCognitoEventsResponseSchema,
})

export const postIdentitypoolsIdentityPoolIdEventsHandler = defineHandler({
  param: z.object({
    IdentityPoolId: z
      .string()
      .regex(/[\w-]+:[0-9a-f-]+/)
      .min(1)
      .max(55),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Events: z
      .record(z.string(), LambdaFunctionArnSchema)
      .meta({ description: 'The events to configure' }),
  }),
})

export const getIdentitypoolsIdentityPoolIdConfigurationHandler = defineHandler({
  param: z.object({
    IdentityPoolId: z
      .string()
      .regex(/[\w-]+:[0-9a-f-]+/)
      .min(1)
      .max(55),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetIdentityPoolConfigurationResponseSchema,
})

export const postIdentitypoolsIdentityPoolIdConfigurationHandler = defineHandler({
  param: z.object({
    IdentityPoolId: z
      .string()
      .regex(/[\w-]+:[0-9a-f-]+/)
      .min(1)
      .max(55),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    PushSync: z
      .object({
        ApplicationArns: z
          .intersection(
            ApplicationArnListSchema,
            z
              .any()
              .meta({
                description: 'List of SNS platform application ARNs that could be used by clients.',
              }),
          )
          .exactOptional(),
        RoleArn: z
          .intersection(
            AssumeRoleArnSchema,
            z
              .any()
              .meta({
                description:
                  'A role configured to allow Cognito to call SNS on behalf of the developer.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Configuration options to be applied to the identity pool.' })
      .exactOptional(),
    CognitoStreams: z
      .object({
        StreamName: z
          .intersection(
            StreamNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the Cognito stream to receive updates. This stream must be in the developers account and in the same region as the identity pool.',
              }),
          )
          .exactOptional(),
        RoleArn: z
          .intersection(
            AssumeRoleArnSchema,
            z
              .any()
              .meta({
                description:
                  'The ARN of the role Amazon Cognito can assume in order to publish to the stream. This role must grant access to Amazon Cognito (cognito-sync) to invoke PutRecord on your Cognito stream.',
              }),
          )
          .exactOptional(),
        StreamingStatus: z
          .intersection(
            StreamingStatusSchema,
            z
              .any()
              .meta({
                description:
                  'Status of the Cognito streams. Valid values are: <p>ENABLED - Streaming of updates to identity pool is enabled.</p> <p>DISABLED - Streaming of updates to identity pool is disabled. Bulk publish will also fail if StreamingStatus is DISABLED.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Configuration options for configure Cognito streams.' })
      .exactOptional(),
  }),
  response: SetIdentityPoolConfigurationResponseSchema,
})

export const getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsHandler = defineHandler({
  param: z.object({
    IdentityPoolId: z
      .string()
      .regex(/[\w-]+:[0-9a-f-]+/)
      .min(1)
      .max(55),
    IdentityId: z
      .string()
      .regex(/[\w-]+:[0-9a-f-]+/)
      .min(1)
      .max(55),
  }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListDatasetsResponseSchema,
})

export const getIdentitypoolsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListIdentityPoolUsageResponseSchema,
})

export const getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecordsHandler =
  defineHandler({
    param: z.object({
      IdentityPoolId: z
        .string()
        .regex(/[\w-]+:[0-9a-f-]+/)
        .min(1)
        .max(55),
      IdentityId: z
        .string()
        .regex(/[\w-]+:[0-9a-f-]+/)
        .min(1)
        .max(55),
      DatasetName: z
        .string()
        .regex(/[a-zA-Z0-9_.:-]+/)
        .min(1)
        .max(128),
    }),
    query: z.object({
      lastSyncCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      syncSessionToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: ListRecordsResponseSchema,
  })

export const postIdentitypoolsIdentityPoolIdIdentityIdentityIdDeviceHandler = defineHandler({
  param: z.object({
    IdentityPoolId: z
      .string()
      .regex(/[\w-]+:[0-9a-f-]+/)
      .min(1)
      .max(55),
    IdentityId: z
      .string()
      .regex(/[\w-]+:[0-9a-f-]+/)
      .min(1)
      .max(55),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Platform: z
      .enum(['APNS', 'APNS_SANDBOX', 'GCM', 'ADM'])
      .meta({ description: 'The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX).' }),
    Token: z.string().meta({ description: 'The push token.' }),
  }),
  response: RegisterDeviceResponseSchema,
})

export const postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdHandler =
  defineHandler({
    param: z.object({
      IdentityPoolId: z
        .string()
        .regex(/[\w-]+:[0-9a-f-]+/)
        .min(1)
        .max(55),
      IdentityId: z
        .string()
        .regex(/[\w-]+:[0-9a-f-]+/)
        .min(1)
        .max(55),
      DatasetName: z
        .string()
        .regex(/[a-zA-Z0-9_.:-]+/)
        .min(1)
        .max(128),
      DeviceId: z.string().min(1).max(256),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: SubscribeToDatasetResponseSchema,
  })

export const deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceIdHandler =
  defineHandler({
    param: z.object({
      IdentityPoolId: z
        .string()
        .regex(/[\w-]+:[0-9a-f-]+/)
        .min(1)
        .max(55),
      IdentityId: z
        .string()
        .regex(/[\w-]+:[0-9a-f-]+/)
        .min(1)
        .max(55),
      DatasetName: z
        .string()
        .regex(/[a-zA-Z0-9_.:-]+/)
        .min(1)
        .max(128),
      DeviceId: z.string().min(1).max(256),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: UnsubscribeFromDatasetResponseSchema,
  })
