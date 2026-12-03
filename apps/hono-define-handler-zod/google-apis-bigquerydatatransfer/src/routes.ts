import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CheckValidCredsRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to determine whether the user has valid credentials. This method is used to limit the number of OAuth popups in the user interface. The user id is inferred from the API call context. If the data source has the Google+ authorization type, this method returns false, as it cannot be determined whether the credentials are already valid merely based on the user id.',
  })

export type CheckValidCredsRequest = z.infer<typeof CheckValidCredsRequestSchema>

export const CheckValidCredsResponseSchema = z
  .object({
    hasValidCreds: z
      .boolean()
      .meta({ description: 'If set to `true`, the credentials exist and are valid.' })
      .exactOptional(),
  })
  .meta({ description: 'A response indicating whether the credentials exist and are valid.' })

export type CheckValidCredsResponse = z.infer<typeof CheckValidCredsResponseSchema>

type DataSourceParameterType = {
  allowedValues?: string[]
  deprecated?: boolean
  description?: string
  displayName?: string
  fields?: DataSourceParameterType[]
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

export const DataSourceParameterSchema: z.ZodType<DataSourceParameterType> = z
  .object({
    allowedValues: z
      .array(z.string())
      .meta({ description: 'All possible values for the parameter.' })
      .exactOptional(),
    deprecated: z
      .boolean()
      .meta({
        description:
          'If true, it should not be used in new transfers, and it should not be visible to users.',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'Parameter description.' }).exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Parameter display name in the user interface.' })
      .exactOptional(),
    fields: z
      .array(z.lazy(() => DataSourceParameterSchema))
      .meta({ description: 'Deprecated. This field has no effect.' })
      .exactOptional(),
    immutable: z
      .boolean()
      .meta({ description: 'Cannot be changed after initial creation.' })
      .exactOptional(),
    maxValue: z
      .number()
      .meta({ description: 'For integer and double values specifies maximum allowed value.' })
      .exactOptional(),
    minValue: z
      .number()
      .meta({ description: 'For integer and double values specifies minimum allowed value.' })
      .exactOptional(),
    paramId: z.string().meta({ description: 'Parameter identifier.' }).exactOptional(),
    recurse: z
      .boolean()
      .meta({ description: 'Deprecated. This field has no effect.' })
      .exactOptional(),
    repeated: z
      .boolean()
      .meta({ description: 'Deprecated. This field has no effect.' })
      .exactOptional(),
    required: z.boolean().meta({ description: 'Is parameter required.' }).exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'STRING', 'INTEGER', 'DOUBLE', 'BOOLEAN', 'RECORD', 'PLUS_PAGE'])
      .meta({ description: 'Parameter type.' })
      .exactOptional(),
    validationDescription: z
      .string()
      .meta({
        description:
          'Description of the requirements for this field, in case the user input does not fulfill the regex pattern or min/max values.',
      })
      .exactOptional(),
    validationHelpUrl: z
      .string()
      .meta({ description: 'URL to a help document to further explain the naming requirements.' })
      .exactOptional(),
    validationRegex: z
      .string()
      .meta({ description: 'Regular expression which can be used for parameter validation.' })
      .exactOptional(),
  })
  .meta({ description: 'A parameter used to define custom fields in a data source definition.' })

export type DataSourceParameter = z.infer<typeof DataSourceParameterSchema>

