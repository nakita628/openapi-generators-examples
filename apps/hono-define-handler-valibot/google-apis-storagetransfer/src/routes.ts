import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BandwidthLimitSchema = v.pipe(
  v.partial(
    v.object({
      limitMbps: v.pipe(
        v.string(),
        v.description(
          'Bandwidth rate in megabytes per second, distributed across all the agents in the pool.',
        ),
      ),
    }),
  ),
  v.description('Specifies a bandwidth limit for an agent pool.'),
)

export type BandwidthLimit = v.InferOutput<typeof BandwidthLimitSchema>

export const AgentPoolSchema = v.pipe(
  v.partial(
    v.object({
      bandwidthLimit: v.pipe(
        BandwidthLimitSchema,
        v.description(
          "Specifies the bandwidth limit details. If this field is unspecified, the default value is set as 'No Limit'.",
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Specifies the client-specified AgentPool description.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Specifies a unique string that identifies the agent pool. Format: `projects/{project_id}/agentPools/{agent_pool_id}`',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'CREATED', 'DELETING']),
        v.description('Output only. Specifies the state of the AgentPool.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents an On-Premises Agent pool.'),
)

export type AgentPool = v.InferOutput<typeof AgentPoolSchema>

export const AwsAccessKeySchema = v.pipe(
  v.partial(
    v.object({
      accessKeyId: v.pipe(v.string(), v.description('Required. AWS access key ID.')),
      secretAccessKey: v.pipe(
        v.string(),
        v.description(
          'Required. AWS secret access key. This field is not returned in RPC responses.',
        ),
      ),
    }),
  ),
  v.description(
    'AWS access key (see [AWS Security Credentials](https://docs.aws.amazon.com/general/latest/gr/aws-security-credentials.html)). For information on our data retention policy for user credentials, see [User credentials](/storage-transfer/docs/data-retention#user-credentials).',
  ),
)

export type AwsAccessKey = v.InferOutput<typeof AwsAccessKeySchema>

export const S3CompatibleMetadataSchema = v.pipe(
  v.partial(
    v.object({
      authMethod: v.pipe(
        v.picklist([
          'AUTH_METHOD_UNSPECIFIED',
          'AUTH_METHOD_AWS_SIGNATURE_V4',
          'AUTH_METHOD_AWS_SIGNATURE_V2',
        ]),
        v.description(
          'Specifies the authentication and authorization method used by the storage service. When not specified, Transfer Service will attempt to determine right auth method to use.',
        ),
      ),
      listApi: v.pipe(
        v.picklist(['LIST_API_UNSPECIFIED', 'LIST_OBJECTS_V2', 'LIST_OBJECTS']),
        v.description(
          'The Listing API to use for discovering objects. When not specified, Transfer Service will attempt to determine the right API to use.',
        ),
      ),
      protocol: v.pipe(
        v.picklist([
          'NETWORK_PROTOCOL_UNSPECIFIED',
          'NETWORK_PROTOCOL_HTTPS',
          'NETWORK_PROTOCOL_HTTP',
        ]),
        v.description(
          'Specifies the network protocol of the agent. When not specified, the default value of NetworkProtocol NETWORK_PROTOCOL_HTTPS is used.',
        ),
      ),
      requestModel: v.pipe(
        v.picklist([
          'REQUEST_MODEL_UNSPECIFIED',
          'REQUEST_MODEL_VIRTUAL_HOSTED_STYLE',
          'REQUEST_MODEL_PATH_STYLE',
        ]),
        v.description(
          'Specifies the API request model used to call the storage service. When not specified, the default value of RequestModel REQUEST_MODEL_VIRTUAL_HOSTED_STYLE is used.',
        ),
      ),
    }),
  ),
  v.description(
    'S3CompatibleMetadata contains the metadata fields that apply to the basic types of S3-compatible data providers.',
  ),
)

export type S3CompatibleMetadata = v.InferOutput<typeof S3CompatibleMetadataSchema>

export const AwsS3CompatibleDataSchema = v.pipe(
  v.partial(
    v.object({
      bucketName: v.pipe(v.string(), v.description('Required. Specifies the name of the bucket.')),
      endpoint: v.pipe(
        v.string(),
        v.description('Required. Specifies the endpoint of the storage service.'),
      ),
      path: v.pipe(
        v.string(),
        v.description(
          "Specifies the root path to transfer objects. Must be an empty string or full path name that ends with a '/'. This field is treated as an object prefix. As such, it should generally not begin with a '/'.",
        ),
      ),
      region: v.pipe(
        v.string(),
        v.description(
          'Specifies the region to sign requests with. This can be left blank if requests should be signed with an empty region.',
        ),
      ),
      s3Metadata: v.pipe(S3CompatibleMetadataSchema, v.description('A S3 compatible metadata.')),
    }),
  ),
  v.description('An AwsS3CompatibleData resource.'),
)

export type AwsS3CompatibleData = v.InferOutput<typeof AwsS3CompatibleDataSchema>

export const AwsS3DataSchema = v.pipe(
  v.partial(
    v.object({
      awsAccessKey: v.pipe(
        AwsAccessKeySchema,
        v.description(
          'Input only. AWS access key used to sign the API requests to the AWS S3 bucket. Permissions on the bucket must be granted to the access ID of the AWS access key. For information on our data retention policy for user credentials, see [User credentials](/storage-transfer/docs/data-retention#user-credentials).',
        ),
      ),
      bucketName: v.pipe(
        v.string(),
        v.description(
          'Required. S3 Bucket name (see [Creating a bucket](https://docs.aws.amazon.com/AmazonS3/latest/dev/create-bucket-get-location-example.html)).',
        ),
      ),
      path: v.pipe(
        v.string(),
        v.description(
          "Root path to transfer objects. Must be an empty string or full path name that ends with a '/'. This field is treated as an object prefix. As such, it should generally not begin with a '/'.",
        ),
      ),
      roleArn: v.pipe(
        v.string(),
        v.description(
          'The Amazon Resource Name (ARN) of the role to support temporary credentials via `AssumeRoleWithWebIdentity`. For more information about ARNs, see [IAM ARNs](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-arns). When a role ARN is provided, Transfer Service fetches temporary credentials for the session using a `AssumeRoleWithWebIdentity` call for the provided role using the GoogleServiceAccount for this project.',
        ),
      ),
    }),
  ),
  v.description(
    "An AwsS3Data resource can be a data source, but not a data sink. In an AwsS3Data resource, an object's name is the S3 object's key name.",
  ),
)

export type AwsS3Data = v.InferOutput<typeof AwsS3DataSchema>

export const AzureCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      sasToken: v.pipe(
        v.string(),
        v.description(
          'Required. Azure shared access signature (SAS). For more information about SAS, see [Grant limited access to Azure Storage resources using shared access signatures (SAS)](https://docs.microsoft.com/en-us/azure/storage/common/storage-sas-overview).',
        ),
      ),
    }),
  ),
  v.description(
    'Azure credentials For information on our data retention policy for user credentials, see [User credentials](/storage-transfer/docs/data-retention#user-credentials).',
  ),
)

export type AzureCredentials = v.InferOutput<typeof AzureCredentialsSchema>

export const AzureBlobStorageDataSchema = v.pipe(
  v.partial(
    v.object({
      azureCredentials: v.pipe(
        AzureCredentialsSchema,
        v.description(
          'Required. Input only. Credentials used to authenticate API requests to Azure. For information on our data retention policy for user credentials, see [User credentials](/storage-transfer/docs/data-retention#user-credentials).',
        ),
      ),
      container: v.pipe(
        v.string(),
        v.description('Required. The container to transfer from the Azure Storage account.'),
      ),
      path: v.pipe(
        v.string(),
        v.description(
          "Root path to transfer objects. Must be an empty string or full path name that ends with a '/'. This field is treated as an object prefix. As such, it should generally not begin with a '/'.",
        ),
      ),
      storageAccount: v.pipe(
        v.string(),
        v.description('Required. The name of the Azure Storage account.'),
      ),
    }),
  ),
  v.description(
    "An AzureBlobStorageData resource can be a data source, but not a data sink. An AzureBlobStorageData resource represents one Azure container. The storage account determines the [Azure endpoint](https://docs.microsoft.com/en-us/azure/storage/common/storage-create-storage-account#storage-account-endpoints). In an AzureBlobStorageData resource, a blobs's name is the [Azure Blob Storage blob's key name](https://docs.microsoft.com/en-us/rest/api/storageservices/naming-and-referencing-containers--blobs--and-metadata#blob-names).",
  ),
)

export type AzureBlobStorageData = v.InferOutput<typeof AzureBlobStorageDataSchema>

export const CancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const DateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const ErrorLogEntrySchema = v.pipe(
  v.partial(
    v.object({
      errorDetails: v.pipe(
        v.array(v.string()),
        v.description('A list of messages that carry the error details.'),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'Required. A URL that refers to the target (a data source, a data sink, or an object) with which the error is associated.',
        ),
      ),
    }),
  ),
  v.description('An entry describing an error that has occurred.'),
)

