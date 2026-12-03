import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AdSourceSchema = Schema.Struct({
  adSourceId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of this ad source.' })),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of this ad source. Format is: accounts/{publisher_id}/adSources/{ad_source_id}',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of this ad source.' }),
  ),
}).annotate({ description: 'Definition of a mediation ad source.' })

export type AdSource = Schema.Schema.Type<typeof AdSourceSchema>

export const AdUnitSchema = Schema.Struct({
  adFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'AdFormat of the ad unit. Possible values are as follows: "APP_OPEN" - App Open ad format. "BANNER" - Banner ad format. "BANNER_INTERSTITIAL" - Legacy format that can be used as either banner or interstitial. This format can no longer be created but can be targeted by mediation groups. "INTERSTITIAL" - A full screen ad. Supported ad types are "RICH_MEDIA" and "VIDEO". "NATIVE" - Native ad format. "REWARDED" - An ad that, once viewed, gets a callback verifying the view so that a reward can be given to the user. Supported ad types are "RICH_MEDIA" (interactive) and video where video can not be excluded. "REWARDED_INTERSTITIAL" - Rewarded Interstitial ad format. Only supports video ad type. See https://support.google.com/admob/answer/9884467.',
    }),
  ),
  adTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Ad media type supported by this ad unit. Possible values as follows: "RICH_MEDIA" - Text, image, and other non-video media. "VIDEO" - Video media.',
    }),
  ),
  adUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The externally visible ID of the ad unit which can be used to integrate with the AdMob SDK. This is a read only property. Example: ca-app-pub-9876543210987654/0123456789',
    }),
  ),
  appId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The externally visible ID of the app this ad unit is associated with. Example: ca-app-pub-9876543210987654~0123456789',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name of the ad unit as shown in the AdMob UI, which is provided by the user. The maximum length allowed is 80 characters.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for this ad unit. Format is accounts/{publisher_id}/adUnits/{ad_unit_id_fragment} Example: accounts/pub-9876543210987654/adUnits/0123456789',
    }),
  ),
}).annotate({ description: 'Describes an AdMob ad unit.' })

export type AdUnit = Schema.Schema.Type<typeof AdUnitSchema>

export const AppLinkedAppInfoSchema = Schema.Struct({
  appStoreId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The app store ID of the app; present if and only if the app is linked to an app store. If the app is added to the Google Play store, it will be the application ID of the app. For example: "com.example.myapp". See https://developer.android.com/studio/build/application-id. If the app is added to the Apple App Store, it will be app store ID. For example "105169111". Note that setting the app store id is considered an irreversible action. Once an app is linked, it cannot be unlinked.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Display name of the app as it appears in the app store. This is an output-only field, and may be empty if the app cannot be found in the store.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Information from the app store if the app is linked to an app store.' })

export type AppLinkedAppInfo = Schema.Schema.Type<typeof AppLinkedAppInfoSchema>

export const AppManualAppInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name of the app as shown in the AdMob UI, which is provided by the user. The maximum length allowed is 80 characters.',
    }),
  ),
}).annotate({
  description:
    'Information provided for manual apps which are not linked to an application store (Example: Google Play, App Store).',
})

export type AppManualAppInfo = Schema.Schema.Type<typeof AppManualAppInfoSchema>

export const AppSchema = Schema.Struct({
  appApprovalState: Schema.optionalKey(
    Schema.Literals([
      'APP_APPROVAL_STATE_UNSPECIFIED',
      'ACTION_REQUIRED',
      'IN_REVIEW',
      'APPROVED',
    ]).annotate({ description: 'Output only. The approval state for the app.', readOnly: true }),
  ),
  appId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The externally visible ID of the app which can be used to integrate with the AdMob SDK. This is a read only property. Example: ca-app-pub-9876543210987654~0123456789',
    }),
  ),
  linkedAppInfo: Schema.optionalKey(
    AppLinkedAppInfoSchema.annotate({
      description:
        'Immutable. The information for an app that is linked to an app store. This field is present if and only if the app is linked to an app store.',
    }),
  ),
  manualAppInfo: Schema.optionalKey(
    AppManualAppInfoSchema.annotate({
      description:
        'The information for an app that is not linked to any app store. After an app is linked, this information is still retrivable. If no name is provided for the app upon creation, a placeholder name will be used.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for this app. Format is accounts/{publisher_id}/apps/{app_id_fragment} Example: accounts/pub-9876543210987654/apps/0123456789',
    }),
  ),
  platform: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Describes the platform of the app. Limited to "IOS" and "ANDROID".',
    }),
  ),
}).annotate({
  description: 'Describes an AdMob app for a specific platform (For example: Android or iOS).',
})

