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

export const GooglePlayDeveloperReportingV1beta1DimensionValueSchema = Type.Object(
  {
    dimension: Type.Optional(Type.String({ description: 'Name of the dimension.' })),
    int64Value: Type.Optional(
      Type.String({ description: 'Actual value, represented as an int64.' }),
    ),
    stringValue: Type.Optional(
      Type.String({ description: 'Actual value, represented as a string.' }),
    ),
    valueLabel: Type.Optional(
      Type.String({
        description:
          "Optional. Human-friendly label for the value, always in English. For example, 'Spain' for the 'ES' country code. Whereas the dimension value is stable, this value label is subject to change. Do not assume that the (value, value_label) relationship is stable. For example, the ISO country code 'MK' changed its name recently to 'North Macedonia'.",
      }),
    ),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1DimensionValue',
    description: 'Represents the value of a single dimension.',
  },
)

export type GooglePlayDeveloperReportingV1beta1DimensionValue = Static<
  typeof GooglePlayDeveloperReportingV1beta1DimensionValueSchema
>

export const GoogleTypeDecimalSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({
        description:
          "The decimal value, as a string. The string representation consists of an optional sign, `+` (`U+002B`) or `-` (`U+002D`), followed by a sequence of zero or more decimal digits (\"the integer\"), optionally followed by a fraction, optionally followed by an exponent. An empty string **should** be interpreted as `0`. The fraction consists of a decimal point followed by zero or more decimal digits. The string must contain at least one digit in either the integer or the fraction. The number formed by the sign, the integer and the fraction is referred to as the significand. The exponent consists of the character `e` (`U+0065`) or `E` (`U+0045`) followed by one or more decimal digits. Services **should** normalize decimal values before storing them by: - Removing an explicitly-provided `+` sign (`+2.5` -> `2.5`). - Replacing a zero-length integer value with `0` (`.5` -> `0.5`). - Coercing the exponent character to upper-case, with explicit sign (`2.5e8` -> `2.5E+8`). - Removing an explicitly-provided zero exponent (`2.5E0` -> `2.5`). Services **may** perform additional normalization based on its own needs and the internal decimal implementation selected, such as shifting the decimal point and exponent value together (example: `2.5E-1` <-> `0.25`). Additionally, services **may** preserve trailing zeroes in the fraction to indicate increased precision, but are not required to do so. Note that only the `.` character is supported to divide the integer and the fraction; `,` **should not** be supported regardless of locale. Additionally, thousand separators **should not** be supported. If a service does support them, values **must** be normalized. The ENBF grammar is: DecimalString = '' | [Sign] Significand [Exponent]; Sign = '+' | '-'; Significand = Digits '.' | [Digits] '.' Digits; Exponent = ('e' | 'E') [Sign] Digits; Digits = { '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' }; Services **should** clearly document the range of supported values, the maximum supported precision (total number of digits), and, if applicable, the scale (number of digits after the decimal point), as well as how it behaves when receiving out-of-bounds values. Services **may** choose to accept values passed as input even when the value has a higher precision or scale than the service supports, and **should** round the value to fit the supported scale. Alternatively, the service **may** error with `400 Bad Request` (`INVALID_ARGUMENT` in gRPC) if precision would be lost. Services **should** error with `400 Bad Request` (`INVALID_ARGUMENT` in gRPC) if the service receives a value outside of the supported range.",
      }),
    ),
  },
  {
    ref: 'GoogleTypeDecimal',
    description:
      "A representation of a decimal value, such as 2.5. Clients may convert values into language-native decimal formats, such as Java's BigDecimal or Python's decimal.Decimal. [BigDecimal]: https://docs.oracle.com/en/java/javase/11/docs/api/java.base/java/math/BigDecimal.html [decimal.Decimal]: https://docs.python.org/3/library/decimal.html",
  },
)

export type GoogleTypeDecimal = Static<typeof GoogleTypeDecimalSchema>

export const GooglePlayDeveloperReportingV1beta1DecimalConfidenceIntervalSchema = Type.Object(
  {
    lowerBound: Type.Optional(GoogleTypeDecimalSchema),
    upperBound: Type.Optional(GoogleTypeDecimalSchema),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1DecimalConfidenceInterval',
    description: 'Represents the confidence interval of a metric.',
  },
)

export type GooglePlayDeveloperReportingV1beta1DecimalConfidenceInterval = Static<
  typeof GooglePlayDeveloperReportingV1beta1DecimalConfidenceIntervalSchema
>

export const GooglePlayDeveloperReportingV1beta1MetricValueSchema = Type.Object(
  {
    decimalValue: Type.Optional(GoogleTypeDecimalSchema),
    decimalValueConfidenceInterval: Type.Optional(
      GooglePlayDeveloperReportingV1beta1DecimalConfidenceIntervalSchema,
    ),
    metric: Type.Optional(Type.String({ description: 'Name of the metric.' })),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1MetricValue',
    description: 'Represents the value of a metric.',
  },
)

export type GooglePlayDeveloperReportingV1beta1MetricValue = Static<
  typeof GooglePlayDeveloperReportingV1beta1MetricValueSchema
>

export const GoogleTypeTimeZoneSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".',
      }),
    ),
  },
  {
    ref: 'GoogleTypeTimeZone',
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  },
)

export type GoogleTypeTimeZone = Static<typeof GoogleTypeTimeZoneSchema>

export const GoogleTypeDateTimeSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
      }),
    ),
    hours: Type.Optional(
      Type.Integer({
        description:
          'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({
        description: 'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
      }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
    timeZone: Type.Optional(GoogleTypeTimeZoneSchema),
    utcOffset: Type.Optional(
      Type.String({
        description:
          'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
      }),
    ),
  },
  {
    ref: 'GoogleTypeDateTime',
    description:
      "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
  },
)

export type GoogleTypeDateTime = Static<typeof GoogleTypeDateTimeSchema>

export const GooglePlayDeveloperReportingV1beta1TimelineSpecSchema = Type.Object(
  {
    aggregationPeriod: Type.Optional(
      Type.Union(
        [
          Type.Literal('AGGREGATION_PERIOD_UNSPECIFIED'),
          Type.Literal('HOURLY'),
          Type.Literal('DAILY'),
        ],
        {
          description:
            'Type of the aggregation period of the datapoints in the timeline. Intervals are identified by the date and time at the start of the interval.',
        },
      ),
    ),
    endTime: Type.Optional(GoogleTypeDateTimeSchema),
    startTime: Type.Optional(GoogleTypeDateTimeSchema),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1TimelineSpec',
    description:
      "Specification of the time-related aggregation parameters of a timeline. Timelines have an aggregation period (`DAILY`, `HOURLY`, etc) which defines how events are aggregated in metrics. The points in a timeline are defined by the starting DateTime of the aggregation period. The duration is implicit in the AggregationPeriod. Hourly aggregation periods, when supported by a metric set, are always specified in UTC to avoid ambiguities around daylight saving time transitions, where an hour is skipped when adopting DST, and repeated when abandoning DST. For example, the timestamp '2021-11-07 01:00:00 America/Los_Angeles' is ambiguous since it can correspond to '2021-11-07 08:00:00 UTC' or '2021-11-07 09:00:00 UTC'. Daily aggregation periods require specifying a timezone which will determine the precise instants of the start and the end of the day. Not all metric sets support all timezones, so make sure to check which timezones are supported by the metric set you want to query.",
  },
)

export type GooglePlayDeveloperReportingV1beta1TimelineSpec = Static<
  typeof GooglePlayDeveloperReportingV1beta1TimelineSpecSchema
>

export const GooglePlayDeveloperReportingV1beta1AnomalySchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Array(GooglePlayDeveloperReportingV1beta1DimensionValueSchema, {
        description: 'Combination of dimensions in which the anomaly was detected.',
      }),
    ),
    metric: Type.Optional(GooglePlayDeveloperReportingV1beta1MetricValueSchema),
    metricSet: Type.Optional(
      Type.String({ description: 'Metric set resource where the anomaly was detected.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the anomaly. Format: apps/{app}/anomalies/{anomaly}' }),
    ),
    timelineSpec: Type.Optional(GooglePlayDeveloperReportingV1beta1TimelineSpecSchema),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1Anomaly',
    description:
      "Represents an anomaly detected in a dataset. Our anomaly detection systems flag datapoints in a time series that fall outside of and expected range derived from historical data. Although those expected ranges have an upper and a lower bound, we only flag anomalies when the data has become unexpectedly _worse_, which usually corresponds to the case where the metric crosses the upper bound. Multiple contiguous datapoints in a timeline outside of the expected range will be grouped into a single anomaly. Therefore, an anomaly represents effectively a segment of a metric's timeline. The information stored in the `timeline_spec`, `dimensions` and `metric` can be used to fetch a full timeline with extended ragne for context. **Required permissions**: to access this resource, the calling user needs the _View app information (read-only)_ permission for the app.",
  },
)

export type GooglePlayDeveloperReportingV1beta1Anomaly = Static<
  typeof GooglePlayDeveloperReportingV1beta1AnomalySchema
>

export const GooglePlayDeveloperReportingV1beta1FreshnessInfoFreshnessSchema = Type.Object(
  {
    aggregationPeriod: Type.Optional(
      Type.Union(
        [
          Type.Literal('AGGREGATION_PERIOD_UNSPECIFIED'),
          Type.Literal('HOURLY'),
          Type.Literal('DAILY'),
        ],
        { description: 'Aggregation period for which data is available.' },
      ),
    ),
    latestEndTime: Type.Optional(GoogleTypeDateTimeSchema),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1FreshnessInfoFreshness',
    description: 'Information about data freshness for a single aggregation period.',
  },
)

export type GooglePlayDeveloperReportingV1beta1FreshnessInfoFreshness = Static<
  typeof GooglePlayDeveloperReportingV1beta1FreshnessInfoFreshnessSchema
>

