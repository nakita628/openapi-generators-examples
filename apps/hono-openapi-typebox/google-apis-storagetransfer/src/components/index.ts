import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const BandwidthLimitSchema = Type.Object(
  {
    limitMbps: Type.Optional(
      Type.String({
        description:
          'Bandwidth rate in megabytes per second, distributed across all the agents in the pool.',
      }),
    ),
  },
  { ref: 'BandwidthLimit', description: 'Specifies a bandwidth limit for an agent pool.' },
)

export type BandwidthLimit = Static<typeof BandwidthLimitSchema>

export const AgentPoolSchema = Type.Object(
  {
    bandwidthLimit: Type.Optional(BandwidthLimitSchema),
    displayName: Type.Optional(
      Type.String({ description: 'Specifies the client-specified AgentPool description.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Specifies a unique string that identifies the agent pool. Format: `projects/{project_id}/agentPools/{agent_pool_id}`',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('CREATED'),
          Type.Literal('DELETING'),
        ],
        { description: 'Output only. Specifies the state of the AgentPool.', readOnly: true },
      ),
    ),
  },
  { ref: 'AgentPool', description: 'Represents an On-Premises Agent pool.' },
)

export type AgentPool = Static<typeof AgentPoolSchema>

export const AwsAccessKeySchema = Type.Object(
  {
    accessKeyId: Type.Optional(Type.String({ description: 'Required. AWS access key ID.' })),
    secretAccessKey: Type.Optional(
      Type.String({
        description:
          'Required. AWS secret access key. This field is not returned in RPC responses.',
      }),
    ),
  },
  {
    ref: 'AwsAccessKey',
    description:
      'AWS access key (see [AWS Security Credentials](https://docs.aws.amazon.com/general/latest/gr/aws-security-credentials.html)). For information on our data retention policy for user credentials, see [User credentials](/storage-transfer/docs/data-retention#user-credentials).',
  },
)

export type AwsAccessKey = Static<typeof AwsAccessKeySchema>

export const S3CompatibleMetadataSchema = Type.Object(
  {
    authMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTH_METHOD_UNSPECIFIED'),
          Type.Literal('AUTH_METHOD_AWS_SIGNATURE_V4'),
          Type.Literal('AUTH_METHOD_AWS_SIGNATURE_V2'),
        ],
        {
          description:
            'Specifies the authentication and authorization method used by the storage service. When not specified, Transfer Service will attempt to determine right auth method to use.',
        },
      ),
    ),
    listApi: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIST_API_UNSPECIFIED'),
          Type.Literal('LIST_OBJECTS_V2'),
          Type.Literal('LIST_OBJECTS'),
        ],
        {
          description:
            'The Listing API to use for discovering objects. When not specified, Transfer Service will attempt to determine the right API to use.',
        },
      ),
    ),
    protocol: Type.Optional(
      Type.Union(
        [
          Type.Literal('NETWORK_PROTOCOL_UNSPECIFIED'),
          Type.Literal('NETWORK_PROTOCOL_HTTPS'),
          Type.Literal('NETWORK_PROTOCOL_HTTP'),
        ],
        {
          description:
            'Specifies the network protocol of the agent. When not specified, the default value of NetworkProtocol NETWORK_PROTOCOL_HTTPS is used.',
        },
      ),
    ),
    requestModel: Type.Optional(
      Type.Union(
        [
          Type.Literal('REQUEST_MODEL_UNSPECIFIED'),
          Type.Literal('REQUEST_MODEL_VIRTUAL_HOSTED_STYLE'),
          Type.Literal('REQUEST_MODEL_PATH_STYLE'),
        ],
        {
          description:
            'Specifies the API request model used to call the storage service. When not specified, the default value of RequestModel REQUEST_MODEL_VIRTUAL_HOSTED_STYLE is used.',
        },
      ),
    ),
  },
  {
    ref: 'S3CompatibleMetadata',
    description:
      'S3CompatibleMetadata contains the metadata fields that apply to the basic types of S3-compatible data providers.',
  },
)

export type S3CompatibleMetadata = Static<typeof S3CompatibleMetadataSchema>

export const AwsS3CompatibleDataSchema = Type.Object(
  {
    bucketName: Type.Optional(
      Type.String({ description: 'Required. Specifies the name of the bucket.' }),
    ),
    endpoint: Type.Optional(
      Type.String({ description: 'Required. Specifies the endpoint of the storage service.' }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          "Specifies the root path to transfer objects. Must be an empty string or full path name that ends with a '/'. This field is treated as an object prefix. As such, it should generally not begin with a '/'.",
      }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          'Specifies the region to sign requests with. This can be left blank if requests should be signed with an empty region.',
      }),
    ),
    s3Metadata: Type.Optional(S3CompatibleMetadataSchema),
  },
  { ref: 'AwsS3CompatibleData', description: 'An AwsS3CompatibleData resource.' },
)

export type AwsS3CompatibleData = Static<typeof AwsS3CompatibleDataSchema>

