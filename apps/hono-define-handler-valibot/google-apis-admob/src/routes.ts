import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AdSourceSchema = v.pipe(
  v.partial(
    v.object({
      adSourceId: v.pipe(v.string(), v.description('ID of this ad source.')),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name of this ad source. Format is: accounts/{publisher_id}/adSources/{ad_source_id}',
        ),
      ),
      title: v.pipe(v.string(), v.description('Display name of this ad source.')),
    }),
  ),
  v.description('Definition of a mediation ad source.'),
)

export type AdSource = v.InferOutput<typeof AdSourceSchema>

export const AdUnitSchema = v.pipe(
  v.partial(
    v.object({
      adFormat: v.pipe(
        v.string(),
        v.description(
          'AdFormat of the ad unit. Possible values are as follows: "APP_OPEN" - App Open ad format. "BANNER" - Banner ad format. "BANNER_INTERSTITIAL" - Legacy format that can be used as either banner or interstitial. This format can no longer be created but can be targeted by mediation groups. "INTERSTITIAL" - A full screen ad. Supported ad types are "RICH_MEDIA" and "VIDEO". "NATIVE" - Native ad format. "REWARDED" - An ad that, once viewed, gets a callback verifying the view so that a reward can be given to the user. Supported ad types are "RICH_MEDIA" (interactive) and video where video can not be excluded. "REWARDED_INTERSTITIAL" - Rewarded Interstitial ad format. Only supports video ad type. See https://support.google.com/admob/answer/9884467.',
        ),
      ),
      adTypes: v.pipe(
        v.array(v.string()),
        v.description(
          'Ad media type supported by this ad unit. Possible values as follows: "RICH_MEDIA" - Text, image, and other non-video media. "VIDEO" - Video media.',
        ),
      ),
      adUnitId: v.pipe(
        v.string(),
        v.description(
          'The externally visible ID of the ad unit which can be used to integrate with the AdMob SDK. This is a read only property. Example: ca-app-pub-9876543210987654/0123456789',
        ),
      ),
      appId: v.pipe(
        v.string(),
        v.description(
          'The externally visible ID of the app this ad unit is associated with. Example: ca-app-pub-9876543210987654~0123456789',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The display name of the ad unit as shown in the AdMob UI, which is provided by the user. The maximum length allowed is 80 characters.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for this ad unit. Format is accounts/{publisher_id}/adUnits/{ad_unit_id_fragment} Example: accounts/pub-9876543210987654/adUnits/0123456789',
        ),
      ),
    }),
  ),
  v.description('Describes an AdMob ad unit.'),
)

export type AdUnit = v.InferOutput<typeof AdUnitSchema>

export const AppLinkedAppInfoSchema = v.pipe(
  v.partial(
    v.object({
      appStoreId: v.pipe(
        v.string(),
        v.description(
          'The app store ID of the app; present if and only if the app is linked to an app store. If the app is added to the Google Play store, it will be the application ID of the app. For example: "com.example.myapp". See https://developer.android.com/studio/build/application-id. If the app is added to the Apple App Store, it will be app store ID. For example "105169111". Note that setting the app store id is considered an irreversible action. Once an app is linked, it cannot be unlinked.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Output only. Display name of the app as it appears in the app store. This is an output-only field, and may be empty if the app cannot be found in the store.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Information from the app store if the app is linked to an app store.'),
)

export type AppLinkedAppInfo = v.InferOutput<typeof AppLinkedAppInfoSchema>

export const AppManualAppInfoSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The display name of the app as shown in the AdMob UI, which is provided by the user. The maximum length allowed is 80 characters.',
        ),
      ),
    }),
  ),
  v.description(
    'Information provided for manual apps which are not linked to an application store (Example: Google Play, App Store).',
  ),
)

export type AppManualAppInfo = v.InferOutput<typeof AppManualAppInfoSchema>