export const DataSourceSchema = z
  .object({
    authorizationType: z
      .enum([
        'AUTHORIZATION_TYPE_UNSPECIFIED',
        'AUTHORIZATION_CODE',
        'GOOGLE_PLUS_AUTHORIZATION_CODE',
        'FIRST_PARTY_OAUTH',
      ])
      .meta({ description: 'Indicates the type of authorization.' })
      .exactOptional(),
    clientId: z
      .string()
      .meta({ description: 'Data source client id which should be used to receive refresh token.' })
      .exactOptional(),
    dataRefreshType: z
      .enum(['DATA_REFRESH_TYPE_UNSPECIFIED', 'SLIDING_WINDOW', 'CUSTOM_SLIDING_WINDOW'])
      .meta({
        description:
          "Specifies whether the data source supports automatic data refresh for the past few days, and how it's supported. For some data sources, data might not be complete until a few days later, so it's useful to refresh data automatically.",
      })
      .exactOptional(),
    dataSourceId: z.string().meta({ description: 'Data source id.' }).exactOptional(),
    defaultDataRefreshWindowDays: z
      .int32()
      .meta({
        description:
          'Default data refresh window on days. Only meaningful when `data_refresh_type` = `SLIDING_WINDOW`.',
      })
      .exactOptional(),
    defaultSchedule: z
      .string()
      .meta({
        description:
          'Default data transfer schedule. Examples of valid schedules include: `1st,3rd monday of month 15:30`, `every wed,fri of jan,jun 13:15`, and `first sunday of quarter 00:00`.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'User friendly data source description string.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'User friendly data source name.' })
      .exactOptional(),
    helpUrl: z
      .string()
      .meta({ description: 'Url for the help document for this data source.' })
      .exactOptional(),
    manualRunsDisabled: z
      .boolean()
      .meta({ description: 'Disables backfilling and manual run scheduling for the data source.' })
      .exactOptional(),
    minimumScheduleInterval: z
      .string()
      .meta({ description: 'The minimum interval for scheduler to schedule runs.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. Data source resource name.', readOnly: true })
      .exactOptional(),
    parameters: z
      .array(DataSourceParameterSchema)
      .meta({ description: 'Data source parameters.' })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({
        description:
          'Api auth scopes for which refresh token needs to be obtained. These are scopes needed by a data source to prepare data and ingest them into BigQuery, e.g., https://www.googleapis.com/auth/bigquery',
      })
      .exactOptional(),
    supportsCustomSchedule: z
      .boolean()
      .meta({
        description:
          'Specifies whether the data source supports a user defined schedule, or operates on the default schedule. When set to `true`, user can override default schedule.',
      })
      .exactOptional(),
    supportsMultipleTransfers: z
      .boolean()
      .meta({ description: 'Deprecated. This field has no effect.' })
      .exactOptional(),
    transferType: z
      .enum(['TRANSFER_TYPE_UNSPECIFIED', 'BATCH', 'STREAMING'])
      .meta({ description: 'Deprecated. This field has no effect.' })
      .exactOptional(),
    updateDeadlineSeconds: z
      .int32()
      .meta({
        description:
          'The number of seconds to wait for an update from the data source before the Data Transfer Service marks the transfer as FAILED.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the properties and custom parameters for a data source.' })

export type DataSource = z.infer<typeof DataSourceSchema>

export const EmailPreferencesSchema = z
  .object({
    enableFailureEmail: z
      .boolean()
      .meta({ description: 'If true, email notifications will be sent on transfer run failures.' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents preferences for sending email notifications for transfer run events.',
  })

export type EmailPreferences = z.infer<typeof EmailPreferencesSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const EnrollDataSourcesRequestSchema = z
  .object({
    dataSourceIds: z
      .array(z.string())
      .meta({
        description:
          'Data sources that are enrolled. It is required to provide at least one data source id.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A request to enroll a set of data sources so they are visible in the BigQuery UI's `Transfer` tab.",
  })

export type EnrollDataSourcesRequest = z.infer<typeof EnrollDataSourcesRequestSchema>

export const ListDataSourcesResponseSchema = z
  .object({
    dataSources: z
      .array(DataSourceSchema)
      .meta({ description: 'List of supported data sources and their transfer settings.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListDataSourcesRequest.page_token` to request the next page of list results.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Returns list of supported data sources and their metadata.' })

export type ListDataSourcesResponse = z.infer<typeof ListDataSourcesResponseSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const UserInfoSchema = z
  .object({
    email: z.string().meta({ description: 'E-mail address of the user.' }).exactOptional(),
  })
  .meta({ description: 'Information about a user.' })

export type UserInfo = z.infer<typeof UserInfoSchema>

export const ScheduleOptionsSchema = z
  .object({
    disableAutoScheduling: z
      .boolean()
      .meta({
        description:
          'If true, automatic scheduling of data transfer runs for this configuration will be disabled. The runs can be started on ad-hoc basis using StartManualTransferRuns API. When automatic scheduling is disabled, the TransferConfig.schedule field will be ignored.',
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Defines time to stop scheduling transfer runs. A transfer run cannot be scheduled at or after the end time. The end time can be changed at any moment. The time when a data transfer can be trigerred manually is not limited by this option.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Specifies time to start scheduling transfer runs. The first run will be scheduled at or after the start time according to a recurrence pattern defined in the schedule string. The start time can be changed at any moment. The time when a data transfer can be trigerred manually is not limited by this option.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options customizing the data transfer schedule.' })

export type ScheduleOptions = z.infer<typeof ScheduleOptionsSchema>

export const TransferConfigSchema = z
  .object({
    dataRefreshWindowDays: z
      .int32()
      .meta({
        description:
          'The number of days to look back to automatically refresh the data. For example, if `data_refresh_window_days = 10`, then every day BigQuery reingests data for [today-10, today-1], rather than ingesting data for just [today-1]. Only valid if the data source supports the feature. Set the value to 0 to use the default value.',
      })
      .exactOptional(),
    dataSourceId: z
      .string()
      .meta({
        description:
          'Data source ID. This cannot be changed once data transfer is created. The full list of available data source IDs can be returned through an API call: https://cloud.google.com/bigquery-transfer/docs/reference/datatransfer/rest/v1/projects.locations.dataSources/list',
      })
      .exactOptional(),
    datasetRegion: z
      .string()
      .meta({
        description: 'Output only. Region in which BigQuery dataset is located.',
        readOnly: true,
      })
      .exactOptional(),
    destinationDatasetId: z
      .string()
      .meta({ description: 'The BigQuery target dataset id.' })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({
        description:
          'Is this config disabled. When set to true, no runs are scheduled for a given transfer.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'User specified display name for the data transfer.' })
      .exactOptional(),
    emailPreferences: EmailPreferencesSchema.meta({
      description:
        'Email notifications will be sent according to these preferences to the email address of the user who owns this transfer config.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the transfer config. Transfer config names have the form `projects/{project_id}/locations/{region}/transferConfigs/{config_id}`. Where `config_id` is usually a uuid, even though it is not guaranteed or required. The name is ignored when creating a transfer config.',
      })
      .exactOptional(),
    nextRunTime: z
      .string()
      .meta({ description: 'Output only. Next time when data transfer will run.', readOnly: true })
      .exactOptional(),
    notificationPubsubTopic: z
      .string()
      .meta({
        description:
          'Pub/Sub topic where notifications will be sent after transfer runs associated with this transfer config finish. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
      })
      .exactOptional(),
    ownerInfo: UserInfoSchema.meta({
      description:
        'Output only. Information about the user whose credentials are used to transfer data. Populated only for `transferConfigs.get` requests. In case the user information is not available, this field will not be populated.',
      readOnly: true,
    }).exactOptional(),
    params: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          "Parameters specific to each data source. For more information see the bq tab in the 'Setting up a data transfer' section for each data source. For example the parameters for Cloud Storage transfers are listed here: https://cloud.google.com/bigquery-transfer/docs/cloud-storage-transfer#bq",
      })
      .exactOptional(),
    schedule: z
      .string()
      .meta({
        description:
          'Data transfer schedule. If the data source does not support a custom schedule, this should be empty. If it is empty, the default value for the data source will be used. The specified times are in UTC. Examples of valid format: `1st,3rd monday of month 15:30`, `every wed,fri of jan,jun 13:15`, and `first sunday of quarter 00:00`. See more explanation about the format here: https://cloud.google.com/appengine/docs/flexible/python/scheduling-jobs-with-cron-yaml#the_schedule_format NOTE: The minimum interval time between recurring transfers depends on the data source; refer to the documentation for your data source.',
      })
      .exactOptional(),
    scheduleOptions: ScheduleOptionsSchema.meta({
      description: 'Options customizing the data transfer schedule.',
    }).exactOptional(),
    state: z
      .enum([
        'TRANSFER_STATE_UNSPECIFIED',
        'PENDING',
        'RUNNING',
        'SUCCEEDED',
        'FAILED',
        'CANCELLED',
      ])
      .meta({
        description: 'Output only. State of the most recently updated transfer run.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Data transfer modification time. Ignored by server on input.',
        readOnly: true,
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: 'Deprecated. Unique ID of the user on whose behalf transfer is done.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a data transfer configuration. A transfer configuration contains all metadata needed to perform a data transfer. For example, `destination_dataset_id` specifies where data should be stored. When a new transfer configuration is created, the specified `destination_dataset_id` is created when needed and shared with the appropriate data source service account.',
  })

export type TransferConfig = z.infer<typeof TransferConfigSchema>

export const ListTransferConfigsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListTransferConfigsRequest.page_token` to request the next page of list results.',
        readOnly: true,
      })
      .exactOptional(),
    transferConfigs: z
      .array(TransferConfigSchema)
      .meta({
        description: 'Output only. The stored pipeline transfer configurations.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The returned list of pipelines in the project.' })

export type ListTransferConfigsResponse = z.infer<typeof ListTransferConfigsResponseSchema>

export const TransferMessageSchema = z
  .object({
    messageText: z.string().meta({ description: 'Message text.' }).exactOptional(),
    messageTime: z.string().meta({ description: 'Time when message was logged.' }).exactOptional(),
    severity: z
      .enum(['MESSAGE_SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR'])
      .meta({ description: 'Message severity.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a user facing message for a particular data transfer run.' })

export type TransferMessage = z.infer<typeof TransferMessageSchema>

export const ListTransferLogsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `GetTransferRunLogRequest.page_token` to request the next page of list results.',
        readOnly: true,
      })
      .exactOptional(),
    transferMessages: z
      .array(TransferMessageSchema)
      .meta({ description: 'Output only. The stored pipeline transfer messages.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The returned list transfer run messages.' })

export type ListTransferLogsResponse = z.infer<typeof ListTransferLogsResponseSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const TransferRunSchema = z
  .object({
    dataSourceId: z
      .string()
      .meta({ description: 'Output only. Data source id.', readOnly: true })
      .exactOptional(),
    destinationDatasetId: z
      .string()
      .meta({ description: 'Output only. The BigQuery target dataset id.', readOnly: true })
      .exactOptional(),
    emailPreferences: EmailPreferencesSchema.meta({
      description:
        'Output only. Email notifications will be sent according to these preferences to the email address of the user who owns the transfer config this run was derived from.',
      readOnly: true,
    }).exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Output only. Time when transfer run ended. Parameter ignored by server for input requests.',
        readOnly: true,
      })
      .exactOptional(),
    errorStatus: StatusSchema.meta({ description: 'Status of the transfer run.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the transfer run. Transfer run names have the form `projects/{project_id}/locations/{location}/transferConfigs/{config_id}/runs/{run_id}`. The name is ignored when creating a transfer run.',
      })
      .exactOptional(),
    notificationPubsubTopic: z
      .string()
      .meta({
        description:
          'Output only. Pub/Sub topic where a notification will be sent after this transfer run finishes. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
        readOnly: true,
      })
      .exactOptional(),
    params: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          "Output only. Parameters specific to each data source. For more information see the bq tab in the 'Setting up a data transfer' section for each data source. For example the parameters for Cloud Storage transfers are listed here: https://cloud.google.com/bigquery-transfer/docs/cloud-storage-transfer#bq",
        readOnly: true,
      })
      .exactOptional(),
    runTime: z
      .string()
      .meta({
        description:
          'For batch transfer runs, specifies the date and time of the data should be ingested.',
      })
      .exactOptional(),
    schedule: z
      .string()
      .meta({
        description:
          "Output only. Describes the schedule of this transfer run if it was created as part of a regular schedule. For batch transfer runs that are scheduled manually, this is empty. NOTE: the system might choose to delay the schedule depending on the current load, so `schedule_time` doesn't always match this.",
        readOnly: true,
      })
      .exactOptional(),
    scheduleTime: z
      .string()
      .meta({ description: 'Minimum time after which a transfer run can be started.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Output only. Time when transfer run was started. Parameter ignored by server for input requests.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum([
        'TRANSFER_STATE_UNSPECIFIED',
        'PENDING',
        'RUNNING',
        'SUCCEEDED',
        'FAILED',
        'CANCELLED',
      ])
      .meta({ description: 'Data transfer run state. Ignored for input requests.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Last time the data transfer run state was updated.',
        readOnly: true,
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: 'Deprecated. Unique ID of the user on whose behalf transfer is done.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a data transfer run.' })

export type TransferRun = z.infer<typeof TransferRunSchema>

export const ListTransferRunsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Output only. The next-pagination token. For multiple-page list results, this token can be used as the `ListTransferRunsRequest.page_token` to request the next page of list results.',
        readOnly: true,
      })
      .exactOptional(),
    transferRuns: z
      .array(TransferRunSchema)
      .meta({ description: 'Output only. The stored pipeline transfer runs.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The returned list of pipelines in the project.' })

export type ListTransferRunsResponse = z.infer<typeof ListTransferRunsResponseSchema>

export const ScheduleTransferRunsRequestSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'Required. End time of the range of transfer runs. For example, `"2017-05-30T00:00:00+00:00"`.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Required. Start time of the range of transfer runs. For example, `"2017-05-25T00:00:00+00:00"`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A request to schedule transfer runs for a time range.' })

export type ScheduleTransferRunsRequest = z.infer<typeof ScheduleTransferRunsRequestSchema>

export const ScheduleTransferRunsResponseSchema = z
  .object({
    runs: z
      .array(TransferRunSchema)
      .meta({ description: 'The transfer runs that were scheduled.' })
      .exactOptional(),
  })
  .meta({ description: 'A response to schedule transfer runs for a time range.' })

export type ScheduleTransferRunsResponse = z.infer<typeof ScheduleTransferRunsResponseSchema>

export const TimeRangeSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'End time of the range of transfer runs. For example, `"2017-05-30T00:00:00+00:00"`. The end_time must not be in the future. Creates transfer runs where run_time is in the range between start_time (inclusive) and end_time (exclusive).',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Start time of the range of transfer runs. For example, `"2017-05-25T00:00:00+00:00"`. The start_time must be strictly less than the end_time. Creates transfer runs where run_time is in the range between start_time (inclusive) and end_time (exclusive).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A specification for a time range, this will request transfer runs with run_time between start_time (inclusive) and end_time (exclusive).',
  })

export type TimeRange = z.infer<typeof TimeRangeSchema>

export const StartManualTransferRunsRequestSchema = z
  .object({
    requestedRunTime: z
      .string()
      .meta({
        description:
          'Specific run_time for a transfer run to be started. The requested_run_time must not be in the future.',
      })
      .exactOptional(),
    requestedTimeRange: TimeRangeSchema.meta({
      description: 'Time range for the transfer runs that should be started.',
    }).exactOptional(),
  })
  .meta({ description: 'A request to start manual transfer runs.' })

export type StartManualTransferRunsRequest = z.infer<typeof StartManualTransferRunsRequestSchema>

export const StartManualTransferRunsResponseSchema = z
  .object({
    runs: z
      .array(TransferRunSchema)
      .meta({ description: 'The transfer runs that were created.' })
      .exactOptional(),
  })
  .meta({ description: 'A response to start manual transfer runs.' })

export type StartManualTransferRunsResponse = z.infer<typeof StartManualTransferRunsResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: TransferRunSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    authorizationCode: z.string().exactOptional(),
    serviceAccountName: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
    versionInfo: z.string().exactOptional(),
  }),
  json: TransferConfigSchema,
  response: TransferConfigSchema,
})

export const getV1NameLocationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLocationsResponseSchema,
})

export const postV1NameCheckValidCredsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CheckValidCredsRequestSchema,
  response: CheckValidCredsResponseSchema,
})

export const postV1NameEnrollDataSourcesHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EnrollDataSourcesRequestSchema,
  response: EmptySchema,
})

export const getV1ParentDataSourcesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDataSourcesResponseSchema,
})

export const getV1ParentRunsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    runAttempt: z.enum(['RUN_ATTEMPT_UNSPECIFIED', 'LATEST']).exactOptional(),
    states: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'TRANSFER_STATE_UNSPECIFIED',
            'PENDING',
            'RUNNING',
            'SUCCEEDED',
            'FAILED',
            'CANCELLED',
          ]),
        ),
      )
      .exactOptional(),
  }),
  response: ListTransferRunsResponseSchema,
})

export const getV1ParentTransferConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    dataSourceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListTransferConfigsResponseSchema,
})

export const postV1ParentTransferConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    authorizationCode: z.string().exactOptional(),
    serviceAccountName: z.string().exactOptional(),
    versionInfo: z.string().exactOptional(),
  }),
  json: TransferConfigSchema,
  response: TransferConfigSchema,
})

export const getV1ParentTransferLogsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    messageTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['MESSAGE_SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR'])),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListTransferLogsResponseSchema,
})

export const postV1ParentScheduleRunsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ScheduleTransferRunsRequestSchema,
  response: ScheduleTransferRunsResponseSchema,
})

export const postV1ParentStartManualRunsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: StartManualTransferRunsRequestSchema,
  response: StartManualTransferRunsResponseSchema,
})