export const AwsS3DataSchema = Type.Object(
  {
    awsAccessKey: Type.Optional(AwsAccessKeySchema),
    bucketName: Type.Optional(
      Type.String({
        description:
          'Required. S3 Bucket name (see [Creating a bucket](https://docs.aws.amazon.com/AmazonS3/latest/dev/create-bucket-get-location-example.html)).',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          "Root path to transfer objects. Must be an empty string or full path name that ends with a '/'. This field is treated as an object prefix. As such, it should generally not begin with a '/'.",
      }),
    ),
    roleArn: Type.Optional(
      Type.String({
        description:
          'The Amazon Resource Name (ARN) of the role to support temporary credentials via `AssumeRoleWithWebIdentity`. For more information about ARNs, see [IAM ARNs](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-arns). When a role ARN is provided, Transfer Service fetches temporary credentials for the session using a `AssumeRoleWithWebIdentity` call for the provided role using the GoogleServiceAccount for this project.',
      }),
    ),
  },
  {
    ref: 'AwsS3Data',
    description:
      "An AwsS3Data resource can be a data source, but not a data sink. In an AwsS3Data resource, an object's name is the S3 object's key name.",
  },
)

export type AwsS3Data = Static<typeof AwsS3DataSchema>

export const AzureCredentialsSchema = Type.Object(
  {
    sasToken: Type.Optional(
      Type.String({
        description:
          'Required. Azure shared access signature (SAS). For more information about SAS, see [Grant limited access to Azure Storage resources using shared access signatures (SAS)](https://docs.microsoft.com/en-us/azure/storage/common/storage-sas-overview).',
      }),
    ),
  },
  {
    ref: 'AzureCredentials',
    description:
      'Azure credentials For information on our data retention policy for user credentials, see [User credentials](/storage-transfer/docs/data-retention#user-credentials).',
  },
)

export type AzureCredentials = Static<typeof AzureCredentialsSchema>

export const AzureBlobStorageDataSchema = Type.Object(
  {
    azureCredentials: Type.Optional(AzureCredentialsSchema),
    container: Type.Optional(
      Type.String({
        description: 'Required. The container to transfer from the Azure Storage account.',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          "Root path to transfer objects. Must be an empty string or full path name that ends with a '/'. This field is treated as an object prefix. As such, it should generally not begin with a '/'.",
      }),
    ),
    storageAccount: Type.Optional(
      Type.String({ description: 'Required. The name of the Azure Storage account.' }),
    ),
  },
  {
    ref: 'AzureBlobStorageData',
    description:
      "An AzureBlobStorageData resource can be a data source, but not a data sink. An AzureBlobStorageData resource represents one Azure container. The storage account determines the [Azure endpoint](https://docs.microsoft.com/en-us/azure/storage/common/storage-create-storage-account#storage-account-endpoints). In an AzureBlobStorageData resource, a blobs's name is the [Azure Blob Storage blob's key name](https://docs.microsoft.com/en-us/rest/api/storageservices/naming-and-referencing-containers--blobs--and-metadata#blob-names).",
  },
)

export type AzureBlobStorageData = Static<typeof AzureBlobStorageDataSchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const ErrorLogEntrySchema = Type.Object(
  {
    errorDetails: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of messages that carry the error details.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Required. A URL that refers to the target (a data source, a data sink, or an object) with which the error is associated.',
      }),
    ),
  },
  { ref: 'ErrorLogEntry', description: 'An entry describing an error that has occurred.' },
)

export type ErrorLogEntry = Static<typeof ErrorLogEntrySchema>

export const ErrorSummarySchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('OK'),
          Type.Literal('CANCELLED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('INVALID_ARGUMENT'),
          Type.Literal('DEADLINE_EXCEEDED'),
          Type.Literal('NOT_FOUND'),
          Type.Literal('ALREADY_EXISTS'),
          Type.Literal('PERMISSION_DENIED'),
          Type.Literal('UNAUTHENTICATED'),
          Type.Literal('RESOURCE_EXHAUSTED'),
          Type.Literal('FAILED_PRECONDITION'),
          Type.Literal('ABORTED'),
          Type.Literal('OUT_OF_RANGE'),
          Type.Literal('UNIMPLEMENTED'),
          Type.Literal('INTERNAL'),
          Type.Literal('UNAVAILABLE'),
          Type.Literal('DATA_LOSS'),
        ],
        { description: 'Required.' },
      ),
    ),
    errorCount: Type.Optional(
      Type.String({ description: 'Required. Count of this type of error.' }),
    ),
    errorLogEntries: Type.Optional(
      Type.Array(ErrorLogEntrySchema, {
        description:
          'Error samples. At most 5 error log entries are recorded for a given error code for a single transfer operation.',
      }),
    ),
  },
  {
    ref: 'ErrorSummary',
    description: 'A summary of errors by error code, plus a count and sample error log entries.',
  },
)

export type ErrorSummary = Static<typeof ErrorSummarySchema>

export const EventStreamSchema = Type.Object(
  {
    eventStreamExpirationTime: Type.Optional(
      Type.String({
        description:
          'Specifies the data and time at which Storage Transfer Service stops listening for events from this stream. After this time, any transfers in progress will complete, but no new transfers are initiated.',
      }),
    ),
    eventStreamStartTime: Type.Optional(
      Type.String({
        description:
          'Specifies the date and time that Storage Transfer Service starts listening for events from this stream. If no start time is specified or start time is in the past, Storage Transfer Service starts listening immediately.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Required. Specifies a unique name of the resource such as AWS SQS ARN in the form 'arn:aws:sqs:region:account_id:queue_name', or Pub/Sub subscription resource name in the form 'projects/{project}/subscriptions/{sub}'.",
      }),
    ),
  },
  {
    ref: 'EventStream',
    description:
      'Specifies the Event-driven transfer options. Event-driven transfers listen to an event stream to transfer updated files.',
  },
)

