import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CheckValidCredsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to determine whether the user has valid credentials. This method is used to limit the number of OAuth popups in the user interface. The user id is inferred from the API call context. If the data source has the Google+ authorization type, this method returns false, as it cannot be determined whether the credentials are already valid merely based on the user id.',
  ),
)

export type CheckValidCredsRequest = v.InferOutput<typeof CheckValidCredsRequestSchema>

export const CheckValidCredsResponseSchema = v.pipe(
  v.partial(
    v.object({
      hasValidCreds: v.pipe(
        v.boolean(),
        v.description('If set to `true`, the credentials exist and are valid.'),
      ),
    }),
  ),
  v.description('A response indicating whether the credentials exist and are valid.'),
)

export type CheckValidCredsResponse = v.InferOutput<typeof CheckValidCredsResponseSchema>

type DataSourceParameterType = {
  allowedValues?: string[] | undefined
  deprecated?: boolean | undefined
  description?: string | undefined
  displayName?: string | undefined
  fields?: DataSourceParameterType[] | undefined
  immutable?: boolean | undefined
  maxValue?: number | undefined
  minValue?: number | undefined
  paramId?: string | undefined
  recurse?: boolean | undefined
  repeated?: boolean | undefined
  required?: boolean | undefined
  type?:
    | 'TYPE_UNSPECIFIED'
    | 'STRING'
    | 'INTEGER'
    | 'DOUBLE'
    | 'BOOLEAN'
    | 'RECORD'
    | 'PLUS_PAGE'
    | undefined
  validationDescription?: string | undefined
  validationHelpUrl?: string | undefined
  validationRegex?: string | undefined
}

export const DataSourceParameterSchema: v.GenericSchema<DataSourceParameterType> = v.pipe(
  v.partial(
    v.object({
      allowedValues: v.pipe(
        v.array(v.string()),
        v.description('All possible values for the parameter.'),
      ),
      deprecated: v.pipe(
        v.boolean(),
        v.description(
          'If true, it should not be used in new transfers, and it should not be visible to users.',
        ),
      ),
      description: v.pipe(v.string(), v.description('Parameter description.')),
      displayName: v.pipe(
        v.string(),
        v.description('Parameter display name in the user interface.'),
      ),
      fields: v.pipe(
        v.array(v.lazy(() => DataSourceParameterSchema)),
        v.description('Deprecated. This field has no effect.'),
      ),
      immutable: v.pipe(v.boolean(), v.description('Cannot be changed after initial creation.')),
      maxValue: v.pipe(
        v.number(),
        v.description('For integer and double values specifies maximum allowed value.'),
      ),
      minValue: v.pipe(
        v.number(),
        v.description('For integer and double values specifies minimum allowed value.'),
      ),
      paramId: v.pipe(v.string(), v.description('Parameter identifier.')),
      recurse: v.pipe(v.boolean(), v.description('Deprecated. This field has no effect.')),
      repeated: v.pipe(v.boolean(), v.description('Deprecated. This field has no effect.')),
      required: v.pipe(v.boolean(), v.description('Is parameter required.')),
      type: v.pipe(
        v.picklist([
          'TYPE_UNSPECIFIED',
          'STRING',
          'INTEGER',
          'DOUBLE',
          'BOOLEAN',
          'RECORD',
          'PLUS_PAGE',
        ]),
        v.description('Parameter type.'),
      ),
      validationDescription: v.pipe(
        v.string(),
        v.description(
          'Description of the requirements for this field, in case the user input does not fulfill the regex pattern or min/max values.',
        ),
      ),
      validationHelpUrl: v.pipe(
        v.string(),
        v.description('URL to a help document to further explain the naming requirements.'),
      ),
      validationRegex: v.pipe(
        v.string(),
        v.description('Regular expression which can be used for parameter validation.'),
      ),
    }),
  ),
  v.description('A parameter used to define custom fields in a data source definition.'),
)

export type DataSourceParameter = v.InferOutput<typeof DataSourceParameterSchema>

