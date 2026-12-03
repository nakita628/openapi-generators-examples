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

export const CheckValidCredsRequestSchema = Type.Object(
  {},
  {
    ref: 'CheckValidCredsRequest',
    description:
      'A request to determine whether the user has valid credentials. This method is used to limit the number of OAuth popups in the user interface. The user id is inferred from the API call context. If the data source has the Google+ authorization type, this method returns false, as it cannot be determined whether the credentials are already valid merely based on the user id.',
  },
)

export type CheckValidCredsRequest = Static<typeof CheckValidCredsRequestSchema>

export const CheckValidCredsResponseSchema = Type.Object(
  {
    hasValidCreds: Type.Optional(
      Type.Boolean({ description: 'If set to `true`, the credentials exist and are valid.' }),
    ),
  },
  {
    ref: 'CheckValidCredsResponse',
    description: 'A response indicating whether the credentials exist and are valid.',
  },
)

export type CheckValidCredsResponse = Static<typeof CheckValidCredsResponseSchema>

export const DataSourceParameterSchema = Type.Cyclic(
  {
    DataSourceParameterSchema: Type.Object(
      {
        allowedValues: Type.Optional(
          Type.Array(Type.String(), { description: 'All possible values for the parameter.' }),
        ),
        deprecated: Type.Optional(
          Type.Boolean({
            description:
              'If true, it should not be used in new transfers, and it should not be visible to users.',
          }),
        ),
        description: Type.Optional(Type.String({ description: 'Parameter description.' })),
        displayName: Type.Optional(
          Type.String({ description: 'Parameter display name in the user interface.' }),
        ),
        fields: Type.Optional(
          Type.Array(Type.Ref('DataSourceParameterSchema'), {
            description: 'Deprecated. This field has no effect.',
          }),
        ),
        immutable: Type.Optional(
          Type.Boolean({ description: 'Cannot be changed after initial creation.' }),
        ),
        maxValue: Type.Optional(
          Type.Number({
            description: 'For integer and double values specifies maximum allowed value.',
          }),
        ),
        minValue: Type.Optional(
          Type.Number({
            description: 'For integer and double values specifies minimum allowed value.',
          }),
        ),
        paramId: Type.Optional(Type.String({ description: 'Parameter identifier.' })),
        recurse: Type.Optional(
          Type.Boolean({ description: 'Deprecated. This field has no effect.' }),
        ),
        repeated: Type.Optional(
          Type.Boolean({ description: 'Deprecated. This field has no effect.' }),
        ),
        required: Type.Optional(Type.Boolean({ description: 'Is parameter required.' })),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('TYPE_UNSPECIFIED'),
              Type.Literal('STRING'),
              Type.Literal('INTEGER'),
              Type.Literal('DOUBLE'),
              Type.Literal('BOOLEAN'),
              Type.Literal('RECORD'),
              Type.Literal('PLUS_PAGE'),
            ],
            { description: 'Parameter type.' },
          ),
        ),
        validationDescription: Type.Optional(
          Type.String({
            description:
              'Description of the requirements for this field, in case the user input does not fulfill the regex pattern or min/max values.',
          }),
        ),
        validationHelpUrl: Type.Optional(
          Type.String({
            description: 'URL to a help document to further explain the naming requirements.',
          }),
        ),
        validationRegex: Type.Optional(
          Type.String({
            description: 'Regular expression which can be used for parameter validation.',
          }),
        ),
      },
      { description: 'A parameter used to define custom fields in a data source definition.' },
    ),
  },
  'DataSourceParameterSchema',
  { ref: 'DataSourceParameter' },
)

export type DataSourceParameter = Static<typeof DataSourceParameterSchema>