export type ErrorLogEntry = v.InferOutput<typeof ErrorLogEntrySchema>

export const ErrorSummarySchema = v.pipe(
  v.partial(
    v.object({
      errorCode: v.pipe(
        v.picklist([
          'OK',
          'CANCELLED',
          'UNKNOWN',
          'INVALID_ARGUMENT',
          'DEADLINE_EXCEEDED',
          'NOT_FOUND',
          'ALREADY_EXISTS',
          'PERMISSION_DENIED',
          'UNAUTHENTICATED',
          'RESOURCE_EXHAUSTED',
          'FAILED_PRECONDITION',
          'ABORTED',
          'OUT_OF_RANGE',
          'UNIMPLEMENTED',
          'INTERNAL',
          'UNAVAILABLE',
          'DATA_LOSS',
        ]),
        v.description('Required.'),
      ),
      errorCount: v.pipe(v.string(), v.description('Required. Count of this type of error.')),
      errorLogEntries: v.pipe(
        v.array(ErrorLogEntrySchema),
        v.description(
          'Error samples. At most 5 error log entries are recorded for a given error code for a single transfer operation.',
        ),
      ),
    }),
  ),
  v.description('A summary of errors by error code, plus a count and sample error log entries.'),
)

export type ErrorSummary = v.InferOutput<typeof ErrorSummarySchema>

export const EventStreamSchema = v.pipe(
  v.partial(
    v.object({
      eventStreamExpirationTime: v.pipe(
        v.string(),
        v.description(
          'Specifies the data and time at which Storage Transfer Service stops listening for events from this stream. After this time, any transfers in progress will complete, but no new transfers are initiated.',
        ),
      ),
      eventStreamStartTime: v.pipe(
        v.string(),
        v.description(
          'Specifies the date and time that Storage Transfer Service starts listening for events from this stream. If no start time is specified or start time is in the past, Storage Transfer Service starts listening immediately.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "Required. Specifies a unique name of the resource such as AWS SQS ARN in the form 'arn:aws:sqs:region:account_id:queue_name', or Pub/Sub subscription resource name in the form 'projects/{project}/subscriptions/{sub}'.",
        ),
      ),
    }),
  ),
  v.description(
    'Specifies the Event-driven transfer options. Event-driven transfers listen to an event stream to transfer updated files.',
  ),
)

export type EventStream = v.InferOutput<typeof EventStreamSchema>

export const GcsDataSchema = v.pipe(
  v.partial(
    v.object({
      bucketName: v.pipe(
        v.string(),
        v.description(
          'Required. Cloud Storage bucket name. Must meet [Bucket Name Requirements](/storage/docs/naming#requirements).',
        ),
      ),
      path: v.pipe(
        v.string(),
        v.description(
          "Root path to transfer objects. Must be an empty string or full path name that ends with a '/'. This field is treated as an object prefix. As such, it should generally not begin with a '/'. The root path value must meet [Object Name Requirements](/storage/docs/naming#objectnames).",
        ),
      ),
    }),
  ),
  v.description(
    "In a GcsData resource, an object's name is the Cloud Storage object's name and its \"last modification time\" refers to the object's `updated` property of Cloud Storage objects, which changes when the content or the metadata of the object is updated.",
  ),
)

