import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const BandwidthLimitSchema = Schema.Struct({
  limitMbps: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Bandwidth rate in megabytes per second, distributed across all the agents in the pool.',
    }),
  ),
}).annotate({ description: 'Specifies a bandwidth limit for an agent pool.' })

export type BandwidthLimit = Schema.Schema.Type<typeof BandwidthLimitSchema>

export const AgentPoolSchema = Schema.Struct({
  bandwidthLimit: Schema.optionalKey(
    BandwidthLimitSchema.annotate({
      description:
        "Specifies the bandwidth limit details. If this field is unspecified, the default value is set as 'No Limit'.",
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specifies the client-specified AgentPool description.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Specifies a unique string that identifies the agent pool. Format: `projects/{project_id}/agentPools/{agent_pool_id}`',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'CREATED', 'DELETING']).annotate({
      description: 'Output only. Specifies the state of the AgentPool.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents an On-Premises Agent pool.' })

export type AgentPool = Schema.Schema.Type<typeof AgentPoolSchema>

export const AwsAccessKeySchema = Schema.Struct({
  accessKeyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. AWS access key ID.' }),
  ),
  secretAccessKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. AWS secret access key. This field is not returned in RPC responses.',
    }),
  ),
}).annotate({
  description:
    'AWS access key (see [AWS Security Credentials](https://docs.aws.amazon.com/general/latest/gr/aws-security-credentials.html)). For information on our data retention policy for user credentials, see [User credentials](/storage-transfer/docs/data-retention#user-credentials).',
})

export type AwsAccessKey = Schema.Schema.Type<typeof AwsAccessKeySchema>

export const S3CompatibleMetadataSchema = Schema.Struct({
  authMethod: Schema.optionalKey(
    Schema.Literals([
      'AUTH_METHOD_UNSPECIFIED',
      'AUTH_METHOD_AWS_SIGNATURE_V4',
      'AUTH_METHOD_AWS_SIGNATURE_V2',
    ]).annotate({
      description:
        'Specifies the authentication and authorization method used by the storage service. When not specified, Transfer Service will attempt to determine right auth method to use.',
    }),
  ),
  listApi: Schema.optionalKey(
    Schema.Literals(['LIST_API_UNSPECIFIED', 'LIST_OBJECTS_V2', 'LIST_OBJECTS']).annotate({
      description:
        'The Listing API to use for discovering objects. When not specified, Transfer Service will attempt to determine the right API to use.',
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.Literals([
      'NETWORK_PROTOCOL_UNSPECIFIED',
      'NETWORK_PROTOCOL_HTTPS',
      'NETWORK_PROTOCOL_HTTP',
    ]).annotate({
      description:
        'Specifies the network protocol of the agent. When not specified, the default value of NetworkProtocol NETWORK_PROTOCOL_HTTPS is used.',
    }),
  ),
  requestModel: Schema.optionalKey(
    Schema.Literals([
      'REQUEST_MODEL_UNSPECIFIED',
      'REQUEST_MODEL_VIRTUAL_HOSTED_STYLE',
      'REQUEST_MODEL_PATH_STYLE',
    ]).annotate({
      description:
        'Specifies the API request model used to call the storage service. When not specified, the default value of RequestModel REQUEST_MODEL_VIRTUAL_HOSTED_STYLE is used.',
    }),
  ),
}).annotate({
  description:
    'S3CompatibleMetadata contains the metadata fields that apply to the basic types of S3-compatible data providers.',
})

export type S3CompatibleMetadata = Schema.Schema.Type<typeof S3CompatibleMetadataSchema>

export const AwsS3CompatibleDataSchema = Schema.Struct({
  bucketName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Specifies the name of the bucket.' }),
  ),
  endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Specifies the endpoint of the storage service.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the root path to transfer objects. Must be an empty string or full path name that ends with a '/'. This field is treated as an object prefix. As such, it should generally not begin with a '/'.",
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the region to sign requests with. This can be left blank if requests should be signed with an empty region.',
    }),
  ),
  s3Metadata: Schema.optionalKey(
    S3CompatibleMetadataSchema.annotate({ description: 'A S3 compatible metadata.' }),
  ),
}).annotate({ description: 'An AwsS3CompatibleData resource.' })

export type AwsS3CompatibleData = Schema.Schema.Type<typeof AwsS3CompatibleDataSchema>

export const AwsS3DataSchema = Schema.Struct({
  awsAccessKey: Schema.optionalKey(
    AwsAccessKeySchema.annotate({
      description:
        'Input only. AWS access key used to sign the API requests to the AWS S3 bucket. Permissions on the bucket must be granted to the access ID of the AWS access key. For information on our data retention policy for user credentials, see [User credentials](/storage-transfer/docs/data-retention#user-credentials).',
    }),
  ),
  bucketName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. S3 Bucket name (see [Creating a bucket](https://docs.aws.amazon.com/AmazonS3/latest/dev/create-bucket-get-location-example.html)).',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Root path to transfer objects. Must be an empty string or full path name that ends with a '/'. This field is treated as an object prefix. As such, it should generally not begin with a '/'.",
    }),
  ),
  roleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Amazon Resource Name (ARN) of the role to support temporary credentials via `AssumeRoleWithWebIdentity`. For more information about ARNs, see [IAM ARNs](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-arns). When a role ARN is provided, Transfer Service fetches temporary credentials for the session using a `AssumeRoleWithWebIdentity` call for the provided role using the GoogleServiceAccount for this project.',
    }),
  ),
}).annotate({
  description:
    "An AwsS3Data resource can be a data source, but not a data sink. In an AwsS3Data resource, an object's name is the S3 object's key name.",
})