export type App = Schema.Schema.Type<typeof AppSchema>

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

export const DateRangeSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'End date of the date range, inclusive. Must be greater than or equal to the start date.',
    }),
  ),
  startDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'Start date of the date range, inclusive. Must be less than or equal to the end date.',
    }),
  ),
}).annotate({ description: 'Specification of a single date range. Both dates are inclusive.' })

export type DateRange = Schema.Schema.Type<typeof DateRangeSchema>

export const StringListSchema = Schema.Struct({
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The string values.' }),
  ),
}).annotate({ description: 'List of string values.' })

export type StringList = Schema.Schema.Type<typeof StringListSchema>

export const MediationReportSpecDimensionFilterSchema = Schema.Struct({
  dimension: Schema.optionalKey(
    Schema.Literals([
      'DIMENSION_UNSPECIFIED',
      'DATE',
      'MONTH',
      'WEEK',
      'AD_SOURCE',
      'AD_SOURCE_INSTANCE',
      'AD_UNIT',
      'APP',
      'MEDIATION_GROUP',
      'COUNTRY',
      'FORMAT',
      'PLATFORM',
      'MOBILE_OS_VERSION',
      'GMA_SDK_VERSION',
      'APP_VERSION_NAME',
      'SERVING_RESTRICTION',
    ]).annotate({ description: 'Applies the filter criterion to the specified dimension.' }),
  ),
  matchesAny: Schema.optionalKey(
    StringListSchema.annotate({
      description:
        'Matches a row if its value for the specified dimension is in one of the values specified in this condition.',
    }),
  ),
}).annotate({
  description: 'Describes which report rows to match based on their dimension values.',
})

export type MediationReportSpecDimensionFilter = Schema.Schema.Type<
  typeof MediationReportSpecDimensionFilterSchema
>

export const LocalizationSettingsSchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Currency code of the earning related metrics, which is the 3-letter code defined in ISO 4217. The daily average rate is used for the currency conversion. Defaults to the account currency code if unspecified.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Language used for any localized text, such as some dimension value display labels. The language tag defined in the IETF BCP47. Defaults to 'en-US' if unspecified.",
    }),
  ),
}).annotate({
  description:
    'Localization settings for reports, such as currency and language. It affects how metrics are calculated.',
})

export type LocalizationSettings = Schema.Schema.Type<typeof LocalizationSettingsSchema>

export const MediationReportSpecSortConditionSchema = Schema.Struct({
  dimension: Schema.optionalKey(
    Schema.Literals([
      'DIMENSION_UNSPECIFIED',
      'DATE',
      'MONTH',
      'WEEK',
      'AD_SOURCE',
      'AD_SOURCE_INSTANCE',
      'AD_UNIT',
      'APP',
      'MEDIATION_GROUP',
      'COUNTRY',
      'FORMAT',
      'PLATFORM',
      'MOBILE_OS_VERSION',
      'GMA_SDK_VERSION',
      'APP_VERSION_NAME',
      'SERVING_RESTRICTION',
    ]).annotate({ description: 'Sort by the specified dimension.' }),
  ),
  metric: Schema.optionalKey(
    Schema.Literals([
      'METRIC_UNSPECIFIED',
      'AD_REQUESTS',
      'CLICKS',
      'ESTIMATED_EARNINGS',
      'IMPRESSIONS',
      'IMPRESSION_CTR',
      'MATCHED_REQUESTS',
      'MATCH_RATE',
      'OBSERVED_ECPM',
    ]).annotate({ description: 'Sort by the specified metric.' }),
  ),
  order: Schema.optionalKey(
    Schema.Literals(['SORT_ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING']).annotate({
      description: 'Sorting order of the dimension or metric.',
    }),
  ),
}).annotate({ description: 'Sorting direction to be applied on a dimension or a metric.' })