export type GcsData = v.InferOutput<typeof GcsDataSchema>

export const GoogleServiceAccountSchema = v.pipe(
  v.partial(
    v.object({
      accountEmail: v.pipe(v.string(), v.description('Email address of the service account.')),
      subjectId: v.pipe(v.string(), v.description('Unique identifier for the service account.')),
    }),
  ),
  v.description('Google service account'),
)

export type GoogleServiceAccount = v.InferOutput<typeof GoogleServiceAccountSchema>

export const HttpDataSchema = v.pipe(
  v.partial(
    v.object({
      listUrl: v.pipe(
        v.string(),
        v.description(
          'Required. The URL that points to the file that stores the object list entries. This file must allow public access. Currently, only URLs with HTTP and HTTPS schemes are supported.',
        ),
      ),
    }),
  ),
  v.description(
    'An HttpData resource specifies a list of objects on the web to be transferred over HTTP. The information of the objects to be transferred is contained in a file referenced by a URL. The first line in the file must be `"TsvHttpData-1.0"`, which specifies the format of the file. Subsequent lines specify the information of the list of objects, one object per list entry. Each entry has the following tab-delimited fields: * **HTTP URL** — The location of the object. * **Length** — The size of the object in bytes. * **MD5** — The base64-encoded MD5 hash of the object. For an example of a valid TSV file, see [Transferring data from URLs](https://cloud.google.com/storage-transfer/docs/create-url-list). When transferring data based on a URL list, keep the following in mind: * When an object located at `http(s)://hostname:port/` is transferred to a data sink, the name of the object at the data sink is `/`. * If the specified size of an object does not match the actual size of the object fetched, the object is not transferred. * If the specified MD5 does not match the MD5 computed from the transferred bytes, the object transfer fails. * Ensure that each URL you specify is publicly accessible. For example, in Cloud Storage you can [share an object publicly] (/storage/docs/cloud-console#_sharingdata) and get a link to it. * Storage Transfer Service obeys `robots.txt` rules and requires the source HTTP server to support `Range` requests and to return a `Content-Length` header in each response. * ObjectConditions have no effect when filtering objects to transfer.',
  ),
)

export type HttpData = v.InferOutput<typeof HttpDataSchema>

export const ListAgentPoolsResponseSchema = v.pipe(
  v.partial(
    v.object({
      agentPools: v.pipe(v.array(AgentPoolSchema), v.description('A list of agent pools.')),
      nextPageToken: v.pipe(v.string(), v.description('The list next page token.')),
    }),
  ),
  v.description('Response from ListAgentPools.'),
)

export type ListAgentPoolsResponse = v.InferOutput<typeof ListAgentPoolsResponseSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Represents the transfer operation object. To request a TransferOperation object, use transferOperations.get.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned unique name. The format of `name` is `transferOperations/some/unique/name`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const LoggingConfigSchema = v.pipe(
  v.partial(
    v.object({
      enableOnpremGcsTransferLogs: v.pipe(
        v.boolean(),
        v.description(
          'For transfers with a PosixFilesystem source, this option enables the Cloud Storage transfer logs for this transfer.',
        ),
      ),
      logActionStates: v.pipe(
        v.array(v.picklist(['LOGGABLE_ACTION_STATE_UNSPECIFIED', 'SUCCEEDED', 'FAILED'])),
        v.description(
          'States in which `log_actions` are logged. If empty, no logs are generated. Not supported for transfers with PosixFilesystem data sources; use enable_onprem_gcs_transfer_logs instead.',
        ),
      ),
      logActions: v.pipe(
        v.array(v.picklist(['LOGGABLE_ACTION_UNSPECIFIED', 'FIND', 'DELETE', 'COPY'])),
        v.description(
          'Specifies the actions to be logged. If empty, no logs are generated. Not supported for transfers with PosixFilesystem data sources; use enable_onprem_gcs_transfer_logs instead.',
        ),
      ),
    }),
  ),
  v.description(
    'Specifies the logging behavior for transfer operations. For cloud-to-cloud transfers, logs are sent to Cloud Logging. See [Read transfer logs](https://cloud.google.com/storage-transfer/docs/read-transfer-logs) for details. For transfers to or from a POSIX file system, logs are stored in the Cloud Storage bucket that is the source or sink of the transfer. See [Managing Transfer for on-premises jobs] (https://cloud.google.com/storage-transfer/docs/managing-on-prem-jobs#viewing-logs) for details.',
  ),
)

export type LoggingConfig = v.InferOutput<typeof LoggingConfigSchema>

export const NotificationConfigSchema = v.pipe(
  v.partial(
    v.object({
      eventTypes: v.pipe(
        v.array(
          v.picklist([
            'EVENT_TYPE_UNSPECIFIED',
            'TRANSFER_OPERATION_SUCCESS',
            'TRANSFER_OPERATION_FAILED',
            'TRANSFER_OPERATION_ABORTED',
          ]),
        ),
        v.description(
          'Event types for which a notification is desired. If empty, send notifications for all event types.',
        ),
      ),
      payloadFormat: v.pipe(
        v.picklist(['PAYLOAD_FORMAT_UNSPECIFIED', 'NONE', 'JSON']),
        v.description('Required. The desired format of the notification message payloads.'),
      ),
      pubsubTopic: v.pipe(
        v.string(),
        v.description(
          'Required. The `Topic.name` of the Pub/Sub topic to which to publish notifications. Must be of the format: `projects/{project}/topics/{topic}`. Not matching this format results in an INVALID_ARGUMENT error.',
        ),
      ),
    }),
  ),
  v.description(
    'Specification to configure notifications published to Pub/Sub. Notifications are published to the customer-provided topic using the following `PubsubMessage.attributes`: * `"eventType"`: one of the EventType values * `"payloadFormat"`: one of the PayloadFormat values * `"projectId"`: the project_id of the `TransferOperation` * `"transferJobName"`: the transfer_job_name of the `TransferOperation` * `"transferOperationName"`: the name of the `TransferOperation` The `PubsubMessage.data` contains a TransferOperation resource formatted according to the specified `PayloadFormat`.',
  ),
)