export type EventStream = Static<typeof EventStreamSchema>

export const GcsDataSchema = Type.Object(
  {
    bucketName: Type.Optional(
      Type.String({
        description:
          'Required. Cloud Storage bucket name. Must meet [Bucket Name Requirements](/storage/docs/naming#requirements).',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          "Root path to transfer objects. Must be an empty string or full path name that ends with a '/'. This field is treated as an object prefix. As such, it should generally not begin with a '/'. The root path value must meet [Object Name Requirements](/storage/docs/naming#objectnames).",
      }),
    ),
  },
  {
    ref: 'GcsData',
    description:
      "In a GcsData resource, an object's name is the Cloud Storage object's name and its \"last modification time\" refers to the object's `updated` property of Cloud Storage objects, which changes when the content or the metadata of the object is updated.",
  },
)

export type GcsData = Static<typeof GcsDataSchema>

export const GoogleServiceAccountSchema = Type.Object(
  {
    accountEmail: Type.Optional(
      Type.String({ description: 'Email address of the service account.' }),
    ),
    subjectId: Type.Optional(
      Type.String({ description: 'Unique identifier for the service account.' }),
    ),
  },
  { ref: 'GoogleServiceAccount', description: 'Google service account' },
)

export type GoogleServiceAccount = Static<typeof GoogleServiceAccountSchema>

export const HttpDataSchema = Type.Object(
  {
    listUrl: Type.Optional(
      Type.String({
        description:
          'Required. The URL that points to the file that stores the object list entries. This file must allow public access. Currently, only URLs with HTTP and HTTPS schemes are supported.',
      }),
    ),
  },
  {
    ref: 'HttpData',
    description:
      'An HttpData resource specifies a list of objects on the web to be transferred over HTTP. The information of the objects to be transferred is contained in a file referenced by a URL. The first line in the file must be `"TsvHttpData-1.0"`, which specifies the format of the file. Subsequent lines specify the information of the list of objects, one object per list entry. Each entry has the following tab-delimited fields: * **HTTP URL** — The location of the object. * **Length** — The size of the object in bytes. * **MD5** — The base64-encoded MD5 hash of the object. For an example of a valid TSV file, see [Transferring data from URLs](https://cloud.google.com/storage-transfer/docs/create-url-list). When transferring data based on a URL list, keep the following in mind: * When an object located at `http(s)://hostname:port/` is transferred to a data sink, the name of the object at the data sink is `/`. * If the specified size of an object does not match the actual size of the object fetched, the object is not transferred. * If the specified MD5 does not match the MD5 computed from the transferred bytes, the object transfer fails. * Ensure that each URL you specify is publicly accessible. For example, in Cloud Storage you can [share an object publicly] (/storage/docs/cloud-console#_sharingdata) and get a link to it. * Storage Transfer Service obeys `robots.txt` rules and requires the source HTTP server to support `Range` requests and to return a `Content-Length` header in each response. * ObjectConditions have no effect when filtering objects to transfer.',
  },
)

export type HttpData = Static<typeof HttpDataSchema>

export const ListAgentPoolsResponseSchema = Type.Object(
  {
    agentPools: Type.Optional(
      Type.Array(AgentPoolSchema, { description: 'A list of agent pools.' }),
    ),
    nextPageToken: Type.Optional(Type.String({ description: 'The list next page token.' })),
  },
  { ref: 'ListAgentPoolsResponse', description: 'Response from ListAgentPools.' },
)

export type ListAgentPoolsResponse = Static<typeof ListAgentPoolsResponseSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Represents the transfer operation object. To request a TransferOperation object, use transferOperations.get.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned unique name. The format of `name` is `transferOperations/some/unique/name`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const LoggingConfigSchema = Type.Object(
  {
    enableOnpremGcsTransferLogs: Type.Optional(
      Type.Boolean({
        description:
          'For transfers with a PosixFilesystem source, this option enables the Cloud Storage transfer logs for this transfer.',
      }),
    ),
    logActionStates: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('LOGGABLE_ACTION_STATE_UNSPECIFIED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
        ]),
        {
          description:
            'States in which `log_actions` are logged. If empty, no logs are generated. Not supported for transfers with PosixFilesystem data sources; use enable_onprem_gcs_transfer_logs instead.',
        },
      ),
    ),
    logActions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('LOGGABLE_ACTION_UNSPECIFIED'),
          Type.Literal('FIND'),
          Type.Literal('DELETE'),
          Type.Literal('COPY'),
        ]),
        {
          description:
            'Specifies the actions to be logged. If empty, no logs are generated. Not supported for transfers with PosixFilesystem data sources; use enable_onprem_gcs_transfer_logs instead.',
        },
      ),
    ),
  },
  {
    ref: 'LoggingConfig',
    description:
      'Specifies the logging behavior for transfer operations. For cloud-to-cloud transfers, logs are sent to Cloud Logging. See [Read transfer logs](https://cloud.google.com/storage-transfer/docs/read-transfer-logs) for details. For transfers to or from a POSIX file system, logs are stored in the Cloud Storage bucket that is the source or sink of the transfer. See [Managing Transfer for on-premises jobs] (https://cloud.google.com/storage-transfer/docs/managing-on-prem-jobs#viewing-logs) for details.',
  },
)

