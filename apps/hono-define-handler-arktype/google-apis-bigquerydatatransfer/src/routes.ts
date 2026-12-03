import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const CheckValidCredsRequestSchema = type({}).describe(
  'A request to determine whether the user has valid credentials. This method is used to limit the number of OAuth popups in the user interface. The user id is inferred from the API call context. If the data source has the Google+ authorization type, this method returns false, as it cannot be determined whether the credentials are already valid merely based on the user id.',
)

export type CheckValidCredsRequest = typeof CheckValidCredsRequestSchema.infer

export const CheckValidCredsResponseSchema = type({
  'hasValidCreds?': type('boolean').describe(
    'If set to `true`, the credentials exist and are valid.',
  ),
}).describe('A response indicating whether the credentials exist and are valid.')

export type CheckValidCredsResponse = typeof CheckValidCredsResponseSchema.infer

export const DataSourceParameterSchema = scope({
  DataSourceParameterSchema: [
    {
      'allowedValues?': ['string[]', '@', 'All possible values for the parameter.'],
      'deprecated?': [
        'boolean',
        '@',
        'If true, it should not be used in new transfers, and it should not be visible to users.',
      ],
      'description?': ['string', '@', 'Parameter description.'],
      'displayName?': ['string', '@', 'Parameter display name in the user interface.'],
      'fields?': ['DataSourceParameterSchema[]', '@', 'Deprecated. This field has no effect.'],
      'immutable?': ['boolean', '@', 'Cannot be changed after initial creation.'],
      'maxValue?': [
        'number',
        '@',
        'For integer and double values specifies maximum allowed value.',
      ],
      'minValue?': [
        'number',
        '@',
        'For integer and double values specifies minimum allowed value.',
      ],
      'paramId?': ['string', '@', 'Parameter identifier.'],
      'recurse?': ['boolean', '@', 'Deprecated. This field has no effect.'],
      'repeated?': ['boolean', '@', 'Deprecated. This field has no effect.'],
      'required?': ['boolean', '@', 'Is parameter required.'],
      'type?': [
        "'TYPE_UNSPECIFIED' | 'STRING' | 'INTEGER' | 'DOUBLE' | 'BOOLEAN' | 'RECORD' | 'PLUS_PAGE'",
        '@',
        'Parameter type.',
      ],
      'validationDescription?': [
        'string',
        '@',
        'Description of the requirements for this field, in case the user input does not fulfill the regex pattern or min/max values.',
      ],
      'validationHelpUrl?': [
        'string',
        '@',
        'URL to a help document to further explain the naming requirements.',
      ],
      'validationRegex?': [
        'string',
        '@',
        'Regular expression which can be used for parameter validation.',
      ],
    },
    '@',
    'A parameter used to define custom fields in a data source definition.',
  ],
}).export().DataSourceParameterSchema

export type DataSourceParameter = typeof DataSourceParameterSchema.infer