export const DataSourceSchema = v.pipe(
  v.partial(
    v.object({
      authorizationType: v.pipe(
        v.picklist([
          'AUTHORIZATION_TYPE_UNSPECIFIED',
          'AUTHORIZATION_CODE',
          'GOOGLE_PLUS_AUTHORIZATION_CODE',
          'FIRST_PARTY_OAUTH',
        ]),
        v.description('Indicates the type of authorization.'),
      ),
      clientId: v.pipe(
        v.string(),
        v.description('Data source client id which should be used to receive refresh token.'),
      ),
      dataRefreshType: v.pipe(
        v.picklist(['DATA_REFRESH_TYPE_UNSPECIFIED', 'SLIDING_WINDOW', 'CUSTOM_SLIDING_WINDOW']),
        v.description(
          "Specifies whether the data source supports automatic data refresh for the past few days, and how it's supported. For some data sources, data might not be complete until a few days later, so it's useful to refresh data automatically.",
        ),
      ),
      dataSourceId: v.pipe(v.string(), v.description('Data source id.')),
      defaultDataRefreshWindowDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Default data refresh window on days. Only meaningful when `data_refresh_type` = `SLIDING_WINDOW`.',
        ),
      ),
      defaultSchedule: v.pipe(
        v.string(),
        v.description(
          'Default data transfer schedule. Examples of valid schedules include: `1st,3rd monday of month 15:30`, `every wed,fri of jan,jun 13:15`, and `first sunday of quarter 00:00`.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('User friendly data source description string.'),
      ),
      displayName: v.pipe(v.string(), v.description('User friendly data source name.')),
      helpUrl: v.pipe(v.string(), v.description('Url for the help document for this data source.')),
      manualRunsDisabled: v.pipe(
        v.boolean(),
        v.description('Disables backfilling and manual run scheduling for the data source.'),
      ),
      minimumScheduleInterval: v.pipe(
        v.string(),
        v.description('The minimum interval for scheduler to schedule runs.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. Data source resource name.'),
        v.metadata({ readOnly: true }),
      ),
      parameters: v.pipe(
        v.array(DataSourceParameterSchema),
        v.description('Data source parameters.'),
      ),
      scopes: v.pipe(
        v.array(v.string()),
        v.description(
          'Api auth scopes for which refresh token needs to be obtained. These are scopes needed by a data source to prepare data and ingest them into BigQuery, e.g., https://www.googleapis.com/auth/bigquery',
        ),
      ),
      supportsCustomSchedule: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether the data source supports a user defined schedule, or operates on the default schedule. When set to `true`, user can override default schedule.',
        ),
      ),
      supportsMultipleTransfers: v.pipe(
        v.boolean(),
        v.description('Deprecated. This field has no effect.'),
      ),
      transferType: v.pipe(
        v.picklist(['TRANSFER_TYPE_UNSPECIFIED', 'BATCH', 'STREAMING']),
        v.description('Deprecated. This field has no effect.'),
      ),
      updateDeadlineSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of seconds to wait for an update from the data source before the Data Transfer Service marks the transfer as FAILED.',
        ),
      ),
    }),
  ),
  v.description('Defines the properties and custom parameters for a data source.'),
)

export type DataSource = v.InferOutput<typeof DataSourceSchema>

export const EmailPreferencesSchema = v.pipe(
  v.partial(
    v.object({
      enableFailureEmail: v.pipe(
        v.boolean(),
        v.description('If true, email notifications will be sent on transfer run failures.'),
      ),
    }),
  ),
  v.description('Represents preferences for sending email notifications for transfer run events.'),
)

export type EmailPreferences = v.InferOutput<typeof EmailPreferencesSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const EnrollDataSourcesRequestSchema = v.pipe(
  v.partial(
    v.object({
      dataSourceIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Data sources that are enrolled. It is required to provide at least one data source id.',
        ),
      ),
    }),
  ),
  v.description(
    "A request to enroll a set of data sources so they are visible in the BigQuery UI's `Transfer` tab.",
  ),
)