export const DataSourceSchema = Type.Object(
  {
    authorizationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTHORIZATION_TYPE_UNSPECIFIED'),
          Type.Literal('AUTHORIZATION_CODE'),
          Type.Literal('GOOGLE_PLUS_AUTHORIZATION_CODE'),
          Type.Literal('FIRST_PARTY_OAUTH'),
        ],
        { description: 'Indicates the type of authorization.' },
      ),
    ),
    clientId: Type.Optional(
      Type.String({
        description: 'Data source client id which should be used to receive refresh token.',
      }),
    ),
    dataRefreshType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_REFRESH_TYPE_UNSPECIFIED'),
          Type.Literal('SLIDING_WINDOW'),
          Type.Literal('CUSTOM_SLIDING_WINDOW'),
        ],
        {
          description:
            "Specifies whether the data source supports automatic data refresh for the past few days, and how it's supported. For some data sources, data might not be complete until a few days later, so it's useful to refresh data automatically.",
        },
      ),
    ),
    dataSourceId: Type.Optional(Type.String({ description: 'Data source id.' })),
    defaultDataRefreshWindowDays: Type.Optional(
      Type.Integer({
        description:
          'Default data refresh window on days. Only meaningful when `data_refresh_type` = `SLIDING_WINDOW`.',
      }),
    ),
    defaultSchedule: Type.Optional(
      Type.String({
        description:
          'Default data transfer schedule. Examples of valid schedules include: `1st,3rd monday of month 15:30`, `every wed,fri of jan,jun 13:15`, and `first sunday of quarter 00:00`.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'User friendly data source description string.' }),
    ),
    displayName: Type.Optional(Type.String({ description: 'User friendly data source name.' })),
    helpUrl: Type.Optional(
      Type.String({ description: 'Url for the help document for this data source.' }),
    ),
    manualRunsDisabled: Type.Optional(
      Type.Boolean({
        description: 'Disables backfilling and manual run scheduling for the data source.',
      }),
    ),
    minimumScheduleInterval: Type.Optional(
      Type.String({ description: 'The minimum interval for scheduler to schedule runs.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. Data source resource name.', readOnly: true }),
    ),
    parameters: Type.Optional(
      Type.Array(DataSourceParameterSchema, { description: 'Data source parameters.' }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Api auth scopes for which refresh token needs to be obtained. These are scopes needed by a data source to prepare data and ingest them into BigQuery, e.g., https://www.googleapis.com/auth/bigquery',
      }),
    ),
    supportsCustomSchedule: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether the data source supports a user defined schedule, or operates on the default schedule. When set to `true`, user can override default schedule.',
      }),
    ),
    supportsMultipleTransfers: Type.Optional(
      Type.Boolean({ description: 'Deprecated. This field has no effect.' }),
    ),
    transferType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSFER_TYPE_UNSPECIFIED'),
          Type.Literal('BATCH'),
          Type.Literal('STREAMING'),
        ],
        { description: 'Deprecated. This field has no effect.' },
      ),
    ),
    updateDeadlineSeconds: Type.Optional(
      Type.Integer({
        description:
          'The number of seconds to wait for an update from the data source before the Data Transfer Service marks the transfer as FAILED.',
      }),
    ),
  },
  {
    ref: 'DataSource',
    description: 'Defines the properties and custom parameters for a data source.',
  },
)

export type DataSource = Static<typeof DataSourceSchema>

export const EmailPreferencesSchema = Type.Object(
  {
    enableFailureEmail: Type.Optional(
      Type.Boolean({
        description: 'If true, email notifications will be sent on transfer run failures.',
      }),
    ),
  },
  {
    ref: 'EmailPreferences',
    description: 'Represents preferences for sending email notifications for transfer run events.',
  },
)

export type EmailPreferences = Static<typeof EmailPreferencesSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const EnrollDataSourcesRequestSchema = Type.Object(
  {
    dataSourceIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Data sources that are enrolled. It is required to provide at least one data source id.',
      }),
    ),
  },
  {
    ref: 'EnrollDataSourcesRequest',
    description:
      "A request to enroll a set of data sources so they are visible in the BigQuery UI's `Transfer` tab.",
  },
)

export type EnrollDataSourcesRequest = Static<typeof EnrollDataSourcesRequestSchema>

