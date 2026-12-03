import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const CheckValidCredsRequestSchema = Schema.Struct({}).annotate({
  description:
    'A request to determine whether the user has valid credentials. This method is used to limit the number of OAuth popups in the user interface. The user id is inferred from the API call context. If the data source has the Google+ authorization type, this method returns false, as it cannot be determined whether the credentials are already valid merely based on the user id.',
})

export type CheckValidCredsRequest = Schema.Schema.Type<typeof CheckValidCredsRequestSchema>

export const CheckValidCredsResponseSchema = Schema.Struct({
  hasValidCreds: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set to `true`, the credentials exist and are valid.',
    }),
  ),
}).annotate({ description: 'A response indicating whether the credentials exist and are valid.' })

export type CheckValidCredsResponse = Schema.Schema.Type<typeof CheckValidCredsResponseSchema>

type DataSourceParameterType = {
  allowedValues?: readonly string[]
  deprecated?: boolean
  description?: string
  displayName?: string
  fields?: readonly DataSourceParameterType[]
  immutable?: boolean
  maxValue?: number
  minValue?: number
  paramId?: string
  recurse?: boolean
  repeated?: boolean
  required?: boolean
  type?: 'TYPE_UNSPECIFIED' | 'STRING' | 'INTEGER' | 'DOUBLE' | 'BOOLEAN' | 'RECORD' | 'PLUS_PAGE'
  validationDescription?: string
  validationHelpUrl?: string
  validationRegex?: string
}

export const DataSourceParameterSchema: Schema.Codec<DataSourceParameterType, unknown> =
  Schema.Struct({
    allowedValues: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'All possible values for the parameter.',
      }),
    ),
    deprecated: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If true, it should not be used in new transfers, and it should not be visible to users.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Parameter description.' }),
    ),
    displayName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Parameter display name in the user interface.' }),
    ),
    fields: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => DataSourceParameterSchema)).annotate({
        description: 'Deprecated. This field has no effect.',
      }),
    ),
    immutable: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Cannot be changed after initial creation.' }),
    ),
    maxValue: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'For integer and double values specifies maximum allowed value.',
      }),
    ),
    minValue: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'For integer and double values specifies minimum allowed value.',
      }),
    ),
    paramId: Schema.optionalKey(Schema.String.annotate({ description: 'Parameter identifier.' })),
    recurse: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Deprecated. This field has no effect.' }),
    ),
    repeated: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Deprecated. This field has no effect.' }),
    ),
    required: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Is parameter required.' }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'TYPE_UNSPECIFIED',
        'STRING',
        'INTEGER',
        'DOUBLE',
        'BOOLEAN',
        'RECORD',
        'PLUS_PAGE',
      ]).annotate({ description: 'Parameter type.' }),
    ),
    validationDescription: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Description of the requirements for this field, in case the user input does not fulfill the regex pattern or min/max values.',
      }),
    ),
    validationHelpUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'URL to a help document to further explain the naming requirements.',
      }),
    ),
    validationRegex: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Regular expression which can be used for parameter validation.',
      }),
    ),
  }).annotate({
    description: 'A parameter used to define custom fields in a data source definition.',
  })

export type DataSourceParameter = Schema.Schema.Type<typeof DataSourceParameterSchema>