export type LoggingConfig = Static<typeof LoggingConfigSchema>

export const NotificationConfigSchema = Type.Object(
  {
    eventTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('EVENT_TYPE_UNSPECIFIED'),
          Type.Literal('TRANSFER_OPERATION_SUCCESS'),
          Type.Literal('TRANSFER_OPERATION_FAILED'),
          Type.Literal('TRANSFER_OPERATION_ABORTED'),
        ]),
        {
          description:
            'Event types for which a notification is desired. If empty, send notifications for all event types.',
        },
      ),
    ),
    payloadFormat: Type.Optional(
      Type.Union(
        [Type.Literal('PAYLOAD_FORMAT_UNSPECIFIED'), Type.Literal('NONE'), Type.Literal('JSON')],
        { description: 'Required. The desired format of the notification message payloads.' },
      ),
    ),
    pubsubTopic: Type.Optional(
      Type.String({
        description:
          'Required. The `Topic.name` of the Pub/Sub topic to which to publish notifications. Must be of the format: `projects/{project}/topics/{topic}`. Not matching this format results in an INVALID_ARGUMENT error.',
      }),
    ),
  },
  {
    ref: 'NotificationConfig',
    description:
      'Specification to configure notifications published to Pub/Sub. Notifications are published to the customer-provided topic using the following `PubsubMessage.attributes`: * `"eventType"`: one of the EventType values * `"payloadFormat"`: one of the PayloadFormat values * `"projectId"`: the project_id of the `TransferOperation` * `"transferJobName"`: the transfer_job_name of the `TransferOperation` * `"transferOperationName"`: the name of the `TransferOperation` The `PubsubMessage.data` contains a TransferOperation resource formatted according to the specified `PayloadFormat`.',
  },
)

export type NotificationConfig = Static<typeof NotificationConfigSchema>