export const GooglePlayDeveloperReportingV1beta1FreshnessInfoSchema = Type.Object(
  {
    freshnesses: Type.Optional(
      Type.Array(GooglePlayDeveloperReportingV1beta1FreshnessInfoFreshnessSchema, {
        description:
          'Information about data freshness for every supported aggregation period. This field has set semantics, keyed by the `aggregation_period` field.',
      }),
    ),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1FreshnessInfo',
    description:
      'Represents the latest available time that can be requested in a TimelineSpec. Different aggregation periods have different freshness. For example, `DAILY` aggregation may lag behind `HOURLY` in cases where such aggregation is computed only once at the end of the day.',
  },
)

export type GooglePlayDeveloperReportingV1beta1FreshnessInfo = Static<
  typeof GooglePlayDeveloperReportingV1beta1FreshnessInfoSchema
>

export const GooglePlayDeveloperReportingV1beta1AnrRateMetricSetSchema = Type.Object(
  {
    freshnessInfo: Type.Optional(GooglePlayDeveloperReportingV1beta1FreshnessInfoSchema),
    name: Type.Optional(
      Type.String({ description: 'The resource name. Format: apps/{app}/anrRateMetricSet' }),
    ),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1AnrRateMetricSet',
    description:
      "Singleton resource representing the set of ANR (Application not responding) metrics. This metric set contains ANRs data combined with usage data to produce a normalized metric independent of user counts. **Supported aggregation periods:** * DAILY: metrics are aggregated in calendar date intervals. Due to historical constraints, the only supported timezone is `America/Los_Angeles`. **Supported metrics:** * `anrRate` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that experienced at least one ANR. * `anrRate7dUserWeighted` (`google.type.Decimal`): Rolling average value of `anrRate` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `anrRate28dUserWeighted` (`google.type.Decimal`): Rolling average value of `anrRate` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `userPerceivedAnrRate` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that experienced at least one user-perceived ANR. User-perceived ANRs are currently those of 'Input dispatching' type. * `userPerceivedAnrRate7dUserWeighted` (`google.type.Decimal`): Rolling average value of `userPerceivedAnrRate` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `userPerceivedAnrRate28dUserWeighted` (`google.type.Decimal`): Rolling average value of `userPerceivedAnrRate` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `distinctUsers` (`google.type.Decimal`): Count of distinct users in the aggregation period that were used as normalization value for the `anrRate` and `userPerceivedAnrRate` metrics. A user is counted in this metric if they used the app in the foreground during the aggregation period. Care must be taken not to aggregate this count further, as it may result in users being counted multiple times. The value is rounded to the nearest multiple of 10, 100, 1,000 or 1,000,000, depending on the magnitude of the value. **Supported dimensions:** * `apiLevel` (string): the API level of Android that was running on the user's device. * `versionCode` (int64): version of the app that was running on the user's device. * `deviceModel` (string): unique identifier of the user's device model. * `deviceType` (string): the type (also known as form factor) of the user's device. * `countryCode` (string): the country or region of the user's device based on their IP address, represented as a 2-letter ISO-3166 code (e.g. US for the United States). * `deviceRamBucket` (int64): RAM of the device, in MB, in buckets (3GB, 4GB, etc.). * `deviceSocMake` (string): Make of the device's primary system-on-chip, e.g., Samsung. [Reference](https://developer.android.com/reference/android/os/Build#SOC_MANUFACTURER) * `deviceSocModel` (string): Model of the device's primary system-on-chip, e.g., \"Exynos 2100\". [Reference](https://developer.android.com/reference/android/os/Build#SOC_MODEL) * `deviceCpuMake` (string): Make of the device's CPU, e.g., Qualcomm. * `deviceCpuModel` (string): Model of the device's CPU, e.g., \"Kryo 240\". * `deviceGpuMake` (string): Make of the device's GPU, e.g., ARM. * `deviceGpuModel` (string): Model of the device's GPU, e.g., Mali. * `deviceGpuVersion` (string): Version of the device's GPU, e.g., T750. * `deviceVulkanVersion` (string): Vulkan version of the device, e.g., \"4198400\". * `deviceGlEsVersion` (string): OpenGL ES version of the device, e.g., \"196610\". * `deviceScreenSize` (string): Screen size of the device, e.g., NORMAL, LARGE. * `deviceScreenDpi` (string): Screen density of the device, e.g., mdpi, hdpi. **Required permissions**: to access this resource, the calling user needs the _View app information (read-only)_ permission for the app. **Related metric sets:** * vitals.errors contains unnormalized version (absolute counts) of crashes. * vitals.errors contains normalized metrics about crashes, another stability metric.",
  },
)

export type GooglePlayDeveloperReportingV1beta1AnrRateMetricSet = Static<
  typeof GooglePlayDeveloperReportingV1beta1AnrRateMetricSetSchema
>

export const GooglePlayDeveloperReportingV1beta1CrashRateMetricSetSchema = Type.Object(
  {
    freshnessInfo: Type.Optional(GooglePlayDeveloperReportingV1beta1FreshnessInfoSchema),
    name: Type.Optional(
      Type.String({ description: 'The resource name. Format: apps/{app}/crashRateMetricSet' }),
    ),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1CrashRateMetricSet',
    description:
      "Singleton resource representing the set of crashrate metrics. This metric set contains crashes data combined with usage data to produce a normalized metric independent of user counts. **Supported aggregation periods:** * DAILY: metrics are aggregated in calendar date intervals. Due to historical constraints, the only supported timezone is `America/Los_Angeles`. **Supported metrics:** * `crashRate` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that experienced at least one crash. * `crashRate7dUserWeighted` (`google.type.Decimal`): Rolling average value of `crashRate` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `crashRate28dUserWeighted` (`google.type.Decimal`): Rolling average value of `crashRate` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `userPerceivedCrashRate` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that experienced at least one crash while they were actively using your app (a user-perceived crash). An app is considered to be in active use if it is displaying any activity or executing any foreground service. * `userPerceivedCrashRate7dUserWeighted` (`google.type.Decimal`): Rolling average value of `userPerceivedCrashRate` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `userPerceivedCrashRate28dUserWeighted` (`google.type.Decimal`): Rolling average value of `userPerceivedCrashRate` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `distinctUsers` (`google.type.Decimal`): Count of distinct users in the aggregation period that were used as normalization value for the `crashRate` and `userPerceivedCrashRate` metrics. A user is counted in this metric if they used the app actively during the aggregation period. An app is considered to be in active use if it is displaying any activity or executing any foreground service. Care must be taken not to aggregate this count further, as it may result in users being counted multiple times. The value is rounded to the nearest multiple of 10, 100, 1,000 or 1,000,000, depending on the magnitude of the value. **Supported dimensions:** * `apiLevel` (string): the API level of Android that was running on the user's device. * `versionCode` (int64): version of the app that was running on the user's device. * `deviceModel` (string): unique identifier of the user's device model. * `deviceType` (string): the type (also known as form factor) of the user's device. * `countryCode` (string): the country or region of the user's device based on their IP address, represented as a 2-letter ISO-3166 code (e.g. US for the United States). * `deviceRamBucket` (int64): RAM of the device, in MB, in buckets (3GB, 4GB, etc.). * `deviceSocMake` (string): Make of the device's primary system-on-chip, e.g., Samsung. [Reference](https://developer.android.com/reference/android/os/Build#SOC_MANUFACTURER) * `deviceSocModel` (string): Model of the device's primary system-on-chip, e.g., \"Exynos 2100\". [Reference](https://developer.android.com/reference/android/os/Build#SOC_MODEL) * `deviceCpuMake` (string): Make of the device's CPU, e.g., Qualcomm. * `deviceCpuModel` (string): Model of the device's CPU, e.g., \"Kryo 240\". * `deviceGpuMake` (string): Make of the device's GPU, e.g., ARM. * `deviceGpuModel` (string): Model of the device's GPU, e.g., Mali. * `deviceGpuVersion` (string): Version of the device's GPU, e.g., T750. * `deviceVulkanVersion` (string): Vulkan version of the device, e.g., \"4198400\". * `deviceGlEsVersion` (string): OpenGL ES version of the device, e.g., \"196610\". * `deviceScreenSize` (string): Screen size of the device, e.g., NORMAL, LARGE. * `deviceScreenDpi` (string): Screen density of the device, e.g., mdpi, hdpi. **Required permissions**: to access this resource, the calling user needs the _View app information (read-only)_ permission for the app. **Related metric sets:** * vitals.errors contains unnormalized version (absolute counts) of crashes. * vitals.errors contains normalized metrics about ANRs, another stability metric.",
  },
)

export type GooglePlayDeveloperReportingV1beta1CrashRateMetricSet = Static<
  typeof GooglePlayDeveloperReportingV1beta1CrashRateMetricSetSchema
>

export const GooglePlayDeveloperReportingV1beta1ErrorCountMetricSetSchema = Type.Object(
  {
    freshnessInfo: Type.Optional(GooglePlayDeveloperReportingV1beta1FreshnessInfoSchema),
    name: Type.Optional(
      Type.String({ description: 'The resource name. Format: apps/{app}/errorCountMetricSet' }),
    ),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1ErrorCountMetricSet',
    description:
      "Singleton resource representing the set of error report metrics. This metric set contains un-normalized error report counts. **Supported aggregation periods:** * DAILY: metrics are aggregated in calendar date intervals. The default and only supported timezone is `America/Los_Angeles`. **Supported metrics:** * `errorReportCount` (`google.type.Decimal`): Absolute count of individual error reports that have been received for an app. * `distinctUsers` (`google.type.Decimal`): Count of distinct users for which reports have been received. Care must be taken not to aggregate this count further, as it may result in users being counted multiple times. This value is not rounded, however it may be an approximation. **Required dimension:** This dimension must be always specified in all requests in the `dimensions` field in query requests. * `reportType` (string): the type of error. The value should correspond to one of the possible values in ErrorType. **Supported dimensions:** * `apiLevel` (string): the API level of Android that was running on the user's device. * `versionCode` (int64): version of the app that was running on the user's device. * `deviceModel` (string): unique identifier of the user's device model. * `deviceType` (string): identifier of the device's form factor, e.g., PHONE. * `issueId` (string): the id an error was assigned to. The value should correspond to the `{issue}` component of the issue name. * `deviceRamBucket` (int64): RAM of the device, in MB, in buckets (3GB, 4GB, etc.). * `deviceSocMake` (string): Make of the device's primary system-on-chip, e.g., Samsung. [Reference](https://developer.android.com/reference/android/os/Build#SOC_MANUFACTURER) * `deviceSocModel` (string): Model of the device's primary system-on-chip, e.g., \"Exynos 2100\". [Reference](https://developer.android.com/reference/android/os/Build#SOC_MODEL) * `deviceCpuMake` (string): Make of the device's CPU, e.g., Qualcomm. * `deviceCpuModel` (string): Model of the device's CPU, e.g., \"Kryo 240\". * `deviceGpuMake` (string): Make of the device's GPU, e.g., ARM. * `deviceGpuModel` (string): Model of the device's GPU, e.g., Mali. * `deviceGpuVersion` (string): Version of the device's GPU, e.g., T750. * `deviceVulkanVersion` (string): Vulkan version of the device, e.g., \"4198400\". * `deviceGlEsVersion` (string): OpenGL ES version of the device, e.g., \"196610\". * `deviceScreenSize` (string): Screen size of the device, e.g., NORMAL, LARGE. * `deviceScreenDpi` (string): Screen density of the device, e.g., mdpi, hdpi. **Required permissions**: to access this resource, the calling user needs the _View app information (read-only)_ permission for the app. **Related metric sets:** * vitals.errors.counts contains normalized metrics about Crashes, another stability metric. * vitals.errors.counts contains normalized metrics about ANRs, another stability metric.",
  },
)