export const AppSchema = v.pipe(
  v.partial(
    v.object({
      appApprovalState: v.pipe(
        v.picklist(['APP_APPROVAL_STATE_UNSPECIFIED', 'ACTION_REQUIRED', 'IN_REVIEW', 'APPROVED']),
        v.description('Output only. The approval state for the app.'),
        v.metadata({ readOnly: true }),
      ),
      appId: v.pipe(
        v.string(),
        v.description(
          'The externally visible ID of the app which can be used to integrate with the AdMob SDK. This is a read only property. Example: ca-app-pub-9876543210987654~0123456789',
        ),
      ),
      linkedAppInfo: v.pipe(
        AppLinkedAppInfoSchema,
        v.description(
          'Immutable. The information for an app that is linked to an app store. This field is present if and only if the app is linked to an app store.',
        ),
      ),
      manualAppInfo: v.pipe(
        AppManualAppInfoSchema,
        v.description(
          'The information for an app that is not linked to any app store. After an app is linked, this information is still retrivable. If no name is provided for the app upon creation, a placeholder name will be used.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for this app. Format is accounts/{publisher_id}/apps/{app_id_fragment} Example: accounts/pub-9876543210987654/apps/0123456789',
        ),
      ),
      platform: v.pipe(
        v.string(),
        v.description('Describes the platform of the app. Limited to "IOS" and "ANDROID".'),
      ),
    }),
  ),
  v.description('Describes an AdMob app for a specific platform (For example: Android or iOS).'),
)

export type App = v.InferOutput<typeof AppSchema>

export const DateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const DateRangeSchema = v.pipe(
  v.partial(
    v.object({
      endDate: v.pipe(
        DateSchema,
        v.description(
          'End date of the date range, inclusive. Must be greater than or equal to the start date.',
        ),
      ),
      startDate: v.pipe(
        DateSchema,
        v.description(
          'Start date of the date range, inclusive. Must be less than or equal to the end date.',
        ),
      ),
    }),
  ),
  v.description('Specification of a single date range. Both dates are inclusive.'),
)

export type DateRange = v.InferOutput<typeof DateRangeSchema>

export const StringListSchema = v.pipe(
  v.partial(v.object({ values: v.pipe(v.array(v.string()), v.description('The string values.')) })),
  v.description('List of string values.'),
)

export type StringList = v.InferOutput<typeof StringListSchema>

export const MediationReportSpecDimensionFilterSchema = v.pipe(
  v.partial(
    v.object({
      dimension: v.pipe(
        v.picklist([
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
        v.description('Applies the filter criterion to the specified dimension.'),
      ),
      matchesAny: v.pipe(
        StringListSchema,
        v.description(
          'Matches a row if its value for the specified dimension is in one of the values specified in this condition.',
        ),
      ),
    }),
  ),
  v.description('Describes which report rows to match based on their dimension values.'),
)

export type MediationReportSpecDimensionFilter = v.InferOutput<
  typeof MediationReportSpecDimensionFilterSchema
>

export const LocalizationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description(
          'Currency code of the earning related metrics, which is the 3-letter code defined in ISO 4217. The daily average rate is used for the currency conversion. Defaults to the account currency code if unspecified.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          "Language used for any localized text, such as some dimension value display labels. The language tag defined in the IETF BCP47. Defaults to 'en-US' if unspecified.",
        ),
      ),
    }),
  ),
  v.description(
    'Localization settings for reports, such as currency and language. It affects how metrics are calculated.',
  ),
)

export type LocalizationSettings = v.InferOutput<typeof LocalizationSettingsSchema>