export type MediationReportSpecSortCondition = Schema.Schema.Type<
  typeof MediationReportSpecSortConditionSchema
>

export const MediationReportSpecSchema = Schema.Struct({
  dateRange: Schema.optionalKey(
    DateRangeSchema.annotate({ description: 'The date range for which the report is generated.' }),
  ),
  dimensionFilters: Schema.optionalKey(
    Schema.Array(MediationReportSpecDimensionFilterSchema).annotate({
      description: 'Describes which report rows to match based on their dimension values.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'DIMENSION_UNSPECIFIED',
        'DATE',
        'MONTH',
        'WEEK',
        'AD_SOURCE',
        'AD_SOURCE_INSTANCE',
        'AD_UNIT',
        'APP',
        'MEDIATION_GROUP',
        'COUNTRY',
        'FORMAT',
        'PLATFORM',
        'MOBILE_OS_VERSION',
        'GMA_SDK_VERSION',
        'APP_VERSION_NAME',
        'SERVING_RESTRICTION',
      ]),
    ).annotate({
      description:
        'List of dimensions of the report. The value combination of these dimensions determines the row of the report. If no dimensions are specified, the report returns a single row of requested metrics for the entire account.',
    }),
  ),
  localizationSettings: Schema.optionalKey(
    LocalizationSettingsSchema.annotate({ description: 'Localization settings of the report.' }),
  ),
  maxReportRows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum number of report data rows to return. If the value is not set, the API returns as many rows as possible, up to 100000. Acceptable values are 1-100000, inclusive. Values larger than 100000 return an error.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'METRIC_UNSPECIFIED',
        'AD_REQUESTS',
        'CLICKS',
        'ESTIMATED_EARNINGS',
        'IMPRESSIONS',
        'IMPRESSION_CTR',
        'MATCHED_REQUESTS',
        'MATCH_RATE',
        'OBSERVED_ECPM',
      ]),
    ).annotate({
      description: 'List of metrics of the report. A report must specify at least one metric.',
    }),
  ),
  sortConditions: Schema.optionalKey(
    Schema.Array(MediationReportSpecSortConditionSchema).annotate({
      description:
        'Describes the sorting of report rows. The order of the condition in the list defines its precedence; the earlier the condition, the higher its precedence. If no sort conditions are specified, the row ordering is undefined.',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A report time zone. Accepts an IANA TZ name values, such as "America/Los_Angeles." If no time zone is defined, the account default takes effect. Check default value by the get account action. **Warning:** The "America/Los_Angeles" is the only supported value at the moment.',
    }),
  ),
}).annotate({
  description:
    'The specification for generating an AdMob Mediation report. For example, the specification to get observed ECPM sliced by ad source and app for the \'US\' and \'CN\' countries can look like the following example: { "date_range": { "start_date": {"year": 2021, "month": 9, "day": 1}, "end_date": {"year": 2021, "month": 9, "day": 30} }, "dimensions": ["AD_SOURCE", "APP", "COUNTRY"], "metrics": ["OBSERVED_ECPM"], "dimension_filters": [ { "dimension": "COUNTRY", "matches_any": {"values": [{"value": "US", "value": "CN"}]} } ], "sort_conditions": [ {"dimension":"APP", order: "ASCENDING"} ], "localization_settings": { "currency_code": "USD", "language_code": "en-US" } } For a better understanding, you can treat the preceding specification like the following pseudo SQL: SELECT AD_SOURCE, APP, COUNTRY, OBSERVED_ECPM FROM MEDIATION_REPORT WHERE DATE >= \'2021-09-01\' AND DATE <= \'2021-09-30\' AND COUNTRY IN (\'US\', \'CN\') GROUP BY AD_SOURCE, APP, COUNTRY ORDER BY APP ASC;',
})

export type MediationReportSpec = Schema.Schema.Type<typeof MediationReportSpecSchema>

export const GenerateMediationReportRequestSchema = Schema.Struct({
  reportSpec: Schema.optionalKey(
    MediationReportSpecSchema.annotate({ description: 'Network report specification.' }),
  ),
}).annotate({ description: 'Request to generate an AdMob mediation report.' })