export type NotificationConfig = v.InferOutput<typeof NotificationConfigSchema>

export const TimeOfDaySchema = v.pipe(
  v.partial(
    v.object({
      hours: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
        ),
      ),
      minutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Minutes of hour of day. Must be from 0 to 59.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.'),
      ),
      seconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  ),
)

export type TimeOfDay = v.InferOutput<typeof TimeOfDaySchema>

export const ScheduleSchema = v.pipe(
  v.partial(
    v.object({
      endTimeOfDay: v.pipe(
        TimeOfDaySchema,
        v.description(
          'The time in UTC that no further transfer operations are scheduled. Combined with schedule_end_date, `end_time_of_day` specifies the end date and time for starting new transfer operations. This field must be greater than or equal to the timestamp corresponding to the combintation of schedule_start_date and start_time_of_day, and is subject to the following: * If `end_time_of_day` is not set and `schedule_end_date` is set, then a default value of `23:59:59` is used for `end_time_of_day`. * If `end_time_of_day` is set and `schedule_end_date` is not set, then INVALID_ARGUMENT is returned.',
        ),
      ),
      repeatInterval: v.pipe(
        v.string(),
        v.description(
          'Interval between the start of each scheduled TransferOperation. If unspecified, the default value is 24 hours. This value may not be less than 1 hour.',
        ),
      ),
      scheduleEndDate: v.pipe(
        DateSchema,
        v.description(
          'The last day a transfer runs. Date boundaries are determined relative to UTC time. A job runs once per 24 hours within the following guidelines: * If `schedule_end_date` and schedule_start_date are the same and in the future relative to UTC, the transfer is executed only one time. * If `schedule_end_date` is later than `schedule_start_date` and `schedule_end_date` is in the future relative to UTC, the job runs each day at start_time_of_day through `schedule_end_date`.',
        ),
      ),
      scheduleStartDate: v.pipe(
        DateSchema,
        v.description(
          "Required. The start date of a transfer. Date boundaries are determined relative to UTC time. If `schedule_start_date` and start_time_of_day are in the past relative to the job's creation time, the transfer starts the day after you schedule the transfer request. **Note:** When starting jobs at or near midnight UTC it is possible that a job starts later than expected. For example, if you send an outbound request on June 1 one millisecond prior to midnight UTC and the Storage Transfer Service server receives the request on June 2, then it creates a TransferJob with `schedule_start_date` set to June 2 and a `start_time_of_day` set to midnight UTC. The first scheduled TransferOperation takes place on June 3 at midnight UTC.",
        ),
      ),
      startTimeOfDay: v.pipe(
        TimeOfDaySchema,
        v.description(
          'The time in UTC that a transfer job is scheduled to run. Transfers may start later than this time. If `start_time_of_day` is not specified: * One-time transfers run immediately. * Recurring transfers run immediately, and each day at midnight UTC, through schedule_end_date. If `start_time_of_day` is specified: * One-time transfers run at the specified time. * Recurring transfers run at the specified time each day, through `schedule_end_date`.',
        ),
      ),
    }),
  ),
  v.description('Transfers can be scheduled to recur or to run just once.'),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const ObjectConditionsSchema = v.pipe(
  v.partial(
    v.object({
      excludePrefixes: v.pipe(
        v.array(v.string()),
        v.description(
          'If you specify `exclude_prefixes`, Storage Transfer Service uses the items in the `exclude_prefixes` array to determine which objects to exclude from a transfer. Objects must not start with one of the matching `exclude_prefixes` for inclusion in a transfer. The following are requirements of `exclude_prefixes`: * Each exclude-prefix can contain any sequence of Unicode characters, to a max length of 1024 bytes when UTF8-encoded, and must not contain Carriage Return or Line Feed characters. Wildcard matching and regular expression matching are not supported. * Each exclude-prefix must omit the leading slash. For example, to exclude the object `s3://my-aws-bucket/logs/y=2015/requests.gz`, specify the exclude-prefix as `logs/y=2015/requests.gz`. * None of the exclude-prefix values can be empty, if specified. * Each exclude-prefix must exclude a distinct portion of the object namespace. No exclude-prefix may be a prefix of another exclude-prefix. * If include_prefixes is specified, then each exclude-prefix must start with the value of a path explicitly included by `include_prefixes`. The max size of `exclude_prefixes` is 1000. For more information, see [Filtering objects from transfers](/storage-transfer/docs/filtering-objects-from-transfers).',
        ),
      ),
      includePrefixes: v.pipe(
        v.array(v.string()),
        v.description(
          'If you specify `include_prefixes`, Storage Transfer Service uses the items in the `include_prefixes` array to determine which objects to include in a transfer. Objects must start with one of the matching `include_prefixes` for inclusion in the transfer. If exclude_prefixes is specified, objects must not start with any of the `exclude_prefixes` specified for inclusion in the transfer. The following are requirements of `include_prefixes`: * Each include-prefix can contain any sequence of Unicode characters, to a max length of 1024 bytes when UTF8-encoded, and must not contain Carriage Return or Line Feed characters. Wildcard matching and regular expression matching are not supported. * Each include-prefix must omit the leading slash. For example, to include the object `s3://my-aws-bucket/logs/y=2015/requests.gz`, specify the include-prefix as `logs/y=2015/requests.gz`. * None of the include-prefix values can be empty, if specified. * Each include-prefix must include a distinct portion of the object namespace. No include-prefix may be a prefix of another include-prefix. The max size of `include_prefixes` is 1000. For more information, see [Filtering objects from transfers](/storage-transfer/docs/filtering-objects-from-transfers).',
        ),
      ),
      lastModifiedBefore: v.pipe(
        v.string(),
        v.description(
          'If specified, only objects with a "last modification time" before this timestamp and objects that don\'t have a "last modification time" are transferred.',
        ),
      ),
      lastModifiedSince: v.pipe(
        v.string(),
        v.description(
          'If specified, only objects with a "last modification time" on or after this timestamp and objects that don\'t have a "last modification time" are transferred. The `last_modified_since` and `last_modified_before` fields can be used together for chunked data processing. For example, consider a script that processes each day\'s worth of data at a time. For that you\'d set each of the fields as follows: * `last_modified_since` to the start of the day * `last_modified_before` to the end of the day',
        ),
      ),
      maxTimeElapsedSinceLastModification: v.pipe(
        v.string(),
        v.description(
          'Ensures that objects are not transferred if a specific maximum time has elapsed since the "last modification time". When a TransferOperation begins, objects with a "last modification time" are transferred only if the elapsed time between the start_time of the `TransferOperation`and the "last modification time" of the object is less than the value of max_time_elapsed_since_last_modification`. Objects that do not have a "last modification time" are also transferred.',
        ),
      ),
      minTimeElapsedSinceLastModification: v.pipe(
        v.string(),
        v.description(
          'Ensures that objects are not transferred until a specific minimum time has elapsed after the "last modification time". When a TransferOperation begins, objects with a "last modification time" are transferred only if the elapsed time between the start_time of the `TransferOperation` and the "last modification time" of the object is equal to or greater than the value of min_time_elapsed_since_last_modification`. Objects that do not have a "last modification time" are also transferred.',
        ),
      ),
    }),
  ),
  v.description(
    'Conditions that determine which objects are transferred. Applies only to Cloud Data Sources such as S3, Azure, and Cloud Storage. The "last modification time" refers to the time of the last change to the object\'s content or metadata — specifically, this is the `updated` property of Cloud Storage objects, the `LastModified` field of S3 objects, and the `Last-Modified` header of Azure blobs. Transfers with a PosixFilesystem source or destination don\'t support `ObjectConditions`.',
  ),
)

export type ObjectConditions = v.InferOutput<typeof ObjectConditionsSchema>

export const PosixFilesystemSchema = v.pipe(
  v.partial(
    v.object({
      rootDirectory: v.pipe(v.string(), v.description('Root directory path to the filesystem.')),
    }),
  ),
  v.description('A POSIX filesystem resource.'),
)

export type PosixFilesystem = v.InferOutput<typeof PosixFilesystemSchema>

export const TransferManifestSchema = v.pipe(
  v.partial(
    v.object({
      location: v.pipe(
        v.string(),
        v.description(
          'Specifies the path to the manifest in Cloud Storage. The Google-managed service account for the transfer must have `storage.objects.get` permission for this object. An example path is `gs://bucket_name/path/manifest.csv`.',
        ),
      ),
    }),
  ),
  v.description('Specifies where the manifest is located.'),
)

export type TransferManifest = v.InferOutput<typeof TransferManifestSchema>

export const MetadataOptionsSchema = v.pipe(
  v.partial(
    v.object({
      acl: v.pipe(
        v.picklist(['ACL_UNSPECIFIED', 'ACL_DESTINATION_BUCKET_DEFAULT', 'ACL_PRESERVE']),
        v.description(
          "Specifies how each object's ACLs should be preserved for transfers between Google Cloud Storage buckets. If unspecified, the default behavior is the same as ACL_DESTINATION_BUCKET_DEFAULT.",
        ),
      ),
      gid: v.pipe(
        v.picklist(['GID_UNSPECIFIED', 'GID_SKIP', 'GID_NUMBER']),
        v.description(
          "Specifies how each file's POSIX group ID (GID) attribute should be handled by the transfer. By default, GID is not preserved. Only applicable to transfers involving POSIX file systems, and ignored for other transfers.",
        ),
      ),
      kmsKey: v.pipe(
        v.picklist([
          'KMS_KEY_UNSPECIFIED',
          'KMS_KEY_DESTINATION_BUCKET_DEFAULT',
          'KMS_KEY_PRESERVE',
        ]),
        v.description(
          "Specifies how each object's Cloud KMS customer-managed encryption key (CMEK) is preserved for transfers between Google Cloud Storage buckets. If unspecified, the default behavior is the same as KMS_KEY_DESTINATION_BUCKET_DEFAULT.",
        ),
      ),
      mode: v.pipe(
        v.picklist(['MODE_UNSPECIFIED', 'MODE_SKIP', 'MODE_PRESERVE']),
        v.description(
          "Specifies how each file's mode attribute should be handled by the transfer. By default, mode is not preserved. Only applicable to transfers involving POSIX file systems, and ignored for other transfers.",
        ),
      ),
      storageClass: v.pipe(
        v.picklist([
          'STORAGE_CLASS_UNSPECIFIED',
          'STORAGE_CLASS_DESTINATION_BUCKET_DEFAULT',
          'STORAGE_CLASS_PRESERVE',
          'STORAGE_CLASS_STANDARD',
          'STORAGE_CLASS_NEARLINE',
          'STORAGE_CLASS_COLDLINE',
          'STORAGE_CLASS_ARCHIVE',
        ]),
        v.description(
          'Specifies the storage class to set on objects being transferred to Google Cloud Storage buckets. If unspecified, the default behavior is the same as STORAGE_CLASS_DESTINATION_BUCKET_DEFAULT.',
        ),
      ),
      symlink: v.pipe(
        v.picklist(['SYMLINK_UNSPECIFIED', 'SYMLINK_SKIP', 'SYMLINK_PRESERVE']),
        v.description(
          'Specifies how symlinks should be handled by the transfer. By default, symlinks are not preserved. Only applicable to transfers involving POSIX file systems, and ignored for other transfers.',
        ),
      ),
      temporaryHold: v.pipe(
        v.picklist([
          'TEMPORARY_HOLD_UNSPECIFIED',
          'TEMPORARY_HOLD_SKIP',
          'TEMPORARY_HOLD_PRESERVE',
        ]),
        v.description(
          "Specifies how each object's temporary hold status should be preserved for transfers between Google Cloud Storage buckets. If unspecified, the default behavior is the same as TEMPORARY_HOLD_PRESERVE.",
        ),
      ),
      timeCreated: v.pipe(
        v.picklist([
          'TIME_CREATED_UNSPECIFIED',
          'TIME_CREATED_SKIP',
          'TIME_CREATED_PRESERVE_AS_CUSTOM_TIME',
        ]),
        v.description(
          "Specifies how each object's `timeCreated` metadata is preserved for transfers between Google Cloud Storage buckets. If unspecified, the default behavior is the same as TIME_CREATED_SKIP.",
        ),
      ),
      uid: v.pipe(
        v.picklist(['UID_UNSPECIFIED', 'UID_SKIP', 'UID_NUMBER']),
        v.description(
          "Specifies how each file's POSIX user ID (UID) attribute should be handled by the transfer. By default, UID is not preserved. Only applicable to transfers involving POSIX file systems, and ignored for other transfers.",
        ),
      ),
    }),
  ),
  v.description('Specifies the metadata options for running a transfer.'),
)

export type MetadataOptions = v.InferOutput<typeof MetadataOptionsSchema>

export const TransferOptionsSchema = v.pipe(
  v.partial(
    v.object({
      deleteObjectsFromSourceAfterTransfer: v.pipe(
        v.boolean(),
        v.description(
          'Whether objects should be deleted from the source after they are transferred to the sink. **Note:** This option and delete_objects_unique_in_sink are mutually exclusive.',
        ),
      ),
      deleteObjectsUniqueInSink: v.pipe(
        v.boolean(),
        v.description(
          'Whether objects that exist only in the sink should be deleted. **Note:** This option and delete_objects_from_source_after_transfer are mutually exclusive.',
        ),
      ),
      metadataOptions: v.pipe(
        MetadataOptionsSchema,
        v.description('Represents the selected metadata options for a transfer job.'),
      ),
      overwriteObjectsAlreadyExistingInSink: v.pipe(
        v.boolean(),
        v.description(
          'When to overwrite objects that already exist in the sink. The default is that only objects that are different from the source are ovewritten. If true, all objects in the sink whose name matches an object in the source are overwritten with the source object.',
        ),
      ),
      overwriteWhen: v.pipe(
        v.picklist(['OVERWRITE_WHEN_UNSPECIFIED', 'DIFFERENT', 'NEVER', 'ALWAYS']),
        v.description(
          'When to overwrite objects that already exist in the sink. If not set, overwrite behavior is determined by overwrite_objects_already_existing_in_sink.',
        ),
      ),
    }),
  ),
  v.description('TransferOptions define the actions to be performed on objects in a transfer.'),
)

export type TransferOptions = v.InferOutput<typeof TransferOptionsSchema>

export const TransferSpecSchema = v.pipe(
  v.partial(
    v.object({
      awsS3CompatibleDataSource: v.pipe(
        AwsS3CompatibleDataSchema,
        v.description('An AWS S3 compatible data source.'),
      ),
      awsS3DataSource: v.pipe(AwsS3DataSchema, v.description('An AWS S3 data source.')),
      azureBlobStorageDataSource: v.pipe(
        AzureBlobStorageDataSchema,
        v.description('An Azure Blob Storage data source.'),
      ),
      gcsDataSink: v.pipe(GcsDataSchema, v.description('A Cloud Storage data sink.')),
      gcsDataSource: v.pipe(GcsDataSchema, v.description('A Cloud Storage data source.')),
      gcsIntermediateDataLocation: v.pipe(
        GcsDataSchema,
        v.description('Cloud Storage intermediate data location.'),
      ),
      httpDataSource: v.pipe(HttpDataSchema, v.description('An HTTP URL data source.')),
      objectConditions: v.pipe(
        ObjectConditionsSchema,
        v.description(
          'Only objects that satisfy these object conditions are included in the set of data source and data sink objects. Object conditions based on objects\' "last modification time" do not exclude objects in a data sink.',
        ),
      ),
      posixDataSink: v.pipe(PosixFilesystemSchema, v.description('A POSIX Filesystem data sink.')),
      posixDataSource: v.pipe(
        PosixFilesystemSchema,
        v.description('A POSIX Filesystem data source.'),
      ),
      sinkAgentPoolName: v.pipe(
        v.string(),
        v.description(
          'Specifies the agent pool name associated with the posix data sink. When unspecified, the default name is used.',
        ),
      ),
      sourceAgentPoolName: v.pipe(
        v.string(),
        v.description(
          'Specifies the agent pool name associated with the posix data source. When unspecified, the default name is used.',
        ),
      ),
      transferManifest: v.pipe(
        TransferManifestSchema,
        v.description(
          'A manifest file provides a list of objects to be transferred from the data source. This field points to the location of the manifest file. Otherwise, the entire source bucket is used. ObjectConditions still apply.',
        ),
      ),
      transferOptions: v.pipe(
        TransferOptionsSchema,
        v.description(
          "If the option delete_objects_unique_in_sink is `true` and time-based object conditions such as 'last modification time' are specified, the request fails with an INVALID_ARGUMENT error.",
        ),
      ),
    }),
  ),
  v.description('Configuration for running a transfer.'),
)

export type TransferSpec = v.InferOutput<typeof TransferSpecSchema>

export const TransferJobSchema = v.pipe(
  v.partial(
    v.object({
      creationTime: v.pipe(
        v.string(),
        v.description('Output only. The time that the transfer job was created.'),
        v.metadata({ readOnly: true }),
      ),
      deletionTime: v.pipe(
        v.string(),
        v.description('Output only. The time that the transfer job was deleted.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'A description provided by the user for the job. Its max length is 1024 bytes when Unicode-encoded.',
        ),
      ),
      eventStream: v.pipe(
        EventStreamSchema,
        v.description(
          'Specifies the event stream for the transfer job for event-driven transfers. When EventStream is specified, the Schedule fields are ignored.',
        ),
      ),
      lastModificationTime: v.pipe(
        v.string(),
        v.description('Output only. The time that the transfer job was last modified.'),
        v.metadata({ readOnly: true }),
      ),
      latestOperationName: v.pipe(
        v.string(),
        v.description(
          'The name of the most recently started TransferOperation of this JobConfig. Present if a TransferOperation has been created for this JobConfig.',
        ),
      ),
      loggingConfig: v.pipe(LoggingConfigSchema, v.description('Logging configuration.')),
      name: v.pipe(
        v.string(),
        v.description(
          'A unique name (within the transfer project) assigned when the job is created. If this field is empty in a CreateTransferJobRequest, Storage Transfer Service assigns a unique name. Otherwise, the specified name is used as the unique name for this job. If the specified name is in use by a job, the creation request fails with an ALREADY_EXISTS error. This name must start with `"transferJobs/"` prefix and end with a letter or a number, and should be no more than 128 characters. For transfers involving PosixFilesystem, this name must start with `transferJobs/OPI` specifically. For all other transfer types, this name must not start with `transferJobs/OPI`. Non-PosixFilesystem example: `"transferJobs/^(?!OPI)[A-Za-z0-9-._~]*[A-Za-z0-9]$"` PosixFilesystem example: `"transferJobs/OPI^[A-Za-z0-9-._~]*[A-Za-z0-9]$"` Applications must not rely on the enforcement of naming requirements involving OPI. Invalid job names fail with an INVALID_ARGUMENT error.',
        ),
      ),
      notificationConfig: v.pipe(
        NotificationConfigSchema,
        v.description(
          'Notification configuration. This is not supported for transfers involving PosixFilesystem.',
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('The ID of the Google Cloud project that owns the job.'),
      ),
      schedule: v.pipe(
        ScheduleSchema,
        v.description(
          'Specifies schedule for the transfer job. This is an optional field. When the field is not set, the job never executes a transfer, unless you invoke RunTransferJob or update the job to have a non-empty schedule.',
        ),
      ),
      status: v.pipe(
        v.picklist(['STATUS_UNSPECIFIED', 'ENABLED', 'DISABLED', 'DELETED']),
        v.description(
          'Status of the job. This value MUST be specified for `CreateTransferJobRequests`. **Note:** The effect of the new job status takes place during a subsequent job run. For example, if you change the job status from ENABLED to DISABLED, and an operation spawned by the transfer is running, the status change would not affect the current operation.',
        ),
      ),
      transferSpec: v.pipe(TransferSpecSchema, v.description('Transfer specification.')),
    }),
  ),
  v.description(
    'This resource represents the configuration of a transfer job that runs periodically.',
  ),
)

export type TransferJob = v.InferOutput<typeof TransferJobSchema>

export const ListTransferJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The list next page token.')),
      transferJobs: v.pipe(v.array(TransferJobSchema), v.description('A list of transfer jobs.')),
    }),
  ),
  v.description('Response from ListTransferJobs.'),
)