export type EnrollDataSourcesRequest = v.InferOutput<typeof EnrollDataSourcesRequestSchema>

export const ListDataSourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      dataSources: v.pipe(
        v.array(DataSourceSchema),
        v.description('List of supported data sources and their transfer settings.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListDataSourcesRequest.page_token` to request the next page of list results.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Returns list of supported data sources and their metadata.'),
)

export type ListDataSourcesResponse = v.InferOutput<typeof ListDataSourcesResponseSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description('The canonical id for this location. For example: `"us-east1"`.'),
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
          'Service-specific metadata. For example the available capacity at the given location.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
        ),
      ),
    }),
  ),
  v.description('A resource that represents Google Cloud Platform location.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationSchema),
        v.description('A list of locations that matches the specified filter in the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
    }),
  ),
  v.description('The response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const UserInfoSchema = v.pipe(
  v.partial(v.object({ email: v.pipe(v.string(), v.description('E-mail address of the user.')) })),
  v.description('Information about a user.'),
)

export type UserInfo = v.InferOutput<typeof UserInfoSchema>

export const ScheduleOptionsSchema = v.pipe(
  v.partial(
    v.object({
      disableAutoScheduling: v.pipe(
        v.boolean(),
        v.description(
          'If true, automatic scheduling of data transfer runs for this configuration will be disabled. The runs can be started on ad-hoc basis using StartManualTransferRuns API. When automatic scheduling is disabled, the TransferConfig.schedule field will be ignored.',
        ),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'Defines time to stop scheduling transfer runs. A transfer run cannot be scheduled at or after the end time. The end time can be changed at any moment. The time when a data transfer can be trigerred manually is not limited by this option.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Specifies time to start scheduling transfer runs. The first run will be scheduled at or after the start time according to a recurrence pattern defined in the schedule string. The start time can be changed at any moment. The time when a data transfer can be trigerred manually is not limited by this option.',
        ),
      ),
    }),
  ),
  v.description('Options customizing the data transfer schedule.'),
)

export type ScheduleOptions = v.InferOutput<typeof ScheduleOptionsSchema>