export type AwsS3Data = Schema.Schema.Type<typeof AwsS3DataSchema>

export const AzureCredentialsSchema = Schema.Struct({
  sasToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Azure shared access signature (SAS). For more information about SAS, see [Grant limited access to Azure Storage resources using shared access signatures (SAS)](https://docs.microsoft.com/en-us/azure/storage/common/storage-sas-overview).',
    }),
  ),
}).annotate({
  description:
    'Azure credentials For information on our data retention policy for user credentials, see [User credentials](/storage-transfer/docs/data-retention#user-credentials).',
})

export type AzureCredentials = Schema.Schema.Type<typeof AzureCredentialsSchema>

export const AzureBlobStorageDataSchema = Schema.Struct({
  azureCredentials: Schema.optionalKey(
    AzureCredentialsSchema.annotate({
      description:
        'Required. Input only. Credentials used to authenticate API requests to Azure. For information on our data retention policy for user credentials, see [User credentials](/storage-transfer/docs/data-retention#user-credentials).',
    }),
  ),
  container: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The container to transfer from the Azure Storage account.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Root path to transfer objects. Must be an empty string or full path name that ends with a '/'. This field is treated as an object prefix. As such, it should generally not begin with a '/'.",
    }),
  ),
  storageAccount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the Azure Storage account.' }),
  ),
}).annotate({
  description:
    "An AzureBlobStorageData resource can be a data source, but not a data sink. An AzureBlobStorageData resource represents one Azure container. The storage account determines the [Azure endpoint](https://docs.microsoft.com/en-us/azure/storage/common/storage-create-storage-account#storage-account-endpoints). In an AzureBlobStorageData resource, a blobs's name is the [Azure Blob Storage blob's key name](https://docs.microsoft.com/en-us/rest/api/storageservices/naming-and-referencing-containers--blobs--and-metadata#blob-names).",
})

export type AzureBlobStorageData = Schema.Schema.Type<typeof AzureBlobStorageDataSchema>

export const CancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const DateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const ErrorLogEntrySchema = Schema.Struct({
  errorDetails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of messages that carry the error details.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A URL that refers to the target (a data source, a data sink, or an object) with which the error is associated.',
    }),
  ),
}).annotate({ description: 'An entry describing an error that has occurred.' })

export type ErrorLogEntry = Schema.Schema.Type<typeof ErrorLogEntrySchema>

export const ErrorSummarySchema = Schema.Struct({
  errorCode: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Required.' }),
  ),
  errorCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Count of this type of error.' }),
  ),
  errorLogEntries: Schema.optionalKey(
    Schema.Array(ErrorLogEntrySchema).annotate({
      description:
        'Error samples. At most 5 error log entries are recorded for a given error code for a single transfer operation.',
    }),
  ),
}).annotate({
  description: 'A summary of errors by error code, plus a count and sample error log entries.',
})

export type ErrorSummary = Schema.Schema.Type<typeof ErrorSummarySchema>

export const EventStreamSchema = Schema.Struct({
  eventStreamExpirationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the data and time at which Storage Transfer Service stops listening for events from this stream. After this time, any transfers in progress will complete, but no new transfers are initiated.',
    }),
  ),
  eventStreamStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the date and time that Storage Transfer Service starts listening for events from this stream. If no start time is specified or start time is in the past, Storage Transfer Service starts listening immediately.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. Specifies a unique name of the resource such as AWS SQS ARN in the form 'arn:aws:sqs:region:account_id:queue_name', or Pub/Sub subscription resource name in the form 'projects/{project}/subscriptions/{sub}'.",
    }),
  ),
}).annotate({
  description:
    'Specifies the Event-driven transfer options. Event-driven transfers listen to an event stream to transfer updated files.',
})

export type EventStream = Schema.Schema.Type<typeof EventStreamSchema>

export const GcsDataSchema = Schema.Struct({
  bucketName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Cloud Storage bucket name. Must meet [Bucket Name Requirements](/storage/docs/naming#requirements).',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Root path to transfer objects. Must be an empty string or full path name that ends with a '/'. This field is treated as an object prefix. As such, it should generally not begin with a '/'. The root path value must meet [Object Name Requirements](/storage/docs/naming#objectnames).",
    }),
  ),
}).annotate({
  description:
    "In a GcsData resource, an object's name is the Cloud Storage object's name and its \"last modification time\" refers to the object's `updated` property of Cloud Storage objects, which changes when the content or the metadata of the object is updated.",
})

export type GcsData = Schema.Schema.Type<typeof GcsDataSchema>

export const GoogleServiceAccountSchema = Schema.Struct({
  accountEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address of the service account.' }),
  ),
  subjectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the service account.' }),
  ),
}).annotate({ description: 'Google service account' })

export type GoogleServiceAccount = Schema.Schema.Type<typeof GoogleServiceAccountSchema>