export const DataSourceSchema = type({
  'authorizationType?': type(
    "'AUTHORIZATION_TYPE_UNSPECIFIED' | 'AUTHORIZATION_CODE' | 'GOOGLE_PLUS_AUTHORIZATION_CODE' | 'FIRST_PARTY_OAUTH'",
  ).describe('Indicates the type of authorization.'),
  'clientId?': type('string').describe(
    'Data source client id which should be used to receive refresh token.',
  ),
  'dataRefreshType?': type(
    "'DATA_REFRESH_TYPE_UNSPECIFIED' | 'SLIDING_WINDOW' | 'CUSTOM_SLIDING_WINDOW'",
  ).describe(
    "Specifies whether the data source supports automatic data refresh for the past few days, and how it's supported. For some data sources, data might not be complete until a few days later, so it's useful to refresh data automatically.",
  ),
  'dataSourceId?': type('string').describe('Data source id.'),
  'defaultDataRefreshWindowDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Default data refresh window on days. Only meaningful when `data_refresh_type` = `SLIDING_WINDOW`.',
  ),
  'defaultSchedule?': type('string').describe(
    'Default data transfer schedule. Examples of valid schedules include: `1st,3rd monday of month 15:30`, `every wed,fri of jan,jun 13:15`, and `first sunday of quarter 00:00`.',
  ),
  'description?': type('string').describe('User friendly data source description string.'),
  'displayName?': type('string').describe('User friendly data source name.'),
  'helpUrl?': type('string').describe('Url for the help document for this data source.'),
  'manualRunsDisabled?': type('boolean').describe(
    'Disables backfilling and manual run scheduling for the data source.',
  ),
  'minimumScheduleInterval?': type('string').describe(
    'The minimum interval for scheduler to schedule runs.',
  ),
  'name?': type('string').describe('Output only. Data source resource name.'),
  'parameters?': type(DataSourceParameterSchema).array().describe('Data source parameters.'),
  'scopes?': type('string[]').describe(
    'Api auth scopes for which refresh token needs to be obtained. These are scopes needed by a data source to prepare data and ingest them into BigQuery, e.g., https://www.googleapis.com/auth/bigquery',
  ),
  'supportsCustomSchedule?': type('boolean').describe(
    'Specifies whether the data source supports a user defined schedule, or operates on the default schedule. When set to `true`, user can override default schedule.',
  ),
  'supportsMultipleTransfers?': type('boolean').describe('Deprecated. This field has no effect.'),
  'transferType?': type("'TRANSFER_TYPE_UNSPECIFIED' | 'BATCH' | 'STREAMING'").describe(
    'Deprecated. This field has no effect.',
  ),
  'updateDeadlineSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of seconds to wait for an update from the data source before the Data Transfer Service marks the transfer as FAILED.',
  ),
}).describe('Defines the properties and custom parameters for a data source.')

export type DataSource = typeof DataSourceSchema.infer

export const EmailPreferencesSchema = type({
  'enableFailureEmail?': type('boolean').describe(
    'If true, email notifications will be sent on transfer run failures.',
  ),
}).describe('Represents preferences for sending email notifications for transfer run events.')

export type EmailPreferences = typeof EmailPreferencesSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const EnrollDataSourcesRequestSchema = type({
  'dataSourceIds?': type('string[]').describe(
    'Data sources that are enrolled. It is required to provide at least one data source id.',
  ),
}).describe(
  "A request to enroll a set of data sources so they are visible in the BigQuery UI's `Transfer` tab.",
)

export type EnrollDataSourcesRequest = typeof EnrollDataSourcesRequestSchema.infer

export const ListDataSourcesResponseSchema = type({
  'dataSources?': type(DataSourceSchema)
    .array()
    .describe('List of supported data sources and their transfer settings.'),
  'nextPageToken?': type('string').describe(
    'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListDataSourcesRequest.page_token` to request the next page of list results.',
  ),
}).describe('Returns list of supported data sources and their metadata.')

export type ListDataSourcesResponse = typeof ListDataSourcesResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
}).describe('A resource that represents Google Cloud Platform location.')

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

export const UserInfoSchema = type({
  'email?': type('string').describe('E-mail address of the user.'),
}).describe('Information about a user.')

export type UserInfo = typeof UserInfoSchema.infer

export const ScheduleOptionsSchema = type({
  'disableAutoScheduling?': type('boolean').describe(
    'If true, automatic scheduling of data transfer runs for this configuration will be disabled. The runs can be started on ad-hoc basis using StartManualTransferRuns API. When automatic scheduling is disabled, the TransferConfig.schedule field will be ignored.',
  ),
  'endTime?': type('string').describe(
    'Defines time to stop scheduling transfer runs. A transfer run cannot be scheduled at or after the end time. The end time can be changed at any moment. The time when a data transfer can be trigerred manually is not limited by this option.',
  ),
  'startTime?': type('string').describe(
    'Specifies time to start scheduling transfer runs. The first run will be scheduled at or after the start time according to a recurrence pattern defined in the schedule string. The start time can be changed at any moment. The time when a data transfer can be trigerred manually is not limited by this option.',
  ),
}).describe('Options customizing the data transfer schedule.')