export const DataSourceSchema = Schema.Struct({
  authorizationType: Schema.optionalKey(
    Schema.Literals([
      'AUTHORIZATION_TYPE_UNSPECIFIED',
      'AUTHORIZATION_CODE',
      'GOOGLE_PLUS_AUTHORIZATION_CODE',
      'FIRST_PARTY_OAUTH',
    ]).annotate({ description: 'Indicates the type of authorization.' }),
  ),
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Data source client id which should be used to receive refresh token.',
    }),
  ),
  dataRefreshType: Schema.optionalKey(
    Schema.Literals([
      'DATA_REFRESH_TYPE_UNSPECIFIED',
      'SLIDING_WINDOW',
      'CUSTOM_SLIDING_WINDOW',
    ]).annotate({
      description:
        "Specifies whether the data source supports automatic data refresh for the past few days, and how it's supported. For some data sources, data might not be complete until a few days later, so it's useful to refresh data automatically.",
    }),
  ),
  dataSourceId: Schema.optionalKey(Schema.String.annotate({ description: 'Data source id.' })),
  defaultDataRefreshWindowDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Default data refresh window on days. Only meaningful when `data_refresh_type` = `SLIDING_WINDOW`.',
    }),
  ),
  defaultSchedule: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Default data transfer schedule. Examples of valid schedules include: `1st,3rd monday of month 15:30`, `every wed,fri of jan,jun 13:15`, and `first sunday of quarter 00:00`.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'User friendly data source description string.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'User friendly data source name.' }),
  ),
  helpUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Url for the help document for this data source.' }),
  ),
  manualRunsDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Disables backfilling and manual run scheduling for the data source.',
    }),
  ),
  minimumScheduleInterval: Schema.optionalKey(
    Schema.String.annotate({ description: 'The minimum interval for scheduler to schedule runs.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Data source resource name.',
      readOnly: true,
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(DataSourceParameterSchema).annotate({ description: 'Data source parameters.' }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Api auth scopes for which refresh token needs to be obtained. These are scopes needed by a data source to prepare data and ingest them into BigQuery, e.g., https://www.googleapis.com/auth/bigquery',
    }),
  ),
  supportsCustomSchedule: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether the data source supports a user defined schedule, or operates on the default schedule. When set to `true`, user can override default schedule.',
    }),
  ),
  supportsMultipleTransfers: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Deprecated. This field has no effect.' }),
  ),
  transferType: Schema.optionalKey(
    Schema.Literals(['TRANSFER_TYPE_UNSPECIFIED', 'BATCH', 'STREAMING']).annotate({
      description: 'Deprecated. This field has no effect.',
    }),
  ),
  updateDeadlineSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of seconds to wait for an update from the data source before the Data Transfer Service marks the transfer as FAILED.',
    }),
  ),
}).annotate({ description: 'Defines the properties and custom parameters for a data source.' })

export type DataSource = Schema.Schema.Type<typeof DataSourceSchema>

export const EmailPreferencesSchema = Schema.Struct({
  enableFailureEmail: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, email notifications will be sent on transfer run failures.',
    }),
  ),
}).annotate({
  description: 'Represents preferences for sending email notifications for transfer run events.',
})

export type EmailPreferences = Schema.Schema.Type<typeof EmailPreferencesSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const EnrollDataSourcesRequestSchema = Schema.Struct({
  dataSourceIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Data sources that are enrolled. It is required to provide at least one data source id.',
    }),
  ),
}).annotate({
  description:
    "A request to enroll a set of data sources so they are visible in the BigQuery UI's `Transfer` tab.",
})

export type EnrollDataSourcesRequest = Schema.Schema.Type<typeof EnrollDataSourcesRequestSchema>

export const ListDataSourcesResponseSchema = Schema.Struct({
  dataSources: Schema.optionalKey(
    Schema.Array(DataSourceSchema).annotate({
      description: 'List of supported data sources and their transfer settings.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListDataSourcesRequest.page_token` to request the next page of list results.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Returns list of supported data sources and their metadata.' })

export type ListDataSourcesResponse = Schema.Schema.Type<typeof ListDataSourcesResponseSchema>

export const LocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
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
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
}).annotate({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

export const UserInfoSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String.annotate({ description: 'E-mail address of the user.' })),
}).annotate({ description: 'Information about a user.' })

export type UserInfo = Schema.Schema.Type<typeof UserInfoSchema>

export const ScheduleOptionsSchema = Schema.Struct({
  disableAutoScheduling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, automatic scheduling of data transfer runs for this configuration will be disabled. The runs can be started on ad-hoc basis using StartManualTransferRuns API. When automatic scheduling is disabled, the TransferConfig.schedule field will be ignored.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Defines time to stop scheduling transfer runs. A transfer run cannot be scheduled at or after the end time. The end time can be changed at any moment. The time when a data transfer can be trigerred manually is not limited by this option.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies time to start scheduling transfer runs. The first run will be scheduled at or after the start time according to a recurrence pattern defined in the schedule string. The start time can be changed at any moment. The time when a data transfer can be trigerred manually is not limited by this option.',
    }),
  ),
}).annotate({ description: 'Options customizing the data transfer schedule.' })

export type ScheduleOptions = Schema.Schema.Type<typeof ScheduleOptionsSchema>