export const HttpDataSchema = Schema.Struct({
  listUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The URL that points to the file that stores the object list entries. This file must allow public access. Currently, only URLs with HTTP and HTTPS schemes are supported.',
    }),
  ),
}).annotate({
  description:
    'An HttpData resource specifies a list of objects on the web to be transferred over HTTP. The information of the objects to be transferred is contained in a file referenced by a URL. The first line in the file must be `"TsvHttpData-1.0"`, which specifies the format of the file. Subsequent lines specify the information of the list of objects, one object per list entry. Each entry has the following tab-delimited fields: * **HTTP URL** — The location of the object. * **Length** — The size of the object in bytes. * **MD5** — The base64-encoded MD5 hash of the object. For an example of a valid TSV file, see [Transferring data from URLs](https://cloud.google.com/storage-transfer/docs/create-url-list). When transferring data based on a URL list, keep the following in mind: * When an object located at `http(s)://hostname:port/` is transferred to a data sink, the name of the object at the data sink is `/`. * If the specified size of an object does not match the actual size of the object fetched, the object is not transferred. * If the specified MD5 does not match the MD5 computed from the transferred bytes, the object transfer fails. * Ensure that each URL you specify is publicly accessible. For example, in Cloud Storage you can [share an object publicly] (/storage/docs/cloud-console#_sharingdata) and get a link to it. * Storage Transfer Service obeys `robots.txt` rules and requires the source HTTP server to support `Range` requests and to return a `Content-Length` header in each response. * ObjectConditions have no effect when filtering objects to transfer.',
})

export type HttpData = Schema.Schema.Type<typeof HttpDataSchema>

export const ListAgentPoolsResponseSchema = Schema.Struct({
  agentPools: Schema.optionalKey(
    Schema.Array(AgentPoolSchema).annotate({ description: 'A list of agent pools.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The list next page token.' }),
  ),
}).annotate({ description: 'Response from ListAgentPools.' })

export type ListAgentPoolsResponse = Schema.Schema.Type<typeof ListAgentPoolsResponseSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Represents the transfer operation object. To request a TransferOperation object, use transferOperations.get.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned unique name. The format of `name` is `transferOperations/some/unique/name`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const LoggingConfigSchema = Schema.Struct({
  enableOnpremGcsTransferLogs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For transfers with a PosixFilesystem source, this option enables the Cloud Storage transfer logs for this transfer.',
    }),
  ),
  logActionStates: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['LOGGABLE_ACTION_STATE_UNSPECIFIED', 'SUCCEEDED', 'FAILED']),
    ).annotate({
      description:
        'States in which `log_actions` are logged. If empty, no logs are generated. Not supported for transfers with PosixFilesystem data sources; use enable_onprem_gcs_transfer_logs instead.',
    }),
  ),
  logActions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['LOGGABLE_ACTION_UNSPECIFIED', 'FIND', 'DELETE', 'COPY']),
    ).annotate({
      description:
        'Specifies the actions to be logged. If empty, no logs are generated. Not supported for transfers with PosixFilesystem data sources; use enable_onprem_gcs_transfer_logs instead.',
    }),
  ),
}).annotate({
  description:
    'Specifies the logging behavior for transfer operations. For cloud-to-cloud transfers, logs are sent to Cloud Logging. See [Read transfer logs](https://cloud.google.com/storage-transfer/docs/read-transfer-logs) for details. For transfers to or from a POSIX file system, logs are stored in the Cloud Storage bucket that is the source or sink of the transfer. See [Managing Transfer for on-premises jobs] (https://cloud.google.com/storage-transfer/docs/managing-on-prem-jobs#viewing-logs) for details.',
})

export type LoggingConfig = Schema.Schema.Type<typeof LoggingConfigSchema>

export const NotificationConfigSchema = Schema.Struct({
  eventTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'EVENT_TYPE_UNSPECIFIED',
        'TRANSFER_OPERATION_SUCCESS',
        'TRANSFER_OPERATION_FAILED',
        'TRANSFER_OPERATION_ABORTED',
      ]),
    ).annotate({
      description:
        'Event types for which a notification is desired. If empty, send notifications for all event types.',
    }),
  ),
  payloadFormat: Schema.optionalKey(
    Schema.Literals(['PAYLOAD_FORMAT_UNSPECIFIED', 'NONE', 'JSON']).annotate({
      description: 'Required. The desired format of the notification message payloads.',
    }),
  ),
  pubsubTopic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The `Topic.name` of the Pub/Sub topic to which to publish notifications. Must be of the format: `projects/{project}/topics/{topic}`. Not matching this format results in an INVALID_ARGUMENT error.',
    }),
  ),
}).annotate({
  description:
    'Specification to configure notifications published to Pub/Sub. Notifications are published to the customer-provided topic using the following `PubsubMessage.attributes`: * `"eventType"`: one of the EventType values * `"payloadFormat"`: one of the PayloadFormat values * `"projectId"`: the project_id of the `TransferOperation` * `"transferJobName"`: the transfer_job_name of the `TransferOperation` * `"transferOperationName"`: the name of the `TransferOperation` The `PubsubMessage.data` contains a TransferOperation resource formatted according to the specified `PayloadFormat`.',
})

export type NotificationConfig = Schema.Schema.Type<typeof NotificationConfigSchema>

export const TimeOfDaySchema = Schema.Struct({
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minutes of hour of day. Must be from 0 to 59.',
    }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
    }),
  ),
}).annotate({
  description:
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
})

export type TimeOfDay = Schema.Schema.Type<typeof TimeOfDaySchema>

