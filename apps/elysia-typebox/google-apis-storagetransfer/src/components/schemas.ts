import { t } from 'elysia'

export const BandwidthLimitSchema = t.Object(
  {
    limitMbps: t.Optional(
      t.String({
        description:
          'Bandwidth rate in megabytes per second, distributed across all the agents in the pool.',
      }),
    ),
  },
  { description: 'Specifies a bandwidth limit for an agent pool.' },
)

export const AgentPoolSchema = t.Object(
  {
    bandwidthLimit: t.Optional(BandwidthLimitSchema),
    displayName: t.Optional(
      t.String({ description: 'Specifies the client-specified AgentPool description.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Specifies a unique string that identifies the agent pool. Format: `projects/{project_id}/agentPools/{agent_pool_id}`',
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATING', 'CREATED', 'DELETING'], {
        description: 'Output only. Specifies the state of the AgentPool.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Represents an On-Premises Agent pool.' },
)

export const AwsAccessKeySchema = t.Object(
  {
    accessKeyId: t.Optional(t.String({ description: 'Required. AWS access key ID.' })),
    secretAccessKey: t.Optional(
      t.String({
        description:
          'Required. AWS secret access key. This field is not returned in RPC responses.',
      }),
    ),
  },
  {
    description:
      'AWS access key (see [AWS Security Credentials](https://docs.aws.amazon.com/general/latest/gr/aws-security-credentials.html)). For information on our data retention policy for user credentials, see [User credentials](/storage-transfer/docs/data-retention#user-credentials).',
  },
)

export const S3CompatibleMetadataSchema = t.Object(
  {
    authMethod: t.Optional(
      t.UnionEnum(
        ['AUTH_METHOD_UNSPECIFIED', 'AUTH_METHOD_AWS_SIGNATURE_V4', 'AUTH_METHOD_AWS_SIGNATURE_V2'],
        {
          description:
            'Specifies the authentication and authorization method used by the storage service. When not specified, Transfer Service will attempt to determine right auth method to use.',
          default: undefined,
        },
      ),
    ),
    listApi: t.Optional(
      t.UnionEnum(['LIST_API_UNSPECIFIED', 'LIST_OBJECTS_V2', 'LIST_OBJECTS'], {
        description:
          'The Listing API to use for discovering objects. When not specified, Transfer Service will attempt to determine the right API to use.',
        default: undefined,
      }),
    ),
    protocol: t.Optional(
      t.UnionEnum(
        ['NETWORK_PROTOCOL_UNSPECIFIED', 'NETWORK_PROTOCOL_HTTPS', 'NETWORK_PROTOCOL_HTTP'],
        {
          description:
            'Specifies the network protocol of the agent. When not specified, the default value of NetworkProtocol NETWORK_PROTOCOL_HTTPS is used.',
          default: undefined,
        },
      ),
    ),
    requestModel: t.Optional(
      t.UnionEnum(
        [
          'REQUEST_MODEL_UNSPECIFIED',
          'REQUEST_MODEL_VIRTUAL_HOSTED_STYLE',
          'REQUEST_MODEL_PATH_STYLE',
        ],
        {
          description:
            'Specifies the API request model used to call the storage service. When not specified, the default value of RequestModel REQUEST_MODEL_VIRTUAL_HOSTED_STYLE is used.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'S3CompatibleMetadata contains the metadata fields that apply to the basic types of S3-compatible data providers.',
  },
)

export const AwsS3CompatibleDataSchema = t.Object(
  {
    bucketName: t.Optional(
      t.String({ description: 'Required. Specifies the name of the bucket.' }),
    ),
    endpoint: t.Optional(
      t.String({ description: 'Required. Specifies the endpoint of the storage service.' }),
    ),
    path: t.Optional(
      t.String({
        description:
          "Specifies the root path to transfer objects. Must be an empty string or full path name that ends with a '/'. This field is treated as an object prefix. As such, it should generally not begin with a '/'.",
      }),
    ),
    region: t.Optional(
      t.String({
        description:
          'Specifies the region to sign requests with. This can be left blank if requests should be signed with an empty region.',
      }),
    ),
    s3Metadata: t.Optional(S3CompatibleMetadataSchema),
  },
  { description: 'An AwsS3CompatibleData resource.' },
)

export const AwsS3DataSchema = t.Object(
  {
    awsAccessKey: t.Optional(AwsAccessKeySchema),
    bucketName: t.Optional(
      t.String({
        description:
          'Required. S3 Bucket name (see [Creating a bucket](https://docs.aws.amazon.com/AmazonS3/latest/dev/create-bucket-get-location-example.html)).',
      }),
    ),
    path: t.Optional(
      t.String({
        description:
          "Root path to transfer objects. Must be an empty string or full path name that ends with a '/'. This field is treated as an object prefix. As such, it should generally not begin with a '/'.",
      }),
    ),
    roleArn: t.Optional(
      t.String({
        description:
          'The Amazon Resource Name (ARN) of the role to support temporary credentials via `AssumeRoleWithWebIdentity`. For more information about ARNs, see [IAM ARNs](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-arns). When a role ARN is provided, Transfer Service fetches temporary credentials for the session using a `AssumeRoleWithWebIdentity` call for the provided role using the GoogleServiceAccount for this project.',
      }),
    ),
  },
  {
    description:
      "An AwsS3Data resource can be a data source, but not a data sink. In an AwsS3Data resource, an object's name is the S3 object's key name.",
  },
)

export const AzureCredentialsSchema = t.Object(
  {
    sasToken: t.Optional(
      t.String({
        description:
          'Required. Azure shared access signature (SAS). For more information about SAS, see [Grant limited access to Azure Storage resources using shared access signatures (SAS)](https://docs.microsoft.com/en-us/azure/storage/common/storage-sas-overview).',
      }),
    ),
  },
  {
    description:
      'Azure credentials For information on our data retention policy for user credentials, see [User credentials](/storage-transfer/docs/data-retention#user-credentials).',
  },
)

export const AzureBlobStorageDataSchema = t.Object(
  {
    azureCredentials: t.Optional(AzureCredentialsSchema),
    container: t.Optional(
      t.String({
        description: 'Required. The container to transfer from the Azure Storage account.',
      }),
    ),
    path: t.Optional(
      t.String({
        description:
          "Root path to transfer objects. Must be an empty string or full path name that ends with a '/'. This field is treated as an object prefix. As such, it should generally not begin with a '/'.",
      }),
    ),
    storageAccount: t.Optional(
      t.String({ description: 'Required. The name of the Azure Storage account.' }),
    ),
  },
  {
    description:
      "An AzureBlobStorageData resource can be a data source, but not a data sink. An AzureBlobStorageData resource represents one Azure container. The storage account determines the [Azure endpoint](https://docs.microsoft.com/en-us/azure/storage/common/storage-create-storage-account#storage-account-endpoints). In an AzureBlobStorageData resource, a blobs's name is the [Azure Blob Storage blob's key name](https://docs.microsoft.com/en-us/rest/api/storageservices/naming-and-referencing-containers--blobs--and-metadata#blob-names).",
  },
)

export const CancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const DateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const ErrorLogEntrySchema = t.Object(
  {
    errorDetails: t.Optional(
      t.Array(t.String(), { description: 'A list of messages that carry the error details.' }),
    ),
    url: t.Optional(
      t.String({
        description:
          'Required. A URL that refers to the target (a data source, a data sink, or an object) with which the error is associated.',
      }),
    ),
  },
  { description: 'An entry describing an error that has occurred.' },
)

export const ErrorSummarySchema = t.Object(
  {
    errorCode: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Required.', default: undefined },
      ),
    ),
    errorCount: t.Optional(t.String({ description: 'Required. Count of this type of error.' })),
    errorLogEntries: t.Optional(
      t.Array(ErrorLogEntrySchema, {
        description:
          'Error samples. At most 5 error log entries are recorded for a given error code for a single transfer operation.',
      }),
    ),
  },
  { description: 'A summary of errors by error code, plus a count and sample error log entries.' },
)

export const EventStreamSchema = t.Object(
  {
    eventStreamExpirationTime: t.Optional(
      t.String({
        description:
          'Specifies the data and time at which Storage Transfer Service stops listening for events from this stream. After this time, any transfers in progress will complete, but no new transfers are initiated.',
      }),
    ),
    eventStreamStartTime: t.Optional(
      t.String({
        description:
          'Specifies the date and time that Storage Transfer Service starts listening for events from this stream. If no start time is specified or start time is in the past, Storage Transfer Service starts listening immediately.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "Required. Specifies a unique name of the resource such as AWS SQS ARN in the form 'arn:aws:sqs:region:account_id:queue_name', or Pub/Sub subscription resource name in the form 'projects/{project}/subscriptions/{sub}'.",
      }),
    ),
  },
  {
    description:
      'Specifies the Event-driven transfer options. Event-driven transfers listen to an event stream to transfer updated files.',
  },
)

export const GcsDataSchema = t.Object(
  {
    bucketName: t.Optional(
      t.String({
        description:
          'Required. Cloud Storage bucket name. Must meet [Bucket Name Requirements](/storage/docs/naming#requirements).',
      }),
    ),
    path: t.Optional(
      t.String({
        description:
          "Root path to transfer objects. Must be an empty string or full path name that ends with a '/'. This field is treated as an object prefix. As such, it should generally not begin with a '/'. The root path value must meet [Object Name Requirements](/storage/docs/naming#objectnames).",
      }),
    ),
  },
  {
    description:
      "In a GcsData resource, an object's name is the Cloud Storage object's name and its \"last modification time\" refers to the object's `updated` property of Cloud Storage objects, which changes when the content or the metadata of the object is updated.",
  },
)

export const GoogleServiceAccountSchema = t.Object(
  {
    accountEmail: t.Optional(t.String({ description: 'Email address of the service account.' })),
    subjectId: t.Optional(t.String({ description: 'Unique identifier for the service account.' })),
  },
  { description: 'Google service account' },
)

export const HttpDataSchema = t.Object(
  {
    listUrl: t.Optional(
      t.String({
        description:
          'Required. The URL that points to the file that stores the object list entries. This file must allow public access. Currently, only URLs with HTTP and HTTPS schemes are supported.',
      }),
    ),
  },
  {
    description:
      'An HttpData resource specifies a list of objects on the web to be transferred over HTTP. The information of the objects to be transferred is contained in a file referenced by a URL. The first line in the file must be `"TsvHttpData-1.0"`, which specifies the format of the file. Subsequent lines specify the information of the list of objects, one object per list entry. Each entry has the following tab-delimited fields: * **HTTP URL** — The location of the object. * **Length** — The size of the object in bytes. * **MD5** — The base64-encoded MD5 hash of the object. For an example of a valid TSV file, see [Transferring data from URLs](https://cloud.google.com/storage-transfer/docs/create-url-list). When transferring data based on a URL list, keep the following in mind: * When an object located at `http(s)://hostname:port/` is transferred to a data sink, the name of the object at the data sink is `/`. * If the specified size of an object does not match the actual size of the object fetched, the object is not transferred. * If the specified MD5 does not match the MD5 computed from the transferred bytes, the object transfer fails. * Ensure that each URL you specify is publicly accessible. For example, in Cloud Storage you can [share an object publicly] (/storage/docs/cloud-console#_sharingdata) and get a link to it. * Storage Transfer Service obeys `robots.txt` rules and requires the source HTTP server to support `Range` requests and to return a `Content-Length` header in each response. * ObjectConditions have no effect when filtering objects to transfer.',
  },
)

export const ListAgentPoolsResponseSchema = t.Object(
  {
    agentPools: t.Optional(t.Array(AgentPoolSchema, { description: 'A list of agent pools.' })),
    nextPageToken: t.Optional(t.String({ description: 'The list next page token.' })),
  },
  { description: 'Response from ListAgentPools.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Represents the transfer operation object. To request a TransferOperation object, use transferOperations.get.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned unique name. The format of `name` is `transferOperations/some/unique/name`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const LoggingConfigSchema = t.Object(
  {
    enableOnpremGcsTransferLogs: t.Optional(
      t.Boolean({
        description:
          'For transfers with a PosixFilesystem source, this option enables the Cloud Storage transfer logs for this transfer.',
      }),
    ),
    logActionStates: t.Optional(
      t.Array(
        t.UnionEnum(['LOGGABLE_ACTION_STATE_UNSPECIFIED', 'SUCCEEDED', 'FAILED'], {
          default: undefined,
        }),
        {
          description:
            'States in which `log_actions` are logged. If empty, no logs are generated. Not supported for transfers with PosixFilesystem data sources; use enable_onprem_gcs_transfer_logs instead.',
        },
      ),
    ),
    logActions: t.Optional(
      t.Array(
        t.UnionEnum(['LOGGABLE_ACTION_UNSPECIFIED', 'FIND', 'DELETE', 'COPY'], {
          default: undefined,
        }),
        {
          description:
            'Specifies the actions to be logged. If empty, no logs are generated. Not supported for transfers with PosixFilesystem data sources; use enable_onprem_gcs_transfer_logs instead.',
        },
      ),
    ),
  },
  {
    description:
      'Specifies the logging behavior for transfer operations. For cloud-to-cloud transfers, logs are sent to Cloud Logging. See [Read transfer logs](https://cloud.google.com/storage-transfer/docs/read-transfer-logs) for details. For transfers to or from a POSIX file system, logs are stored in the Cloud Storage bucket that is the source or sink of the transfer. See [Managing Transfer for on-premises jobs] (https://cloud.google.com/storage-transfer/docs/managing-on-prem-jobs#viewing-logs) for details.',
  },
)

export const NotificationConfigSchema = t.Object(
  {
    eventTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'EVENT_TYPE_UNSPECIFIED',
            'TRANSFER_OPERATION_SUCCESS',
            'TRANSFER_OPERATION_FAILED',
            'TRANSFER_OPERATION_ABORTED',
          ],
          { default: undefined },
        ),
        {
          description:
            'Event types for which a notification is desired. If empty, send notifications for all event types.',
        },
      ),
    ),
    payloadFormat: t.Optional(
      t.UnionEnum(['PAYLOAD_FORMAT_UNSPECIFIED', 'NONE', 'JSON'], {
        description: 'Required. The desired format of the notification message payloads.',
        default: undefined,
      }),
    ),
    pubsubTopic: t.Optional(
      t.String({
        description:
          'Required. The `Topic.name` of the Pub/Sub topic to which to publish notifications. Must be of the format: `projects/{project}/topics/{topic}`. Not matching this format results in an INVALID_ARGUMENT error.',
      }),
    ),
  },
  {
    description:
      'Specification to configure notifications published to Pub/Sub. Notifications are published to the customer-provided topic using the following `PubsubMessage.attributes`: * `"eventType"`: one of the EventType values * `"payloadFormat"`: one of the PayloadFormat values * `"projectId"`: the project_id of the `TransferOperation` * `"transferJobName"`: the transfer_job_name of the `TransferOperation` * `"transferOperationName"`: the name of the `TransferOperation` The `PubsubMessage.data` contains a TransferOperation resource formatted according to the specified `PayloadFormat`.',
  },
)

export const TimeOfDaySchema = t.Object(
  {
    hours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minutes of hour of day. Must be from 0 to 59.',
      }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export const ScheduleSchema = t.Object(
  {
    endTimeOfDay: t.Optional(TimeOfDaySchema),
    repeatInterval: t.Optional(
      t.String({
        description:
          'Interval between the start of each scheduled TransferOperation. If unspecified, the default value is 24 hours. This value may not be less than 1 hour.',
      }),
    ),
    scheduleEndDate: t.Optional(DateSchema),
    scheduleStartDate: t.Optional(DateSchema),
    startTimeOfDay: t.Optional(TimeOfDaySchema),
  },
  { description: 'Transfers can be scheduled to recur or to run just once.' },
)

export const ObjectConditionsSchema = t.Object(
  {
    excludePrefixes: t.Optional(
      t.Array(t.String(), {
        description:
          'If you specify `exclude_prefixes`, Storage Transfer Service uses the items in the `exclude_prefixes` array to determine which objects to exclude from a transfer. Objects must not start with one of the matching `exclude_prefixes` for inclusion in a transfer. The following are requirements of `exclude_prefixes`: * Each exclude-prefix can contain any sequence of Unicode characters, to a max length of 1024 bytes when UTF8-encoded, and must not contain Carriage Return or Line Feed characters. Wildcard matching and regular expression matching are not supported. * Each exclude-prefix must omit the leading slash. For example, to exclude the object `s3://my-aws-bucket/logs/y=2015/requests.gz`, specify the exclude-prefix as `logs/y=2015/requests.gz`. * None of the exclude-prefix values can be empty, if specified. * Each exclude-prefix must exclude a distinct portion of the object namespace. No exclude-prefix may be a prefix of another exclude-prefix. * If include_prefixes is specified, then each exclude-prefix must start with the value of a path explicitly included by `include_prefixes`. The max size of `exclude_prefixes` is 1000. For more information, see [Filtering objects from transfers](/storage-transfer/docs/filtering-objects-from-transfers).',
      }),
    ),
    includePrefixes: t.Optional(
      t.Array(t.String(), {
        description:
          'If you specify `include_prefixes`, Storage Transfer Service uses the items in the `include_prefixes` array to determine which objects to include in a transfer. Objects must start with one of the matching `include_prefixes` for inclusion in the transfer. If exclude_prefixes is specified, objects must not start with any of the `exclude_prefixes` specified for inclusion in the transfer. The following are requirements of `include_prefixes`: * Each include-prefix can contain any sequence of Unicode characters, to a max length of 1024 bytes when UTF8-encoded, and must not contain Carriage Return or Line Feed characters. Wildcard matching and regular expression matching are not supported. * Each include-prefix must omit the leading slash. For example, to include the object `s3://my-aws-bucket/logs/y=2015/requests.gz`, specify the include-prefix as `logs/y=2015/requests.gz`. * None of the include-prefix values can be empty, if specified. * Each include-prefix must include a distinct portion of the object namespace. No include-prefix may be a prefix of another include-prefix. The max size of `include_prefixes` is 1000. For more information, see [Filtering objects from transfers](/storage-transfer/docs/filtering-objects-from-transfers).',
      }),
    ),
    lastModifiedBefore: t.Optional(
      t.String({
        description:
          'If specified, only objects with a "last modification time" before this timestamp and objects that don\'t have a "last modification time" are transferred.',
      }),
    ),
    lastModifiedSince: t.Optional(
      t.String({
        description:
          'If specified, only objects with a "last modification time" on or after this timestamp and objects that don\'t have a "last modification time" are transferred. The `last_modified_since` and `last_modified_before` fields can be used together for chunked data processing. For example, consider a script that processes each day\'s worth of data at a time. For that you\'d set each of the fields as follows: * `last_modified_since` to the start of the day * `last_modified_before` to the end of the day',
      }),
    ),
    maxTimeElapsedSinceLastModification: t.Optional(
      t.String({
        description:
          'Ensures that objects are not transferred if a specific maximum time has elapsed since the "last modification time". When a TransferOperation begins, objects with a "last modification time" are transferred only if the elapsed time between the start_time of the `TransferOperation`and the "last modification time" of the object is less than the value of max_time_elapsed_since_last_modification`. Objects that do not have a "last modification time" are also transferred.',
      }),
    ),
    minTimeElapsedSinceLastModification: t.Optional(
      t.String({
        description:
          'Ensures that objects are not transferred until a specific minimum time has elapsed after the "last modification time". When a TransferOperation begins, objects with a "last modification time" are transferred only if the elapsed time between the start_time of the `TransferOperation` and the "last modification time" of the object is equal to or greater than the value of min_time_elapsed_since_last_modification`. Objects that do not have a "last modification time" are also transferred.',
      }),
    ),
  },
  {
    description:
      'Conditions that determine which objects are transferred. Applies only to Cloud Data Sources such as S3, Azure, and Cloud Storage. The "last modification time" refers to the time of the last change to the object\'s content or metadata — specifically, this is the `updated` property of Cloud Storage objects, the `LastModified` field of S3 objects, and the `Last-Modified` header of Azure blobs. Transfers with a PosixFilesystem source or destination don\'t support `ObjectConditions`.',
  },
)

export const PosixFilesystemSchema = t.Object(
  {
    rootDirectory: t.Optional(t.String({ description: 'Root directory path to the filesystem.' })),
  },
  { description: 'A POSIX filesystem resource.' },
)

export const TransferManifestSchema = t.Object(
  {
    location: t.Optional(
      t.String({
        description:
          'Specifies the path to the manifest in Cloud Storage. The Google-managed service account for the transfer must have `storage.objects.get` permission for this object. An example path is `gs://bucket_name/path/manifest.csv`.',
      }),
    ),
  },
  { description: 'Specifies where the manifest is located.' },
)

export const MetadataOptionsSchema = t.Object(
  {
    acl: t.Optional(
      t.UnionEnum(['ACL_UNSPECIFIED', 'ACL_DESTINATION_BUCKET_DEFAULT', 'ACL_PRESERVE'], {
        description:
          "Specifies how each object's ACLs should be preserved for transfers between Google Cloud Storage buckets. If unspecified, the default behavior is the same as ACL_DESTINATION_BUCKET_DEFAULT.",
        default: undefined,
      }),
    ),
    gid: t.Optional(
      t.UnionEnum(['GID_UNSPECIFIED', 'GID_SKIP', 'GID_NUMBER'], {
        description:
          "Specifies how each file's POSIX group ID (GID) attribute should be handled by the transfer. By default, GID is not preserved. Only applicable to transfers involving POSIX file systems, and ignored for other transfers.",
        default: undefined,
      }),
    ),
    kmsKey: t.Optional(
      t.UnionEnum(
        ['KMS_KEY_UNSPECIFIED', 'KMS_KEY_DESTINATION_BUCKET_DEFAULT', 'KMS_KEY_PRESERVE'],
        {
          description:
            "Specifies how each object's Cloud KMS customer-managed encryption key (CMEK) is preserved for transfers between Google Cloud Storage buckets. If unspecified, the default behavior is the same as KMS_KEY_DESTINATION_BUCKET_DEFAULT.",
          default: undefined,
        },
      ),
    ),
    mode: t.Optional(
      t.UnionEnum(['MODE_UNSPECIFIED', 'MODE_SKIP', 'MODE_PRESERVE'], {
        description:
          "Specifies how each file's mode attribute should be handled by the transfer. By default, mode is not preserved. Only applicable to transfers involving POSIX file systems, and ignored for other transfers.",
        default: undefined,
      }),
    ),
    storageClass: t.Optional(
      t.UnionEnum(
        [
          'STORAGE_CLASS_UNSPECIFIED',
          'STORAGE_CLASS_DESTINATION_BUCKET_DEFAULT',
          'STORAGE_CLASS_PRESERVE',
          'STORAGE_CLASS_STANDARD',
          'STORAGE_CLASS_NEARLINE',
          'STORAGE_CLASS_COLDLINE',
          'STORAGE_CLASS_ARCHIVE',
        ],
        {
          description:
            'Specifies the storage class to set on objects being transferred to Google Cloud Storage buckets. If unspecified, the default behavior is the same as STORAGE_CLASS_DESTINATION_BUCKET_DEFAULT.',
          default: undefined,
        },
      ),
    ),
    symlink: t.Optional(
      t.UnionEnum(['SYMLINK_UNSPECIFIED', 'SYMLINK_SKIP', 'SYMLINK_PRESERVE'], {
        description:
          'Specifies how symlinks should be handled by the transfer. By default, symlinks are not preserved. Only applicable to transfers involving POSIX file systems, and ignored for other transfers.',
        default: undefined,
      }),
    ),
    temporaryHold: t.Optional(
      t.UnionEnum(
        ['TEMPORARY_HOLD_UNSPECIFIED', 'TEMPORARY_HOLD_SKIP', 'TEMPORARY_HOLD_PRESERVE'],
        {
          description:
            "Specifies how each object's temporary hold status should be preserved for transfers between Google Cloud Storage buckets. If unspecified, the default behavior is the same as TEMPORARY_HOLD_PRESERVE.",
          default: undefined,
        },
      ),
    ),
    timeCreated: t.Optional(
      t.UnionEnum(
        ['TIME_CREATED_UNSPECIFIED', 'TIME_CREATED_SKIP', 'TIME_CREATED_PRESERVE_AS_CUSTOM_TIME'],
        {
          description:
            "Specifies how each object's `timeCreated` metadata is preserved for transfers between Google Cloud Storage buckets. If unspecified, the default behavior is the same as TIME_CREATED_SKIP.",
          default: undefined,
        },
      ),
    ),
    uid: t.Optional(
      t.UnionEnum(['UID_UNSPECIFIED', 'UID_SKIP', 'UID_NUMBER'], {
        description:
          "Specifies how each file's POSIX user ID (UID) attribute should be handled by the transfer. By default, UID is not preserved. Only applicable to transfers involving POSIX file systems, and ignored for other transfers.",
        default: undefined,
      }),
    ),
  },
  { description: 'Specifies the metadata options for running a transfer.' },
)

export const TransferOptionsSchema = t.Object(
  {
    deleteObjectsFromSourceAfterTransfer: t.Optional(
      t.Boolean({
        description:
          'Whether objects should be deleted from the source after they are transferred to the sink. **Note:** This option and delete_objects_unique_in_sink are mutually exclusive.',
      }),
    ),
    deleteObjectsUniqueInSink: t.Optional(
      t.Boolean({
        description:
          'Whether objects that exist only in the sink should be deleted. **Note:** This option and delete_objects_from_source_after_transfer are mutually exclusive.',
      }),
    ),
    metadataOptions: t.Optional(MetadataOptionsSchema),
    overwriteObjectsAlreadyExistingInSink: t.Optional(
      t.Boolean({
        description:
          'When to overwrite objects that already exist in the sink. The default is that only objects that are different from the source are ovewritten. If true, all objects in the sink whose name matches an object in the source are overwritten with the source object.',
      }),
    ),
    overwriteWhen: t.Optional(
      t.UnionEnum(['OVERWRITE_WHEN_UNSPECIFIED', 'DIFFERENT', 'NEVER', 'ALWAYS'], {
        description:
          'When to overwrite objects that already exist in the sink. If not set, overwrite behavior is determined by overwrite_objects_already_existing_in_sink.',
        default: undefined,
      }),
    ),
  },
  { description: 'TransferOptions define the actions to be performed on objects in a transfer.' },
)

export const TransferSpecSchema = t.Object(
  {
    awsS3CompatibleDataSource: t.Optional(AwsS3CompatibleDataSchema),
    awsS3DataSource: t.Optional(AwsS3DataSchema),
    azureBlobStorageDataSource: t.Optional(AzureBlobStorageDataSchema),
    gcsDataSink: t.Optional(GcsDataSchema),
    gcsDataSource: t.Optional(GcsDataSchema),
    gcsIntermediateDataLocation: t.Optional(GcsDataSchema),
    httpDataSource: t.Optional(HttpDataSchema),
    objectConditions: t.Optional(ObjectConditionsSchema),
    posixDataSink: t.Optional(PosixFilesystemSchema),
    posixDataSource: t.Optional(PosixFilesystemSchema),
    sinkAgentPoolName: t.Optional(
      t.String({
        description:
          'Specifies the agent pool name associated with the posix data sink. When unspecified, the default name is used.',
      }),
    ),
    sourceAgentPoolName: t.Optional(
      t.String({
        description:
          'Specifies the agent pool name associated with the posix data source. When unspecified, the default name is used.',
      }),
    ),
    transferManifest: t.Optional(TransferManifestSchema),
    transferOptions: t.Optional(TransferOptionsSchema),
  },
  { description: 'Configuration for running a transfer.' },
)

export const TransferJobSchema = t.Object(
  {
    creationTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time that the transfer job was created.',
        readOnly: true,
      }),
    ),
    deletionTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time that the transfer job was deleted.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'A description provided by the user for the job. Its max length is 1024 bytes when Unicode-encoded.',
      }),
    ),
    eventStream: t.Optional(EventStreamSchema),
    lastModificationTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time that the transfer job was last modified.',
        readOnly: true,
      }),
    ),
    latestOperationName: t.Optional(
      t.String({
        description:
          'The name of the most recently started TransferOperation of this JobConfig. Present if a TransferOperation has been created for this JobConfig.',
      }),
    ),
    loggingConfig: t.Optional(LoggingConfigSchema),
    name: t.Optional(
      t.String({
        description:
          'A unique name (within the transfer project) assigned when the job is created. If this field is empty in a CreateTransferJobRequest, Storage Transfer Service assigns a unique name. Otherwise, the specified name is used as the unique name for this job. If the specified name is in use by a job, the creation request fails with an ALREADY_EXISTS error. This name must start with `"transferJobs/"` prefix and end with a letter or a number, and should be no more than 128 characters. For transfers involving PosixFilesystem, this name must start with `transferJobs/OPI` specifically. For all other transfer types, this name must not start with `transferJobs/OPI`. Non-PosixFilesystem example: `"transferJobs/^(?!OPI)[A-Za-z0-9-._~]*[A-Za-z0-9]$"` PosixFilesystem example: `"transferJobs/OPI^[A-Za-z0-9-._~]*[A-Za-z0-9]$"` Applications must not rely on the enforcement of naming requirements involving OPI. Invalid job names fail with an INVALID_ARGUMENT error.',
      }),
    ),
    notificationConfig: t.Optional(NotificationConfigSchema),
    projectId: t.Optional(
      t.String({ description: 'The ID of the Google Cloud project that owns the job.' }),
    ),
    schedule: t.Optional(ScheduleSchema),
    status: t.Optional(
      t.UnionEnum(['STATUS_UNSPECIFIED', 'ENABLED', 'DISABLED', 'DELETED'], {
        description:
          'Status of the job. This value MUST be specified for `CreateTransferJobRequests`. **Note:** The effect of the new job status takes place during a subsequent job run. For example, if you change the job status from ENABLED to DISABLED, and an operation spawned by the transfer is running, the status change would not affect the current operation.',
        default: undefined,
      }),
    ),
    transferSpec: t.Optional(TransferSpecSchema),
  },
  {
    description:
      'This resource represents the configuration of a transfer job that runs periodically.',
  },
)