export type ScheduleOptions = typeof ScheduleOptionsSchema.infer

export const TransferConfigSchema = type({
  'dataRefreshWindowDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of days to look back to automatically refresh the data. For example, if `data_refresh_window_days = 10`, then every day BigQuery reingests data for [today-10, today-1], rather than ingesting data for just [today-1]. Only valid if the data source supports the feature. Set the value to 0 to use the default value.',
  ),
  'dataSourceId?': type('string').describe(
    'Data source ID. This cannot be changed once data transfer is created. The full list of available data source IDs can be returned through an API call: https://cloud.google.com/bigquery-transfer/docs/reference/datatransfer/rest/v1/projects.locations.dataSources/list',
  ),
  'datasetRegion?': type('string').describe(
    'Output only. Region in which BigQuery dataset is located.',
  ),
  'destinationDatasetId?': type('string').describe('The BigQuery target dataset id.'),
  'disabled?': type('boolean').describe(
    'Is this config disabled. When set to true, no runs are scheduled for a given transfer.',
  ),
  'displayName?': type('string').describe('User specified display name for the data transfer.'),
  'emailPreferences?': EmailPreferencesSchema.describe(
    'Email notifications will be sent according to these preferences to the email address of the user who owns this transfer config.',
  ),
  'name?': type('string').describe(
    'The resource name of the transfer config. Transfer config names have the form `projects/{project_id}/locations/{region}/transferConfigs/{config_id}`. Where `config_id` is usually a uuid, even though it is not guaranteed or required. The name is ignored when creating a transfer config.',
  ),
  'nextRunTime?': type('string').describe('Output only. Next time when data transfer will run.'),
  'notificationPubsubTopic?': type('string').describe(
    'Pub/Sub topic where notifications will be sent after transfer runs associated with this transfer config finish. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
  ),
  'ownerInfo?': UserInfoSchema.describe(
    'Output only. Information about the user whose credentials are used to transfer data. Populated only for `transferConfigs.get` requests. In case the user information is not available, this field will not be populated.',
  ),
  'params?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    "Parameters specific to each data source. For more information see the bq tab in the 'Setting up a data transfer' section for each data source. For example the parameters for Cloud Storage transfers are listed here: https://cloud.google.com/bigquery-transfer/docs/cloud-storage-transfer#bq",
  ),
  'schedule?': type('string').describe(
    'Data transfer schedule. If the data source does not support a custom schedule, this should be empty. If it is empty, the default value for the data source will be used. The specified times are in UTC. Examples of valid format: `1st,3rd monday of month 15:30`, `every wed,fri of jan,jun 13:15`, and `first sunday of quarter 00:00`. See more explanation about the format here: https://cloud.google.com/appengine/docs/flexible/python/scheduling-jobs-with-cron-yaml#the_schedule_format NOTE: The minimum interval time between recurring transfers depends on the data source; refer to the documentation for your data source.',
  ),
  'scheduleOptions?': ScheduleOptionsSchema.describe(
    'Options customizing the data transfer schedule.',
  ),
  'state?': type(
    "'TRANSFER_STATE_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED'",
  ).describe('Output only. State of the most recently updated transfer run.'),
  'updateTime?': type('string').describe(
    'Output only. Data transfer modification time. Ignored by server on input.',
  ),
  'userId?': type('string').describe(
    'Deprecated. Unique ID of the user on whose behalf transfer is done.',
  ),
}).describe(
  'Represents a data transfer configuration. A transfer configuration contains all metadata needed to perform a data transfer. For example, `destination_dataset_id` specifies where data should be stored. When a new transfer configuration is created, the specified `destination_dataset_id` is created when needed and shared with the appropriate data source service account.',
)

export type TransferConfig = typeof TransferConfigSchema.infer