export type GenerateMediationReportRequest = Schema.Schema.Type<
  typeof GenerateMediationReportRequestSchema
>

export const ReportWarningSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Describes the details of the warning message, in English.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'DATA_BEFORE_ACCOUNT_TIMEZONE_CHANGE',
      'DATA_DELAYED',
      'OTHER',
      'REPORT_CURRENCY_NOT_ACCOUNT_CURRENCY',
    ]).annotate({ description: 'Type of the warning.' }),
  ),
}).annotate({ description: 'Warnings associated with generation of the report.' })

export type ReportWarning = Schema.Schema.Type<typeof ReportWarningSchema>

export const ReportFooterSchema = Schema.Struct({
  matchingRowCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Total number of rows that matched the request. Warning: This count does NOT always match the number of rows in the response. Do not make that assumption when processing the response.',
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(ReportWarningSchema).annotate({
      description: 'Warnings associated with generation of the report.',
    }),
  ),
}).annotate({
  description:
    'Groups data available after report generation, for example, warnings and row counts. Always sent as the last message in the stream response.',
})

export type ReportFooter = Schema.Schema.Type<typeof ReportFooterSchema>

export const ReportHeaderSchema = Schema.Struct({
  dateRange: Schema.optionalKey(
    DateRangeSchema.annotate({
      description:
        'The date range for which the report is generated. This is identical to the range specified in the report request.',
    }),
  ),
  localizationSettings: Schema.optionalKey(
    LocalizationSettingsSchema.annotate({
      description:
        'Localization settings of the report. This is identical to the settings in the report request.',
    }),
  ),
  reportingTimeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The report time zone. The value is a time-zone ID as specified by the CLDR project, for example, "America/Los_Angeles".',
    }),
  ),
}).annotate({
  description:
    'Groups data helps to treat the generated report. Always sent as a first message in the stream response.',
})

export type ReportHeader = Schema.Schema.Type<typeof ReportHeaderSchema>

export const ReportRowDimensionValueSchema = Schema.Struct({
  displayLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The localized string representation of the value. If unspecified, the display label should be derived from the value.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: "Dimension value in the format specified in the report's spec Dimension enum.",
    }),
  ),
}).annotate({ description: 'Representation of a dimension value.' })

export type ReportRowDimensionValue = Schema.Schema.Type<typeof ReportRowDimensionValueSchema>

export const ReportRowMetricValueSchema = Schema.Struct({
  doubleValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Double precision (approximate) decimal values. Rates are from 0 to 1.',
    }),
  ),
  integerValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Metric integer value.' }),
  ),
  microsValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Amount in micros. One million is equivalent to one unit. Currency value is in the unit (USD, EUR or other) specified by the request. For example, $6.50 whould be represented as 6500000 micros.',
    }),
  ),
}).annotate({ description: 'Representation of a metric value.' })

export type ReportRowMetricValue = Schema.Schema.Type<typeof ReportRowMetricValueSchema>

export const ReportRowSchema = Schema.Struct({
  dimensionValues: Schema.optionalKey(
    Schema.Record(Schema.String, ReportRowDimensionValueSchema).annotate({
      description: 'Map of dimension values in a row, with keys as enum name of the dimensions.',
    }),
  ),
  metricValues: Schema.optionalKey(
    Schema.Record(Schema.String, ReportRowMetricValueSchema).annotate({
      description:
        'Map of metric values in a row, with keys as enum name of the metrics. If a metric being requested has no value returned, the map will not include it.',
    }),
  ),
}).annotate({ description: 'A row of the returning report.' })

export type ReportRow = Schema.Schema.Type<typeof ReportRowSchema>