export const ScheduleSchema = Schema.Struct({
  endTimeOfDay: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'The time in UTC that no further transfer operations are scheduled. Combined with schedule_end_date, `end_time_of_day` specifies the end date and time for starting new transfer operations. This field must be greater than or equal to the timestamp corresponding to the combintation of schedule_start_date and start_time_of_day, and is subject to the following: * If `end_time_of_day` is not set and `schedule_end_date` is set, then a default value of `23:59:59` is used for `end_time_of_day`. * If `end_time_of_day` is set and `schedule_end_date` is not set, then INVALID_ARGUMENT is returned.',
    }),
  ),
  repeatInterval: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Interval between the start of each scheduled TransferOperation. If unspecified, the default value is 24 hours. This value may not be less than 1 hour.',
    }),
  ),
  scheduleEndDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'The last day a transfer runs. Date boundaries are determined relative to UTC time. A job runs once per 24 hours within the following guidelines: * If `schedule_end_date` and schedule_start_date are the same and in the future relative to UTC, the transfer is executed only one time. * If `schedule_end_date` is later than `schedule_start_date` and `schedule_end_date` is in the future relative to UTC, the job runs each day at start_time_of_day through `schedule_end_date`.',
    }),
  ),
  scheduleStartDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        "Required. The start date of a transfer. Date boundaries are determined relative to UTC time. If `schedule_start_date` and start_time_of_day are in the past relative to the job's creation time, the transfer starts the day after you schedule the transfer request. **Note:** When starting jobs at or near midnight UTC it is possible that a job starts later than expected. For example, if you send an outbound request on June 1 one millisecond prior to midnight UTC and the Storage Transfer Service server receives the request on June 2, then it creates a TransferJob with `schedule_start_date` set to June 2 and a `start_time_of_day` set to midnight UTC. The first scheduled TransferOperation takes place on June 3 at midnight UTC.",
    }),
  ),
  startTimeOfDay: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description:
        'The time in UTC that a transfer job is scheduled to run. Transfers may start later than this time. If `start_time_of_day` is not specified: * One-time transfers run immediately. * Recurring transfers run immediately, and each day at midnight UTC, through schedule_end_date. If `start_time_of_day` is specified: * One-time transfers run at the specified time. * Recurring transfers run at the specified time each day, through `schedule_end_date`.',
    }),
  ),
}).annotate({ description: 'Transfers can be scheduled to recur or to run just once.' })

export type Schedule = Schema.Schema.Type<typeof ScheduleSchema>

export const ObjectConditionsSchema = Schema.Struct({
  excludePrefixes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If you specify `exclude_prefixes`, Storage Transfer Service uses the items in the `exclude_prefixes` array to determine which objects to exclude from a transfer. Objects must not start with one of the matching `exclude_prefixes` for inclusion in a transfer. The following are requirements of `exclude_prefixes`: * Each exclude-prefix can contain any sequence of Unicode characters, to a max length of 1024 bytes when UTF8-encoded, and must not contain Carriage Return or Line Feed characters. Wildcard matching and regular expression matching are not supported. * Each exclude-prefix must omit the leading slash. For example, to exclude the object `s3://my-aws-bucket/logs/y=2015/requests.gz`, specify the exclude-prefix as `logs/y=2015/requests.gz`. * None of the exclude-prefix values can be empty, if specified. * Each exclude-prefix must exclude a distinct portion of the object namespace. No exclude-prefix may be a prefix of another exclude-prefix. * If include_prefixes is specified, then each exclude-prefix must start with the value of a path explicitly included by `include_prefixes`. The max size of `exclude_prefixes` is 1000. For more information, see [Filtering objects from transfers](/storage-transfer/docs/filtering-objects-from-transfers).',
    }),
  ),
  includePrefixes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If you specify `include_prefixes`, Storage Transfer Service uses the items in the `include_prefixes` array to determine which objects to include in a transfer. Objects must start with one of the matching `include_prefixes` for inclusion in the transfer. If exclude_prefixes is specified, objects must not start with any of the `exclude_prefixes` specified for inclusion in the transfer. The following are requirements of `include_prefixes`: * Each include-prefix can contain any sequence of Unicode characters, to a max length of 1024 bytes when UTF8-encoded, and must not contain Carriage Return or Line Feed characters. Wildcard matching and regular expression matching are not supported. * Each include-prefix must omit the leading slash. For example, to include the object `s3://my-aws-bucket/logs/y=2015/requests.gz`, specify the include-prefix as `logs/y=2015/requests.gz`. * None of the include-prefix values can be empty, if specified. * Each include-prefix must include a distinct portion of the object namespace. No include-prefix may be a prefix of another include-prefix. The max size of `include_prefixes` is 1000. For more information, see [Filtering objects from transfers](/storage-transfer/docs/filtering-objects-from-transfers).',
    }),
  ),
  lastModifiedBefore: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If specified, only objects with a "last modification time" before this timestamp and objects that don\'t have a "last modification time" are transferred.',
    }),
  ),
  lastModifiedSince: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If specified, only objects with a "last modification time" on or after this timestamp and objects that don\'t have a "last modification time" are transferred. The `last_modified_since` and `last_modified_before` fields can be used together for chunked data processing. For example, consider a script that processes each day\'s worth of data at a time. For that you\'d set each of the fields as follows: * `last_modified_since` to the start of the day * `last_modified_before` to the end of the day',
    }),
  ),
  maxTimeElapsedSinceLastModification: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Ensures that objects are not transferred if a specific maximum time has elapsed since the "last modification time". When a TransferOperation begins, objects with a "last modification time" are transferred only if the elapsed time between the start_time of the `TransferOperation`and the "last modification time" of the object is less than the value of max_time_elapsed_since_last_modification`. Objects that do not have a "last modification time" are also transferred.',
    }),
  ),
  minTimeElapsedSinceLastModification: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Ensures that objects are not transferred until a specific minimum time has elapsed after the "last modification time". When a TransferOperation begins, objects with a "last modification time" are transferred only if the elapsed time between the start_time of the `TransferOperation` and the "last modification time" of the object is equal to or greater than the value of min_time_elapsed_since_last_modification`. Objects that do not have a "last modification time" are also transferred.',
    }),
  ),
}).annotate({
  description:
    'Conditions that determine which objects are transferred. Applies only to Cloud Data Sources such as S3, Azure, and Cloud Storage. The "last modification time" refers to the time of the last change to the object\'s content or metadata — specifically, this is the `updated` property of Cloud Storage objects, the `LastModified` field of S3 objects, and the `Last-Modified` header of Azure blobs. Transfers with a PosixFilesystem source or destination don\'t support `ObjectConditions`.',
})