export const ListTransferConfigsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListTransferConfigsRequest.page_token` to request the next page of list results.',
  ),
  'transferConfigs?': type(TransferConfigSchema)
    .array()
    .describe('Output only. The stored pipeline transfer configurations.'),
}).describe('The returned list of pipelines in the project.')

export type ListTransferConfigsResponse = typeof ListTransferConfigsResponseSchema.infer

export const TransferMessageSchema = type({
  'messageText?': type('string').describe('Message text.'),
  'messageTime?': type('string').describe('Time when message was logged.'),
  'severity?': type("'MESSAGE_SEVERITY_UNSPECIFIED' | 'INFO' | 'WARNING' | 'ERROR'").describe(
    'Message severity.',
  ),
}).describe('Represents a user facing message for a particular data transfer run.')

export type TransferMessage = typeof TransferMessageSchema.infer

export const ListTransferLogsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `GetTransferRunLogRequest.page_token` to request the next page of list results.',
  ),
  'transferMessages?': type(TransferMessageSchema)
    .array()
    .describe('Output only. The stored pipeline transfer messages.'),
}).describe('The returned list transfer run messages.')

export type ListTransferLogsResponse = typeof ListTransferLogsResponseSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const TransferRunSchema = type({
  'dataSourceId?': type('string').describe('Output only. Data source id.'),
  'destinationDatasetId?': type('string').describe('Output only. The BigQuery target dataset id.'),
  'emailPreferences?': EmailPreferencesSchema.describe(
    'Output only. Email notifications will be sent according to these preferences to the email address of the user who owns the transfer config this run was derived from.',
  ),
  'endTime?': type('string').describe(
    'Output only. Time when transfer run ended. Parameter ignored by server for input requests.',
  ),
  'errorStatus?': StatusSchema.describe('Status of the transfer run.'),
  'name?': type('string').describe(
    'The resource name of the transfer run. Transfer run names have the form `projects/{project_id}/locations/{location}/transferConfigs/{config_id}/runs/{run_id}`. The name is ignored when creating a transfer run.',
  ),
  'notificationPubsubTopic?': type('string').describe(
    'Output only. Pub/Sub topic where a notification will be sent after this transfer run finishes. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
  ),
  'params?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    "Output only. Parameters specific to each data source. For more information see the bq tab in the 'Setting up a data transfer' section for each data source. For example the parameters for Cloud Storage transfers are listed here: https://cloud.google.com/bigquery-transfer/docs/cloud-storage-transfer#bq",
  ),
  'runTime?': type('string').describe(
    'For batch transfer runs, specifies the date and time of the data should be ingested.',
  ),
  'schedule?': type('string').describe(
    "Output only. Describes the schedule of this transfer run if it was created as part of a regular schedule. For batch transfer runs that are scheduled manually, this is empty. NOTE: the system might choose to delay the schedule depending on the current load, so `schedule_time` doesn't always match this.",
  ),
  'scheduleTime?': type('string').describe(
    'Minimum time after which a transfer run can be started.',
  ),
  'startTime?': type('string').describe(
    'Output only. Time when transfer run was started. Parameter ignored by server for input requests.',
  ),
  'state?': type(
    "'TRANSFER_STATE_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED'",
  ).describe('Data transfer run state. Ignored for input requests.'),
  'updateTime?': type('string').describe(
    'Output only. Last time the data transfer run state was updated.',
  ),
  'userId?': type('string').describe(
    'Deprecated. Unique ID of the user on whose behalf transfer is done.',
  ),
}).describe('Represents a data transfer run.')

export type TransferRun = typeof TransferRunSchema.infer

export const ListTransferRunsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListTransferRunsRequest.page_token` to request the next page of list results.',
  ),
  'transferRuns?': type(TransferRunSchema)
    .array()
    .describe('Output only. The stored pipeline transfer runs.'),
}).describe('The returned list of pipelines in the project.')

export type ListTransferRunsResponse = typeof ListTransferRunsResponseSchema.infer

export const ScheduleTransferRunsRequestSchema = type({
  'endTime?': type('string').describe(
    'Required. End time of the range of transfer runs. For example, `"2017-05-30T00:00:00+00:00"`.',
  ),
  'startTime?': type('string').describe(
    'Required. Start time of the range of transfer runs. For example, `"2017-05-25T00:00:00+00:00"`.',
  ),
}).describe('A request to schedule transfer runs for a time range.')