export type GooglePlayDeveloperReportingV1beta1ErrorCountMetricSet = Static<
  typeof GooglePlayDeveloperReportingV1beta1ErrorCountMetricSetSchema
>

export const GooglePlayDeveloperReportingV1beta1ErrorIssueSchema = Type.Object(
  {
    cause: Type.Optional(
      Type.String({
        description:
          "Cause of the issue. Depending on the type this can be either: * APPLICATION_NOT_RESPONDING: the type of ANR that occurred, e.g., 'Input dispatching timed out'. * CRASH: for Java unhandled exception errors, the type of the innermost exception that was thrown, e.g., IllegalArgumentException. For signals in native code, the signal that was raised, e.g. SIGSEGV.",
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Location where the issue happened. Depending on the type this can be either: * APPLICATION_NOT_RESPONDING: the name of the activity or service that stopped responding. * CRASH: the likely method name that caused the error.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The resource name of the issue. Format: apps/{app}/errorIssues/{issue}',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ERROR_TYPE_UNSPECIFIED'),
          Type.Literal('APPLICATION_NOT_RESPONDING'),
          Type.Literal('CRASH'),
        ],
        { description: 'Type of the errors grouped in this issue.' },
      ),
    ),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1ErrorIssue',
    description:
      'A group of related ErrorReports received for an app. Similar error reports are grouped together into issues with a likely identical root cause. **Please note:** this resource is currently in Alpha. There could be changes to the issue grouping that would result in similar but more recent error reports being assigned to different issues. This could also cause some issues disappearing entirely and being replaced by new ones. **Required permissions**: to access this resource, the calling user needs the _View app information (read-only)_ permission for the app.',
  },
)

export type GooglePlayDeveloperReportingV1beta1ErrorIssue = Static<
  typeof GooglePlayDeveloperReportingV1beta1ErrorIssueSchema
>

export const GooglePlayDeveloperReportingV1beta1ErrorReportSchema = Type.Object(
  {
    issue: Type.Optional(
      Type.String({
        description:
          'The issue this report was associated with. **Please note:** this resource is currently in Alpha. There could be changes to the issue grouping that would result in similar but more recent error reports being assigned to a different issue.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The resource name of the report. Format: apps/{app}/errorReports/{report}',
      }),
    ),
    reportText: Type.Optional(
      Type.String({
        description:
          "Textual representation of the error report. These textual reports are produced by the platform. The reports are then sanitized and filtered to remove any potentially sensitive information. Although their format is fairly stable, they are not entirely meant for machine consumption and we cannot guarantee that there won't be subtle changes to the formatting that may break systems trying to parse information out of the reports.",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ERROR_TYPE_UNSPECIFIED'),
          Type.Literal('APPLICATION_NOT_RESPONDING'),
          Type.Literal('CRASH'),
        ],
        { description: 'Type of the error for which this report was generated.' },
      ),
    ),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1ErrorReport',
    description:
      'An error report received for an app. There reports are produced by the Android platform code when a (potentially fatal) error condition is detected. Identical reports from many users will be deduplicated and coalesced into a single ErrorReport. **Required permissions**: to access this resource, the calling user needs the _View app information (read-only)_ permission for the app.',
  },
)

export type GooglePlayDeveloperReportingV1beta1ErrorReport = Static<
  typeof GooglePlayDeveloperReportingV1beta1ErrorReportSchema
>

export const GooglePlayDeveloperReportingV1beta1ExcessiveWakeupRateMetricSetSchema = Type.Object(
  {
    freshnessInfo: Type.Optional(GooglePlayDeveloperReportingV1beta1FreshnessInfoSchema),
    name: Type.Optional(
      Type.String({
        description: 'The resource name. Format: apps/{app}/excessiveWakeupRateMetricSet',
      }),
    ),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1ExcessiveWakeupRateMetricSet',
    description:
      "Singleton resource representing the set of Excessive Weakeups metrics. This metric set contains AlarmManager wakeup counts data combined with process state data to produce a normalized metric independent of user counts. **Supported aggregation periods:** * DAILY: metrics are aggregated in calendar date intervals. Due to historical constraints, the only supported timezone is `America/Los_Angeles`. **Supported metrics:** * `excessiveWakeupRate` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that had more than 10 wakeups per hour. * `excessiveWakeupRate7dUserWeighted` (`google.type.Decimal`): Rolling average value of `excessiveWakeupRate` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `excessiveWakeupRate28dUserWeighted` (`google.type.Decimal`): Rolling average value of `excessiveWakeupRate` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `distinctUsers` (`google.type.Decimal`): Count of distinct users in the aggregation period that were used as normalization value for the `excessiveWakeupRate` metric. A user is counted in this metric if they app was doing any work on the device, i.e., not just active foreground usage but also background work. Care must be taken not to aggregate this count further, as it may result in users being counted multiple times. The value is rounded to the nearest multiple of 10, 100, 1,000 or 1,000,000, depending on the magnitude of the value. **Supported dimensions:** * `apiLevel` (string): the API level of Android that was running on the user's device. * `versionCode` (int64): version of the app that was running on the user's device. * `deviceModel` (string): unique identifier of the user's device model. * `deviceType` (string): the type (also known as form factor) of the user's device. * `countryCode` (string): the country or region of the user's device based on their IP address, represented as a 2-letter ISO-3166 code (e.g. US for the United States). * `deviceRamBucket` (int64): RAM of the device, in MB, in buckets (3GB, 4GB, etc.). * `deviceSocMake` (string): Make of the device's primary system-on-chip, e.g., Samsung. [Reference](https://developer.android.com/reference/android/os/Build#SOC_MANUFACTURER) * `deviceSocModel` (string): Model of the device's primary system-on-chip, e.g., \"Exynos 2100\". [Reference](https://developer.android.com/reference/android/os/Build#SOC_MODEL) * `deviceCpuMake` (string): Make of the device's CPU, e.g., Qualcomm. * `deviceCpuModel` (string): Model of the device's CPU, e.g., \"Kryo 240\". * `deviceGpuMake` (string): Make of the device's GPU, e.g., ARM. * `deviceGpuModel` (string): Model of the device's GPU, e.g., Mali. * `deviceGpuVersion` (string): Version of the device's GPU, e.g., T750. * `deviceVulkanVersion` (string): Vulkan version of the device, e.g., \"4198400\". * `deviceGlEsVersion` (string): OpenGL ES version of the device, e.g., \"196610\". * `deviceScreenSize` (string): Screen size of the device, e.g., NORMAL, LARGE. * `deviceScreenDpi` (string): Screen density of the device, e.g., mdpi, hdpi. **Required permissions**: to access this resource, the calling user needs the _View app information (read-only)_ permission for the app.",
  },
)

export type GooglePlayDeveloperReportingV1beta1ExcessiveWakeupRateMetricSet = Static<
  typeof GooglePlayDeveloperReportingV1beta1ExcessiveWakeupRateMetricSetSchema
>

export const GooglePlayDeveloperReportingV1beta1ListAnomaliesResponseSchema = Type.Object(
  {
    anomalies: Type.Optional(
      Type.Array(GooglePlayDeveloperReportingV1beta1AnomalySchema, {
        description: 'Anomalies that were found.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token to fetch the next page of data.' }),
    ),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1ListAnomaliesResponse',
    description: 'Response with a list of anomalies in datasets.',
  },
)

export type GooglePlayDeveloperReportingV1beta1ListAnomaliesResponse = Static<
  typeof GooglePlayDeveloperReportingV1beta1ListAnomaliesResponseSchema
>

export const GooglePlayDeveloperReportingV1beta1MetricsRowSchema = Type.Object(
  {
    aggregationPeriod: Type.Optional(
      Type.Union(
        [
          Type.Literal('AGGREGATION_PERIOD_UNSPECIFIED'),
          Type.Literal('HOURLY'),
          Type.Literal('DAILY'),
        ],
        { description: 'Granularity of the aggregation period of the row.' },
      ),
    ),
    dimensions: Type.Optional(
      Type.Array(GooglePlayDeveloperReportingV1beta1DimensionValueSchema, {
        description: 'Dimension columns in the row.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(GooglePlayDeveloperReportingV1beta1MetricValueSchema, {
        description: 'Metric columns in the row.',
      }),
    ),
    startTime: Type.Optional(GoogleTypeDateTimeSchema),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1MetricsRow',
    description: 'Represents a row of dimensions and metrics.',
  },
)

export type GooglePlayDeveloperReportingV1beta1MetricsRow = Static<
  typeof GooglePlayDeveloperReportingV1beta1MetricsRowSchema
>

