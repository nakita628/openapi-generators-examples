import { t } from 'elysia'

export const CheckValidCredsRequestSchema = t.Object(
  {},
  {
    description:
      'A request to determine whether the user has valid credentials. This method is used to limit the number of OAuth popups in the user interface. The user id is inferred from the API call context. If the data source has the Google+ authorization type, this method returns false, as it cannot be determined whether the credentials are already valid merely based on the user id.',
  },
)

export const CheckValidCredsResponseSchema = t.Object(
  {
    hasValidCreds: t.Optional(
      t.Boolean({ description: 'If set to `true`, the credentials exist and are valid.' }),
    ),
  },
  { description: 'A response indicating whether the credentials exist and are valid.' },
)

export const DataSourceParameterSchema = t.Recursive((Self) =>
  t.Object(
    {
      allowedValues: t.Optional(
        t.Array(t.String(), { description: 'All possible values for the parameter.' }),
      ),
      deprecated: t.Optional(
        t.Boolean({
          description:
            'If true, it should not be used in new transfers, and it should not be visible to users.',
        }),
      ),
      description: t.Optional(t.String({ description: 'Parameter description.' })),
      displayName: t.Optional(
        t.String({ description: 'Parameter display name in the user interface.' }),
      ),
      fields: t.Optional(t.Array(Self, { description: 'Deprecated. This field has no effect.' })),
      immutable: t.Optional(
        t.Boolean({ description: 'Cannot be changed after initial creation.' }),
      ),
      maxValue: t.Optional(
        t.Number({
          format: 'double',
          description: 'For integer and double values specifies maximum allowed value.',
        }),
      ),
      minValue: t.Optional(
        t.Number({
          format: 'double',
          description: 'For integer and double values specifies minimum allowed value.',
        }),
      ),
      paramId: t.Optional(t.String({ description: 'Parameter identifier.' })),
      recurse: t.Optional(t.Boolean({ description: 'Deprecated. This field has no effect.' })),
      repeated: t.Optional(t.Boolean({ description: 'Deprecated. This field has no effect.' })),
      required: t.Optional(t.Boolean({ description: 'Is parameter required.' })),
      type: t.Optional(
        t.UnionEnum(
          ['TYPE_UNSPECIFIED', 'STRING', 'INTEGER', 'DOUBLE', 'BOOLEAN', 'RECORD', 'PLUS_PAGE'],
          { description: 'Parameter type.', default: undefined },
        ),
      ),
      validationDescription: t.Optional(
        t.String({
          description:
            'Description of the requirements for this field, in case the user input does not fulfill the regex pattern or min/max values.',
        }),
      ),
      validationHelpUrl: t.Optional(
        t.String({
          description: 'URL to a help document to further explain the naming requirements.',
        }),
      ),
      validationRegex: t.Optional(
        t.String({ description: 'Regular expression which can be used for parameter validation.' }),
      ),
    },
    { description: 'A parameter used to define custom fields in a data source definition.' },
  ),
)