export const TimeOfDaySchema = Type.Object(
  {
    hours: Type.Optional(
      Type.Integer({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({ description: 'Minutes of hour of day. Must be from 0 to 59.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    ref: 'TimeOfDay',
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export type TimeOfDay = Static<typeof TimeOfDaySchema>

export const ScheduleSchema = Type.Object(
  {
    endTimeOfDay: Type.Optional(TimeOfDaySchema),
    repeatInterval: Type.Optional(
      Type.String({
        description:
          'Interval between the start of each scheduled TransferOperation. If unspecified, the default value is 24 hours. This value may not be less than 1 hour.',
      }),
    ),
    scheduleEndDate: Type.Optional(DateSchema),
    scheduleStartDate: Type.Optional(DateSchema),
    startTimeOfDay: Type.Optional(TimeOfDaySchema),
  },
  { ref: 'Schedule', description: 'Transfers can be scheduled to recur or to run just once.' },
)

export type Schedule = Static<typeof ScheduleSchema>

export const ObjectConditionsSchema = Type.Object(
  {
    excludePrefixes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If you specify `exclude_prefixes`, Storage Transfer Service uses the items in the `exclude_prefixes` array to determine which objects to exclude from a transfer. Objects must not start with one of the matching `exclude_prefixes` for inclusion in a transfer. The following are requirements of `exclude_prefixes`: * Each exclude-prefix can contain any sequence of Unicode characters, to a max length of 1024 bytes when UTF8-encoded, and must not contain Carriage Return or Line Feed characters. Wildcard matching and regular expression matching are not supported. * Each exclude-prefix must omit the leading slash. For example, to exclude the object `s3://my-aws-bucket/logs/y=2015/requests.gz`, specify the exclude-prefix as `logs/y=2015/requests.gz`. * None of the exclude-prefix values can be empty, if specified. * Each exclude-prefix must exclude a distinct portion of the object namespace. No exclude-prefix may be a prefix of another exclude-prefix. * If include_prefixes is specified, then each exclude-prefix must start with the value of a path explicitly included by `include_prefixes`. The max size of `exclude_prefixes` is 1000. For more information, see [Filtering objects from transfers](/storage-transfer/docs/filtering-objects-from-transfers).',
      }),
    ),
    includePrefixes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If you specify `include_prefixes`, Storage Transfer Service uses the items in the `include_prefixes` array to determine which objects to include in a transfer. Objects must start with one of the matching `include_prefixes` for inclusion in the transfer. If exclude_prefixes is specified, objects must not start with any of the `exclude_prefixes` specified for inclusion in the transfer. The following are requirements of `include_prefixes`: * Each include-prefix can contain any sequence of Unicode characters, to a max length of 1024 bytes when UTF8-encoded, and must not contain Carriage Return or Line Feed characters. Wildcard matching and regular expression matching are not supported. * Each include-prefix must omit the leading slash. For example, to include the object `s3://my-aws-bucket/logs/y=2015/requests.gz`, specify the include-prefix as `logs/y=2015/requests.gz`. * None of the include-prefix values can be empty, if specified. * Each include-prefix must include a distinct portion of the object namespace. No include-prefix may be a prefix of another include-prefix. The max size of `include_prefixes` is 1000. For more information, see [Filtering objects from transfers](/storage-transfer/docs/filtering-objects-from-transfers).',
      }),
    ),
    lastModifiedBefore: Type.Optional(
      Type.String({
        description:
          'If specified, only objects with a "last modification time" before this timestamp and objects that don\'t have a "last modification time" are transferred.',
      }),
    ),
    lastModifiedSince: Type.Optional(
      Type.String({
        description:
          'If specified, only objects with a "last modification time" on or after this timestamp and objects that don\'t have a "last modification time" are transferred. The `last_modified_since` and `last_modified_before` fields can be used together for chunked data processing. For example, consider a script that processes each day\'s worth of data at a time. For that you\'d set each of the fields as follows: * `last_modified_since` to the start of the day * `last_modified_before` to the end of the day',
      }),
    ),
    maxTimeElapsedSinceLastModification: Type.Optional(
      Type.String({
        description:
          'Ensures that objects are not transferred if a specific maximum time has elapsed since the "last modification time". When a TransferOperation begins, objects with a "last modification time" are transferred only if the elapsed time between the start_time of the `TransferOperation`and the "last modification time" of the object is less than the value of max_time_elapsed_since_last_modification`. Objects that do not have a "last modification time" are also transferred.',
      }),
    ),
    minTimeElapsedSinceLastModification: Type.Optional(
      Type.String({
        description:
          'Ensures that objects are not transferred until a specific minimum time has elapsed after the "last modification time". When a TransferOperation begins, objects with a "last modification time" are transferred only if the elapsed time between the start_time of the `TransferOperation` and the "last modification time" of the object is equal to or greater than the value of min_time_elapsed_since_last_modification`. Objects that do not have a "last modification time" are also transferred.',
      }),
    ),
  },
  {
    ref: 'ObjectConditions',
    description:
      'Conditions that determine which objects are transferred. Applies only to Cloud Data Sources such as S3, Azure, and Cloud Storage. The "last modification time" refers to the time of the last change to the object\'s content or metadata — specifically, this is the `updated` property of Cloud Storage objects, the `LastModified` field of S3 objects, and the `Last-Modified` header of Azure blobs. Transfers with a PosixFilesystem source or destination don\'t support `ObjectConditions`.',
  },
)

export type ObjectConditions = Static<typeof ObjectConditionsSchema>

export const PosixFilesystemSchema = Type.Object(
  {
    rootDirectory: Type.Optional(
      Type.String({ description: 'Root directory path to the filesystem.' }),
    ),
  },
  { ref: 'PosixFilesystem', description: 'A POSIX filesystem resource.' },
)

export type PosixFilesystem = Static<typeof PosixFilesystemSchema>

export const TransferManifestSchema = Type.Object(
  {
    location: Type.Optional(
      Type.String({
        description:
          'Specifies the path to the manifest in Cloud Storage. The Google-managed service account for the transfer must have `storage.objects.get` permission for this object. An example path is `gs://bucket_name/path/manifest.csv`.',
      }),
    ),
  },
  { ref: 'TransferManifest', description: 'Specifies where the manifest is located.' },
)

export type TransferManifest = Static<typeof TransferManifestSchema>

export const MetadataOptionsSchema = Type.Object(
  {
    acl: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACL_UNSPECIFIED'),
          Type.Literal('ACL_DESTINATION_BUCKET_DEFAULT'),
          Type.Literal('ACL_PRESERVE'),
        ],
        {
          description:
            "Specifies how each object's ACLs should be preserved for transfers between Google Cloud Storage buckets. If unspecified, the default behavior is the same as ACL_DESTINATION_BUCKET_DEFAULT.",
        },
      ),
    ),
    gid: Type.Optional(
      Type.Union(
        [Type.Literal('GID_UNSPECIFIED'), Type.Literal('GID_SKIP'), Type.Literal('GID_NUMBER')],
        {
          description:
            "Specifies how each file's POSIX group ID (GID) attribute should be handled by the transfer. By default, GID is not preserved. Only applicable to transfers involving POSIX file systems, and ignored for other transfers.",
        },
      ),
    ),
    kmsKey: Type.Optional(
      Type.Union(
        [
          Type.Literal('KMS_KEY_UNSPECIFIED'),
          Type.Literal('KMS_KEY_DESTINATION_BUCKET_DEFAULT'),
          Type.Literal('KMS_KEY_PRESERVE'),
        ],
        {
          description:
            "Specifies how each object's Cloud KMS customer-managed encryption key (CMEK) is preserved for transfers between Google Cloud Storage buckets. If unspecified, the default behavior is the same as KMS_KEY_DESTINATION_BUCKET_DEFAULT.",
        },
      ),
    ),
    mode: Type.Optional(
      Type.Union(
        [
          Type.Literal('MODE_UNSPECIFIED'),
          Type.Literal('MODE_SKIP'),
          Type.Literal('MODE_PRESERVE'),
        ],
        {
          description:
            "Specifies how each file's mode attribute should be handled by the transfer. By default, mode is not preserved. Only applicable to transfers involving POSIX file systems, and ignored for other transfers.",
        },
      ),
    ),
    storageClass: Type.Optional(
      Type.Union(
        [
          Type.Literal('STORAGE_CLASS_UNSPECIFIED'),
          Type.Literal('STORAGE_CLASS_DESTINATION_BUCKET_DEFAULT'),
          Type.Literal('STORAGE_CLASS_PRESERVE'),
          Type.Literal('STORAGE_CLASS_STANDARD'),
          Type.Literal('STORAGE_CLASS_NEARLINE'),
          Type.Literal('STORAGE_CLASS_COLDLINE'),
          Type.Literal('STORAGE_CLASS_ARCHIVE'),
        ],
        {
          description:
            'Specifies the storage class to set on objects being transferred to Google Cloud Storage buckets. If unspecified, the default behavior is the same as STORAGE_CLASS_DESTINATION_BUCKET_DEFAULT.',
        },
      ),
    ),
    symlink: Type.Optional(
      Type.Union(
        [
          Type.Literal('SYMLINK_UNSPECIFIED'),
          Type.Literal('SYMLINK_SKIP'),
          Type.Literal('SYMLINK_PRESERVE'),
        ],
        {
          description:
            'Specifies how symlinks should be handled by the transfer. By default, symlinks are not preserved. Only applicable to transfers involving POSIX file systems, and ignored for other transfers.',
        },
      ),
    ),
    temporaryHold: Type.Optional(
      Type.Union(
        [
          Type.Literal('TEMPORARY_HOLD_UNSPECIFIED'),
          Type.Literal('TEMPORARY_HOLD_SKIP'),
          Type.Literal('TEMPORARY_HOLD_PRESERVE'),
        ],
        {
          description:
            "Specifies how each object's temporary hold status should be preserved for transfers between Google Cloud Storage buckets. If unspecified, the default behavior is the same as TEMPORARY_HOLD_PRESERVE.",
        },
      ),
    ),
    timeCreated: Type.Optional(
      Type.Union(
        [
          Type.Literal('TIME_CREATED_UNSPECIFIED'),
          Type.Literal('TIME_CREATED_SKIP'),
          Type.Literal('TIME_CREATED_PRESERVE_AS_CUSTOM_TIME'),
        ],
        {
          description:
            "Specifies how each object's `timeCreated` metadata is preserved for transfers between Google Cloud Storage buckets. If unspecified, the default behavior is the same as TIME_CREATED_SKIP.",
        },
      ),
    ),
    uid: Type.Optional(
      Type.Union(
        [Type.Literal('UID_UNSPECIFIED'), Type.Literal('UID_SKIP'), Type.Literal('UID_NUMBER')],
        {
          description:
            "Specifies how each file's POSIX user ID (UID) attribute should be handled by the transfer. By default, UID is not preserved. Only applicable to transfers involving POSIX file systems, and ignored for other transfers.",
        },
      ),
    ),
  },
  { ref: 'MetadataOptions', description: 'Specifies the metadata options for running a transfer.' },
)