export const TransferConfigSchema = v.pipe(
  v.partial(
    v.object({
      dataRefreshWindowDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of days to look back to automatically refresh the data. For example, if `data_refresh_window_days = 10`, then every day BigQuery reingests data for [today-10, today-1], rather than ingesting data for just [today-1]. Only valid if the data source supports the feature. Set the value to 0 to use the default value.',
        ),
      ),
      dataSourceId: v.pipe(
        v.string(),
        v.description(
          'Data source ID. This cannot be changed once data transfer is created. The full list of available data source IDs can be returned through an API call: https://cloud.google.com/bigquery-transfer/docs/reference/datatransfer/rest/v1/projects.locations.dataSources/list',
        ),
      ),
      datasetRegion: v.pipe(
        v.string(),
        v.description('Output only. Region in which BigQuery dataset is located.'),
        v.metadata({ readOnly: true }),
      ),
      destinationDatasetId: v.pipe(v.string(), v.description('The BigQuery target dataset id.')),
      disabled: v.pipe(
        v.boolean(),
        v.description(
          'Is this config disabled. When set to true, no runs are scheduled for a given transfer.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('User specified display name for the data transfer.'),
      ),
      emailPreferences: v.pipe(
        EmailPreferencesSchema,
        v.description(
          'Email notifications will be sent according to these preferences to the email address of the user who owns this transfer config.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the transfer config. Transfer config names have the form `projects/{project_id}/locations/{region}/transferConfigs/{config_id}`. Where `config_id` is usually a uuid, even though it is not guaranteed or required. The name is ignored when creating a transfer config.',
        ),
      ),
      nextRunTime: v.pipe(
        v.string(),
        v.description('Output only. Next time when data transfer will run.'),
        v.metadata({ readOnly: true }),
      ),
      notificationPubsubTopic: v.pipe(
        v.string(),
        v.description(
          'Pub/Sub topic where notifications will be sent after transfer runs associated with this transfer config finish. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
        ),
      ),
      ownerInfo: v.pipe(
        UserInfoSchema,
        v.description(
          'Output only. Information about the user whose credentials are used to transfer data. Populated only for `transferConfigs.get` requests. In case the user information is not available, this field will not be populated.',
        ),
        v.metadata({ readOnly: true }),
      ),
      params: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          "Parameters specific to each data source. For more information see the bq tab in the 'Setting up a data transfer' section for each data source. For example the parameters for Cloud Storage transfers are listed here: https://cloud.google.com/bigquery-transfer/docs/cloud-storage-transfer#bq",
        ),
      ),
      schedule: v.pipe(
        v.string(),
        v.description(
          'Data transfer schedule. If the data source does not support a custom schedule, this should be empty. If it is empty, the default value for the data source will be used. The specified times are in UTC. Examples of valid format: `1st,3rd monday of month 15:30`, `every wed,fri of jan,jun 13:15`, and `first sunday of quarter 00:00`. See more explanation about the format here: https://cloud.google.com/appengine/docs/flexible/python/scheduling-jobs-with-cron-yaml#the_schedule_format NOTE: The minimum interval time between recurring transfers depends on the data source; refer to the documentation for your data source.',
        ),
      ),
      scheduleOptions: v.pipe(
        ScheduleOptionsSchema,
        v.description('Options customizing the data transfer schedule.'),
      ),
      state: v.pipe(
        v.picklist([
          'TRANSFER_STATE_UNSPECIFIED',
          'PENDING',
          'RUNNING',
          'SUCCEEDED',
          'FAILED',
          'CANCELLED',
        ]),
        v.description('Output only. State of the most recently updated transfer run.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Data transfer modification time. Ignored by server on input.'),
        v.metadata({ readOnly: true }),
      ),
      userId: v.pipe(
        v.string(),
        v.description('Deprecated. Unique ID of the user on whose behalf transfer is done.'),
      ),
    }),
  ),
  v.description(
    'Represents a data transfer configuration. A transfer configuration contains all metadata needed to perform a data transfer. For example, `destination_dataset_id` specifies where data should be stored. When a new transfer configuration is created, the specified `destination_dataset_id` is created when needed and shared with the appropriate data source service account.',
  ),
)

export type TransferConfig = v.InferOutput<typeof TransferConfigSchema>