export const MediationReportSpecSortConditionSchema = v.pipe(
  v.partial(
    v.object({
      dimension: v.pipe(
        v.picklist([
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
        v.description('Sort by the specified dimension.'),
      ),
      metric: v.pipe(
        v.picklist([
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
        v.description('Sort by the specified metric.'),
      ),
      order: v.pipe(
        v.picklist(['SORT_ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING']),
        v.description('Sorting order of the dimension or metric.'),
      ),
    }),
  ),
  v.description('Sorting direction to be applied on a dimension or a metric.'),
)

export type MediationReportSpecSortCondition = v.InferOutput<
  typeof MediationReportSpecSortConditionSchema
>

export const MediationReportSpecSchema = v.pipe(
  v.partial(
    v.object({
      dateRange: v.pipe(
        DateRangeSchema,
        v.description('The date range for which the report is generated.'),
      ),
      dimensionFilters: v.pipe(
        v.array(MediationReportSpecDimensionFilterSchema),
        v.description('Describes which report rows to match based on their dimension values.'),
      ),
      dimensions: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'List of dimensions of the report. The value combination of these dimensions determines the row of the report. If no dimensions are specified, the report returns a single row of requested metrics for the entire account.',
        ),
      ),
      localizationSettings: v.pipe(
        LocalizationSettingsSchema,
        v.description('Localization settings of the report.'),
      ),
      maxReportRows: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum number of report data rows to return. If the value is not set, the API returns as many rows as possible, up to 100000. Acceptable values are 1-100000, inclusive. Values larger than 100000 return an error.',
        ),
      ),
      metrics: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description('List of metrics of the report. A report must specify at least one metric.'),
      ),
      sortConditions: v.pipe(
        v.array(MediationReportSpecSortConditionSchema),
        v.description(
          'Describes the sorting of report rows. The order of the condition in the list defines its precedence; the earlier the condition, the higher its precedence. If no sort conditions are specified, the row ordering is undefined.',
        ),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          'A report time zone. Accepts an IANA TZ name values, such as "America/Los_Angeles." If no time zone is defined, the account default takes effect. Check default value by the get account action. **Warning:** The "America/Los_Angeles" is the only supported value at the moment.',
        ),
      ),
    }),
  ),
  v.description(
    'The specification for generating an AdMob Mediation report. For example, the specification to get observed ECPM sliced by ad source and app for the \'US\' and \'CN\' countries can look like the following example: { "date_range": { "start_date": {"year": 2021, "month": 9, "day": 1}, "end_date": {"year": 2021, "month": 9, "day": 30} }, "dimensions": ["AD_SOURCE", "APP", "COUNTRY"], "metrics": ["OBSERVED_ECPM"], "dimension_filters": [ { "dimension": "COUNTRY", "matches_any": {"values": [{"value": "US", "value": "CN"}]} } ], "sort_conditions": [ {"dimension":"APP", order: "ASCENDING"} ], "localization_settings": { "currency_code": "USD", "language_code": "en-US" } } For a better understanding, you can treat the preceding specification like the following pseudo SQL: SELECT AD_SOURCE, APP, COUNTRY, OBSERVED_ECPM FROM MEDIATION_REPORT WHERE DATE >= \'2021-09-01\' AND DATE <= \'2021-09-30\' AND COUNTRY IN (\'US\', \'CN\') GROUP BY AD_SOURCE, APP, COUNTRY ORDER BY APP ASC;',
  ),
)

export type MediationReportSpec = v.InferOutput<typeof MediationReportSpecSchema>

export const GenerateMediationReportRequestSchema = v.pipe(
  v.partial(
    v.object({
      reportSpec: v.pipe(MediationReportSpecSchema, v.description('Network report specification.')),
    }),
  ),
  v.description('Request to generate an AdMob mediation report.'),
)

export type GenerateMediationReportRequest = v.InferOutput<
  typeof GenerateMediationReportRequestSchema
>

export const ReportWarningSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('Describes the details of the warning message, in English.'),
      ),
      type: v.pipe(
        v.picklist([
          'TYPE_UNSPECIFIED',
          'DATA_BEFORE_ACCOUNT_TIMEZONE_CHANGE',
          'DATA_DELAYED',
          'OTHER',
          'REPORT_CURRENCY_NOT_ACCOUNT_CURRENCY',
        ]),
        v.description('Type of the warning.'),
      ),
    }),
  ),
  v.description('Warnings associated with generation of the report.'),
)

export type ReportWarning = v.InferOutput<typeof ReportWarningSchema>

export const ReportFooterSchema = v.pipe(
  v.partial(
    v.object({
      matchingRowCount: v.pipe(
        v.string(),
        v.description(
          'Total number of rows that matched the request. Warning: This count does NOT always match the number of rows in the response. Do not make that assumption when processing the response.',
        ),
      ),
      warnings: v.pipe(
        v.array(ReportWarningSchema),
        v.description('Warnings associated with generation of the report.'),
      ),
    }),
  ),
  v.description(
    'Groups data available after report generation, for example, warnings and row counts. Always sent as the last message in the stream response.',
  ),
)

export type ReportFooter = v.InferOutput<typeof ReportFooterSchema>

export const ReportHeaderSchema = v.pipe(
  v.partial(
    v.object({
      dateRange: v.pipe(
        DateRangeSchema,
        v.description(
          'The date range for which the report is generated. This is identical to the range specified in the report request.',
        ),
      ),
      localizationSettings: v.pipe(
        LocalizationSettingsSchema,
        v.description(
          'Localization settings of the report. This is identical to the settings in the report request.',
        ),
      ),
      reportingTimeZone: v.pipe(
        v.string(),
        v.description(
          'The report time zone. The value is a time-zone ID as specified by the CLDR project, for example, "America/Los_Angeles".',
        ),
      ),
    }),
  ),
  v.description(
    'Groups data helps to treat the generated report. Always sent as a first message in the stream response.',
  ),
)