export const GenerateMediationReportResponseSchema = Schema.Struct({
  footer: Schema.optionalKey(
    ReportFooterSchema.annotate({
      description:
        'Additional information about the generated report, such as warnings about the data.',
    }),
  ),
  header: Schema.optionalKey(
    ReportHeaderSchema.annotate({
      description:
        'Report generation settings that describes the report contents, such as the report date range and localization settings.',
    }),
  ),
  row: Schema.optionalKey(ReportRowSchema.annotate({ description: 'Actual report data.' })),
}).annotate({
  description:
    'The streaming response for the AdMob mediation report where the first response contains the report header, then a stream of row responses, and finally a footer as the last response message. For example: [{ "header": { "date_range": { "start_date": {"year": 2018, "month": 9, "day": 1}, "end_date": {"year": 2018, "month": 9, "day": 1} }, "localization_settings": { "currency_code": "USD", "language_code": "en-US" } } }, { "row": { "dimension_values": { "DATE": {"value": "20180918"}, "APP": { "value": "ca-app-pub-8123415297019784~1001342552", "display_label": "My app name!" } }, "metric_values": { "ESTIMATED_EARNINGS": {"decimal_value": "1324746"} } } }, { "footer": {"matching_row_count": 1} }]',
})

export type GenerateMediationReportResponse = Schema.Schema.Type<
  typeof GenerateMediationReportResponseSchema
>

export const NetworkReportSpecDimensionFilterSchema = Schema.Struct({
  dimension: Schema.optionalKey(
    Schema.Literals([
      'DIMENSION_UNSPECIFIED',
      'DATE',
      'MONTH',
      'WEEK',
      'AD_UNIT',
      'APP',
      'AD_TYPE',
      'COUNTRY',
      'FORMAT',
      'PLATFORM',
      'MOBILE_OS_VERSION',
      'GMA_SDK_VERSION',
      'APP_VERSION_NAME',
      'SERVING_RESTRICTION',
    ]).annotate({ description: 'Applies the filter criterion to the specified dimension.' }),
  ),
  matchesAny: Schema.optionalKey(
    StringListSchema.annotate({
      description:
        'Matches a row if its value for the specified dimension is in one of the values specified in this condition.',
    }),
  ),
}).annotate({
  description: 'Describes which report rows to match based on their dimension values.',
})

export type NetworkReportSpecDimensionFilter = Schema.Schema.Type<
  typeof NetworkReportSpecDimensionFilterSchema
>

export const NetworkReportSpecSortConditionSchema = Schema.Struct({
  dimension: Schema.optionalKey(
    Schema.Literals([
      'DIMENSION_UNSPECIFIED',
      'DATE',
      'MONTH',
      'WEEK',
      'AD_UNIT',
      'APP',
      'AD_TYPE',
      'COUNTRY',
      'FORMAT',
      'PLATFORM',
      'MOBILE_OS_VERSION',
      'GMA_SDK_VERSION',
      'APP_VERSION_NAME',
      'SERVING_RESTRICTION',
    ]).annotate({ description: 'Sort by the specified dimension.' }),
  ),
  metric: Schema.optionalKey(
    Schema.Literals([
      'METRIC_UNSPECIFIED',
      'AD_REQUESTS',
      'CLICKS',
      'ESTIMATED_EARNINGS',
      'IMPRESSIONS',
      'IMPRESSION_CTR',
      'IMPRESSION_RPM',
      'MATCHED_REQUESTS',
      'MATCH_RATE',
      'SHOW_RATE',
    ]).annotate({ description: 'Sort by the specified metric.' }),
  ),
  order: Schema.optionalKey(
    Schema.Literals(['SORT_ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING']).annotate({
      description: 'Sorting order of the dimension or metric.',
    }),
  ),
}).annotate({ description: 'Sorting direction to be applied on a dimension or a metric.' })

export type NetworkReportSpecSortCondition = Schema.Schema.Type<
  typeof NetworkReportSpecSortConditionSchema
>