export const DataSourceSchema = t.Object(
  {
    authorizationType: t.Optional(
      t.UnionEnum(
        [
          'AUTHORIZATION_TYPE_UNSPECIFIED',
          'AUTHORIZATION_CODE',
          'GOOGLE_PLUS_AUTHORIZATION_CODE',
          'FIRST_PARTY_OAUTH',
        ],
        { description: 'Indicates the type of authorization.', default: undefined },
      ),
    ),
    clientId: t.Optional(
      t.String({
        description: 'Data source client id which should be used to receive refresh token.',
      }),
    ),
    dataRefreshType: t.Optional(
      t.UnionEnum(['DATA_REFRESH_TYPE_UNSPECIFIED', 'SLIDING_WINDOW', 'CUSTOM_SLIDING_WINDOW'], {
        description:
          "Specifies whether the data source supports automatic data refresh for the past few days, and how it's supported. For some data sources, data might not be complete until a few days later, so it's useful to refresh data automatically.",
        default: undefined,
      }),
    ),
    dataSourceId: t.Optional(t.String({ description: 'Data source id.' })),
    defaultDataRefreshWindowDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Default data refresh window on days. Only meaningful when `data_refresh_type` = `SLIDING_WINDOW`.',
      }),
    ),
    defaultSchedule: t.Optional(
      t.String({
        description:
          'Default data transfer schedule. Examples of valid schedules include: `1st,3rd monday of month 15:30`, `every wed,fri of jan,jun 13:15`, and `first sunday of quarter 00:00`.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'User friendly data source description string.' }),
    ),
    displayName: t.Optional(t.String({ description: 'User friendly data source name.' })),
    helpUrl: t.Optional(
      t.String({ description: 'Url for the help document for this data source.' }),
    ),
    manualRunsDisabled: t.Optional(
      t.Boolean({
        description: 'Disables backfilling and manual run scheduling for the data source.',
      }),
    ),
    minimumScheduleInterval: t.Optional(
      t.String({ description: 'The minimum interval for scheduler to schedule runs.' }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. Data source resource name.', readOnly: true }),
    ),
    parameters: t.Optional(
      t.Array(DataSourceParameterSchema, { description: 'Data source parameters.' }),
    ),
    scopes: t.Optional(
      t.Array(t.String(), {
        description:
          'Api auth scopes for which refresh token needs to be obtained. These are scopes needed by a data source to prepare data and ingest them into BigQuery, e.g., https://www.googleapis.com/auth/bigquery',
      }),
    ),
    supportsCustomSchedule: t.Optional(
      t.Boolean({
        description:
          'Specifies whether the data source supports a user defined schedule, or operates on the default schedule. When set to `true`, user can override default schedule.',
      }),
    ),
    supportsMultipleTransfers: t.Optional(
      t.Boolean({ description: 'Deprecated. This field has no effect.' }),
    ),
    transferType: t.Optional(
      t.UnionEnum(['TRANSFER_TYPE_UNSPECIFIED', 'BATCH', 'STREAMING'], {
        description: 'Deprecated. This field has no effect.',
        default: undefined,
      }),
    ),
    updateDeadlineSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of seconds to wait for an update from the data source before the Data Transfer Service marks the transfer as FAILED.',
      }),
    ),
  },
  { description: 'Defines the properties and custom parameters for a data source.' },
)

export const EmailPreferencesSchema = t.Object(
  {
    enableFailureEmail: t.Optional(
      t.Boolean({
        description: 'If true, email notifications will be sent on transfer run failures.',
      }),
    ),
  },
  {
    description: 'Represents preferences for sending email notifications for transfer run events.',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const EnrollDataSourcesRequestSchema = t.Object(
  {
    dataSourceIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Data sources that are enrolled. It is required to provide at least one data source id.',
      }),
    ),
  },
  {
    description:
      "A request to enroll a set of data sources so they are visible in the BigQuery UI's `Transfer` tab.",
  },
)