export const ListDataSourcesResponseSchema = Type.Object(
  {
    dataSources: Type.Optional(
      Type.Array(DataSourceSchema, {
        description: 'List of supported data sources and their transfer settings.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListDataSourcesRequest.page_token` to request the next page of list results.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ListDataSourcesResponse',
    description: 'Returns list of supported data sources and their metadata.',
  },
)

export type ListDataSourcesResponse = Static<typeof ListDataSourcesResponseSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const UserInfoSchema = Type.Object(
  { email: Type.Optional(Type.String({ description: 'E-mail address of the user.' })) },
  { ref: 'UserInfo', description: 'Information about a user.' },
)

export type UserInfo = Static<typeof UserInfoSchema>

export const ScheduleOptionsSchema = Type.Object(
  {
    disableAutoScheduling: Type.Optional(
      Type.Boolean({
        description:
          'If true, automatic scheduling of data transfer runs for this configuration will be disabled. The runs can be started on ad-hoc basis using StartManualTransferRuns API. When automatic scheduling is disabled, the TransferConfig.schedule field will be ignored.',
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'Defines time to stop scheduling transfer runs. A transfer run cannot be scheduled at or after the end time. The end time can be changed at any moment. The time when a data transfer can be trigerred manually is not limited by this option.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Specifies time to start scheduling transfer runs. The first run will be scheduled at or after the start time according to a recurrence pattern defined in the schedule string. The start time can be changed at any moment. The time when a data transfer can be trigerred manually is not limited by this option.',
      }),
    ),
  },
  { ref: 'ScheduleOptions', description: 'Options customizing the data transfer schedule.' },
)

export type ScheduleOptions = Static<typeof ScheduleOptionsSchema>

export const TransferConfigSchema = Type.Object(
  {
    dataRefreshWindowDays: Type.Optional(
      Type.Integer({
        description:
          'The number of days to look back to automatically refresh the data. For example, if `data_refresh_window_days = 10`, then every day BigQuery reingests data for [today-10, today-1], rather than ingesting data for just [today-1]. Only valid if the data source supports the feature. Set the value to 0 to use the default value.',
      }),
    ),
    dataSourceId: Type.Optional(
      Type.String({
        description:
          'Data source ID. This cannot be changed once data transfer is created. The full list of available data source IDs can be returned through an API call: https://cloud.google.com/bigquery-transfer/docs/reference/datatransfer/rest/v1/projects.locations.dataSources/list',
      }),
    ),
    datasetRegion: Type.Optional(
      Type.String({
        description: 'Output only. Region in which BigQuery dataset is located.',
        readOnly: true,
      }),
    ),
    destinationDatasetId: Type.Optional(
      Type.String({ description: 'The BigQuery target dataset id.' }),
    ),
    disabled: Type.Optional(
      Type.Boolean({
        description:
          'Is this config disabled. When set to true, no runs are scheduled for a given transfer.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'User specified display name for the data transfer.' }),
    ),
    emailPreferences: Type.Optional(EmailPreferencesSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the transfer config. Transfer config names have the form `projects/{project_id}/locations/{region}/transferConfigs/{config_id}`. Where `config_id` is usually a uuid, even though it is not guaranteed or required. The name is ignored when creating a transfer config.',
      }),
    ),
    nextRunTime: Type.Optional(
      Type.String({
        description: 'Output only. Next time when data transfer will run.',
        readOnly: true,
      }),
    ),
    notificationPubsubTopic: Type.Optional(
      Type.String({
        description:
          'Pub/Sub topic where notifications will be sent after transfer runs associated with this transfer config finish. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
      }),
    ),
    ownerInfo: Type.Optional(UserInfoSchema),
    params: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          "Parameters specific to each data source. For more information see the bq tab in the 'Setting up a data transfer' section for each data source. For example the parameters for Cloud Storage transfers are listed here: https://cloud.google.com/bigquery-transfer/docs/cloud-storage-transfer#bq",
      }),
    ),
    schedule: Type.Optional(
      Type.String({
        description:
          'Data transfer schedule. If the data source does not support a custom schedule, this should be empty. If it is empty, the default value for the data source will be used. The specified times are in UTC. Examples of valid format: `1st,3rd monday of month 15:30`, `every wed,fri of jan,jun 13:15`, and `first sunday of quarter 00:00`. See more explanation about the format here: https://cloud.google.com/appengine/docs/flexible/python/scheduling-jobs-with-cron-yaml#the_schedule_format NOTE: The minimum interval time between recurring transfers depends on the data source; refer to the documentation for your data source.',
      }),
    ),
    scheduleOptions: Type.Optional(ScheduleOptionsSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSFER_STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        {
          description: 'Output only. State of the most recently updated transfer run.',
          readOnly: true,
        },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Data transfer modification time. Ignored by server on input.',
        readOnly: true,
      }),
    ),
    userId: Type.Optional(
      Type.String({
        description: 'Deprecated. Unique ID of the user on whose behalf transfer is done.',
      }),
    ),
  },
  {
    ref: 'TransferConfig',
    description:
      'Represents a data transfer configuration. A transfer configuration contains all metadata needed to perform a data transfer. For example, `destination_dataset_id` specifies where data should be stored. When a new transfer configuration is created, the specified `destination_dataset_id` is created when needed and shared with the appropriate data source service account.',
  },
)