export type ReportHeader = v.InferOutput<typeof ReportHeaderSchema>

export const ReportRowDimensionValueSchema = v.pipe(
  v.partial(
    v.object({
      displayLabel: v.pipe(
        v.string(),
        v.description(
          'The localized string representation of the value. If unspecified, the display label should be derived from the value.',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          "Dimension value in the format specified in the report's spec Dimension enum.",
        ),
      ),
    }),
  ),
  v.description('Representation of a dimension value.'),
)

export type ReportRowDimensionValue = v.InferOutput<typeof ReportRowDimensionValueSchema>

export const ReportRowMetricValueSchema = v.pipe(
  v.partial(
    v.object({
      doubleValue: v.pipe(
        v.number(),
        v.description('Double precision (approximate) decimal values. Rates are from 0 to 1.'),
      ),
      integerValue: v.pipe(v.string(), v.description('Metric integer value.')),
      microsValue: v.pipe(
        v.string(),
        v.description(
          'Amount in micros. One million is equivalent to one unit. Currency value is in the unit (USD, EUR or other) specified by the request. For example, $6.50 whould be represented as 6500000 micros.',
        ),
      ),
    }),
  ),
  v.description('Representation of a metric value.'),
)

export type ReportRowMetricValue = v.InferOutput<typeof ReportRowMetricValueSchema>

export const ReportRowSchema = v.pipe(
  v.partial(
    v.object({
      dimensionValues: v.pipe(
        v.record(v.string(), ReportRowDimensionValueSchema),
        v.description(
          'Map of dimension values in a row, with keys as enum name of the dimensions.',
        ),
      ),
      metricValues: v.pipe(
        v.record(v.string(), ReportRowMetricValueSchema),
        v.description(
          'Map of metric values in a row, with keys as enum name of the metrics. If a metric being requested has no value returned, the map will not include it.',
        ),
      ),
    }),
  ),
  v.description('A row of the returning report.'),
)

export type ReportRow = v.InferOutput<typeof ReportRowSchema>

export const GenerateMediationReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      footer: v.pipe(
        ReportFooterSchema,
        v.description(
          'Additional information about the generated report, such as warnings about the data.',
        ),
      ),
      header: v.pipe(
        ReportHeaderSchema,
        v.description(
          'Report generation settings that describes the report contents, such as the report date range and localization settings.',
        ),
      ),
      row: v.pipe(ReportRowSchema, v.description('Actual report data.')),
    }),
  ),
  v.description(
    'The streaming response for the AdMob mediation report where the first response contains the report header, then a stream of row responses, and finally a footer as the last response message. For example: [{ "header": { "date_range": { "start_date": {"year": 2018, "month": 9, "day": 1}, "end_date": {"year": 2018, "month": 9, "day": 1} }, "localization_settings": { "currency_code": "USD", "language_code": "en-US" } } }, { "row": { "dimension_values": { "DATE": {"value": "20180918"}, "APP": { "value": "ca-app-pub-8123415297019784~1001342552", "display_label": "My app name!" } }, "metric_values": { "ESTIMATED_EARNINGS": {"decimal_value": "1324746"} } } }, { "footer": {"matching_row_count": 1} }]',
  ),
)

export type GenerateMediationReportResponse = v.InferOutput<
  typeof GenerateMediationReportResponseSchema
>