export const ListDataSourcesResponseSchema = t.Object(
  {
    dataSources: t.Optional(
      t.Array(DataSourceSchema, {
        description: 'List of supported data sources and their transfer settings.',
      }),
    ),
    nextPageToken: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListDataSourcesRequest.page_token` to request the next page of list results.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Returns list of supported data sources and their metadata.' },
)

export const LocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: `"us-east1"`.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud Platform location.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
)

export const UserInfoSchema = t.Object(
  { email: t.Optional(t.String({ description: 'E-mail address of the user.' })) },
  { description: 'Information about a user.' },
)

export const ScheduleOptionsSchema = t.Object(
  {
    disableAutoScheduling: t.Optional(
      t.Boolean({
        description:
          'If true, automatic scheduling of data transfer runs for this configuration will be disabled. The runs can be started on ad-hoc basis using StartManualTransferRuns API. When automatic scheduling is disabled, the TransferConfig.schedule field will be ignored.',
      }),
    ),
    endTime: t.Optional(
      t.String({
        description:
          'Defines time to stop scheduling transfer runs. A transfer run cannot be scheduled at or after the end time. The end time can be changed at any moment. The time when a data transfer can be trigerred manually is not limited by this option.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Specifies time to start scheduling transfer runs. The first run will be scheduled at or after the start time according to a recurrence pattern defined in the schedule string. The start time can be changed at any moment. The time when a data transfer can be trigerred manually is not limited by this option.',
      }),
    ),
  },
  { description: 'Options customizing the data transfer schedule.' },
)

export const TransferConfigSchema = t.Object(
  {
    dataRefreshWindowDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of days to look back to automatically refresh the data. For example, if `data_refresh_window_days = 10`, then every day BigQuery reingests data for [today-10, today-1], rather than ingesting data for just [today-1]. Only valid if the data source supports the feature. Set the value to 0 to use the default value.',
      }),
    ),
    dataSourceId: t.Optional(
      t.String({
        description:
          'Data source ID. This cannot be changed once data transfer is created. The full list of available data source IDs can be returned through an API call: https://cloud.google.com/bigquery-transfer/docs/reference/datatransfer/rest/v1/projects.locations.dataSources/list',
      }),
    ),
    datasetRegion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Region in which BigQuery dataset is located.',
        readOnly: true,
      }),
    ),
    destinationDatasetId: t.Optional(t.String({ description: 'The BigQuery target dataset id.' })),
    disabled: t.Optional(
      t.Boolean({
        description:
          'Is this config disabled. When set to true, no runs are scheduled for a given transfer.',
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'User specified display name for the data transfer.' }),
    ),
    emailPreferences: t.Optional(EmailPreferencesSchema),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the transfer config. Transfer config names have the form `projects/{project_id}/locations/{region}/transferConfigs/{config_id}`. Where `config_id` is usually a uuid, even though it is not guaranteed or required. The name is ignored when creating a transfer config.',
      }),
    ),
    nextRunTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Next time when data transfer will run.',
        readOnly: true,
      }),
    ),
    notificationPubsubTopic: t.Optional(
      t.String({
        description:
          'Pub/Sub topic where notifications will be sent after transfer runs associated with this transfer config finish. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
      }),
    ),
    ownerInfo: t.ReadonlyOptional(UserInfoSchema),
    params: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "Parameters specific to each data source. For more information see the bq tab in the 'Setting up a data transfer' section for each data source. For example the parameters for Cloud Storage transfers are listed here: https://cloud.google.com/bigquery-transfer/docs/cloud-storage-transfer#bq",
      }),
    ),
    schedule: t.Optional(
      t.String({
        description:
          'Data transfer schedule. If the data source does not support a custom schedule, this should be empty. If it is empty, the default value for the data source will be used. The specified times are in UTC. Examples of valid format: `1st,3rd monday of month 15:30`, `every wed,fri of jan,jun 13:15`, and `first sunday of quarter 00:00`. See more explanation about the format here: https://cloud.google.com/appengine/docs/flexible/python/scheduling-jobs-with-cron-yaml#the_schedule_format NOTE: The minimum interval time between recurring transfers depends on the data source; refer to the documentation for your data source.',
      }),
    ),
    scheduleOptions: t.Optional(ScheduleOptionsSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        ['TRANSFER_STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'SUCCEEDED', 'FAILED', 'CANCELLED'],
        {
          description: 'Output only. State of the most recently updated transfer run.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Data transfer modification time. Ignored by server on input.',
        readOnly: true,
      }),
    ),
    userId: t.Optional(
      t.String({
        description: 'Deprecated. Unique ID of the user on whose behalf transfer is done.',
      }),
    ),
  },
  {
    description:
      'Represents a data transfer configuration. A transfer configuration contains all metadata needed to perform a data transfer. For example, `destination_dataset_id` specifies where data should be stored. When a new transfer configuration is created, the specified `destination_dataset_id` is created when needed and shared with the appropriate data source service account.',
  },
)

export const ListTransferConfigsResponseSchema = t.Object(
  {
    nextPageToken: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListTransferConfigsRequest.page_token` to request the next page of list results.',
        readOnly: true,
      }),
    ),
    transferConfigs: t.ReadonlyOptional(
      t.Array(TransferConfigSchema, {
        description: 'Output only. The stored pipeline transfer configurations.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The returned list of pipelines in the project.' },
)

export const TransferMessageSchema = t.Object(
  {
    messageText: t.Optional(t.String({ description: 'Message text.' })),
    messageTime: t.Optional(t.String({ description: 'Time when message was logged.' })),
    severity: t.Optional(
      t.UnionEnum(['MESSAGE_SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR'], {
        description: 'Message severity.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents a user facing message for a particular data transfer run.' },
)

export const ListTransferLogsResponseSchema = t.Object(
  {
    nextPageToken: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `GetTransferRunLogRequest.page_token` to request the next page of list results.',
        readOnly: true,
      }),
    ),
    transferMessages: t.ReadonlyOptional(
      t.Array(TransferMessageSchema, {
        description: 'Output only. The stored pipeline transfer messages.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The returned list transfer run messages.' },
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

export const TransferRunSchema = t.Object(
  {
    dataSourceId: t.ReadonlyOptional(
      t.String({ description: 'Output only. Data source id.', readOnly: true }),
    ),
    destinationDatasetId: t.ReadonlyOptional(
      t.String({ description: 'Output only. The BigQuery target dataset id.', readOnly: true }),
    ),
    emailPreferences: t.ReadonlyOptional(EmailPreferencesSchema),
    endTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time when transfer run ended. Parameter ignored by server for input requests.',
        readOnly: true,
      }),
    ),
    errorStatus: t.Optional(StatusSchema),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the transfer run. Transfer run names have the form `projects/{project_id}/locations/{location}/transferConfigs/{config_id}/runs/{run_id}`. The name is ignored when creating a transfer run.',
      }),
    ),
    notificationPubsubTopic: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Pub/Sub topic where a notification will be sent after this transfer run finishes. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
        readOnly: true,
      }),
    ),
    params: t.ReadonlyOptional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "Output only. Parameters specific to each data source. For more information see the bq tab in the 'Setting up a data transfer' section for each data source. For example the parameters for Cloud Storage transfers are listed here: https://cloud.google.com/bigquery-transfer/docs/cloud-storage-transfer#bq",
        readOnly: true,
      }),
    ),
    runTime: t.Optional(
      t.String({
        description:
          'For batch transfer runs, specifies the date and time of the data should be ingested.',
      }),
    ),
    schedule: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Describes the schedule of this transfer run if it was created as part of a regular schedule. For batch transfer runs that are scheduled manually, this is empty. NOTE: the system might choose to delay the schedule depending on the current load, so `schedule_time` doesn't always match this.",
        readOnly: true,
      }),
    ),
    scheduleTime: t.Optional(
      t.String({ description: 'Minimum time after which a transfer run can be started.' }),
    ),
    startTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time when transfer run was started. Parameter ignored by server for input requests.',
        readOnly: true,
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        ['TRANSFER_STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'SUCCEEDED', 'FAILED', 'CANCELLED'],
        { description: 'Data transfer run state. Ignored for input requests.', default: undefined },
      ),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Last time the data transfer run state was updated.',
        readOnly: true,
      }),
    ),
    userId: t.Optional(
      t.String({
        description: 'Deprecated. Unique ID of the user on whose behalf transfer is done.',
      }),
    ),
  },
  { description: 'Represents a data transfer run.' },
)