export type ObjectConditions = Schema.Schema.Type<typeof ObjectConditionsSchema>

export const PosixFilesystemSchema = Schema.Struct({
  rootDirectory: Schema.optionalKey(
    Schema.String.annotate({ description: 'Root directory path to the filesystem.' }),
  ),
}).annotate({ description: 'A POSIX filesystem resource.' })

export type PosixFilesystem = Schema.Schema.Type<typeof PosixFilesystemSchema>

export const TransferManifestSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the path to the manifest in Cloud Storage. The Google-managed service account for the transfer must have `storage.objects.get` permission for this object. An example path is `gs://bucket_name/path/manifest.csv`.',
    }),
  ),
}).annotate({ description: 'Specifies where the manifest is located.' })

export type TransferManifest = Schema.Schema.Type<typeof TransferManifestSchema>

export const MetadataOptionsSchema = Schema.Struct({
  acl: Schema.optionalKey(
    Schema.Literals(['ACL_UNSPECIFIED', 'ACL_DESTINATION_BUCKET_DEFAULT', 'ACL_PRESERVE']).annotate(
      {
        description:
          "Specifies how each object's ACLs should be preserved for transfers between Google Cloud Storage buckets. If unspecified, the default behavior is the same as ACL_DESTINATION_BUCKET_DEFAULT.",
      },
    ),
  ),
  gid: Schema.optionalKey(
    Schema.Literals(['GID_UNSPECIFIED', 'GID_SKIP', 'GID_NUMBER']).annotate({
      description:
        "Specifies how each file's POSIX group ID (GID) attribute should be handled by the transfer. By default, GID is not preserved. Only applicable to transfers involving POSIX file systems, and ignored for other transfers.",
    }),
  ),
  kmsKey: Schema.optionalKey(
    Schema.Literals([
      'KMS_KEY_UNSPECIFIED',
      'KMS_KEY_DESTINATION_BUCKET_DEFAULT',
      'KMS_KEY_PRESERVE',
    ]).annotate({
      description:
        "Specifies how each object's Cloud KMS customer-managed encryption key (CMEK) is preserved for transfers between Google Cloud Storage buckets. If unspecified, the default behavior is the same as KMS_KEY_DESTINATION_BUCKET_DEFAULT.",
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals(['MODE_UNSPECIFIED', 'MODE_SKIP', 'MODE_PRESERVE']).annotate({
      description:
        "Specifies how each file's mode attribute should be handled by the transfer. By default, mode is not preserved. Only applicable to transfers involving POSIX file systems, and ignored for other transfers.",
    }),
  ),
  storageClass: Schema.optionalKey(
    Schema.Literals([
      'STORAGE_CLASS_UNSPECIFIED',
      'STORAGE_CLASS_DESTINATION_BUCKET_DEFAULT',
      'STORAGE_CLASS_PRESERVE',
      'STORAGE_CLASS_STANDARD',
      'STORAGE_CLASS_NEARLINE',
      'STORAGE_CLASS_COLDLINE',
      'STORAGE_CLASS_ARCHIVE',
    ]).annotate({
      description:
        'Specifies the storage class to set on objects being transferred to Google Cloud Storage buckets. If unspecified, the default behavior is the same as STORAGE_CLASS_DESTINATION_BUCKET_DEFAULT.',
    }),
  ),
  symlink: Schema.optionalKey(
    Schema.Literals(['SYMLINK_UNSPECIFIED', 'SYMLINK_SKIP', 'SYMLINK_PRESERVE']).annotate({
      description:
        'Specifies how symlinks should be handled by the transfer. By default, symlinks are not preserved. Only applicable to transfers involving POSIX file systems, and ignored for other transfers.',
    }),
  ),
  temporaryHold: Schema.optionalKey(
    Schema.Literals([
      'TEMPORARY_HOLD_UNSPECIFIED',
      'TEMPORARY_HOLD_SKIP',
      'TEMPORARY_HOLD_PRESERVE',
    ]).annotate({
      description:
        "Specifies how each object's temporary hold status should be preserved for transfers between Google Cloud Storage buckets. If unspecified, the default behavior is the same as TEMPORARY_HOLD_PRESERVE.",
    }),
  ),
  timeCreated: Schema.optionalKey(
    Schema.Literals([
      'TIME_CREATED_UNSPECIFIED',
      'TIME_CREATED_SKIP',
      'TIME_CREATED_PRESERVE_AS_CUSTOM_TIME',
    ]).annotate({
      description:
        "Specifies how each object's `timeCreated` metadata is preserved for transfers between Google Cloud Storage buckets. If unspecified, the default behavior is the same as TIME_CREATED_SKIP.",
    }),
  ),
  uid: Schema.optionalKey(
    Schema.Literals(['UID_UNSPECIFIED', 'UID_SKIP', 'UID_NUMBER']).annotate({
      description:
        "Specifies how each file's POSIX user ID (UID) attribute should be handled by the transfer. By default, UID is not preserved. Only applicable to transfers involving POSIX file systems, and ignored for other transfers.",
    }),
  ),
}).annotate({ description: 'Specifies the metadata options for running a transfer.' })

export type MetadataOptions = Schema.Schema.Type<typeof MetadataOptionsSchema>

export const TransferOptionsSchema = Schema.Struct({
  deleteObjectsFromSourceAfterTransfer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether objects should be deleted from the source after they are transferred to the sink. **Note:** This option and delete_objects_unique_in_sink are mutually exclusive.',
    }),
  ),
  deleteObjectsUniqueInSink: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether objects that exist only in the sink should be deleted. **Note:** This option and delete_objects_from_source_after_transfer are mutually exclusive.',
    }),
  ),
  metadataOptions: Schema.optionalKey(
    MetadataOptionsSchema.annotate({
      description: 'Represents the selected metadata options for a transfer job.',
    }),
  ),
  overwriteObjectsAlreadyExistingInSink: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When to overwrite objects that already exist in the sink. The default is that only objects that are different from the source are ovewritten. If true, all objects in the sink whose name matches an object in the source are overwritten with the source object.',
    }),
  ),
  overwriteWhen: Schema.optionalKey(
    Schema.Literals(['OVERWRITE_WHEN_UNSPECIFIED', 'DIFFERENT', 'NEVER', 'ALWAYS']).annotate({
      description:
        'When to overwrite objects that already exist in the sink. If not set, overwrite behavior is determined by overwrite_objects_already_existing_in_sink.',
    }),
  ),
}).annotate({
  description: 'TransferOptions define the actions to be performed on objects in a transfer.',
})