export const GooglePlayDeveloperReportingV1beta1QueryAnrRateMetricSetRequestSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Dimensions to slice the metrics by. **Supported dimensions:** * `apiLevel` (string): the API level of Android that was running on the user's device. * `versionCode` (int64): version of the app that was running on the user's device. * `deviceModel` (string): unique identifier of the user's device model. * `deviceType` (string): the type (also known as form factor) of the user's device. * `countryCode` (string): the country or region of the user's device based on their IP address, represented as a 2-letter ISO-3166 code (e.g. US for the United States). * `deviceRamBucket` (int64): RAM of the device, in MB, in buckets (3GB, 4GB, etc.). * `deviceSocMake` (string): Make of the device's primary system-on-chip, e.g., Samsung. [Reference](https://developer.android.com/reference/android/os/Build#SOC_MANUFACTURER) * `deviceSocModel` (string): Model of the device's primary system-on-chip, e.g., \"Exynos 2100\". [Reference](https://developer.android.com/reference/android/os/Build#SOC_MODEL) * `deviceCpuMake` (string): Make of the device's CPU, e.g., Qualcomm. * `deviceCpuModel` (string): Model of the device's CPU, e.g., \"Kryo 240\". * `deviceGpuMake` (string): Make of the device's GPU, e.g., ARM. * `deviceGpuModel` (string): Model of the device's GPU, e.g., Mali. * `deviceGpuVersion` (string): Version of the device's GPU, e.g., T750. * `deviceVulkanVersion` (string): Vulkan version of the device, e.g., \"4198400\". * `deviceGlEsVersion` (string): OpenGL ES version of the device, e.g., \"196610\". * `deviceScreenSize` (string): Screen size of the device, e.g., NORMAL, LARGE. * `deviceScreenDpi` (string): Screen density of the device, e.g., mdpi, hdpi.",
      }),
    ),
    filter: Type.Optional(
      Type.String({
        description:
          'Filters to apply to data. The filtering expression follows [AIP-160](https://google.aip.dev/160) standard and supports filtering by equality of all breakdown dimensions.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Metrics to aggregate. **Supported metrics:** * `anrRate` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that experienced at least one ANR. * `anrRate7dUserWeighted` (`google.type.Decimal`): Rolling average value of `anrRate` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `anrRate28dUserWeighted` (`google.type.Decimal`): Rolling average value of `anrRate` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `userPerceivedAnrRate` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that experienced at least one user-perceived ANR. User-perceived ANRs are currently those of 'Input dispatching' type. * `userPerceivedAnrRate7dUserWeighted` (`google.type.Decimal`): Rolling average value of `userPerceivedAnrRate` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `userPerceivedAnrRate28dUserWeighted` (`google.type.Decimal`): Rolling average value of `userPerceivedAnrRate` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `distinctUsers` (`google.type.Decimal`): Count of distinct users in the aggregation period that were used as normalization value for the `anrRate` and `userPerceivedAnrRate` metrics. A user is counted in this metric if they used the app in the foreground during the aggregation period. Care must be taken not to aggregate this count further, as it may result in users being counted multiple times. The value is rounded to the nearest multiple of 10, 100, 1,000 or 1,000,000, depending on the magnitude of the value.",
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Maximum size of the returned data. If unspecified, at most 1000 rows will be returned. The maximum value is 100,000; values above 100,000 will be coerced to 100,000.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'A page token, received from a previous call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to the request must match the call that provided the page token.',
      }),
    ),
    timelineSpec: Type.Optional(GooglePlayDeveloperReportingV1beta1TimelineSpecSchema),
    userCohort: Type.Optional(
      Type.Union(
        [
          Type.Literal('USER_COHORT_UNSPECIFIED'),
          Type.Literal('OS_PUBLIC'),
          Type.Literal('OS_BETA'),
          Type.Literal('APP_TESTERS'),
        ],
        {
          description:
            'User view to select. The output data will correspond to the selected view. **Supported values:** * `OS_PUBLIC` To select data from all publicly released Android versions. This is the default. Supports all the above dimensions. * `APP_TESTERS` To select data from users who have opted in to be testers. Supports all the above dimensions. * `OS_BETA` To select data from beta android versions only, excluding data from released android versions. Only the following dimensions are supported: * `versionCode` (int64): version of the app that was running on the user\'s device. * `osBuild` (string): OS build of the user\'s device, e.g., "T1B2.220916.004".',
        },
      ),
    ),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1QueryAnrRateMetricSetRequest',
    description: 'Request message for QueryAnrRateMetricSet.',
  },
)

export type GooglePlayDeveloperReportingV1beta1QueryAnrRateMetricSetRequest = Static<
  typeof GooglePlayDeveloperReportingV1beta1QueryAnrRateMetricSetRequestSchema
>

export const GooglePlayDeveloperReportingV1beta1QueryAnrRateMetricSetResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token to fetch the next page of data.' }),
    ),
    rows: Type.Optional(
      Type.Array(GooglePlayDeveloperReportingV1beta1MetricsRowSchema, {
        description: 'Returned rows of data.',
      }),
    ),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1QueryAnrRateMetricSetResponse',
    description: 'Response message for QueryAnrRateMetricSet.',
  },
)

export type GooglePlayDeveloperReportingV1beta1QueryAnrRateMetricSetResponse = Static<
  typeof GooglePlayDeveloperReportingV1beta1QueryAnrRateMetricSetResponseSchema
>

export const GooglePlayDeveloperReportingV1beta1QueryCrashRateMetricSetRequestSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Dimensions to slice the metrics by. **Supported dimensions:** * `apiLevel` (string): the API level of Android that was running on the user's device. * `versionCode` (int64): version of the app that was running on the user's device. * `deviceModel` (string): unique identifier of the user's device model. * `deviceType` (string): the type (also known as form factor) of the user's device. * `countryCode` (string): the country or region of the user's device based on their IP address, represented as a 2-letter ISO-3166 code (e.g. US for the United States). * `deviceRamBucket` (int64): RAM of the device, in MB, in buckets (3GB, 4GB, etc.). * `deviceSocMake` (string): Make of the device's primary system-on-chip, e.g., Samsung. [Reference](https://developer.android.com/reference/android/os/Build#SOC_MANUFACTURER) * `deviceSocModel` (string): Model of the device's primary system-on-chip, e.g., \"Exynos 2100\". [Reference](https://developer.android.com/reference/android/os/Build#SOC_MODEL) * `deviceCpuMake` (string): Make of the device's CPU, e.g., Qualcomm. * `deviceCpuModel` (string): Model of the device's CPU, e.g., \"Kryo 240\". * `deviceGpuMake` (string): Make of the device's GPU, e.g., ARM. * `deviceGpuModel` (string): Model of the device's GPU, e.g., Mali. * `deviceGpuVersion` (string): Version of the device's GPU, e.g., T750. * `deviceVulkanVersion` (string): Vulkan version of the device, e.g., \"4198400\". * `deviceGlEsVersion` (string): OpenGL ES version of the device, e.g., \"196610\". * `deviceScreenSize` (string): Screen size of the device, e.g., NORMAL, LARGE. * `deviceScreenDpi` (string): Screen density of the device, e.g., mdpi, hdpi.",
      }),
    ),
    filter: Type.Optional(
      Type.String({
        description:
          'Filters to apply to data. The filtering expression follows [AIP-160](https://google.aip.dev/160) standard and supports filtering by equality of all breakdown dimensions.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Metrics to aggregate. **Supported metrics:** * `crashRate` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that experienced at least one crash. * `crashRate7dUserWeighted` (`google.type.Decimal`): Rolling average value of `crashRate` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `crashRate28dUserWeighted` (`google.type.Decimal`): Rolling average value of `crashRate` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `userPerceivedCrashRate` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that experienced at least one crash while they were actively using your app (a user-perceived crash). An app is considered to be in active use if it is displaying any activity or executing any foreground service. * `userPerceivedCrashRate7dUserWeighted` (`google.type.Decimal`): Rolling average value of `userPerceivedCrashRate` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `userPerceivedCrashRate28dUserWeighted` (`google.type.Decimal`): Rolling average value of `userPerceivedCrashRate` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `distinctUsers` (`google.type.Decimal`): Count of distinct users in the aggregation period that were used as normalization value for the `crashRate` and `userPerceivedCrashRate` metrics. A user is counted in this metric if they used the app actively during the aggregation period. An app is considered to be in active use if it is displaying any activity or executing any foreground service. Care must be taken not to aggregate this count further, as it may result in users being counted multiple times. The value is rounded to the nearest multiple of 10, 100, 1,000 or 1,000,000, depending on the magnitude of the value.',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Maximum size of the returned data. If unspecified, at most 1000 rows will be returned. The maximum value is 100,000; values above 100,000 will be coerced to 100,000.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'A page token, received from a previous call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to the request must match the call that provided the page token.',
      }),
    ),
    timelineSpec: Type.Optional(GooglePlayDeveloperReportingV1beta1TimelineSpecSchema),
    userCohort: Type.Optional(
      Type.Union(
        [
          Type.Literal('USER_COHORT_UNSPECIFIED'),
          Type.Literal('OS_PUBLIC'),
          Type.Literal('OS_BETA'),
          Type.Literal('APP_TESTERS'),
        ],
        {
          description:
            'User view to select. The output data will correspond to the selected view. **Supported values:** * `OS_PUBLIC` To select data from all publicly released Android versions. This is the default. Supports all the above dimensions. * `APP_TESTERS` To select data from users who have opted in to be testers. Supports all the above dimensions. * `OS_BETA` To select data from beta android versions only, excluding data from released android versions. Only the following dimensions are supported: * `versionCode` (int64): version of the app that was running on the user\'s device. * `osBuild` (string): OS build of the user\'s device, e.g., "T1B2.220916.004".',
        },
      ),
    ),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1QueryCrashRateMetricSetRequest',
    description: 'Request message for QueryCrashRateMetricSet.',
  },
)

export type GooglePlayDeveloperReportingV1beta1QueryCrashRateMetricSetRequest = Static<
  typeof GooglePlayDeveloperReportingV1beta1QueryCrashRateMetricSetRequestSchema
>