export type MetadataOptions = Static<typeof MetadataOptionsSchema>

export const TransferOptionsSchema = Type.Object(
  {
    deleteObjectsFromSourceAfterTransfer: Type.Optional(
      Type.Boolean({
        description:
          'Whether objects should be deleted from the source after they are transferred to the sink. **Note:** This option and delete_objects_unique_in_sink are mutually exclusive.',
      }),
    ),
    deleteObjectsUniqueInSink: Type.Optional(
      Type.Boolean({
        description:
          'Whether objects that exist only in the sink should be deleted. **Note:** This option and delete_objects_from_source_after_transfer are mutually exclusive.',
      }),
    ),
    metadataOptions: Type.Optional(MetadataOptionsSchema),
    overwriteObjectsAlreadyExistingInSink: Type.Optional(
      Type.Boolean({
        description:
          'When to overwrite objects that already exist in the sink. The default is that only objects that are different from the source are ovewritten. If true, all objects in the sink whose name matches an object in the source are overwritten with the source object.',
      }),
    ),
    overwriteWhen: Type.Optional(
      Type.Union(
        [
          Type.Literal('OVERWRITE_WHEN_UNSPECIFIED'),
          Type.Literal('DIFFERENT'),
          Type.Literal('NEVER'),
          Type.Literal('ALWAYS'),
        ],
        {
          description:
            'When to overwrite objects that already exist in the sink. If not set, overwrite behavior is determined by overwrite_objects_already_existing_in_sink.',
        },
      ),
    ),
  },
  {
    ref: 'TransferOptions',
    description: 'TransferOptions define the actions to be performed on objects in a transfer.',
  },
)

export type TransferOptions = Static<typeof TransferOptionsSchema>

export const TransferSpecSchema = Type.Object(
  {
    awsS3CompatibleDataSource: Type.Optional(AwsS3CompatibleDataSchema),
    awsS3DataSource: Type.Optional(AwsS3DataSchema),
    azureBlobStorageDataSource: Type.Optional(AzureBlobStorageDataSchema),
    gcsDataSink: Type.Optional(GcsDataSchema),
    gcsDataSource: Type.Optional(GcsDataSchema),
    gcsIntermediateDataLocation: Type.Optional(GcsDataSchema),
    httpDataSource: Type.Optional(HttpDataSchema),
    objectConditions: Type.Optional(ObjectConditionsSchema),
    posixDataSink: Type.Optional(PosixFilesystemSchema),
    posixDataSource: Type.Optional(PosixFilesystemSchema),
    sinkAgentPoolName: Type.Optional(
      Type.String({
        description:
          'Specifies the agent pool name associated with the posix data sink. When unspecified, the default name is used.',
      }),
    ),
    sourceAgentPoolName: Type.Optional(
      Type.String({
        description:
          'Specifies the agent pool name associated with the posix data source. When unspecified, the default name is used.',
      }),
    ),
    transferManifest: Type.Optional(TransferManifestSchema),
    transferOptions: Type.Optional(TransferOptionsSchema),
  },
  { ref: 'TransferSpec', description: 'Configuration for running a transfer.' },
)