export type TransferOptions = Schema.Schema.Type<typeof TransferOptionsSchema>

export const TransferSpecSchema = Schema.Struct({
  awsS3CompatibleDataSource: Schema.optionalKey(
    AwsS3CompatibleDataSchema.annotate({ description: 'An AWS S3 compatible data source.' }),
  ),
  awsS3DataSource: Schema.optionalKey(
    AwsS3DataSchema.annotate({ description: 'An AWS S3 data source.' }),
  ),
  azureBlobStorageDataSource: Schema.optionalKey(
    AzureBlobStorageDataSchema.annotate({ description: 'An Azure Blob Storage data source.' }),
  ),
  gcsDataSink: Schema.optionalKey(
    GcsDataSchema.annotate({ description: 'A Cloud Storage data sink.' }),
  ),
  gcsDataSource: Schema.optionalKey(
    GcsDataSchema.annotate({ description: 'A Cloud Storage data source.' }),
  ),
  gcsIntermediateDataLocation: Schema.optionalKey(
    GcsDataSchema.annotate({ description: 'Cloud Storage intermediate data location.' }),
  ),
  httpDataSource: Schema.optionalKey(
    HttpDataSchema.annotate({ description: 'An HTTP URL data source.' }),
  ),
  objectConditions: Schema.optionalKey(
    ObjectConditionsSchema.annotate({
      description:
        'Only objects that satisfy these object conditions are included in the set of data source and data sink objects. Object conditions based on objects\' "last modification time" do not exclude objects in a data sink.',
    }),
  ),
  posixDataSink: Schema.optionalKey(
    PosixFilesystemSchema.annotate({ description: 'A POSIX Filesystem data sink.' }),
  ),
  posixDataSource: Schema.optionalKey(
    PosixFilesystemSchema.annotate({ description: 'A POSIX Filesystem data source.' }),
  ),
  sinkAgentPoolName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the agent pool name associated with the posix data sink. When unspecified, the default name is used.',
    }),
  ),
  sourceAgentPoolName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the agent pool name associated with the posix data source. When unspecified, the default name is used.',
    }),
  ),
  transferManifest: Schema.optionalKey(
    TransferManifestSchema.annotate({
      description:
        'A manifest file provides a list of objects to be transferred from the data source. This field points to the location of the manifest file. Otherwise, the entire source bucket is used. ObjectConditions still apply.',
    }),
  ),
  transferOptions: Schema.optionalKey(
    TransferOptionsSchema.annotate({
      description:
        "If the option delete_objects_unique_in_sink is `true` and time-based object conditions such as 'last modification time' are specified, the request fails with an INVALID_ARGUMENT error.",
    }),
  ),
}).annotate({ description: 'Configuration for running a transfer.' })

export type TransferSpec = Schema.Schema.Type<typeof TransferSpecSchema>