export const NetworkReportSpecSchema = Schema.Struct({
  dateRange: Schema.optionalKey(
    DateRangeSchema.annotate({ description: 'The date range for which the report is generated.' }),
  ),
  dimensionFilters: Schema.optionalKey(
    Schema.Array(NetworkReportSpecDimensionFilterSchema).annotate({
      description: 'Describes which report rows to match based on their dimension values.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'DIMENSION_UNSPECIFIED',
        'DATE',
        'MONTH',
        'WEEK',
        'AD_UNIT',
        'APP',
        'AD_TYPE',
        'COUNTRY',
        'FORMAT',
        'PLATFORM',
        'MOBILE_OS_VERSION',
        'GMA_SDK_VERSION',
        'APP_VERSION_NAME',
        'SERVING_RESTRICTION',
      ]),
    ).annotate({
      description:
        'List of dimensions of the report. The value combination of these dimensions determines the row of the report. If no dimensions are specified, the report returns a single row of requested metrics for the entire account.',
    }),
  ),
  localizationSettings: Schema.optionalKey(
    LocalizationSettingsSchema.annotate({ description: 'Localization settings of the report.' }),
  ),
  maxReportRows: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum number of report data rows to return. If the value is not set, the API returns as many rows as possible, up to 100000. Acceptable values are 1-100000, inclusive. Values larger than 100000 return an error.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'METRIC_UNSPECIFIED',
        'AD_REQUESTS',
        'CLICKS',
        'ESTIMATED_EARNINGS',
        'IMPRESSIONS',
        'IMPRESSION_CTR',
        'IMPRESSION_RPM',
        'MATCHED_REQUESTS',
        'MATCH_RATE',
        'SHOW_RATE',
      ]),
    ).annotate({
      description: 'List of metrics of the report. A report must specify at least one metric.',
    }),
  ),
  sortConditions: Schema.optionalKey(
    Schema.Array(NetworkReportSpecSortConditionSchema).annotate({
      description:
        'Describes the sorting of report rows. The order of the condition in the list defines its precedence; the earlier the condition, the higher its precedence. If no sort conditions are specified, the row ordering is undefined.',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A report time zone. Accepts an IANA TZ name values, such as "America/Los_Angeles." If no time zone is defined, the account default takes effect. Check default value by the get account action. **Warning:** The "America/Los_Angeles" is the only supported value at the moment.',
    }),
  ),
}).annotate({
  description:
    "The specification for generating an AdMob Network report. For example, the specification to get clicks and estimated earnings for only the 'US' and 'CN' countries can look like the following example: { 'date_range': { 'start_date': {'year': 2021, 'month': 9, 'day': 1}, 'end_date': {'year': 2021, 'month': 9, 'day': 30} }, 'dimensions': ['DATE', 'APP', 'COUNTRY'], 'metrics': ['CLICKS', 'ESTIMATED_EARNINGS'], 'dimension_filters': [ { 'dimension': 'COUNTRY', 'matches_any': {'values': [{'value': 'US', 'value': 'CN'}]} } ], 'sort_conditions': [ {'dimension':'APP', order: 'ASCENDING'}, {'metric':'CLICKS', order: 'DESCENDING'} ], 'localization_settings': { 'currency_code': 'USD', 'language_code': 'en-US' } } For a better understanding, you can treat the preceding specification like the following pseudo SQL: SELECT DATE, APP, COUNTRY, CLICKS, ESTIMATED_EARNINGS FROM NETWORK_REPORT WHERE DATE >= '2021-09-01' AND DATE <= '2021-09-30' AND COUNTRY IN ('US', 'CN') GROUP BY DATE, APP, COUNTRY ORDER BY APP ASC, CLICKS DESC;",
})

export type NetworkReportSpec = Schema.Schema.Type<typeof NetworkReportSpecSchema>

export const GenerateNetworkReportRequestSchema = Schema.Struct({
  reportSpec: Schema.optionalKey(
    NetworkReportSpecSchema.annotate({ description: 'Network report specification.' }),
  ),
}).annotate({ description: 'Request to generate an AdMob Network report.' })

export type GenerateNetworkReportRequest = Schema.Schema.Type<
  typeof GenerateNetworkReportRequestSchema
>

export const GenerateNetworkReportResponseSchema = Schema.Struct({
  footer: Schema.optionalKey(
    ReportFooterSchema.annotate({
      description:
        'Additional information about the generated report, such as warnings about the data.',
    }),
  ),
  header: Schema.optionalKey(
    ReportHeaderSchema.annotate({
      description:
        'Report generation settings that describes the report contents, such as the report date range and localization settings.',
    }),
  ),
  row: Schema.optionalKey(ReportRowSchema.annotate({ description: 'Actual report data.' })),
}).annotate({
  description:
    'The streaming response for the AdMob Network report where the first response contains the report header, then a stream of row responses, and finally a footer as the last response message. For example: [{ "header": { "dateRange": { "startDate": {"year": 2018, "month": 9, "day": 1}, "endDate": {"year": 2018, "month": 9, "day": 1} }, "localizationSettings": { "currencyCode": "USD", "languageCode": "en-US" } } }, { "row": { "dimensionValues": { "DATE": {"value": "20180918"}, "APP": { "value": "ca-app-pub-8123415297019784~1001342552", displayLabel: "My app name!" } }, "metricValues": { "ESTIMATED_EARNINGS": {"microsValue": 6500000} } } }, { "footer": {"matchingRowCount": 1} }]',
})

