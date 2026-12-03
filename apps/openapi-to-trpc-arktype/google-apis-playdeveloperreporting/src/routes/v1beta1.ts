import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GooglePlayDeveloperReportingV1beta1ListAnomaliesResponseSchema,
  GooglePlayDeveloperReportingV1beta1QueryStuckBackgroundWakelockRateMetricSetResponseSchema,
  GooglePlayDeveloperReportingV1beta1SearchErrorIssuesResponseSchema,
  GooglePlayDeveloperReportingV1beta1SearchErrorReportsResponseSchema,
  GooglePlayDeveloperReportingV1beta1StuckBackgroundWakelockRateMetricSetSchema,
  GooglePlayDeveloperReportingV1beta1TimelineSpecSchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1Name: t.procedure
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
    .output(GooglePlayDeveloperReportingV1beta1StuckBackgroundWakelockRateMetricSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameQuery: t.procedure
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
        'dimensions?': type('string[]').describe(
          "Dimensions to slice the data by. **Supported dimensions:** * `apiLevel` (string): the API level of Android that was running on the user's device. * `versionCode` (int64): version of the app that was running on the user's device. * `deviceModel` (string): unique identifier of the user's device model. * `deviceType` (string): the type (also known as form factor) of the user's device. * `countryCode` (string): the country or region of the user's device based on their IP address, represented as a 2-letter ISO-3166 code (e.g. US for the United States). * `deviceRamBucket` (int64): RAM of the device, in MB, in buckets (3GB, 4GB, etc.). * `deviceSocMake` (string): Make of the device's primary system-on-chip, e.g., Samsung. [Reference](https://developer.android.com/reference/android/os/Build#SOC_MANUFACTURER) * `deviceSocModel` (string): Model of the device's primary system-on-chip, e.g., \"Exynos 2100\". [Reference](https://developer.android.com/reference/android/os/Build#SOC_MODEL) * `deviceCpuMake` (string): Make of the device's CPU, e.g., Qualcomm. * `deviceCpuModel` (string): Model of the device's CPU, e.g., \"Kryo 240\". * `deviceGpuMake` (string): Make of the device's GPU, e.g., ARM. * `deviceGpuModel` (string): Model of the device's GPU, e.g., Mali. * `deviceGpuVersion` (string): Version of the device's GPU, e.g., T750. * `deviceVulkanVersion` (string): Vulkan version of the device, e.g., \"4198400\". * `deviceGlEsVersion` (string): OpenGL ES version of the device, e.g., \"196610\". * `deviceScreenSize` (string): Screen size of the device, e.g., NORMAL, LARGE. * `deviceScreenDpi` (string): Screen density of the device, e.g., mdpi, hdpi.",
        ),
        'filter?': type('string').describe(
          'Filters to apply to data. The filtering expression follows [AIP-160](https://google.aip.dev/160) standard and supports filtering by equality of all breakdown dimensions.',
        ),
        'metrics?': type('string[]').describe(
          'Metrics to aggregate. **Supported metrics:** * `stuckBgWakelockRate` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that had a wakelock held in the background for longer than 1 hour. * `stuckBgWakelockRate7dUserWeighted` (`google.type.Decimal`): Rolling average value of `stuckBgWakelockRate` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `stuckBgWakelockRate28dUserWeighted` (`google.type.Decimal`): Rolling average value of `stuckBgWakelockRate` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `distinctUsers` (`google.type.Decimal`): Count of distinct users in the aggregation period that were used as normalization value for the `stuckBgWakelockRate` metric. A user is counted in this metric if they app was doing any work on the device, i.e., not just active foreground usage but also background work. Care must be taken not to aggregate this count further, as it may result in users being counted multiple times. The value is rounded to the nearest multiple of 10, 100, 1,000 or 1,000,000, depending on the magnitude of the value.',
        ),
        'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Maximum size of the returned data. If unspecified, at most 1000 rows will be returned. The maximum value is 100000; values above 100000 will be coerced to 100000.',
        ),
        'pageToken?': type('string').describe(
          'A page token, received from a previous call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to the request must match the call that provided the page token.',
        ),
        'timelineSpec?': GooglePlayDeveloperReportingV1beta1TimelineSpecSchema.describe(
          'Specification of the timeline aggregation parameters. **Supported aggregation periods:** * DAILY: metrics are aggregated in calendar date intervals. Due to historical constraints, the only supported timezone is `America/Los_Angeles`.',
        ),
        'userCohort?': type(
          "'USER_COHORT_UNSPECIFIED' | 'OS_PUBLIC' | 'OS_BETA' | 'APP_TESTERS'",
        ).describe(
          'User view to select. The output data will correspond to the selected view. **Supported values:** * `OS_PUBLIC` To select data from all publicly released Android versions. This is the default. Supports all the above dimensions. * `APP_TESTERS` To select data from users who have opted in to be testers. Supports all the above dimensions. * `OS_BETA` To select data from beta android versions only, excluding data from released android versions. Only the following dimensions are supported: * `versionCode` (int64): version of the app that was running on the user\'s device. * `osBuild` (string): OS build of the user\'s device, e.g., "T1B2.220916.004".',
        ),
      }),
    )
    .output(
      GooglePlayDeveloperReportingV1beta1QueryStuckBackgroundWakelockRateMetricSetResponseSchema,
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentAnomalies: t.procedure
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
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GooglePlayDeveloperReportingV1beta1ListAnomaliesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentErrorIssuesSearch: t.procedure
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
        'filter?': 'string',
        'interval.endTime.day?': 'number.integer',
        'interval.endTime.hours?': 'number.integer',
        'interval.endTime.minutes?': 'number.integer',
        'interval.endTime.month?': 'number.integer',
        'interval.endTime.nanos?': 'number.integer',
        'interval.endTime.seconds?': 'number.integer',
        'interval.endTime.timeZone.id?': 'string',
        'interval.endTime.timeZone.version?': 'string',
        'interval.endTime.utcOffset?': 'string',
        'interval.endTime.year?': 'number.integer',
        'interval.startTime.day?': 'number.integer',
        'interval.startTime.hours?': 'number.integer',
        'interval.startTime.minutes?': 'number.integer',
        'interval.startTime.month?': 'number.integer',
        'interval.startTime.nanos?': 'number.integer',
        'interval.startTime.seconds?': 'number.integer',
        'interval.startTime.timeZone.id?': 'string',
        'interval.startTime.timeZone.version?': 'string',
        'interval.startTime.utcOffset?': 'string',
        'interval.startTime.year?': 'number.integer',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GooglePlayDeveloperReportingV1beta1SearchErrorIssuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentErrorReportsSearch: t.procedure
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
        'filter?': 'string',
        'interval.endTime.day?': 'number.integer',
        'interval.endTime.hours?': 'number.integer',
        'interval.endTime.minutes?': 'number.integer',
        'interval.endTime.month?': 'number.integer',
        'interval.endTime.nanos?': 'number.integer',
        'interval.endTime.seconds?': 'number.integer',
        'interval.endTime.timeZone.id?': 'string',
        'interval.endTime.timeZone.version?': 'string',
        'interval.endTime.utcOffset?': 'string',
        'interval.endTime.year?': 'number.integer',
        'interval.startTime.day?': 'number.integer',
        'interval.startTime.hours?': 'number.integer',
        'interval.startTime.minutes?': 'number.integer',
        'interval.startTime.month?': 'number.integer',
        'interval.startTime.nanos?': 'number.integer',
        'interval.startTime.seconds?': 'number.integer',
        'interval.startTime.timeZone.id?': 'string',
        'interval.startTime.timeZone.version?': 'string',
        'interval.startTime.utcOffset?': 'string',
        'interval.startTime.year?': 'number.integer',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GooglePlayDeveloperReportingV1beta1SearchErrorReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