export const GooglePlayDeveloperReportingV1beta1QueryCrashRateMetricSetResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token to fetch the next page of data.' }),
    ),
    rows: Type.Optional(
      Type.Array(GooglePlayDeveloperReportingV1beta1MetricsRowSchema, {
        description: 'Returned rows of data.',
      }),
    ),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1QueryCrashRateMetricSetResponse',
    description: 'Response message for QueryCrashRateMetricSet.',
  },
)

export type GooglePlayDeveloperReportingV1beta1QueryCrashRateMetricSetResponse = Static<
  typeof GooglePlayDeveloperReportingV1beta1QueryCrashRateMetricSetResponseSchema
>

export const GooglePlayDeveloperReportingV1beta1QueryErrorCountMetricSetRequestSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Dimensions to slice the data by. **Supported dimensions:** * `apiLevel` (string): the API level of Android that was running on the user's device. * `versionCode` (int64): version of the app that was running on the user's device. * `deviceModel` (string): unique identifier of the user's device model. * `deviceType` (string): identifier of the device's form factor, e.g., PHONE. * `reportType` (string): the type of error. The value should correspond to one of the possible values in ErrorType. * `issueId` (string): the id an error was assigned to. The value should correspond to the `{issue}` component of the issue name. * `deviceRamBucket` (int64): RAM of the device, in MB, in buckets (3GB, 4GB, etc.). * `deviceSocMake` (string): Make of the device's primary system-on-chip, e.g., Samsung. [Reference](https://developer.android.com/reference/android/os/Build#SOC_MANUFACTURER) * `deviceSocModel` (string): Model of the device's primary system-on-chip, e.g., \"Exynos 2100\". [Reference](https://developer.android.com/reference/android/os/Build#SOC_MODEL) * `deviceCpuMake` (string): Make of the device's CPU, e.g., Qualcomm. * `deviceCpuModel` (string): Model of the device's CPU, e.g., \"Kryo 240\". * `deviceGpuMake` (string): Make of the device's GPU, e.g., ARM. * `deviceGpuModel` (string): Model of the device's GPU, e.g., Mali. * `deviceGpuVersion` (string): Version of the device's GPU, e.g., T750. * `deviceVulkanVersion` (string): Vulkan version of the device, e.g., \"4198400\". * `deviceGlEsVersion` (string): OpenGL ES version of the device, e.g., \"196610\". * `deviceScreenSize` (string): Screen size of the device, e.g., NORMAL, LARGE. * `deviceScreenDpi` (string): Screen density of the device, e.g., mdpi, hdpi.",
      }),
    ),
    filter: Type.Optional(
      Type.String({
        description:
          'Filters to apply to data. The filtering expression follows [AIP-160](https://google.aip.dev/160) standard and supports filtering by equality of all breakdown dimensions.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Metrics to aggregate. **Supported metrics:** * `errorReportCount` (`google.type.Decimal`): Absolute count of individual error reports that have been received for an app. * `distinctUsers` (`google.type.Decimal`): Count of distinct users for which reports have been received. Care must be taken not to aggregate this count further, as it may result in users being counted multiple times. This value is not rounded, however it may be an approximation.',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Maximum size of the returned data. If unspecified, at most 1000 rows will be returned. The maximum value is 100000; values above 100000 will be coerced to 100000.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'A page token, received from a previous call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to the request must match the call that provided the page token.',
      }),
    ),
    timelineSpec: Type.Optional(GooglePlayDeveloperReportingV1beta1TimelineSpecSchema),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1QueryErrorCountMetricSetRequest',
    description: 'Request message for QueryErrorCountMetricSet.',
  },
)

export type GooglePlayDeveloperReportingV1beta1QueryErrorCountMetricSetRequest = Static<
  typeof GooglePlayDeveloperReportingV1beta1QueryErrorCountMetricSetRequestSchema
>

export const GooglePlayDeveloperReportingV1beta1QueryErrorCountMetricSetResponseSchema =
  Type.Object(
    {
      nextPageToken: Type.Optional(
        Type.String({ description: 'Continuation token to fetch the next page of data.' }),
      ),
      rows: Type.Optional(
        Type.Array(GooglePlayDeveloperReportingV1beta1MetricsRowSchema, {
          description: 'Returned rows.',
        }),
      ),
    },
    {
      ref: 'GooglePlayDeveloperReportingV1beta1QueryErrorCountMetricSetResponse',
      description: 'Error counts query response.',
    },
  )

export type GooglePlayDeveloperReportingV1beta1QueryErrorCountMetricSetResponse = Static<
  typeof GooglePlayDeveloperReportingV1beta1QueryErrorCountMetricSetResponseSchema
>

export const GooglePlayDeveloperReportingV1beta1QueryExcessiveWakeupRateMetricSetRequestSchema =
  Type.Object(
    {
      dimensions: Type.Optional(
        Type.Array(Type.String(), {
          description:
            "Dimensions to slice the data by. **Supported dimensions:** * `apiLevel` (string): the API level of Android that was running on the user's device. * `versionCode` (int64): version of the app that was running on the user's device. * `deviceModel` (string): unique identifier of the user's device model. * `deviceType` (string): the type (also known as form factor) of the user's device. * `countryCode` (string): the country or region of the user's device based on their IP address, represented as a 2-letter ISO-3166 code (e.g. US for the United States). * `deviceRamBucket` (int64): RAM of the device, in MB, in buckets (3GB, 4GB, etc.). * `deviceSocMake` (string): Make of the device's primary system-on-chip, e.g., Samsung. [Reference](https://developer.android.com/reference/android/os/Build#SOC_MANUFACTURER) * `deviceSocModel` (string): Model of the device's primary system-on-chip, e.g., \"Exynos 2100\". [Reference](https://developer.android.com/reference/android/os/Build#SOC_MODEL) * `deviceCpuMake` (string): Make of the device's CPU, e.g., Qualcomm. * `deviceCpuModel` (string): Model of the device's CPU, e.g., \"Kryo 240\". * `deviceGpuMake` (string): Make of the device's GPU, e.g., ARM. * `deviceGpuModel` (string): Model of the device's GPU, e.g., Mali. * `deviceGpuVersion` (string): Version of the device's GPU, e.g., T750. * `deviceVulkanVersion` (string): Vulkan version of the device, e.g., \"4198400\". * `deviceGlEsVersion` (string): OpenGL ES version of the device, e.g., \"196610\". * `deviceScreenSize` (string): Screen size of the device, e.g., NORMAL, LARGE. * `deviceScreenDpi` (string): Screen density of the device, e.g., mdpi, hdpi.",
        }),
      ),
      filter: Type.Optional(
        Type.String({
          description:
            'Filters to apply to data. The filtering expression follows [AIP-160](https://google.aip.dev/160) standard and supports filtering by equality of all breakdown dimensions.',
        }),
      ),
      metrics: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'Metrics to aggregate. **Supported metrics:** * `excessiveWakeupRate` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that had more than 10 wakeups per hour. * `excessiveWakeupRate7dUserWeighted` (`google.type.Decimal`): Rolling average value of `excessiveWakeupRate` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `excessiveWakeupRate28dUserWeighted` (`google.type.Decimal`): Rolling average value of `excessiveWakeupRate` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `distinctUsers` (`google.type.Decimal`): Count of distinct users in the aggregation period that were used as normalization value for the `excessiveWakeupRate` metric. A user is counted in this metric if they app was doing any work on the device, i.e., not just active foreground usage but also background work. Care must be taken not to aggregate this count further, as it may result in users being counted multiple times. The value is rounded to the nearest multiple of 10, 100, 1,000 or 1,000,000, depending on the magnitude of the value.',
        }),
      ),
      pageSize: Type.Optional(
        Type.Integer({
          description:
            'Maximum size of the returned data. If unspecified, at most 1000 rows will be returned. The maximum value is 100000; values above 100000 will be coerced to 100000.',
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description:
            'A page token, received from a previous call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to the request must match the call that provided the page token.',
        }),
      ),
      timelineSpec: Type.Optional(GooglePlayDeveloperReportingV1beta1TimelineSpecSchema),
      userCohort: Type.Optional(
        Type.Union(
          [
            Type.Literal('USER_COHORT_UNSPECIFIED'),
            Type.Literal('OS_PUBLIC'),
            Type.Literal('OS_BETA'),
            Type.Literal('APP_TESTERS'),
          ],
          {
            description:
              'User view to select. The output data will correspond to the selected view. **Supported values:** * `OS_PUBLIC` To select data from all publicly released Android versions. This is the default. Supports all the above dimensions. * `APP_TESTERS` To select data from users who have opted in to be testers. Supports all the above dimensions. * `OS_BETA` To select data from beta android versions only, excluding data from released android versions. Only the following dimensions are supported: * `versionCode` (int64): version of the app that was running on the user\'s device. * `osBuild` (string): OS build of the user\'s device, e.g., "T1B2.220916.004".',
          },
        ),
      ),
    },
    {
      ref: 'GooglePlayDeveloperReportingV1beta1QueryExcessiveWakeupRateMetricSetRequest',
      description: 'Request message for QueryExcessiveWakeupRateMetricSet.',
    },
  )

export type GooglePlayDeveloperReportingV1beta1QueryExcessiveWakeupRateMetricSetRequest = Static<
  typeof GooglePlayDeveloperReportingV1beta1QueryExcessiveWakeupRateMetricSetRequestSchema
>

export const GooglePlayDeveloperReportingV1beta1QueryExcessiveWakeupRateMetricSetResponseSchema =
  Type.Object(
    {
      nextPageToken: Type.Optional(
        Type.String({ description: 'Continuation token to fetch the next page of data.' }),
      ),
      rows: Type.Optional(
        Type.Array(GooglePlayDeveloperReportingV1beta1MetricsRowSchema, {
          description: 'Returned rows of data.',
        }),
      ),
    },
    {
      ref: 'GooglePlayDeveloperReportingV1beta1QueryExcessiveWakeupRateMetricSetResponse',
      description: 'Response message for QueryExcessiveWakeupRateMetricSet.',
    },
  )

export type GooglePlayDeveloperReportingV1beta1QueryExcessiveWakeupRateMetricSetResponse = Static<
  typeof GooglePlayDeveloperReportingV1beta1QueryExcessiveWakeupRateMetricSetResponseSchema
>