export type ListTransferJobsResponse = v.InferOutput<typeof ListTransferJobsResponseSchema>

export const PauseTransferOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request passed to PauseTransferOperation.'),
)

export type PauseTransferOperationRequest = v.InferOutput<
  typeof PauseTransferOperationRequestSchema
>

export const ResumeTransferOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request passed to ResumeTransferOperation.'),
)

export type ResumeTransferOperationRequest = v.InferOutput<
  typeof ResumeTransferOperationRequestSchema
>

export const RunTransferJobRequestSchema = v.pipe(
  v.partial(
    v.object({
      projectId: v.pipe(
        v.string(),
        v.description('Required. The ID of the Google Cloud project that owns the transfer job.'),
      ),
    }),
  ),
  v.description('Request passed to RunTransferJob.'),
)

export type RunTransferJobRequest = v.InferOutput<typeof RunTransferJobRequestSchema>

export const TransferCountersSchema = v.pipe(
  v.partial(
    v.object({
      bytesCopiedToSink: v.pipe(
        v.string(),
        v.description('Bytes that are copied to the data sink.'),
      ),
      bytesDeletedFromSink: v.pipe(
        v.string(),
        v.description('Bytes that are deleted from the data sink.'),
      ),
      bytesDeletedFromSource: v.pipe(
        v.string(),
        v.description('Bytes that are deleted from the data source.'),
      ),
      bytesFailedToDeleteFromSink: v.pipe(
        v.string(),
        v.description('Bytes that failed to be deleted from the data sink.'),
      ),
      bytesFoundFromSource: v.pipe(
        v.string(),
        v.description(
          'Bytes found in the data source that are scheduled to be transferred, excluding any that are filtered based on object conditions or skipped due to sync.',
        ),
      ),
      bytesFoundOnlyFromSink: v.pipe(
        v.string(),
        v.description('Bytes found only in the data sink that are scheduled to be deleted.'),
      ),
      bytesFromSourceFailed: v.pipe(
        v.string(),
        v.description(
          'Bytes in the data source that failed to be transferred or that failed to be deleted after being transferred.',
        ),
      ),
      bytesFromSourceSkippedBySync: v.pipe(
        v.string(),
        v.description(
          'Bytes in the data source that are not transferred because they already exist in the data sink.',
        ),
      ),
      directoriesFailedToListFromSource: v.pipe(
        v.string(),
        v.description(
          'For transfers involving PosixFilesystem only. Number of listing failures for each directory found at the source. Potential failures when listing a directory include permission failure or block failure. If listing a directory fails, no files in the directory are transferred.',
        ),
      ),
      directoriesFoundFromSource: v.pipe(
        v.string(),
        v.description(
          'For transfers involving PosixFilesystem only. Number of directories found while listing. For example, if the root directory of the transfer is `base/` and there are two other directories, `a/` and `b/` under this directory, the count after listing `base/`, `base/a/` and `base/b/` is 3.',
        ),
      ),
      directoriesSuccessfullyListedFromSource: v.pipe(
        v.string(),
        v.description(
          'For transfers involving PosixFilesystem only. Number of successful listings for each directory found at the source.',
        ),
      ),
      intermediateObjectsCleanedUp: v.pipe(
        v.string(),
        v.description('Number of successfully cleaned up intermediate objects.'),
      ),
      intermediateObjectsFailedCleanedUp: v.pipe(
        v.string(),
        v.description('Number of intermediate objects failed cleaned up.'),
      ),
      objectsCopiedToSink: v.pipe(
        v.string(),
        v.description('Objects that are copied to the data sink.'),
      ),
      objectsDeletedFromSink: v.pipe(
        v.string(),
        v.description('Objects that are deleted from the data sink.'),
      ),
      objectsDeletedFromSource: v.pipe(
        v.string(),
        v.description('Objects that are deleted from the data source.'),
      ),
      objectsFailedToDeleteFromSink: v.pipe(
        v.string(),
        v.description('Objects that failed to be deleted from the data sink.'),
      ),
      objectsFoundFromSource: v.pipe(
        v.string(),
        v.description(
          'Objects found in the data source that are scheduled to be transferred, excluding any that are filtered based on object conditions or skipped due to sync.',
        ),
      ),
      objectsFoundOnlyFromSink: v.pipe(
        v.string(),
        v.description('Objects found only in the data sink that are scheduled to be deleted.'),
      ),
      objectsFromSourceFailed: v.pipe(
        v.string(),
        v.description(
          'Objects in the data source that failed to be transferred or that failed to be deleted after being transferred.',
        ),
      ),
      objectsFromSourceSkippedBySync: v.pipe(
        v.string(),
        v.description(
          'Objects in the data source that are not transferred because they already exist in the data sink.',
        ),
      ),
    }),
  ),
  v.description('A collection of counters that report the progress of a transfer operation.'),
)