export type TransferConfig = Static<typeof TransferConfigSchema>

export const ListTransferConfigsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListTransferConfigsRequest.page_token` to request the next page of list results.',
        readOnly: true,
      }),
    ),
    transferConfigs: Type.Optional(
      Type.Array(TransferConfigSchema, {
        description: 'Output only. The stored pipeline transfer configurations.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ListTransferConfigsResponse',
    description: 'The returned list of pipelines in the project.',
  },
)

export type ListTransferConfigsResponse = Static<typeof ListTransferConfigsResponseSchema>

export const TransferMessageSchema = Type.Object(
  {
    messageText: Type.Optional(Type.String({ description: 'Message text.' })),
    messageTime: Type.Optional(Type.String({ description: 'Time when message was logged.' })),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('MESSAGE_SEVERITY_UNSPECIFIED'),
          Type.Literal('INFO'),
          Type.Literal('WARNING'),
          Type.Literal('ERROR'),
        ],
        { description: 'Message severity.' },
      ),
    ),
  },
  {
    ref: 'TransferMessage',
    description: 'Represents a user facing message for a particular data transfer run.',
  },
)

export type TransferMessage = Static<typeof TransferMessageSchema>

export const ListTransferLogsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `GetTransferRunLogRequest.page_token` to request the next page of list results.',
        readOnly: true,
      }),
    ),
    transferMessages: Type.Optional(
      Type.Array(TransferMessageSchema, {
        description: 'Output only. The stored pipeline transfer messages.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ListTransferLogsResponse', description: 'The returned list transfer run messages.' },
)

export type ListTransferLogsResponse = Static<typeof ListTransferLogsResponseSchema>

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

export const TransferRunSchema = Type.Object(
  {
    dataSourceId: Type.Optional(
      Type.String({ description: 'Output only. Data source id.', readOnly: true }),
    ),
    destinationDatasetId: Type.Optional(
      Type.String({ description: 'Output only. The BigQuery target dataset id.', readOnly: true }),
    ),
    emailPreferences: Type.Optional(EmailPreferencesSchema),
    endTime: Type.Optional(
      Type.String({
        description:
          'Output only. Time when transfer run ended. Parameter ignored by server for input requests.',
        readOnly: true,
      }),
    ),
    errorStatus: Type.Optional(StatusSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the transfer run. Transfer run names have the form `projects/{project_id}/locations/{location}/transferConfigs/{config_id}/runs/{run_id}`. The name is ignored when creating a transfer run.',
      }),
    ),
    notificationPubsubTopic: Type.Optional(
      Type.String({
        description:
          'Output only. Pub/Sub topic where a notification will be sent after this transfer run finishes. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
        readOnly: true,
      }),
    ),
    params: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          "Output only. Parameters specific to each data source. For more information see the bq tab in the 'Setting up a data transfer' section for each data source. For example the parameters for Cloud Storage transfers are listed here: https://cloud.google.com/bigquery-transfer/docs/cloud-storage-transfer#bq",
        readOnly: true,
      }),
    ),
    runTime: Type.Optional(
      Type.String({
        description:
          'For batch transfer runs, specifies the date and time of the data should be ingested.',
      }),
    ),
    schedule: Type.Optional(
      Type.String({
        description:
          "Output only. Describes the schedule of this transfer run if it was created as part of a regular schedule. For batch transfer runs that are scheduled manually, this is empty. NOTE: the system might choose to delay the schedule depending on the current load, so `schedule_time` doesn't always match this.",
        readOnly: true,
      }),
    ),
    scheduleTime: Type.Optional(
      Type.String({ description: 'Minimum time after which a transfer run can be started.' }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Output only. Time when transfer run was started. Parameter ignored by server for input requests.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSFER_STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'Data transfer run state. Ignored for input requests.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Last time the data transfer run state was updated.',
        readOnly: true,
      }),
    ),
    userId: Type.Optional(
      Type.String({
        description: 'Deprecated. Unique ID of the user on whose behalf transfer is done.',
      }),
    ),
  },
  { ref: 'TransferRun', description: 'Represents a data transfer run.' },
)

export type TransferRun = Static<typeof TransferRunSchema>

export const ListTransferRunsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListTransferRunsRequest.page_token` to request the next page of list results.',
        readOnly: true,
      }),
    ),
    transferRuns: Type.Optional(
      Type.Array(TransferRunSchema, {
        description: 'Output only. The stored pipeline transfer runs.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ListTransferRunsResponse',
    description: 'The returned list of pipelines in the project.',
  },
)

export type ListTransferRunsResponse = Static<typeof ListTransferRunsResponseSchema>

export const ScheduleTransferRunsRequestSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'Required. End time of the range of transfer runs. For example, `"2017-05-30T00:00:00+00:00"`.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Required. Start time of the range of transfer runs. For example, `"2017-05-25T00:00:00+00:00"`.',
      }),
    ),
  },
  {
    ref: 'ScheduleTransferRunsRequest',
    description: 'A request to schedule transfer runs for a time range.',
  },
)