export const GooglePlayDeveloperReportingV1beta1QuerySlowRenderingRateMetricSetRequestSchema =
  Type.Object(
    {
      dimensions: Type.Optional(
        Type.Array(Type.String(), {
          description:
            "Dimensions to slice the data by. **Supported dimensions:** * `apiLevel` (string): the API level of Android that was running on the user's device. * `versionCode` (int64): version of the app that was running on the user's device. * `deviceModel` (string): unique identifier of the user's device model. * `deviceType` (string): the type (also known as form factor) of the user's device. * `countryCode` (string): the country or region of the user's device based on their IP address, represented as a 2-letter ISO-3166 code (e.g. US for the United States). * `deviceRamBucket` (int64): RAM of the device, in MB, in buckets (3GB, 4GB, etc.). * `deviceSocMake` (string): Make of the device's primary system-on-chip, e.g., Samsung. [Reference](https://developer.android.com/reference/android/os/Build#SOC_MANUFACTURER) * `deviceSocModel` (string): Model of the device's primary system-on-chip, e.g., \"Exynos 2100\". [Reference](https://developer.android.com/reference/android/os/Build#SOC_MODEL) * `deviceCpuMake` (string): Make of the device's CPU, e.g., Qualcomm. * `deviceCpuModel` (string): Model of the device's CPU, e.g., \"Kryo 240\". * `deviceGpuMake` (string): Make of the device's GPU, e.g., ARM. * `deviceGpuModel` (string): Model of the device's GPU, e.g., Mali. * `deviceGpuVersion` (string): Version of the device's GPU, e.g., T750. * `deviceVulkanVersion` (string): Vulkan version of the device, e.g., \"4198400\". * `deviceGlEsVersion` (string): OpenGL ES version of the device, e.g., \"196610\". * `deviceScreenSize` (string): Screen size of the device, e.g., NORMAL, LARGE. * `deviceScreenDpi` (string): Screen density of the device, e.g., mdpi, hdpi.",
        }),
      ),
      filter: Type.Optional(
        Type.String({
          description:
            'Filters to apply to data. The filtering expression follows [AIP-160](https://google.aip.dev/160) standard and supports filtering by equality of all breakdown dimensions.',
        }),
      ),
      metrics: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'Metrics to aggregate. **Supported metrics:** * `slowRenderingRate20Fps` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that had a slow rendering. * `slowRenderingRate20Fps7dUserWeighted` (`google.type.Decimal`): Rolling average value of `slowRenderingRate20Fps` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `slowRenderingRate20Fps28dUserWeighted` (`google.type.Decimal`): Rolling average value of `slowRenderingRate20Fps` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `slowRenderingRate30Fps` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that had a slow rendering. * `slowRenderingRate30Fps7dUserWeighted` (`google.type.Decimal`): Rolling average value of `slowRenderingRate30Fps` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `slowRenderingRate30Fps28dUserWeighted` (`google.type.Decimal`): Rolling average value of `slowRenderingRate30Fps` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `distinctUsers` (`google.type.Decimal`): Count of distinct users in the aggregation period that were used as normalization value for the `slowRenderingRate20Fps`/`slowRenderingRate30Fps` metric. A user is counted in this metric if their app was launched in the device. Care must be taken not to aggregate this count further, as it may result in users being counted multiple times. The value is rounded to the nearest multiple of 10, 100, 1,000 or 1,000,000, depending on the magnitude of the value.',
        }),
      ),
      pageSize: Type.Optional(
        Type.Integer({
          description:
            'Maximum size of the returned data. If unspecified, at most 1000 rows will be returned. The maximum value is 100000; values above 100000 will be coerced to 100000.',
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description:
            'A page token, received from a previous call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to the request must match the call that provided the page token.',
        }),
      ),
      timelineSpec: Type.Optional(GooglePlayDeveloperReportingV1beta1TimelineSpecSchema),
      userCohort: Type.Optional(
        Type.Union(
          [
            Type.Literal('USER_COHORT_UNSPECIFIED'),
            Type.Literal('OS_PUBLIC'),
            Type.Literal('OS_BETA'),
            Type.Literal('APP_TESTERS'),
          ],
          {
            description:
              'User view to select. The output data will correspond to the selected view. **Supported values:** * `OS_PUBLIC` To select data from all publicly released Android versions. This is the default. Supports all the above dimensions. * `APP_TESTERS` To select data from users who have opted in to be testers. Supports all the above dimensions. * `OS_BETA` To select data from beta Android versions only, excluding data from released Android versions. Only the following dimensions are supported: * `versionCode` (int64): version of the app that was running on the user\'s device. * `osBuild` (string): OS build of the user\'s device, e.g., "T1B2.220916.004".',
          },
        ),
      ),
    },
    {
      ref: 'GooglePlayDeveloperReportingV1beta1QuerySlowRenderingRateMetricSetRequest',
      description: 'Request message for QuerySlowRenderingRateMetricSet.',
    },
  )

export type GooglePlayDeveloperReportingV1beta1QuerySlowRenderingRateMetricSetRequest = Static<
  typeof GooglePlayDeveloperReportingV1beta1QuerySlowRenderingRateMetricSetRequestSchema
>

export const GooglePlayDeveloperReportingV1beta1QuerySlowRenderingRateMetricSetResponseSchema =
  Type.Object(
    {
      nextPageToken: Type.Optional(
        Type.String({ description: 'Continuation token to fetch the next page of data.' }),
      ),
      rows: Type.Optional(
        Type.Array(GooglePlayDeveloperReportingV1beta1MetricsRowSchema, {
          description: 'Returned rows of data.',
        }),
      ),
    },
    {
      ref: 'GooglePlayDeveloperReportingV1beta1QuerySlowRenderingRateMetricSetResponse',
      description: 'Response message for QuerySlowRenderingRateMetricSet.',
    },
  )

export type GooglePlayDeveloperReportingV1beta1QuerySlowRenderingRateMetricSetResponse = Static<
  typeof GooglePlayDeveloperReportingV1beta1QuerySlowRenderingRateMetricSetResponseSchema
>

export const GooglePlayDeveloperReportingV1beta1QuerySlowStartRateMetricSetRequestSchema =
  Type.Object(
    {
      dimensions: Type.Optional(
        Type.Array(Type.String(), {
          description:
            "Dimensions to slice the data by. **Supported dimensions:** * `apiLevel` (string): the API level of Android that was running on the user's device. * `versionCode` (int64): version of the app that was running on the user's device. * `deviceModel` (string): unique identifier of the user's device model. * `deviceType` (string): the type (also known as form factor) of the user's device. * `countryCode` (string): the country or region of the user's device based on their IP address, represented as a 2-letter ISO-3166 code (e.g. US for the United States). * `deviceRamBucket` (int64): RAM of the device, in MB, in buckets (3GB, 4GB, etc.). * `deviceSocMake` (string): Make of the device's primary system-on-chip, e.g., Samsung. [Reference](https://developer.android.com/reference/android/os/Build#SOC_MANUFACTURER) * `deviceSocModel` (string): Model of the device's primary system-on-chip, e.g., \"Exynos 2100\". [Reference](https://developer.android.com/reference/android/os/Build#SOC_MODEL) * `deviceCpuMake` (string): Make of the device's CPU, e.g., Qualcomm. * `deviceCpuModel` (string): Model of the device's CPU, e.g., \"Kryo 240\". * `deviceGpuMake` (string): Make of the device's GPU, e.g., ARM. * `deviceGpuModel` (string): Model of the device's GPU, e.g., Mali. * `deviceGpuVersion` (string): Version of the device's GPU, e.g., T750. * `deviceVulkanVersion` (string): Vulkan version of the device, e.g., \"4198400\". * `deviceGlEsVersion` (string): OpenGL ES version of the device, e.g., \"196610\". * `deviceScreenSize` (string): Screen size of the device, e.g., NORMAL, LARGE. * `deviceScreenDpi` (string): Screen density of the device, e.g., mdpi, hdpi.",
        }),
      ),
      filter: Type.Optional(
        Type.String({
          description:
            'Filters to apply to data. The filtering expression follows [AIP-160](https://google.aip.dev/160) standard and supports filtering by equality of all breakdown dimensions.',
        }),
      ),
      metrics: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'Metrics to aggregate. **Supported metrics:** * `slowStartRate` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that had a slow start. * `slowStartRate7dUserWeighted` (`google.type.Decimal`): Rolling average value of `slowStartRate` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `slowStartRate28dUserWeighted` (`google.type.Decimal`): Rolling average value of `slowStartRate` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `distinctUsers` (`google.type.Decimal`): Count of distinct users in the aggregation period that were used as normalization value for the `slowStartRate` metric. A user is counted in this metric if their app was launched in the device. Care must be taken not to aggregate this count further, as it may result in users being counted multiple times. The value is rounded to the nearest multiple of 10, 100, 1,000 or 1,000,000, depending on the magnitude of the value.',
        }),
      ),
      pageSize: Type.Optional(
        Type.Integer({
          description:
            'Maximum size of the returned data. If unspecified, at most 1000 rows will be returned. The maximum value is 100000; values above 100000 will be coerced to 100000.',
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description:
            'A page token, received from a previous call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to the request must match the call that provided the page token.',
        }),
      ),
      timelineSpec: Type.Optional(GooglePlayDeveloperReportingV1beta1TimelineSpecSchema),
      userCohort: Type.Optional(
        Type.Union(
          [
            Type.Literal('USER_COHORT_UNSPECIFIED'),
            Type.Literal('OS_PUBLIC'),
            Type.Literal('OS_BETA'),
            Type.Literal('APP_TESTERS'),
          ],
          {
            description:
              'User view to select. The output data will correspond to the selected view. **Supported values:** * `OS_PUBLIC` To select data from all publicly released Android versions. This is the default. Supports all the above dimensions. * `APP_TESTERS` To select data from users who have opted in to be testers. Supports all the above dimensions. * `OS_BETA` To select data from beta Android versions only, excluding data from released Android versions. Only the following dimensions are supported: * `versionCode` (int64): version of the app that was running on the user\'s device. * `osBuild` (string): OS build of the user\'s device, e.g., "T1B2.220916.004".',
          },
        ),
      ),
    },
    {
      ref: 'GooglePlayDeveloperReportingV1beta1QuerySlowStartRateMetricSetRequest',
      description: 'Request message for QuerySlowStartRateMetricSet.',
    },
  )