export type TransferCounters = v.InferOutput<typeof TransferCountersSchema>

export const TransferOperationSchema = v.pipe(
  v.partial(
    v.object({
      counters: v.pipe(
        TransferCountersSchema,
        v.description('Information about the progress of the transfer operation.'),
      ),
      endTime: v.pipe(v.string(), v.description('End time of this transfer execution.')),
      errorBreakdowns: v.pipe(
        v.array(ErrorSummarySchema),
        v.description('Summarizes errors encountered with sample error log entries.'),
      ),
      loggingConfig: v.pipe(LoggingConfigSchema, v.description('Cloud Logging configuration.')),
      name: v.pipe(v.string(), v.description('A globally unique ID assigned by the system.')),
      notificationConfig: v.pipe(
        NotificationConfigSchema,
        v.description('Notification configuration.'),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('The ID of the Google Cloud project that owns the operation.'),
      ),
      startTime: v.pipe(v.string(), v.description('Start time of this transfer execution.')),
      status: v.pipe(
        v.picklist([
          'STATUS_UNSPECIFIED',
          'IN_PROGRESS',
          'PAUSED',
          'SUCCESS',
          'FAILED',
          'ABORTED',
          'QUEUED',
          'SUSPENDING',
        ]),
        v.description('Status of the transfer operation.'),
      ),
      transferJobName: v.pipe(
        v.string(),
        v.description('The name of the transfer job that triggers this transfer operation.'),
      ),
      transferSpec: v.pipe(TransferSpecSchema, v.description('Transfer specification.')),
    }),
  ),
  v.description('A description of the execution of a transfer.'),
)