export const ListTransferConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListTransferConfigsRequest.page_token` to request the next page of list results.',
        ),
        v.metadata({ readOnly: true }),
      ),
      transferConfigs: v.pipe(
        v.array(TransferConfigSchema),
        v.description('Output only. The stored pipeline transfer configurations.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The returned list of pipelines in the project.'),
)

export type ListTransferConfigsResponse = v.InferOutput<typeof ListTransferConfigsResponseSchema>

export const TransferMessageSchema = v.pipe(
  v.partial(
    v.object({
      messageText: v.pipe(v.string(), v.description('Message text.')),
      messageTime: v.pipe(v.string(), v.description('Time when message was logged.')),
      severity: v.pipe(
        v.picklist(['MESSAGE_SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR']),
        v.description('Message severity.'),
      ),
    }),
  ),
  v.description('Represents a user facing message for a particular data transfer run.'),
)

export type TransferMessage = v.InferOutput<typeof TransferMessageSchema>

export const ListTransferLogsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `GetTransferRunLogRequest.page_token` to request the next page of list results.',
        ),
        v.metadata({ readOnly: true }),
      ),
      transferMessages: v.pipe(
        v.array(TransferMessageSchema),
        v.description('Output only. The stored pipeline transfer messages.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The returned list transfer run messages.'),
)

export type ListTransferLogsResponse = v.InferOutput<typeof ListTransferLogsResponseSchema>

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

export const TransferRunSchema = v.pipe(
  v.partial(
    v.object({
      dataSourceId: v.pipe(
        v.string(),
        v.description('Output only. Data source id.'),
        v.metadata({ readOnly: true }),
      ),
      destinationDatasetId: v.pipe(
        v.string(),
        v.description('Output only. The BigQuery target dataset id.'),
        v.metadata({ readOnly: true }),
      ),
      emailPreferences: v.pipe(
        EmailPreferencesSchema,
        v.description(
          'Output only. Email notifications will be sent according to these preferences to the email address of the user who owns the transfer config this run was derived from.',
        ),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Time when transfer run ended. Parameter ignored by server for input requests.',
        ),
        v.metadata({ readOnly: true }),
      ),
      errorStatus: v.pipe(StatusSchema, v.description('Status of the transfer run.')),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the transfer run. Transfer run names have the form `projects/{project_id}/locations/{location}/transferConfigs/{config_id}/runs/{run_id}`. The name is ignored when creating a transfer run.',
        ),
      ),
      notificationPubsubTopic: v.pipe(
        v.string(),
        v.description(
          'Output only. Pub/Sub topic where a notification will be sent after this transfer run finishes. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      params: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          "Output only. Parameters specific to each data source. For more information see the bq tab in the 'Setting up a data transfer' section for each data source. For example the parameters for Cloud Storage transfers are listed here: https://cloud.google.com/bigquery-transfer/docs/cloud-storage-transfer#bq",
        ),
        v.metadata({ readOnly: true }),
      ),
      runTime: v.pipe(
        v.string(),
        v.description(
          'For batch transfer runs, specifies the date and time of the data should be ingested.',
        ),
      ),
      schedule: v.pipe(
        v.string(),
        v.description(
          "Output only. Describes the schedule of this transfer run if it was created as part of a regular schedule. For batch transfer runs that are scheduled manually, this is empty. NOTE: the system might choose to delay the schedule depending on the current load, so `schedule_time` doesn't always match this.",
        ),
        v.metadata({ readOnly: true }),
      ),
      scheduleTime: v.pipe(
        v.string(),
        v.description('Minimum time after which a transfer run can be started.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Time when transfer run was started. Parameter ignored by server for input requests.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'TRANSFER_STATE_UNSPECIFIED',
          'PENDING',
          'RUNNING',
          'SUCCEEDED',
          'FAILED',
          'CANCELLED',
        ]),
        v.description('Data transfer run state. Ignored for input requests.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Last time the data transfer run state was updated.'),
        v.metadata({ readOnly: true }),
      ),
      userId: v.pipe(
        v.string(),
        v.description('Deprecated. Unique ID of the user on whose behalf transfer is done.'),
      ),
    }),
  ),
  v.description('Represents a data transfer run.'),
)

export type TransferRun = v.InferOutput<typeof TransferRunSchema>

export const ListTransferRunsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListTransferRunsRequest.page_token` to request the next page of list results.',
        ),
        v.metadata({ readOnly: true }),
      ),
      transferRuns: v.pipe(
        v.array(TransferRunSchema),
        v.description('Output only. The stored pipeline transfer runs.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The returned list of pipelines in the project.'),
)

export type ListTransferRunsResponse = v.InferOutput<typeof ListTransferRunsResponseSchema>

export const ScheduleTransferRunsRequestSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'Required. End time of the range of transfer runs. For example, `"2017-05-30T00:00:00+00:00"`.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Required. Start time of the range of transfer runs. For example, `"2017-05-25T00:00:00+00:00"`.',
        ),
      ),
    }),
  ),
  v.description('A request to schedule transfer runs for a time range.'),
)

export type ScheduleTransferRunsRequest = v.InferOutput<typeof ScheduleTransferRunsRequestSchema>

export const ScheduleTransferRunsResponseSchema = v.pipe(
  v.partial(
    v.object({
      runs: v.pipe(
        v.array(TransferRunSchema),
        v.description('The transfer runs that were scheduled.'),
      ),
    }),
  ),
  v.description('A response to schedule transfer runs for a time range.'),
)