export type GooglePlayDeveloperReportingV1beta1QuerySlowStartRateMetricSetRequest = Static<
  typeof GooglePlayDeveloperReportingV1beta1QuerySlowStartRateMetricSetRequestSchema
>

export const GooglePlayDeveloperReportingV1beta1QuerySlowStartRateMetricSetResponseSchema =
  Type.Object(
    {
      nextPageToken: Type.Optional(
        Type.String({ description: 'Continuation token to fetch the next page of data.' }),
      ),
      rows: Type.Optional(
        Type.Array(GooglePlayDeveloperReportingV1beta1MetricsRowSchema, {
          description: 'Returned rows of data.',
        }),
      ),
    },
    {
      ref: 'GooglePlayDeveloperReportingV1beta1QuerySlowStartRateMetricSetResponse',
      description: 'Response message for QuerySlowStartRateMetricSet.',
    },
  )

export type GooglePlayDeveloperReportingV1beta1QuerySlowStartRateMetricSetResponse = Static<
  typeof GooglePlayDeveloperReportingV1beta1QuerySlowStartRateMetricSetResponseSchema
>

export const GooglePlayDeveloperReportingV1beta1QueryStuckBackgroundWakelockRateMetricSetRequestSchema =
  Type.Object(
    {
      dimensions: Type.Optional(
        Type.Array(Type.String(), {
          description:
            "Dimensions to slice the data by. **Supported dimensions:** * `apiLevel` (string): the API level of Android that was running on the user's device. * `versionCode` (int64): version of the app that was running on the user's device. * `deviceModel` (string): unique identifier of the user's device model. * `deviceType` (string): the type (also known as form factor) of the user's device. * `countryCode` (string): the country or region of the user's device based on their IP address, represented as a 2-letter ISO-3166 code (e.g. US for the United States). * `deviceRamBucket` (int64): RAM of the device, in MB, in buckets (3GB, 4GB, etc.). * `deviceSocMake` (string): Make of the device's primary system-on-chip, e.g., Samsung. [Reference](https://developer.android.com/reference/android/os/Build#SOC_MANUFACTURER) * `deviceSocModel` (string): Model of the device's primary system-on-chip, e.g., \"Exynos 2100\". [Reference](https://developer.android.com/reference/android/os/Build#SOC_MODEL) * `deviceCpuMake` (string): Make of the device's CPU, e.g., Qualcomm. * `deviceCpuModel` (string): Model of the device's CPU, e.g., \"Kryo 240\". * `deviceGpuMake` (string): Make of the device's GPU, e.g., ARM. * `deviceGpuModel` (string): Model of the device's GPU, e.g., Mali. * `deviceGpuVersion` (string): Version of the device's GPU, e.g., T750. * `deviceVulkanVersion` (string): Vulkan version of the device, e.g., \"4198400\". * `deviceGlEsVersion` (string): OpenGL ES version of the device, e.g., \"196610\". * `deviceScreenSize` (string): Screen size of the device, e.g., NORMAL, LARGE. * `deviceScreenDpi` (string): Screen density of the device, e.g., mdpi, hdpi.",
        }),
      ),
      filter: Type.Optional(
        Type.String({
          description:
            'Filters to apply to data. The filtering expression follows [AIP-160](https://google.aip.dev/160) standard and supports filtering by equality of all breakdown dimensions.',
        }),
      ),
      metrics: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'Metrics to aggregate. **Supported metrics:** * `stuckBgWakelockRate` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that had a wakelock held in the background for longer than 1 hour. * `stuckBgWakelockRate7dUserWeighted` (`google.type.Decimal`): Rolling average value of `stuckBgWakelockRate` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `stuckBgWakelockRate28dUserWeighted` (`google.type.Decimal`): Rolling average value of `stuckBgWakelockRate` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `distinctUsers` (`google.type.Decimal`): Count of distinct users in the aggregation period that were used as normalization value for the `stuckBgWakelockRate` metric. A user is counted in this metric if they app was doing any work on the device, i.e., not just active foreground usage but also background work. Care must be taken not to aggregate this count further, as it may result in users being counted multiple times. The value is rounded to the nearest multiple of 10, 100, 1,000 or 1,000,000, depending on the magnitude of the value.',
        }),
      ),
      pageSize: Type.Optional(
        Type.Integer({
          description:
            'Maximum size of the returned data. If unspecified, at most 1000 rows will be returned. The maximum value is 100000; values above 100000 will be coerced to 100000.',
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description:
            'A page token, received from a previous call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to the request must match the call that provided the page token.',
        }),
      ),
      timelineSpec: Type.Optional(GooglePlayDeveloperReportingV1beta1TimelineSpecSchema),
      userCohort: Type.Optional(
        Type.Union(
          [
            Type.Literal('USER_COHORT_UNSPECIFIED'),
            Type.Literal('OS_PUBLIC'),
            Type.Literal('OS_BETA'),
            Type.Literal('APP_TESTERS'),
          ],
          {
            description:
              'User view to select. The output data will correspond to the selected view. **Supported values:** * `OS_PUBLIC` To select data from all publicly released Android versions. This is the default. Supports all the above dimensions. * `APP_TESTERS` To select data from users who have opted in to be testers. Supports all the above dimensions. * `OS_BETA` To select data from beta android versions only, excluding data from released android versions. Only the following dimensions are supported: * `versionCode` (int64): version of the app that was running on the user\'s device. * `osBuild` (string): OS build of the user\'s device, e.g., "T1B2.220916.004".',
          },
        ),
      ),
    },
    {
      ref: 'GooglePlayDeveloperReportingV1beta1QueryStuckBackgroundWakelockRateMetricSetRequest',
      description: 'Request message for QueryStuckBackgroundWakelockRateMetricSet.',
    },
  )

export type GooglePlayDeveloperReportingV1beta1QueryStuckBackgroundWakelockRateMetricSetRequest =
  Static<
    typeof GooglePlayDeveloperReportingV1beta1QueryStuckBackgroundWakelockRateMetricSetRequestSchema
  >

export const GooglePlayDeveloperReportingV1beta1QueryStuckBackgroundWakelockRateMetricSetResponseSchema =
  Type.Object(
    {
      nextPageToken: Type.Optional(
        Type.String({ description: 'Continuation token to fetch the next page of data.' }),
      ),
      rows: Type.Optional(
        Type.Array(GooglePlayDeveloperReportingV1beta1MetricsRowSchema, {
          description: 'Returned rows of data.',
        }),
      ),
    },
    {
      ref: 'GooglePlayDeveloperReportingV1beta1QueryStuckBackgroundWakelockRateMetricSetResponse',
      description: 'Response message for QueryStuckBackgroundWakelockRateMetricSet.',
    },
  )

export type GooglePlayDeveloperReportingV1beta1QueryStuckBackgroundWakelockRateMetricSetResponse =
  Static<
    typeof GooglePlayDeveloperReportingV1beta1QueryStuckBackgroundWakelockRateMetricSetResponseSchema
  >

export const GooglePlayDeveloperReportingV1beta1SearchErrorIssuesResponseSchema = Type.Object(
  {
    errorIssues: Type.Optional(
      Type.Array(GooglePlayDeveloperReportingV1beta1ErrorIssueSchema, {
        description: 'ErrorIssues that were found.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Continuation token to fetch the next page of data.' }),
    ),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1SearchErrorIssuesResponse',
    description: 'Response with a paginated list of issues that matched the request.',
  },
)

export type GooglePlayDeveloperReportingV1beta1SearchErrorIssuesResponse = Static<
  typeof GooglePlayDeveloperReportingV1beta1SearchErrorIssuesResponseSchema
>

export const GooglePlayDeveloperReportingV1beta1SearchErrorReportsResponseSchema = Type.Object(
  {
    errorReports: Type.Optional(
      Type.Array(GooglePlayDeveloperReportingV1beta1ErrorReportSchema, {
        description: 'Error reports that were found.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Page token to fetch the next page of reports.' }),
    ),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1SearchErrorReportsResponse',
    description: 'Response with a paginated list of error reports matching the search query.',
  },
)

export type GooglePlayDeveloperReportingV1beta1SearchErrorReportsResponse = Static<
  typeof GooglePlayDeveloperReportingV1beta1SearchErrorReportsResponseSchema
>