export type TransferOperation = v.InferOutput<typeof TransferOperationSchema>

export const UpdateTransferJobRequestSchema = v.pipe(
  v.partial(
    v.object({
      projectId: v.pipe(
        v.string(),
        v.description('Required. The ID of the Google Cloud project that owns the job.'),
      ),
      transferJob: v.pipe(
        TransferJobSchema,
        v.description(
          'Required. The job to update. `transferJob` is expected to specify one or more of five fields: description, transfer_spec, notification_config, logging_config, and status. An `UpdateTransferJobRequest` that specifies other fields are rejected with the error INVALID_ARGUMENT. Updating a job status to DELETED requires `storagetransfer.jobs.delete` permission.',
        ),
      ),
      updateTransferJobFieldMask: v.pipe(
        v.string(),
        v.description(
          'The field mask of the fields in `transferJob` that are to be updated in this request. Fields in `transferJob` that can be updated are: description, transfer_spec, notification_config, logging_config, and status. To update the `transfer_spec` of the job, a complete transfer specification must be provided. An incomplete specification missing any required fields is rejected with the error INVALID_ARGUMENT.',
        ),
      ),
    }),
  ),
  v.description('Request passed to UpdateTransferJob.'),
)

export type UpdateTransferJobRequest = v.InferOutput<typeof UpdateTransferJobRequestSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1GoogleServiceAccountsProjectIdHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleServiceAccountSchema,
})