export const TransferJobSchema = Schema.Struct({
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time that the transfer job was created.',
      readOnly: true,
    }),
  ),
  deletionTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time that the transfer job was deleted.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A description provided by the user for the job. Its max length is 1024 bytes when Unicode-encoded.',
    }),
  ),
  eventStream: Schema.optionalKey(
    EventStreamSchema.annotate({
      description:
        'Specifies the event stream for the transfer job for event-driven transfers. When EventStream is specified, the Schedule fields are ignored.',
    }),
  ),
  lastModificationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time that the transfer job was last modified.',
      readOnly: true,
    }),
  ),
  latestOperationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the most recently started TransferOperation of this JobConfig. Present if a TransferOperation has been created for this JobConfig.',
    }),
  ),
  loggingConfig: Schema.optionalKey(
    LoggingConfigSchema.annotate({ description: 'Logging configuration.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique name (within the transfer project) assigned when the job is created. If this field is empty in a CreateTransferJobRequest, Storage Transfer Service assigns a unique name. Otherwise, the specified name is used as the unique name for this job. If the specified name is in use by a job, the creation request fails with an ALREADY_EXISTS error. This name must start with `"transferJobs/"` prefix and end with a letter or a number, and should be no more than 128 characters. For transfers involving PosixFilesystem, this name must start with `transferJobs/OPI` specifically. For all other transfer types, this name must not start with `transferJobs/OPI`. Non-PosixFilesystem example: `"transferJobs/^(?!OPI)[A-Za-z0-9-._~]*[A-Za-z0-9]$"` PosixFilesystem example: `"transferJobs/OPI^[A-Za-z0-9-._~]*[A-Za-z0-9]$"` Applications must not rely on the enforcement of naming requirements involving OPI. Invalid job names fail with an INVALID_ARGUMENT error.',
    }),
  ),
  notificationConfig: Schema.optionalKey(
    NotificationConfigSchema.annotate({
      description:
        'Notification configuration. This is not supported for transfers involving PosixFilesystem.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the Google Cloud project that owns the job.',
    }),
  ),
  schedule: Schema.optionalKey(
    ScheduleSchema.annotate({
      description:
        'Specifies schedule for the transfer job. This is an optional field. When the field is not set, the job never executes a transfer, unless you invoke RunTransferJob or update the job to have a non-empty schedule.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['STATUS_UNSPECIFIED', 'ENABLED', 'DISABLED', 'DELETED']).annotate({
      description:
        'Status of the job. This value MUST be specified for `CreateTransferJobRequests`. **Note:** The effect of the new job status takes place during a subsequent job run. For example, if you change the job status from ENABLED to DISABLED, and an operation spawned by the transfer is running, the status change would not affect the current operation.',
    }),
  ),
  transferSpec: Schema.optionalKey(
    TransferSpecSchema.annotate({ description: 'Transfer specification.' }),
  ),
}).annotate({
  description:
    'This resource represents the configuration of a transfer job that runs periodically.',
})

export type TransferJob = Schema.Schema.Type<typeof TransferJobSchema>

export const ListTransferJobsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The list next page token.' }),
  ),
  transferJobs: Schema.optionalKey(
    Schema.Array(TransferJobSchema).annotate({ description: 'A list of transfer jobs.' }),
  ),
}).annotate({ description: 'Response from ListTransferJobs.' })

export type ListTransferJobsResponse = Schema.Schema.Type<typeof ListTransferJobsResponseSchema>

export const PauseTransferOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'Request passed to PauseTransferOperation.',
})

export type PauseTransferOperationRequest = Schema.Schema.Type<
  typeof PauseTransferOperationRequestSchema
>

export const ResumeTransferOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'Request passed to ResumeTransferOperation.',
})

export type ResumeTransferOperationRequest = Schema.Schema.Type<
  typeof ResumeTransferOperationRequestSchema
>

export const RunTransferJobRequestSchema = Schema.Struct({
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the Google Cloud project that owns the transfer job.',
    }),
  ),
}).annotate({ description: 'Request passed to RunTransferJob.' })

export type RunTransferJobRequest = Schema.Schema.Type<typeof RunTransferJobRequestSchema>