export const TransferConfigSchema = Schema.Struct({
  dataRefreshWindowDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of days to look back to automatically refresh the data. For example, if `data_refresh_window_days = 10`, then every day BigQuery reingests data for [today-10, today-1], rather than ingesting data for just [today-1]. Only valid if the data source supports the feature. Set the value to 0 to use the default value.',
    }),
  ),
  dataSourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Data source ID. This cannot be changed once data transfer is created. The full list of available data source IDs can be returned through an API call: https://cloud.google.com/bigquery-transfer/docs/reference/datatransfer/rest/v1/projects.locations.dataSources/list',
    }),
  ),
  datasetRegion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Region in which BigQuery dataset is located.',
      readOnly: true,
    }),
  ),
  destinationDatasetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The BigQuery target dataset id.' }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Is this config disabled. When set to true, no runs are scheduled for a given transfer.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'User specified display name for the data transfer.' }),
  ),
  emailPreferences: Schema.optionalKey(
    EmailPreferencesSchema.annotate({
      description:
        'Email notifications will be sent according to these preferences to the email address of the user who owns this transfer config.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the transfer config. Transfer config names have the form `projects/{project_id}/locations/{region}/transferConfigs/{config_id}`. Where `config_id` is usually a uuid, even though it is not guaranteed or required. The name is ignored when creating a transfer config.',
    }),
  ),
  nextRunTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Next time when data transfer will run.',
      readOnly: true,
    }),
  ),
  notificationPubsubTopic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Pub/Sub topic where notifications will be sent after transfer runs associated with this transfer config finish. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
    }),
  ),
  ownerInfo: Schema.optionalKey(
    UserInfoSchema.annotate({
      description:
        'Output only. Information about the user whose credentials are used to transfer data. Populated only for `transferConfigs.get` requests. In case the user information is not available, this field will not be populated.',
      readOnly: true,
    }),
  ),
  params: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        "Parameters specific to each data source. For more information see the bq tab in the 'Setting up a data transfer' section for each data source. For example the parameters for Cloud Storage transfers are listed here: https://cloud.google.com/bigquery-transfer/docs/cloud-storage-transfer#bq",
    }),
  ),
  schedule: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Data transfer schedule. If the data source does not support a custom schedule, this should be empty. If it is empty, the default value for the data source will be used. The specified times are in UTC. Examples of valid format: `1st,3rd monday of month 15:30`, `every wed,fri of jan,jun 13:15`, and `first sunday of quarter 00:00`. See more explanation about the format here: https://cloud.google.com/appengine/docs/flexible/python/scheduling-jobs-with-cron-yaml#the_schedule_format NOTE: The minimum interval time between recurring transfers depends on the data source; refer to the documentation for your data source.',
    }),
  ),
  scheduleOptions: Schema.optionalKey(
    ScheduleOptionsSchema.annotate({
      description: 'Options customizing the data transfer schedule.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'TRANSFER_STATE_UNSPECIFIED',
      'PENDING',
      'RUNNING',
      'SUCCEEDED',
      'FAILED',
      'CANCELLED',
    ]).annotate({
      description: 'Output only. State of the most recently updated transfer run.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Data transfer modification time. Ignored by server on input.',
      readOnly: true,
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated. Unique ID of the user on whose behalf transfer is done.',
    }),
  ),
}).annotate({
  description:
    'Represents a data transfer configuration. A transfer configuration contains all metadata needed to perform a data transfer. For example, `destination_dataset_id` specifies where data should be stored. When a new transfer configuration is created, the specified `destination_dataset_id` is created when needed and shared with the appropriate data source service account.',
})

export type TransferConfig = Schema.Schema.Type<typeof TransferConfigSchema>