export type ScheduleTransferRunsRequest = typeof ScheduleTransferRunsRequestSchema.infer

export const ScheduleTransferRunsResponseSchema = type({
  'runs?': type(TransferRunSchema).array().describe('The transfer runs that were scheduled.'),
}).describe('A response to schedule transfer runs for a time range.')

export type ScheduleTransferRunsResponse = typeof ScheduleTransferRunsResponseSchema.infer

export const TimeRangeSchema = type({
  'endTime?': type('string').describe(
    'End time of the range of transfer runs. For example, `"2017-05-30T00:00:00+00:00"`. The end_time must not be in the future. Creates transfer runs where run_time is in the range between start_time (inclusive) and end_time (exclusive).',
  ),
  'startTime?': type('string').describe(
    'Start time of the range of transfer runs. For example, `"2017-05-25T00:00:00+00:00"`. The start_time must be strictly less than the end_time. Creates transfer runs where run_time is in the range between start_time (inclusive) and end_time (exclusive).',
  ),
}).describe(
  'A specification for a time range, this will request transfer runs with run_time between start_time (inclusive) and end_time (exclusive).',
)

export type TimeRange = typeof TimeRangeSchema.infer

export const StartManualTransferRunsRequestSchema = type({
  'requestedRunTime?': type('string').describe(
    'Specific run_time for a transfer run to be started. The requested_run_time must not be in the future.',
  ),
  'requestedTimeRange?': TimeRangeSchema.describe(
    'Time range for the transfer runs that should be started.',
  ),
}).describe('A request to start manual transfer runs.')

export type StartManualTransferRunsRequest = typeof StartManualTransferRunsRequestSchema.infer

export const StartManualTransferRunsResponseSchema = type({
  'runs?': type(TransferRunSchema).array().describe('The transfer runs that were created.'),
}).describe('A response to start manual transfer runs.')

export type StartManualTransferRunsResponse = typeof StartManualTransferRunsResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': TransferRunSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'authorizationCode?': 'string',
      'serviceAccountName?': 'string',
      'updateMask?': 'string',
      'versionInfo?': 'string',
    })['~standard'],
  },
  json: { '~standard': TransferConfigSchema['~standard'] },
  response: { '~standard': TransferConfigSchema['~standard'] },
})

export const getV1NameLocationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const postV1NameCheckValidCredsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CheckValidCredsRequestSchema['~standard'] },
  response: { '~standard': CheckValidCredsResponseSchema['~standard'] },
})

export const postV1NameEnrollDataSourcesHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EnrollDataSourcesRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1ParentDataSourcesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDataSourcesResponseSchema['~standard'] },
})

export const getV1ParentRunsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'runAttempt?': "'RUN_ATTEMPT_UNSPECIFIED' | 'LATEST'",
      'states?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'TRANSFER_STATE_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': ListTransferRunsResponseSchema['~standard'] },
})

export const getV1ParentTransferConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'dataSourceIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTransferConfigsResponseSchema['~standard'] },
})

export const postV1ParentTransferConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'authorizationCode?': 'string',
      'serviceAccountName?': 'string',
      'versionInfo?': 'string',
    })['~standard'],
  },
  json: { '~standard': TransferConfigSchema['~standard'] },
  response: { '~standard': TransferConfigSchema['~standard'] },
})

export const getV1ParentTransferLogsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'messageTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'MESSAGE_SEVERITY_UNSPECIFIED' | 'INFO' | 'WARNING' | 'ERROR'").array(),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTransferLogsResponseSchema['~standard'] },
})

export const postV1ParentScheduleRunsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ScheduleTransferRunsRequestSchema['~standard'] },
  response: { '~standard': ScheduleTransferRunsResponseSchema['~standard'] },
})

export const postV1ParentStartManualRunsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': StartManualTransferRunsRequestSchema['~standard'] },
  response: { '~standard': StartManualTransferRunsResponseSchema['~standard'] },
})