export const GooglePlayDeveloperReportingV1beta1SlowRenderingRateMetricSetSchema = Type.Object(
  {
    freshnessInfo: Type.Optional(GooglePlayDeveloperReportingV1beta1FreshnessInfoSchema),
    name: Type.Optional(
      Type.String({
        description: 'The resource name. Format: apps/{app}/slowRenderingRateMetricSet',
      }),
    ),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1SlowRenderingRateMetricSet',
    description:
      "Singleton resource representing the set of Slow Rendering metrics. This metric set contains low-level rendering data captured by SurafeFlinger. Sessions are evaluated based on the present-to-present histogram of frames handled by any SurfaceFlinger layer owned by the app. A slow session is a session where more than 25% of frames for the session did not meet the metric's target frame rate (either 20fps, or 30fps). *NOTE:* This metric set is only available for games. **Supported aggregation periods:** * DAILY: metrics are aggregated in calendar date intervals. Due to historical constraints, the only supported timezone is `America/Los_Angeles`. **Supported metrics:** * `slowRenderingRate20Fps` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that had slow rendering. * `slowRenderingRate20Fps7dUserWeighted` (`google.type.Decimal`): Rolling average value of `slowRenderingRate20Fps` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `slowRenderingRate20Fps28dUserWeighted` (`google.type.Decimal`): Rolling average value of `slowRenderingRate20Fps` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `slowRenderingRate30Fps` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that had slow rendering. * `slowRenderingRate30Fps7dUserWeighted` (`google.type.Decimal`): Rolling average value of `slowRenderingRate30Fps` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `slowRenderingRate30Fps28dUserWeighted` (`google.type.Decimal`): Rolling average value of `slowRenderingRate30Fps` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `distinctUsers` (`google.type.Decimal`): Count of distinct users in the aggregation period that were used as normalization value for the `slowRenderingRate20Fps`/`slowRenderingRate30Fps` metric. A user is counted in this metric if their app rendered any frames. Care must be taken not to aggregate this count further, as it may result in users being counted multiple times. The value is rounded to the nearest multiple of 10, 100, 1,000 or 1,000,000, depending on the magnitude of the value. **Supported dimensions:** * `apiLevel` (string): the API level of Android that was running on the user's device. * `versionCode` (int64): version of the app that was running on the user's device. * `deviceModel` (string): unique identifier of the user's device model. * `deviceType` (string): the type (also known as form factor) of the user's device. * `countryCode` (string): the country or region of the user's device based on their IP address, represented as a 2-letter ISO-3166 code (e.g. US for the United States). * `deviceRamBucket` (int64): RAM of the device, in MB, in buckets (3GB, 4GB, etc.). * `deviceSocMake` (string): Make of the device's primary system-on-chip, e.g., Samsung. [Reference](https://developer.android.com/reference/android/os/Build#SOC_MANUFACTURER) * `deviceSocModel` (string): Model of the device's primary system-on-chip, e.g., \"Exynos 2100\". [Reference](https://developer.android.com/reference/android/os/Build#SOC_MODEL) * `deviceCpuMake` (string): Make of the device's CPU, e.g., Qualcomm. * `deviceCpuModel` (string): Model of the device's CPU, e.g., \"Kryo 240\". * `deviceGpuMake` (string): Make of the device's GPU, e.g., ARM. * `deviceGpuModel` (string): Model of the device's GPU, e.g., Mali. * `deviceGpuVersion` (string): Version of the device's GPU, e.g., T750. * `deviceVulkanVersion` (string): Vulkan version of the device, e.g., \"4198400\". * `deviceGlEsVersion` (string): OpenGL ES version of the device, e.g., \"196610\". * `deviceScreenSize` (string): Screen size of the device, e.g., NORMAL, LARGE. * `deviceScreenDpi` (string): Screen density of the device, e.g., mdpi, hdpi. **Required permissions**: to access this resource, the calling user needs the _View app information (read-only)_ permission for the app.",
  },
)

export type GooglePlayDeveloperReportingV1beta1SlowRenderingRateMetricSet = Static<
  typeof GooglePlayDeveloperReportingV1beta1SlowRenderingRateMetricSetSchema
>

export const GooglePlayDeveloperReportingV1beta1SlowStartRateMetricSetSchema = Type.Object(
  {
    freshnessInfo: Type.Optional(GooglePlayDeveloperReportingV1beta1FreshnessInfoSchema),
    name: Type.Optional(
      Type.String({ description: 'The resource name. Format: apps/{app}/slowStartRateMetricSet' }),
    ),
  },
  {
    ref: 'GooglePlayDeveloperReportingV1beta1SlowStartRateMetricSet',
    description:
      "Singleton resource representing the set of Slow Start metrics. This metric set contains Activity start duration data. **Supported aggregation periods:** * DAILY: metrics are aggregated in calendar date intervals. Due to historical constraints, the only supported timezone is `America/Los_Angeles`. **Supported metrics:** * `slowStartRate` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that had a slow start. * `slowStartRate7dUserWeighted` (`google.type.Decimal`): Rolling average value of `slowStartRate` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `slowStartRate28dUserWeighted` (`google.type.Decimal`): Rolling average value of `slowStartRate` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `distinctUsers` (`google.type.Decimal`): Count of distinct users in the aggregation period that were used as normalization value for the `slowStartRate` metric. A user is counted in this metric if their app was launched in the device. Care must be taken not to aggregate this count further, as it may result in users being counted multiple times. The value is rounded to the nearest multiple of 10, 100, 1,000 or 1,000,000, depending on the magnitude of the value. **Required dimension:** This dimension must be specified with each request for the request to be valid. * `startType` (string): the type of start that was measured. Valid types are `HOT`, `WARM` and `COLD`. **Supported dimensions:** * `apiLevel` (string): the API level of Android that was running on the user's device. * `versionCode` (int64): version of the app that was running on the user's device. * `deviceModel` (string): unique identifier of the user's device model. * `deviceType` (string): the type (also known as form factor) of the user's device. * `countryCode` (string): the country or region of the user's device based on their IP address, represented as a 2-letter ISO-3166 code (e.g. US for the United States). * `deviceRamBucket` (int64): RAM of the device, in MB, in buckets (3GB, 4GB, etc.). * `deviceSocMake` (string): Make of the device's primary system-on-chip, e.g., Samsung. [Reference](https://developer.android.com/reference/android/os/Build#SOC_MANUFACTURER) * `deviceSocModel` (string): Model of the device's primary system-on-chip, e.g., \"Exynos 2100\". [Reference](https://developer.android.com/reference/android/os/Build#SOC_MODEL) * `deviceCpuMake` (string): Make of the device's CPU, e.g., Qualcomm. * `deviceCpuModel` (string): Model of the device's CPU, e.g., \"Kryo 240\". * `deviceGpuMake` (string): Make of the device's GPU, e.g., ARM. * `deviceGpuModel` (string): Model of the device's GPU, e.g., Mali. * `deviceGpuVersion` (string): Version of the device's GPU, e.g., T750. * `deviceVulkanVersion` (string): Vulkan version of the device, e.g., \"4198400\". * `deviceGlEsVersion` (string): OpenGL ES version of the device, e.g., \"196610\". * `deviceScreenSize` (string): Screen size of the device, e.g., NORMAL, LARGE. * `deviceScreenDpi` (string): Screen density of the device, e.g., mdpi, hdpi. **Required permissions**: to access this resource, the calling user needs the _View app information (read-only)_ permission for the app.",
  },
)

export type GooglePlayDeveloperReportingV1beta1SlowStartRateMetricSet = Static<
  typeof GooglePlayDeveloperReportingV1beta1SlowStartRateMetricSetSchema
>

export const GooglePlayDeveloperReportingV1beta1StuckBackgroundWakelockRateMetricSetSchema =
  Type.Object(
    {
      freshnessInfo: Type.Optional(GooglePlayDeveloperReportingV1beta1FreshnessInfoSchema),
      name: Type.Optional(
        Type.String({
          description: 'The resource name. Format: apps/{app}/stuckBackgroundWakelockRateMetricSet',
        }),
      ),
    },
    {
      ref: 'GooglePlayDeveloperReportingV1beta1StuckBackgroundWakelockRateMetricSet',
      description:
        "Singleton resource representing the set of Stuck Background Wakelocks metrics. This metric set contains PowerManager wakelock duration data combined with process state data to produce a normalized metric independent of user counts. **Supported aggregation periods:** * DAILY: metrics are aggregated in calendar date intervals. Due to historical constraints, the only supported timezone is `America/Los_Angeles`. **Supported metrics:** * `stuckBgWakelockRate` (`google.type.Decimal`): Percentage of distinct users in the aggregation period that had a wakelock held in the background for longer than 1 hour. * `stuckBgWakelockRate7dUserWeighted` (`google.type.Decimal`): Rolling average value of `stuckBgWakelockRate` in the last 7 days. The daily values are weighted by the count of distinct users for the day. * `stuckBgWakelockRate28dUserWeighted` (`google.type.Decimal`): Rolling average value of `stuckBgWakelockRate` in the last 28 days. The daily values are weighted by the count of distinct users for the day. * `distinctUsers` (`google.type.Decimal`): Count of distinct users in the aggregation period that were used as normalization value for the `stuckBgWakelockRate` metric. A user is counted in this metric if their app was doing any work on the device, i.e., not just active foreground usage but also background work. Care must be taken not to aggregate this count further, as it may result in users being counted multiple times. The value is rounded to the nearest multiple of 10, 100, 1,000 or 1,000,000, depending on the magnitude of the value. **Supported dimensions:** * `apiLevel` (string): the API level of Android that was running on the user's device. * `versionCode` (int64): version of the app that was running on the user's device. * `deviceModel` (string): unique identifier of the user's device model. * `deviceType` (string): the type (also known as form factor) of the user's device. * `countryCode` (string): the country or region of the user's device based on their IP address, represented as a 2-letter ISO-3166 code (e.g. US for the United States). * `deviceRamBucket` (int64): RAM of the device, in MB, in buckets (3GB, 4GB, etc.). * `deviceSocMake` (string): Make of the device's primary system-on-chip, e.g., Samsung. [Reference](https://developer.android.com/reference/android/os/Build#SOC_MANUFACTURER) * `deviceSocModel` (string): Model of the device's primary system-on-chip, e.g., \"Exynos 2100\". [Reference](https://developer.android.com/reference/android/os/Build#SOC_MODEL) * `deviceCpuMake` (string): Make of the device's CPU, e.g., Qualcomm. * `deviceCpuModel` (string): Model of the device's CPU, e.g., \"Kryo 240\". * `deviceGpuMake` (string): Make of the device's GPU, e.g., ARM. * `deviceGpuModel` (string): Model of the device's GPU, e.g., Mali. * `deviceGpuVersion` (string): Version of the device's GPU, e.g., T750. * `deviceVulkanVersion` (string): Vulkan version of the device, e.g., \"4198400\". * `deviceGlEsVersion` (string): OpenGL ES version of the device, e.g., \"196610\". * `deviceScreenSize` (string): Screen size of the device, e.g., NORMAL, LARGE. * `deviceScreenDpi` (string): Screen density of the device, e.g., mdpi, hdpi. **Required permissions**: to access this resource, the calling user needs the _View app information (read-only)_ permission for the app.",
    },
  )

export type GooglePlayDeveloperReportingV1beta1StuckBackgroundWakelockRateMetricSet = Static<
  typeof GooglePlayDeveloperReportingV1beta1StuckBackgroundWakelockRateMetricSetSchema
>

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
        'https://www.googleapis.com/auth/playdeveloperreporting':
          'See metrics and data about the apps in your Google Play Developer account',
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
        'https://www.googleapis.com/auth/playdeveloperreporting':
          'See metrics and data about the apps in your Google Play Developer account',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