export const NetworkReportSpecDimensionFilterSchema = v.pipe(
  v.partial(
    v.object({
      dimension: v.pipe(
        v.picklist([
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
        v.description('Applies the filter criterion to the specified dimension.'),
      ),
      matchesAny: v.pipe(
        StringListSchema,
        v.description(
          'Matches a row if its value for the specified dimension is in one of the values specified in this condition.',
        ),
      ),
    }),
  ),
  v.description('Describes which report rows to match based on their dimension values.'),
)

export type NetworkReportSpecDimensionFilter = v.InferOutput<
  typeof NetworkReportSpecDimensionFilterSchema
>

export const NetworkReportSpecSortConditionSchema = v.pipe(
  v.partial(
    v.object({
      dimension: v.pipe(
        v.picklist([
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
        v.description('Sort by the specified dimension.'),
      ),
      metric: v.pipe(
        v.picklist([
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
        v.description('Sort by the specified metric.'),
      ),
      order: v.pipe(
        v.picklist(['SORT_ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING']),
        v.description('Sorting order of the dimension or metric.'),
      ),
    }),
  ),
  v.description('Sorting direction to be applied on a dimension or a metric.'),
)

export type NetworkReportSpecSortCondition = v.InferOutput<
  typeof NetworkReportSpecSortConditionSchema
>

export const NetworkReportSpecSchema = v.pipe(
  v.partial(
    v.object({
      dateRange: v.pipe(
        DateRangeSchema,
        v.description('The date range for which the report is generated.'),
      ),
      dimensionFilters: v.pipe(
        v.array(NetworkReportSpecDimensionFilterSchema),
        v.description('Describes which report rows to match based on their dimension values.'),
      ),
      dimensions: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'List of dimensions of the report. The value combination of these dimensions determines the row of the report. If no dimensions are specified, the report returns a single row of requested metrics for the entire account.',
        ),
      ),
      localizationSettings: v.pipe(
        LocalizationSettingsSchema,
        v.description('Localization settings of the report.'),
      ),
      maxReportRows: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum number of report data rows to return. If the value is not set, the API returns as many rows as possible, up to 100000. Acceptable values are 1-100000, inclusive. Values larger than 100000 return an error.',
        ),
      ),
      metrics: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description('List of metrics of the report. A report must specify at least one metric.'),
      ),
      sortConditions: v.pipe(
        v.array(NetworkReportSpecSortConditionSchema),
        v.description(
          'Describes the sorting of report rows. The order of the condition in the list defines its precedence; the earlier the condition, the higher its precedence. If no sort conditions are specified, the row ordering is undefined.',
        ),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          'A report time zone. Accepts an IANA TZ name values, such as "America/Los_Angeles." If no time zone is defined, the account default takes effect. Check default value by the get account action. **Warning:** The "America/Los_Angeles" is the only supported value at the moment.',
        ),
      ),
    }),
  ),
  v.description(
    "The specification for generating an AdMob Network report. For example, the specification to get clicks and estimated earnings for only the 'US' and 'CN' countries can look like the following example: { 'date_range': { 'start_date': {'year': 2021, 'month': 9, 'day': 1}, 'end_date': {'year': 2021, 'month': 9, 'day': 30} }, 'dimensions': ['DATE', 'APP', 'COUNTRY'], 'metrics': ['CLICKS', 'ESTIMATED_EARNINGS'], 'dimension_filters': [ { 'dimension': 'COUNTRY', 'matches_any': {'values': [{'value': 'US', 'value': 'CN'}]} } ], 'sort_conditions': [ {'dimension':'APP', order: 'ASCENDING'}, {'metric':'CLICKS', order: 'DESCENDING'} ], 'localization_settings': { 'currency_code': 'USD', 'language_code': 'en-US' } } For a better understanding, you can treat the preceding specification like the following pseudo SQL: SELECT DATE, APP, COUNTRY, CLICKS, ESTIMATED_EARNINGS FROM NETWORK_REPORT WHERE DATE >= '2021-09-01' AND DATE <= '2021-09-30' AND COUNTRY IN ('US', 'CN') GROUP BY DATE, APP, COUNTRY ORDER BY APP ASC, CLICKS DESC;",
  ),
)

export type NetworkReportSpec = v.InferOutput<typeof NetworkReportSpecSchema>

export const GenerateNetworkReportRequestSchema = v.pipe(
  v.partial(
    v.object({
      reportSpec: v.pipe(NetworkReportSpecSchema, v.description('Network report specification.')),
    }),
  ),
  v.description('Request to generate an AdMob Network report.'),
)

export type GenerateNetworkReportRequest = v.InferOutput<typeof GenerateNetworkReportRequestSchema>