export const getV1ProjectsProjectIdAgentPoolsHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAgentPoolsResponseSchema,
})

export const postV1ProjectsProjectIdAgentPoolsHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      agentPoolId: v.string(),
    }),
  ),
  json: AgentPoolSchema,
  response: AgentPoolSchema,
})

export const getV1TransferJobsHandler = defineHandler({
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    filter: v.string(),
    pageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pageToken: v.optional(v.string()),
  }),
  response: ListTransferJobsResponseSchema,
})

export const postV1TransferJobsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TransferJobSchema,
  response: TransferJobSchema,
})

export const getV1JobNameHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    projectId: v.string(),
  }),
  response: TransferJobSchema,
})

export const deleteV1JobNameHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    projectId: v.string(),
  }),
  response: EmptySchema,
})

export const patchV1JobNameHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UpdateTransferJobRequestSchema,
  response: TransferJobSchema,
})

export const postV1JobNameRunHandler = defineHandler({
  param: v.object({ jobName: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RunTransferJobRequestSchema,
  response: OperationSchema,
})

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    filter: v.string(),
    pageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pageToken: v.optional(v.string()),
  }),
  response: ListOperationsResponseSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: AgentPoolSchema,
  response: AgentPoolSchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const postV1NamePauseHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PauseTransferOperationRequestSchema,
  response: EmptySchema,
})

export const postV1NameResumeHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ResumeTransferOperationRequestSchema,
  response: EmptySchema,
})