export const ListTransferRunsResponseSchema = t.Object(
  {
    nextPageToken: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListTransferRunsRequest.page_token` to request the next page of list results.',
        readOnly: true,
      }),
    ),
    transferRuns: t.ReadonlyOptional(
      t.Array(TransferRunSchema, {
        description: 'Output only. The stored pipeline transfer runs.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The returned list of pipelines in the project.' },
)

export const ScheduleTransferRunsRequestSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'Required. End time of the range of transfer runs. For example, `"2017-05-30T00:00:00+00:00"`.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Required. Start time of the range of transfer runs. For example, `"2017-05-25T00:00:00+00:00"`.',
      }),
    ),
  },
  { description: 'A request to schedule transfer runs for a time range.' },
)

export const ScheduleTransferRunsResponseSchema = t.Object(
  {
    runs: t.Optional(
      t.Array(TransferRunSchema, { description: 'The transfer runs that were scheduled.' }),
    ),
  },
  { description: 'A response to schedule transfer runs for a time range.' },
)

export const TimeRangeSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'End time of the range of transfer runs. For example, `"2017-05-30T00:00:00+00:00"`. The end_time must not be in the future. Creates transfer runs where run_time is in the range between start_time (inclusive) and end_time (exclusive).',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Start time of the range of transfer runs. For example, `"2017-05-25T00:00:00+00:00"`. The start_time must be strictly less than the end_time. Creates transfer runs where run_time is in the range between start_time (inclusive) and end_time (exclusive).',
      }),
    ),
  },
  {
    description:
      'A specification for a time range, this will request transfer runs with run_time between start_time (inclusive) and end_time (exclusive).',
  },
)

export const StartManualTransferRunsRequestSchema = t.Object(
  {
    requestedRunTime: t.Optional(
      t.String({
        description:
          'Specific run_time for a transfer run to be started. The requested_run_time must not be in the future.',
      }),
    ),
    requestedTimeRange: t.Optional(TimeRangeSchema),
  },
  { description: 'A request to start manual transfer runs.' },
)

export const StartManualTransferRunsResponseSchema = t.Object(
  {
    runs: t.Optional(
      t.Array(TransferRunSchema, { description: 'The transfer runs that were created.' }),
    ),
  },
  { description: 'A response to start manual transfer runs.' },
)