export type TransferSpec = Static<typeof TransferSpecSchema>

export const TransferJobSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.String({
        description: 'Output only. The time that the transfer job was created.',
        readOnly: true,
      }),
    ),
    deletionTime: Type.Optional(
      Type.String({
        description: 'Output only. The time that the transfer job was deleted.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'A description provided by the user for the job. Its max length is 1024 bytes when Unicode-encoded.',
      }),
    ),
    eventStream: Type.Optional(EventStreamSchema),
    lastModificationTime: Type.Optional(
      Type.String({
        description: 'Output only. The time that the transfer job was last modified.',
        readOnly: true,
      }),
    ),
    latestOperationName: Type.Optional(
      Type.String({
        description:
          'The name of the most recently started TransferOperation of this JobConfig. Present if a TransferOperation has been created for this JobConfig.',
      }),
    ),
    loggingConfig: Type.Optional(LoggingConfigSchema),
    name: Type.Optional(
      Type.String({
        description:
          'A unique name (within the transfer project) assigned when the job is created. If this field is empty in a CreateTransferJobRequest, Storage Transfer Service assigns a unique name. Otherwise, the specified name is used as the unique name for this job. If the specified name is in use by a job, the creation request fails with an ALREADY_EXISTS error. This name must start with `"transferJobs/"` prefix and end with a letter or a number, and should be no more than 128 characters. For transfers involving PosixFilesystem, this name must start with `transferJobs/OPI` specifically. For all other transfer types, this name must not start with `transferJobs/OPI`. Non-PosixFilesystem example: `"transferJobs/^(?!OPI)[A-Za-z0-9-._~]*[A-Za-z0-9]$"` PosixFilesystem example: `"transferJobs/OPI^[A-Za-z0-9-._~]*[A-Za-z0-9]$"` Applications must not rely on the enforcement of naming requirements involving OPI. Invalid job names fail with an INVALID_ARGUMENT error.',
      }),
    ),
    notificationConfig: Type.Optional(NotificationConfigSchema),
    projectId: Type.Optional(
      Type.String({ description: 'The ID of the Google Cloud project that owns the job.' }),
    ),
    schedule: Type.Optional(ScheduleSchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('ENABLED'),
          Type.Literal('DISABLED'),
          Type.Literal('DELETED'),
        ],
        {
          description:
            'Status of the job. This value MUST be specified for `CreateTransferJobRequests`. **Note:** The effect of the new job status takes place during a subsequent job run. For example, if you change the job status from ENABLED to DISABLED, and an operation spawned by the transfer is running, the status change would not affect the current operation.',
        },
      ),
    ),
    transferSpec: Type.Optional(TransferSpecSchema),
  },
  {
    ref: 'TransferJob',
    description:
      'This resource represents the configuration of a transfer job that runs periodically.',
  },
)

export type TransferJob = Static<typeof TransferJobSchema>

export const ListTransferJobsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(Type.String({ description: 'The list next page token.' })),
    transferJobs: Type.Optional(
      Type.Array(TransferJobSchema, { description: 'A list of transfer jobs.' }),
    ),
  },
  { ref: 'ListTransferJobsResponse', description: 'Response from ListTransferJobs.' },
)

export type ListTransferJobsResponse = Static<typeof ListTransferJobsResponseSchema>

export const PauseTransferOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'PauseTransferOperationRequest',
    description: 'Request passed to PauseTransferOperation.',
  },
)

export type PauseTransferOperationRequest = Static<typeof PauseTransferOperationRequestSchema>

export const ResumeTransferOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'ResumeTransferOperationRequest',
    description: 'Request passed to ResumeTransferOperation.',
  },
)

export type ResumeTransferOperationRequest = Static<typeof ResumeTransferOperationRequestSchema>

export const RunTransferJobRequestSchema = Type.Object(
  {
    projectId: Type.Optional(
      Type.String({
        description: 'Required. The ID of the Google Cloud project that owns the transfer job.',
      }),
    ),
  },
  { ref: 'RunTransferJobRequest', description: 'Request passed to RunTransferJob.' },
)

export type RunTransferJobRequest = Static<typeof RunTransferJobRequestSchema>