export type ScheduleTransferRunsRequest = Static<typeof ScheduleTransferRunsRequestSchema>

export const ScheduleTransferRunsResponseSchema = Type.Object(
  {
    runs: Type.Optional(
      Type.Array(TransferRunSchema, { description: 'The transfer runs that were scheduled.' }),
    ),
  },
  {
    ref: 'ScheduleTransferRunsResponse',
    description: 'A response to schedule transfer runs for a time range.',
  },
)

export type ScheduleTransferRunsResponse = Static<typeof ScheduleTransferRunsResponseSchema>

export const TimeRangeSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'End time of the range of transfer runs. For example, `"2017-05-30T00:00:00+00:00"`. The end_time must not be in the future. Creates transfer runs where run_time is in the range between start_time (inclusive) and end_time (exclusive).',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Start time of the range of transfer runs. For example, `"2017-05-25T00:00:00+00:00"`. The start_time must be strictly less than the end_time. Creates transfer runs where run_time is in the range between start_time (inclusive) and end_time (exclusive).',
      }),
    ),
  },
  {
    ref: 'TimeRange',
    description:
      'A specification for a time range, this will request transfer runs with run_time between start_time (inclusive) and end_time (exclusive).',
  },
)

export type TimeRange = Static<typeof TimeRangeSchema>

export const StartManualTransferRunsRequestSchema = Type.Object(
  {
    requestedRunTime: Type.Optional(
      Type.String({
        description:
          'Specific run_time for a transfer run to be started. The requested_run_time must not be in the future.',
      }),
    ),
    requestedTimeRange: Type.Optional(TimeRangeSchema),
  },
  {
    ref: 'StartManualTransferRunsRequest',
    description: 'A request to start manual transfer runs.',
  },
)

export type StartManualTransferRunsRequest = Static<typeof StartManualTransferRunsRequestSchema>

export const StartManualTransferRunsResponseSchema = Type.Object(
  {
    runs: Type.Optional(
      Type.Array(TransferRunSchema, { description: 'The transfer runs that were created.' }),
    ),
  },
  {
    ref: 'StartManualTransferRunsResponse',
    description: 'A response to start manual transfer runs.',
  },
)

export type StartManualTransferRunsResponse = Static<typeof StartManualTransferRunsResponseSchema>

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