export const ListTransferConfigsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListTransferConfigsRequest.page_token` to request the next page of list results.',
      readOnly: true,
    }),
  ),
  transferConfigs: Schema.optionalKey(
    Schema.Array(TransferConfigSchema).annotate({
      description: 'Output only. The stored pipeline transfer configurations.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The returned list of pipelines in the project.' })

export type ListTransferConfigsResponse = Schema.Schema.Type<
  typeof ListTransferConfigsResponseSchema
>

export const TransferMessageSchema = Schema.Struct({
  messageText: Schema.optionalKey(Schema.String.annotate({ description: 'Message text.' })),
  messageTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when message was logged.' }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['MESSAGE_SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR']).annotate({
      description: 'Message severity.',
    }),
  ),
}).annotate({ description: 'Represents a user facing message for a particular data transfer run.' })

export type TransferMessage = Schema.Schema.Type<typeof TransferMessageSchema>

export const ListTransferLogsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `GetTransferRunLogRequest.page_token` to request the next page of list results.',
      readOnly: true,
    }),
  ),
  transferMessages: Schema.optionalKey(
    Schema.Array(TransferMessageSchema).annotate({
      description: 'Output only. The stored pipeline transfer messages.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The returned list transfer run messages.' })

export type ListTransferLogsResponse = Schema.Schema.Type<typeof ListTransferLogsResponseSchema>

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

export const TransferRunSchema = Schema.Struct({
  dataSourceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Data source id.', readOnly: true }),
  ),
  destinationDatasetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The BigQuery target dataset id.',
      readOnly: true,
    }),
  ),
  emailPreferences: Schema.optionalKey(
    EmailPreferencesSchema.annotate({
      description:
        'Output only. Email notifications will be sent according to these preferences to the email address of the user who owns the transfer config this run was derived from.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time when transfer run ended. Parameter ignored by server for input requests.',
      readOnly: true,
    }),
  ),
  errorStatus: Schema.optionalKey(
    StatusSchema.annotate({ description: 'Status of the transfer run.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the transfer run. Transfer run names have the form `projects/{project_id}/locations/{location}/transferConfigs/{config_id}/runs/{run_id}`. The name is ignored when creating a transfer run.',
    }),
  ),
  notificationPubsubTopic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Pub/Sub topic where a notification will be sent after this transfer run finishes. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
      readOnly: true,
    }),
  ),
  params: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        "Output only. Parameters specific to each data source. For more information see the bq tab in the 'Setting up a data transfer' section for each data source. For example the parameters for Cloud Storage transfers are listed here: https://cloud.google.com/bigquery-transfer/docs/cloud-storage-transfer#bq",
      readOnly: true,
    }),
  ),
  runTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For batch transfer runs, specifies the date and time of the data should be ingested.',
    }),
  ),
  schedule: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Describes the schedule of this transfer run if it was created as part of a regular schedule. For batch transfer runs that are scheduled manually, this is empty. NOTE: the system might choose to delay the schedule depending on the current load, so `schedule_time` doesn't always match this.",
      readOnly: true,
    }),
  ),
  scheduleTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Minimum time after which a transfer run can be started.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time when transfer run was started. Parameter ignored by server for input requests.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'TRANSFER_STATE_UNSPECIFIED',
      'PENDING',
      'RUNNING',
      'SUCCEEDED',
      'FAILED',
      'CANCELLED',
    ]).annotate({ description: 'Data transfer run state. Ignored for input requests.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Last time the data transfer run state was updated.',
      readOnly: true,
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated. Unique ID of the user on whose behalf transfer is done.',
    }),
  ),
}).annotate({ description: 'Represents a data transfer run.' })

export type TransferRun = Schema.Schema.Type<typeof TransferRunSchema>

export const ListTransferRunsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListTransferRunsRequest.page_token` to request the next page of list results.',
      readOnly: true,
    }),
  ),
  transferRuns: Schema.optionalKey(
    Schema.Array(TransferRunSchema).annotate({
      description: 'Output only. The stored pipeline transfer runs.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The returned list of pipelines in the project.' })

export type ListTransferRunsResponse = Schema.Schema.Type<typeof ListTransferRunsResponseSchema>

export const ScheduleTransferRunsRequestSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. End time of the range of transfer runs. For example, `"2017-05-30T00:00:00+00:00"`.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Start time of the range of transfer runs. For example, `"2017-05-25T00:00:00+00:00"`.',
    }),
  ),
}).annotate({ description: 'A request to schedule transfer runs for a time range.' })

export type ScheduleTransferRunsRequest = Schema.Schema.Type<
  typeof ScheduleTransferRunsRequestSchema
>

export const ScheduleTransferRunsResponseSchema = Schema.Struct({
  runs: Schema.optionalKey(
    Schema.Array(TransferRunSchema).annotate({
      description: 'The transfer runs that were scheduled.',
    }),
  ),
}).annotate({ description: 'A response to schedule transfer runs for a time range.' })