export type GenerateNetworkReportResponse = Schema.Schema.Type<
  typeof GenerateNetworkReportResponseSchema
>

export const ListAdSourcesResponseSchema = Schema.Struct({
  adSources: Schema.optionalKey(
    Schema.Array(AdSourceSchema).annotate({ description: 'The ad sources.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to set the `page_token` in the `ListAdSourcesRequest` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Response for the ListAdSourcesRequest.' })

export type ListAdSourcesResponse = Schema.Schema.Type<typeof ListAdSourcesResponseSchema>

export const ListAdUnitsResponseSchema = Schema.Struct({
  adUnits: Schema.optionalKey(
    Schema.Array(AdUnitSchema).annotate({
      description: 'The resulting ad units for the requested account.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If not empty, indicates that there may be more ad units for the request; this value should be passed in a new `ListAdUnitsRequest`.',
    }),
  ),
}).annotate({ description: 'Response for the ad units list request.' })

export type ListAdUnitsResponse = Schema.Schema.Type<typeof ListAdUnitsResponseSchema>

export const ListAppsResponseSchema = Schema.Struct({
  apps: Schema.optionalKey(
    Schema.Array(AppSchema).annotate({
      description: 'The resulting apps for the requested account.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If not empty, indicates that there may be more apps for the request; this value should be passed in a new `ListAppsRequest`.',
    }),
  ),
}).annotate({ description: 'Response for the apps list request.' })

export type ListAppsResponse = Schema.Schema.Type<typeof ListAppsResponseSchema>

export const PublisherAccountSchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Currency code of the earning-related metrics, which is the 3-letter code defined in ISO 4217. The daily average rate is used for the currency conversion.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource name of this account. Format is accounts/{publisher_id}.',
    }),
  ),
  publisherId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique ID by which this publisher account can be identified in the API requests (for example, pub-1234567890).',
    }),
  ),
  reportingTimeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time zone that is used in reports that are generated for this account. The value is a time-zone ID as specified by the CLDR project, for example, "America/Los_Angeles".',
    }),
  ),
}).annotate({
  description:
    'A publisher account contains information relevant to the use of this API, such as the time zone used for the reports.',
})

export type PublisherAccount = Schema.Schema.Type<typeof PublisherAccountSchema>

export const ListPublisherAccountsResponseSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.Array(PublisherAccountSchema).annotate({
      description: 'Publisher that the client credentials can access.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If not empty, indicates that there might be more accounts for the request; you must pass this value in a new `ListPublisherAccountsRequest`.',
    }),
  ),
}).annotate({ description: 'Response for the publisher account list request.' })

export type ListPublisherAccountsResponse = Schema.Schema.Type<
  typeof ListPublisherAccountsResponseSchema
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
        'https://www.googleapis.com/auth/admob.readonly': 'See your AdMob data',
        'https://www.googleapis.com/auth/admob.report': 'See your AdMob data',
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
        'https://www.googleapis.com/auth/admob.readonly': 'See your AdMob data',
        'https://www.googleapis.com/auth/admob.report': 'See your AdMob data',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1betaAccountsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListPublisherAccountsResponseSchema),
})

export const getV1betaNameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(PublisherAccountSchema),
})

export const getV1betaParentAdSourcesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListAdSourcesResponseSchema),
})

export const getV1betaParentAdUnitsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListAdUnitsResponseSchema),
})

export const getV1betaParentAppsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListAppsResponseSchema),
})

export const postV1betaParentMediationReportGenerateHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GenerateMediationReportRequestSchema),
  response: Schema.toStandardSchemaV1(GenerateMediationReportResponseSchema),
})

export const postV1betaParentNetworkReportGenerateHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GenerateNetworkReportRequestSchema),
  response: Schema.toStandardSchemaV1(GenerateNetworkReportResponseSchema),
})