export const TransferCountersSchema = Type.Object(
  {
    bytesCopiedToSink: Type.Optional(
      Type.String({ description: 'Bytes that are copied to the data sink.' }),
    ),
    bytesDeletedFromSink: Type.Optional(
      Type.String({ description: 'Bytes that are deleted from the data sink.' }),
    ),
    bytesDeletedFromSource: Type.Optional(
      Type.String({ description: 'Bytes that are deleted from the data source.' }),
    ),
    bytesFailedToDeleteFromSink: Type.Optional(
      Type.String({ description: 'Bytes that failed to be deleted from the data sink.' }),
    ),
    bytesFoundFromSource: Type.Optional(
      Type.String({
        description:
          'Bytes found in the data source that are scheduled to be transferred, excluding any that are filtered based on object conditions or skipped due to sync.',
      }),
    ),
    bytesFoundOnlyFromSink: Type.Optional(
      Type.String({
        description: 'Bytes found only in the data sink that are scheduled to be deleted.',
      }),
    ),
    bytesFromSourceFailed: Type.Optional(
      Type.String({
        description:
          'Bytes in the data source that failed to be transferred or that failed to be deleted after being transferred.',
      }),
    ),
    bytesFromSourceSkippedBySync: Type.Optional(
      Type.String({
        description:
          'Bytes in the data source that are not transferred because they already exist in the data sink.',
      }),
    ),
    directoriesFailedToListFromSource: Type.Optional(
      Type.String({
        description:
          'For transfers involving PosixFilesystem only. Number of listing failures for each directory found at the source. Potential failures when listing a directory include permission failure or block failure. If listing a directory fails, no files in the directory are transferred.',
      }),
    ),
    directoriesFoundFromSource: Type.Optional(
      Type.String({
        description:
          'For transfers involving PosixFilesystem only. Number of directories found while listing. For example, if the root directory of the transfer is `base/` and there are two other directories, `a/` and `b/` under this directory, the count after listing `base/`, `base/a/` and `base/b/` is 3.',
      }),
    ),
    directoriesSuccessfullyListedFromSource: Type.Optional(
      Type.String({
        description:
          'For transfers involving PosixFilesystem only. Number of successful listings for each directory found at the source.',
      }),
    ),
    intermediateObjectsCleanedUp: Type.Optional(
      Type.String({ description: 'Number of successfully cleaned up intermediate objects.' }),
    ),
    intermediateObjectsFailedCleanedUp: Type.Optional(
      Type.String({ description: 'Number of intermediate objects failed cleaned up.' }),
    ),
    objectsCopiedToSink: Type.Optional(
      Type.String({ description: 'Objects that are copied to the data sink.' }),
    ),
    objectsDeletedFromSink: Type.Optional(
      Type.String({ description: 'Objects that are deleted from the data sink.' }),
    ),
    objectsDeletedFromSource: Type.Optional(
      Type.String({ description: 'Objects that are deleted from the data source.' }),
    ),
    objectsFailedToDeleteFromSink: Type.Optional(
      Type.String({ description: 'Objects that failed to be deleted from the data sink.' }),
    ),
    objectsFoundFromSource: Type.Optional(
      Type.String({
        description:
          'Objects found in the data source that are scheduled to be transferred, excluding any that are filtered based on object conditions or skipped due to sync.',
      }),
    ),
    objectsFoundOnlyFromSink: Type.Optional(
      Type.String({
        description: 'Objects found only in the data sink that are scheduled to be deleted.',
      }),
    ),
    objectsFromSourceFailed: Type.Optional(
      Type.String({
        description:
          'Objects in the data source that failed to be transferred or that failed to be deleted after being transferred.',
      }),
    ),
    objectsFromSourceSkippedBySync: Type.Optional(
      Type.String({
        description:
          'Objects in the data source that are not transferred because they already exist in the data sink.',
      }),
    ),
  },
  {
    ref: 'TransferCounters',
    description: 'A collection of counters that report the progress of a transfer operation.',
  },
)

export type TransferCounters = Static<typeof TransferCountersSchema>

export const TransferOperationSchema = Type.Object(
  {
    counters: Type.Optional(TransferCountersSchema),
    endTime: Type.Optional(Type.String({ description: 'End time of this transfer execution.' })),
    errorBreakdowns: Type.Optional(
      Type.Array(ErrorSummarySchema, {
        description: 'Summarizes errors encountered with sample error log entries.',
      }),
    ),
    loggingConfig: Type.Optional(LoggingConfigSchema),
    name: Type.Optional(
      Type.String({ description: 'A globally unique ID assigned by the system.' }),
    ),
    notificationConfig: Type.Optional(NotificationConfigSchema),
    projectId: Type.Optional(
      Type.String({ description: 'The ID of the Google Cloud project that owns the operation.' }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'Start time of this transfer execution.' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('PAUSED'),
          Type.Literal('SUCCESS'),
          Type.Literal('FAILED'),
          Type.Literal('ABORTED'),
          Type.Literal('QUEUED'),
          Type.Literal('SUSPENDING'),
        ],
        { description: 'Status of the transfer operation.' },
      ),
    ),
    transferJobName: Type.Optional(
      Type.String({
        description: 'The name of the transfer job that triggers this transfer operation.',
      }),
    ),
    transferSpec: Type.Optional(TransferSpecSchema),
  },
  { ref: 'TransferOperation', description: 'A description of the execution of a transfer.' },
)

export type TransferOperation = Static<typeof TransferOperationSchema>

export const UpdateTransferJobRequestSchema = Type.Object(
  {
    projectId: Type.Optional(
      Type.String({
        description: 'Required. The ID of the Google Cloud project that owns the job.',
      }),
    ),
    transferJob: Type.Optional(TransferJobSchema),
    updateTransferJobFieldMask: Type.Optional(
      Type.String({
        description:
          'The field mask of the fields in `transferJob` that are to be updated in this request. Fields in `transferJob` that can be updated are: description, transfer_spec, notification_config, logging_config, and status. To update the `transfer_spec` of the job, a complete transfer specification must be provided. An incomplete specification missing any required fields is rejected with the error INVALID_ARGUMENT.',
      }),
    ),
  },
  { ref: 'UpdateTransferJobRequest', description: 'Request passed to UpdateTransferJob.' },
)

export type UpdateTransferJobRequest = Static<typeof UpdateTransferJobRequestSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