export const ListTransferJobsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The list next page token.' })),
    transferJobs: t.Optional(
      t.Array(TransferJobSchema, { description: 'A list of transfer jobs.' }),
    ),
  },
  { description: 'Response from ListTransferJobs.' },
)

export const PauseTransferOperationRequestSchema = t.Object(
  {},
  { description: 'Request passed to PauseTransferOperation.' },
)

export const ResumeTransferOperationRequestSchema = t.Object(
  {},
  { description: 'Request passed to ResumeTransferOperation.' },
)

export const RunTransferJobRequestSchema = t.Object(
  {
    projectId: t.Optional(
      t.String({
        description: 'Required. The ID of the Google Cloud project that owns the transfer job.',
      }),
    ),
  },
  { description: 'Request passed to RunTransferJob.' },
)

export const TransferCountersSchema = t.Object(
  {
    bytesCopiedToSink: t.Optional(
      t.String({ description: 'Bytes that are copied to the data sink.' }),
    ),
    bytesDeletedFromSink: t.Optional(
      t.String({ description: 'Bytes that are deleted from the data sink.' }),
    ),
    bytesDeletedFromSource: t.Optional(
      t.String({ description: 'Bytes that are deleted from the data source.' }),
    ),
    bytesFailedToDeleteFromSink: t.Optional(
      t.String({ description: 'Bytes that failed to be deleted from the data sink.' }),
    ),
    bytesFoundFromSource: t.Optional(
      t.String({
        description:
          'Bytes found in the data source that are scheduled to be transferred, excluding any that are filtered based on object conditions or skipped due to sync.',
      }),
    ),
    bytesFoundOnlyFromSink: t.Optional(
      t.String({
        description: 'Bytes found only in the data sink that are scheduled to be deleted.',
      }),
    ),
    bytesFromSourceFailed: t.Optional(
      t.String({
        description:
          'Bytes in the data source that failed to be transferred or that failed to be deleted after being transferred.',
      }),
    ),
    bytesFromSourceSkippedBySync: t.Optional(
      t.String({
        description:
          'Bytes in the data source that are not transferred because they already exist in the data sink.',
      }),
    ),
    directoriesFailedToListFromSource: t.Optional(
      t.String({
        description:
          'For transfers involving PosixFilesystem only. Number of listing failures for each directory found at the source. Potential failures when listing a directory include permission failure or block failure. If listing a directory fails, no files in the directory are transferred.',
      }),
    ),
    directoriesFoundFromSource: t.Optional(
      t.String({
        description:
          'For transfers involving PosixFilesystem only. Number of directories found while listing. For example, if the root directory of the transfer is `base/` and there are two other directories, `a/` and `b/` under this directory, the count after listing `base/`, `base/a/` and `base/b/` is 3.',
      }),
    ),
    directoriesSuccessfullyListedFromSource: t.Optional(
      t.String({
        description:
          'For transfers involving PosixFilesystem only. Number of successful listings for each directory found at the source.',
      }),
    ),
    intermediateObjectsCleanedUp: t.Optional(
      t.String({ description: 'Number of successfully cleaned up intermediate objects.' }),
    ),
    intermediateObjectsFailedCleanedUp: t.Optional(
      t.String({ description: 'Number of intermediate objects failed cleaned up.' }),
    ),
    objectsCopiedToSink: t.Optional(
      t.String({ description: 'Objects that are copied to the data sink.' }),
    ),
    objectsDeletedFromSink: t.Optional(
      t.String({ description: 'Objects that are deleted from the data sink.' }),
    ),
    objectsDeletedFromSource: t.Optional(
      t.String({ description: 'Objects that are deleted from the data source.' }),
    ),
    objectsFailedToDeleteFromSink: t.Optional(
      t.String({ description: 'Objects that failed to be deleted from the data sink.' }),
    ),
    objectsFoundFromSource: t.Optional(
      t.String({
        description:
          'Objects found in the data source that are scheduled to be transferred, excluding any that are filtered based on object conditions or skipped due to sync.',
      }),
    ),
    objectsFoundOnlyFromSink: t.Optional(
      t.String({
        description: 'Objects found only in the data sink that are scheduled to be deleted.',
      }),
    ),
    objectsFromSourceFailed: t.Optional(
      t.String({
        description:
          'Objects in the data source that failed to be transferred or that failed to be deleted after being transferred.',
      }),
    ),
    objectsFromSourceSkippedBySync: t.Optional(
      t.String({
        description:
          'Objects in the data source that are not transferred because they already exist in the data sink.',
      }),
    ),
  },
  { description: 'A collection of counters that report the progress of a transfer operation.' },
)