export type ScheduleTransferRunsResponse = v.InferOutput<typeof ScheduleTransferRunsResponseSchema>

export const TimeRangeSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'End time of the range of transfer runs. For example, `"2017-05-30T00:00:00+00:00"`. The end_time must not be in the future. Creates transfer runs where run_time is in the range between start_time (inclusive) and end_time (exclusive).',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Start time of the range of transfer runs. For example, `"2017-05-25T00:00:00+00:00"`. The start_time must be strictly less than the end_time. Creates transfer runs where run_time is in the range between start_time (inclusive) and end_time (exclusive).',
        ),
      ),
    }),
  ),
  v.description(
    'A specification for a time range, this will request transfer runs with run_time between start_time (inclusive) and end_time (exclusive).',
  ),
)

export type TimeRange = v.InferOutput<typeof TimeRangeSchema>

export const StartManualTransferRunsRequestSchema = v.pipe(
  v.partial(
    v.object({
      requestedRunTime: v.pipe(
        v.string(),
        v.description(
          'Specific run_time for a transfer run to be started. The requested_run_time must not be in the future.',
        ),
      ),
      requestedTimeRange: v.pipe(
        TimeRangeSchema,
        v.description('Time range for the transfer runs that should be started.'),
      ),
    }),
  ),
  v.description('A request to start manual transfer runs.'),
)

export type StartManualTransferRunsRequest = v.InferOutput<
  typeof StartManualTransferRunsRequestSchema
>

export const StartManualTransferRunsResponseSchema = v.pipe(
  v.partial(
    v.object({
      runs: v.pipe(
        v.array(TransferRunSchema),
        v.description('The transfer runs that were created.'),
      ),
    }),
  ),
  v.description('A response to start manual transfer runs.'),
)

export type StartManualTransferRunsResponse = v.InferOutput<
  typeof StartManualTransferRunsResponseSchema
>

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
  response: TransferRunSchema,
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
      authorizationCode: v.string(),
      serviceAccountName: v.string(),
      updateMask: v.string(),
      versionInfo: v.string(),
    }),
  ),
  json: TransferConfigSchema,
  response: TransferConfigSchema,
})

export const getV1NameLocationsHandler = defineHandler({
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
  response: ListLocationsResponseSchema,
})

export const postV1NameCheckValidCredsHandler = defineHandler({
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
  json: CheckValidCredsRequestSchema,
  response: CheckValidCredsResponseSchema,
})

export const postV1NameEnrollDataSourcesHandler = defineHandler({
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
  json: EnrollDataSourcesRequestSchema,
  response: EmptySchema,
})

export const getV1ParentDataSourcesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  response: ListDataSourcesResponseSchema,
})

export const getV1ParentRunsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      runAttempt: v.picklist(['RUN_ATTEMPT_UNSPECIFIED', 'LATEST']),
      states: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'TRANSFER_STATE_UNSPECIFIED',
            'PENDING',
            'RUNNING',
            'SUCCEEDED',
            'FAILED',
            'CANCELLED',
          ]),
        ),
      ),
    }),
  ),
  response: ListTransferRunsResponseSchema,
})

export const getV1ParentTransferConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      dataSourceIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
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
  response: ListTransferConfigsResponseSchema,
})

export const postV1ParentTransferConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      authorizationCode: v.string(),
      serviceAccountName: v.string(),
      versionInfo: v.string(),
    }),
  ),
  json: TransferConfigSchema,
  response: TransferConfigSchema,
})

export const getV1ParentTransferLogsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      messageTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['MESSAGE_SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR'])),
      ),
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
  response: ListTransferLogsResponseSchema,
})

export const postV1ParentScheduleRunsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  json: ScheduleTransferRunsRequestSchema,
  response: ScheduleTransferRunsResponseSchema,
})

export const postV1ParentStartManualRunsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  json: StartManualTransferRunsRequestSchema,
  response: StartManualTransferRunsResponseSchema,
})
