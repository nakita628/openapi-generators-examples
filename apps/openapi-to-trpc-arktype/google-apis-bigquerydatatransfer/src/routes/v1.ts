import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CheckValidCredsResponseSchema,
  EmailPreferencesSchema,
  EmptySchema,
  ListDataSourcesResponseSchema,
  ListLocationsResponseSchema,
  ListTransferConfigsResponseSchema,
  ListTransferLogsResponseSchema,
  ListTransferRunsResponseSchema,
  ScheduleOptionsSchema,
  ScheduleTransferRunsResponseSchema,
  StartManualTransferRunsResponseSchema,
  TimeRangeSchema,
  TransferConfigSchema,
  TransferRunSchema,
  UserInfoSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(TransferRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'authorizationCode?': 'string',
        'serviceAccountName?': 'string',
        'updateMask?': 'string',
        'versionInfo?': 'string',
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
        'displayName?': type('string').describe(
          'User specified display name for the data transfer.',
        ),
        'emailPreferences?': EmailPreferencesSchema.describe(
          'Email notifications will be sent according to these preferences to the email address of the user who owns this transfer config.',
        ),
        'nextRunTime?': type('string').describe(
          'Output only. Next time when data transfer will run.',
        ),
        'notificationPubsubTopic?': type('string').describe(
          'Pub/Sub topic where notifications will be sent after transfer runs associated with this transfer config finish. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
        ),
        'ownerInfo?': UserInfoSchema.describe(
          'Output only. Information about the user whose credentials are used to transfer data. Populated only for `transferConfigs.get` requests. In case the user information is not available, this field will not be populated.',
        ),
        'params?': type({
          '[string]': type('unknown').describe('Properties of the object.'),
        }).describe(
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
      }),
    )
    .output(TransferConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCheckValidCreds: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(CheckValidCredsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameEnrollDataSources: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'dataSourceIds?': type('string[]').describe(
          'Data sources that are enrolled. It is required to provide at least one data source id.',
        ),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDataSources: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListDataSourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRuns: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'runAttempt?': "'RUN_ATTEMPT_UNSPECIFIED' | 'LATEST'",
        'states?': type(
          "'TRANSFER_STATE_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED'",
        ).array(),
      }),
    )
    .output(ListTransferRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentTransferConfigs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'dataSourceIds?': 'string[]',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListTransferConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentTransferConfigs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'authorizationCode?': 'string',
        'serviceAccountName?': 'string',
        'versionInfo?': 'string',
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
        'displayName?': type('string').describe(
          'User specified display name for the data transfer.',
        ),
        'emailPreferences?': EmailPreferencesSchema.describe(
          'Email notifications will be sent according to these preferences to the email address of the user who owns this transfer config.',
        ),
        'name?': type('string').describe(
          'The resource name of the transfer config. Transfer config names have the form `projects/{project_id}/locations/{region}/transferConfigs/{config_id}`. Where `config_id` is usually a uuid, even though it is not guaranteed or required. The name is ignored when creating a transfer config.',
        ),
        'nextRunTime?': type('string').describe(
          'Output only. Next time when data transfer will run.',
        ),
        'notificationPubsubTopic?': type('string').describe(
          'Pub/Sub topic where notifications will be sent after transfer runs associated with this transfer config finish. The format for specifying a pubsub topic is: `projects/{project}/topics/{topic}`',
        ),
        'ownerInfo?': UserInfoSchema.describe(
          'Output only. Information about the user whose credentials are used to transfer data. Populated only for `transferConfigs.get` requests. In case the user information is not available, this field will not be populated.',
        ),
        'params?': type({
          '[string]': type('unknown').describe('Properties of the object.'),
        }).describe(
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
      }),
    )
    .output(TransferConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentTransferLogs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'messageTypes?': type(
          "'MESSAGE_SEVERITY_UNSPECIFIED' | 'INFO' | 'WARNING' | 'ERROR'",
        ).array(),
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListTransferLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentScheduleRuns: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'endTime?': type('string').describe(
          'Required. End time of the range of transfer runs. For example, `"2017-05-30T00:00:00+00:00"`.',
        ),
        'startTime?': type('string').describe(
          'Required. Start time of the range of transfer runs. For example, `"2017-05-25T00:00:00+00:00"`.',
        ),
      }),
    )
    .output(ScheduleTransferRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentStartManualRuns: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'requestedRunTime?': type('string').describe(
          'Specific run_time for a transfer run to be started. The requested_run_time must not be in the future.',
        ),
        'requestedTimeRange?': TimeRangeSchema.describe(
          'Time range for the transfer runs that should be started.',
        ),
      }),
    )
    .output(StartManualTransferRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