export const GenerateNetworkReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      footer: v.pipe(
        ReportFooterSchema,
        v.description(
          'Additional information about the generated report, such as warnings about the data.',
        ),
      ),
      header: v.pipe(
        ReportHeaderSchema,
        v.description(
          'Report generation settings that describes the report contents, such as the report date range and localization settings.',
        ),
      ),
      row: v.pipe(ReportRowSchema, v.description('Actual report data.')),
    }),
  ),
  v.description(
    'The streaming response for the AdMob Network report where the first response contains the report header, then a stream of row responses, and finally a footer as the last response message. For example: [{ "header": { "dateRange": { "startDate": {"year": 2018, "month": 9, "day": 1}, "endDate": {"year": 2018, "month": 9, "day": 1} }, "localizationSettings": { "currencyCode": "USD", "languageCode": "en-US" } } }, { "row": { "dimensionValues": { "DATE": {"value": "20180918"}, "APP": { "value": "ca-app-pub-8123415297019784~1001342552", displayLabel: "My app name!" } }, "metricValues": { "ESTIMATED_EARNINGS": {"microsValue": 6500000} } } }, { "footer": {"matchingRowCount": 1} }]',
  ),
)

export type GenerateNetworkReportResponse = v.InferOutput<
  typeof GenerateNetworkReportResponseSchema
>

export const ListAdSourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      adSources: v.pipe(v.array(AdSourceSchema), v.description('The ad sources.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Used to set the `page_token` in the `ListAdSourcesRequest` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response for the ListAdSourcesRequest.'),
)

export type ListAdSourcesResponse = v.InferOutput<typeof ListAdSourcesResponseSchema>

export const ListAdUnitsResponseSchema = v.pipe(
  v.partial(
    v.object({
      adUnits: v.pipe(
        v.array(AdUnitSchema),
        v.description('The resulting ad units for the requested account.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If not empty, indicates that there may be more ad units for the request; this value should be passed in a new `ListAdUnitsRequest`.',
        ),
      ),
    }),
  ),
  v.description('Response for the ad units list request.'),
)

export type ListAdUnitsResponse = v.InferOutput<typeof ListAdUnitsResponseSchema>

export const ListAppsResponseSchema = v.pipe(
  v.partial(
    v.object({
      apps: v.pipe(
        v.array(AppSchema),
        v.description('The resulting apps for the requested account.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If not empty, indicates that there may be more apps for the request; this value should be passed in a new `ListAppsRequest`.',
        ),
      ),
    }),
  ),
  v.description('Response for the apps list request.'),
)

export type ListAppsResponse = v.InferOutput<typeof ListAppsResponseSchema>

export const PublisherAccountSchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description(
          'Currency code of the earning-related metrics, which is the 3-letter code defined in ISO 4217. The daily average rate is used for the currency conversion.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Resource name of this account. Format is accounts/{publisher_id}.'),
      ),
      publisherId: v.pipe(
        v.string(),
        v.description(
          'The unique ID by which this publisher account can be identified in the API requests (for example, pub-1234567890).',
        ),
      ),
      reportingTimeZone: v.pipe(
        v.string(),
        v.description(
          'The time zone that is used in reports that are generated for this account. The value is a time-zone ID as specified by the CLDR project, for example, "America/Los_Angeles".',
        ),
      ),
    }),
  ),
  v.description(
    'A publisher account contains information relevant to the use of this API, such as the time zone used for the reports.',
  ),
)

export type PublisherAccount = v.InferOutput<typeof PublisherAccountSchema>

export const ListPublisherAccountsResponseSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(
        v.array(PublisherAccountSchema),
        v.description('Publisher that the client credentials can access.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If not empty, indicates that there might be more accounts for the request; you must pass this value in a new `ListPublisherAccountsRequest`.',
        ),
      ),
    }),
  ),
  v.description('Response for the publisher account list request.'),
)

export type ListPublisherAccountsResponse = v.InferOutput<
  typeof ListPublisherAccountsResponseSchema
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
  response: ListPublisherAccountsResponseSchema,
})

export const getV1betaNameHandler = defineHandler({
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
  response: PublisherAccountSchema,
})

export const getV1betaParentAdSourcesHandler = defineHandler({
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
  response: ListAdSourcesResponseSchema,
})

export const getV1betaParentAdUnitsHandler = defineHandler({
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
  response: ListAdUnitsResponseSchema,
})

export const getV1betaParentAppsHandler = defineHandler({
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
  response: ListAppsResponseSchema,
})

export const postV1betaParentMediationReportGenerateHandler = defineHandler({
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
  json: GenerateMediationReportRequestSchema,
  response: GenerateMediationReportResponseSchema,
})

export const postV1betaParentNetworkReportGenerateHandler = defineHandler({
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
  json: GenerateNetworkReportRequestSchema,
  response: GenerateNetworkReportResponseSchema,
})