export type ScheduleTransferRunsResponse = Schema.Schema.Type<
  typeof ScheduleTransferRunsResponseSchema
>

export const TimeRangeSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'End time of the range of transfer runs. For example, `"2017-05-30T00:00:00+00:00"`. The end_time must not be in the future. Creates transfer runs where run_time is in the range between start_time (inclusive) and end_time (exclusive).',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Start time of the range of transfer runs. For example, `"2017-05-25T00:00:00+00:00"`. The start_time must be strictly less than the end_time. Creates transfer runs where run_time is in the range between start_time (inclusive) and end_time (exclusive).',
    }),
  ),
}).annotate({
  description:
    'A specification for a time range, this will request transfer runs with run_time between start_time (inclusive) and end_time (exclusive).',
})

export type TimeRange = Schema.Schema.Type<typeof TimeRangeSchema>

export const StartManualTransferRunsRequestSchema = Schema.Struct({
  requestedRunTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specific run_time for a transfer run to be started. The requested_run_time must not be in the future.',
    }),
  ),
  requestedTimeRange: Schema.optionalKey(
    TimeRangeSchema.annotate({
      description: 'Time range for the transfer runs that should be started.',
    }),
  ),
}).annotate({ description: 'A request to start manual transfer runs.' })

export type StartManualTransferRunsRequest = Schema.Schema.Type<
  typeof StartManualTransferRunsRequestSchema
>

export const StartManualTransferRunsResponseSchema = Schema.Struct({
  runs: Schema.optionalKey(
    Schema.Array(TransferRunSchema).annotate({
      description: 'The transfer runs that were created.',
    }),
  ),
}).annotate({ description: 'A response to start manual transfer runs.' })

export type StartManualTransferRunsResponse = Schema.Schema.Type<
  typeof StartManualTransferRunsResponseSchema
>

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
        'https://www.googleapis.com/auth/bigquery':
          'View and manage your data in Google BigQuery and see the email address for your Google Account',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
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
        'https://www.googleapis.com/auth/bigquery':
          'View and manage your data in Google BigQuery and see the email address for your Google Account',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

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
    }),
  ),
  response: Schema.toStandardSchemaV1(TransferRunSchema),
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
      authorizationCode: Schema.optionalKey(Schema.String),
      serviceAccountName: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
      versionInfo: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TransferConfigSchema),
  response: Schema.toStandardSchemaV1(TransferConfigSchema),
})

export const getV1NameLocationsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const postV1NameCheckValidCredsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CheckValidCredsRequestSchema),
  response: Schema.toStandardSchemaV1(CheckValidCredsResponseSchema),
})

export const postV1NameEnrollDataSourcesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(EnrollDataSourcesRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1ParentDataSourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListDataSourcesResponseSchema),
})

export const getV1ParentRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      runAttempt: Schema.optionalKey(Schema.Literals(['RUN_ATTEMPT_UNSPECIFIED', 'LATEST'])),
      states: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'TRANSFER_STATE_UNSPECIFIED',
                'PENDING',
                'RUNNING',
                'SUCCEEDED',
                'FAILED',
                'CANCELLED',
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTransferRunsResponseSchema),
})

export const getV1ParentTransferConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      dataSourceIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
  response: Schema.toStandardSchemaV1(ListTransferConfigsResponseSchema),
})

export const postV1ParentTransferConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      authorizationCode: Schema.optionalKey(Schema.String),
      serviceAccountName: Schema.optionalKey(Schema.String),
      versionInfo: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TransferConfigSchema),
  response: Schema.toStandardSchemaV1(TransferConfigSchema),
})

export const getV1ParentTransferLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      messageTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['MESSAGE_SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR']),
            ),
          ),
        ),
      ),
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
  response: Schema.toStandardSchemaV1(ListTransferLogsResponseSchema),
})

export const postV1ParentScheduleRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(ScheduleTransferRunsRequestSchema),
  response: Schema.toStandardSchemaV1(ScheduleTransferRunsResponseSchema),
})

export const postV1ParentStartManualRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(StartManualTransferRunsRequestSchema),
  response: Schema.toStandardSchemaV1(StartManualTransferRunsResponseSchema),
})