export const TransferOperationSchema = t.Object(
  {
    counters: t.Optional(TransferCountersSchema),
    endTime: t.Optional(t.String({ description: 'End time of this transfer execution.' })),
    errorBreakdowns: t.Optional(
      t.Array(ErrorSummarySchema, {
        description: 'Summarizes errors encountered with sample error log entries.',
      }),
    ),
    loggingConfig: t.Optional(LoggingConfigSchema),
    name: t.Optional(t.String({ description: 'A globally unique ID assigned by the system.' })),
    notificationConfig: t.Optional(NotificationConfigSchema),
    projectId: t.Optional(
      t.String({ description: 'The ID of the Google Cloud project that owns the operation.' }),
    ),
    startTime: t.Optional(t.String({ description: 'Start time of this transfer execution.' })),
    status: t.Optional(
      t.UnionEnum(
        [
          'STATUS_UNSPECIFIED',
          'IN_PROGRESS',
          'PAUSED',
          'SUCCESS',
          'FAILED',
          'ABORTED',
          'QUEUED',
          'SUSPENDING',
        ],
        { description: 'Status of the transfer operation.', default: undefined },
      ),
    ),
    transferJobName: t.Optional(
      t.String({
        description: 'The name of the transfer job that triggers this transfer operation.',
      }),
    ),
    transferSpec: t.Optional(TransferSpecSchema),
  },
  { description: 'A description of the execution of a transfer.' },
)

export const UpdateTransferJobRequestSchema = t.Object(
  {
    projectId: t.Optional(
      t.String({ description: 'Required. The ID of the Google Cloud project that owns the job.' }),
    ),
    transferJob: t.Optional(TransferJobSchema),
    updateTransferJobFieldMask: t.Optional(
      t.String({
        description:
          'The field mask of the fields in `transferJob` that are to be updated in this request. Fields in `transferJob` that can be updated are: description, transfer_spec, notification_config, logging_config, and status. To update the `transfer_spec` of the job, a complete transfer specification must be provided. An incomplete specification missing any required fields is rejected with the error INVALID_ARGUMENT.',
      }),
    ),
  },
  { description: 'Request passed to UpdateTransferJob.' },
)