export const TransferCountersSchema = Schema.Struct({
  bytesCopiedToSink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Bytes that are copied to the data sink.' }),
  ),
  bytesDeletedFromSink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Bytes that are deleted from the data sink.' }),
  ),
  bytesDeletedFromSource: Schema.optionalKey(
    Schema.String.annotate({ description: 'Bytes that are deleted from the data source.' }),
  ),
  bytesFailedToDeleteFromSink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Bytes that failed to be deleted from the data sink.' }),
  ),
  bytesFoundFromSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Bytes found in the data source that are scheduled to be transferred, excluding any that are filtered based on object conditions or skipped due to sync.',
    }),
  ),
  bytesFoundOnlyFromSink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Bytes found only in the data sink that are scheduled to be deleted.',
    }),
  ),
  bytesFromSourceFailed: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Bytes in the data source that failed to be transferred or that failed to be deleted after being transferred.',
    }),
  ),
  bytesFromSourceSkippedBySync: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Bytes in the data source that are not transferred because they already exist in the data sink.',
    }),
  ),
  directoriesFailedToListFromSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For transfers involving PosixFilesystem only. Number of listing failures for each directory found at the source. Potential failures when listing a directory include permission failure or block failure. If listing a directory fails, no files in the directory are transferred.',
    }),
  ),
  directoriesFoundFromSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For transfers involving PosixFilesystem only. Number of directories found while listing. For example, if the root directory of the transfer is `base/` and there are two other directories, `a/` and `b/` under this directory, the count after listing `base/`, `base/a/` and `base/b/` is 3.',
    }),
  ),
  directoriesSuccessfullyListedFromSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For transfers involving PosixFilesystem only. Number of successful listings for each directory found at the source.',
    }),
  ),
  intermediateObjectsCleanedUp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of successfully cleaned up intermediate objects.',
    }),
  ),
  intermediateObjectsFailedCleanedUp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of intermediate objects failed cleaned up.' }),
  ),
  objectsCopiedToSink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Objects that are copied to the data sink.' }),
  ),
  objectsDeletedFromSink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Objects that are deleted from the data sink.' }),
  ),
  objectsDeletedFromSource: Schema.optionalKey(
    Schema.String.annotate({ description: 'Objects that are deleted from the data source.' }),
  ),
  objectsFailedToDeleteFromSink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Objects that failed to be deleted from the data sink.',
    }),
  ),
  objectsFoundFromSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Objects found in the data source that are scheduled to be transferred, excluding any that are filtered based on object conditions or skipped due to sync.',
    }),
  ),
  objectsFoundOnlyFromSink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Objects found only in the data sink that are scheduled to be deleted.',
    }),
  ),
  objectsFromSourceFailed: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Objects in the data source that failed to be transferred or that failed to be deleted after being transferred.',
    }),
  ),
  objectsFromSourceSkippedBySync: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Objects in the data source that are not transferred because they already exist in the data sink.',
    }),
  ),
}).annotate({
  description: 'A collection of counters that report the progress of a transfer operation.',
})

export type TransferCounters = Schema.Schema.Type<typeof TransferCountersSchema>

export const TransferOperationSchema = Schema.Struct({
  counters: Schema.optionalKey(
    TransferCountersSchema.annotate({
      description: 'Information about the progress of the transfer operation.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'End time of this transfer execution.' }),
  ),
  errorBreakdowns: Schema.optionalKey(
    Schema.Array(ErrorSummarySchema).annotate({
      description: 'Summarizes errors encountered with sample error log entries.',
    }),
  ),
  loggingConfig: Schema.optionalKey(
    LoggingConfigSchema.annotate({ description: 'Cloud Logging configuration.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'A globally unique ID assigned by the system.' }),
  ),
  notificationConfig: Schema.optionalKey(
    NotificationConfigSchema.annotate({ description: 'Notification configuration.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the Google Cloud project that owns the operation.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Start time of this transfer execution.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'STATUS_UNSPECIFIED',
      'IN_PROGRESS',
      'PAUSED',
      'SUCCESS',
      'FAILED',
      'ABORTED',
      'QUEUED',
      'SUSPENDING',
    ]).annotate({ description: 'Status of the transfer operation.' }),
  ),
  transferJobName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the transfer job that triggers this transfer operation.',
    }),
  ),
  transferSpec: Schema.optionalKey(
    TransferSpecSchema.annotate({ description: 'Transfer specification.' }),
  ),
}).annotate({ description: 'A description of the execution of a transfer.' })

export type TransferOperation = Schema.Schema.Type<typeof TransferOperationSchema>

export const UpdateTransferJobRequestSchema = Schema.Struct({
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the Google Cloud project that owns the job.',
    }),
  ),
  transferJob: Schema.optionalKey(
    TransferJobSchema.annotate({
      description:
        'Required. The job to update. `transferJob` is expected to specify one or more of five fields: description, transfer_spec, notification_config, logging_config, and status. An `UpdateTransferJobRequest` that specifies other fields are rejected with the error INVALID_ARGUMENT. Updating a job status to DELETED requires `storagetransfer.jobs.delete` permission.',
    }),
  ),
  updateTransferJobFieldMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The field mask of the fields in `transferJob` that are to be updated in this request. Fields in `transferJob` that can be updated are: description, transfer_spec, notification_config, logging_config, and status. To update the `transfer_spec` of the job, a complete transfer specification must be provided. An incomplete specification missing any required fields is rejected with the error INVALID_ARGUMENT.',
    }),
  ),
}).annotate({ description: 'Request passed to UpdateTransferJob.' })

export type UpdateTransferJobRequest = Schema.Schema.Type<typeof UpdateTransferJobRequestSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleServiceAccountSchema),
})

export const getV1ProjectsProjectIdAgentPoolsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAgentPoolsResponseSchema),
})

export const postV1ProjectsProjectIdAgentPoolsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      agentPoolId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AgentPoolSchema),
  response: Schema.toStandardSchemaV1(AgentPoolSchema),
})

export const getV1TransferJobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.String,
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTransferJobsResponseSchema),
})

export const postV1TransferJobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TransferJobSchema),
  response: Schema.toStandardSchemaV1(TransferJobSchema),
})

export const getV1JobNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      projectId: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(TransferJobSchema),
})

export const deleteV1JobNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      projectId: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1JobNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateTransferJobRequestSchema),
  response: Schema.toStandardSchemaV1(TransferJobSchema),
})

export const postV1JobNameRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RunTransferJobRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.String,
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AgentPoolSchema),
  response: Schema.toStandardSchemaV1(AgentPoolSchema),
})

export const postV1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1NamePauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PauseTransferOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1NameResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResumeTransferOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})
